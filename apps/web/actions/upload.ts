'use server'

import { prisma } from '@/lib/db'
import { storage, getStorageType } from '@/lib/storage'
import { chunkText } from '@/lib/chunker'
import { UPLOAD_CONFIG } from '@cursor-pm/core/constants'
import { revalidatePath } from 'next/cache'

export async function uploadTranscript(projectId: string, formData: FormData) {
  const file = formData.get('file') as File | null

  if (!file) {
    return { success: false, error: 'No file provided' }
  }

  // Validate file type
  const ext = '.' + file.name.split('.').pop()?.toLowerCase()
  if (!UPLOAD_CONFIG.allowedExtensions.includes(ext as typeof UPLOAD_CONFIG.allowedExtensions[number])) {
    return { success: false, error: `Invalid file type. Allowed: ${UPLOAD_CONFIG.allowedExtensions.join(', ')}` }
  }

  // Validate file size
  const maxSizeBytes = UPLOAD_CONFIG.maxFileSizeMB * 1024 * 1024
  if (file.size > maxSizeBytes) {
    return { success: false, error: `File too large. Maximum: ${UPLOAD_CONFIG.maxFileSizeMB}MB` }
  }

  try {
    // Read file content
    const buffer = Buffer.from(await file.arrayBuffer())
    const content = buffer.toString('utf-8')

    // Save to storage
    const storagePath = await storage.save(buffer, file.name)

    // Create source file record
    const sourceFile = await prisma.sourceFile.create({
      data: {
        projectId,
        filename: storagePath,
        originalName: file.name,
        mimeType: file.type || 'text/plain',
        size: file.size,
        storagePath,
        storageType: getStorageType(),
        status: 'PROCESSING',
      },
    })

    // Chunk the content
    const chunks = chunkText(content)

    // Store chunks
    if (chunks.length > 0) {
      await prisma.documentChunk.createMany({
        data: chunks.map(chunk => ({
          projectId,
          sourceFileId: sourceFile.id,
          chunkIndex: chunk.index,
          content: chunk.content,
          charStart: chunk.charStart,
          charEnd: chunk.charEnd,
        })),
      })
    }

    // Update source file status
    await prisma.sourceFile.update({
      where: { id: sourceFile.id },
      data: { status: 'PROCESSED' },
    })

    revalidatePath(`/projects/${projectId}`)

    return {
      success: true,
      data: {
        sourceFile,
        chunksCreated: chunks.length,
      },
    }
  } catch (error) {
    console.error('Failed to upload transcript:', error)
    return { success: false, error: 'Failed to upload and process file' }
  }
}

export async function deleteSourceFile(id: string, projectId: string) {
  try {
    const sourceFile = await prisma.sourceFile.findUnique({
      where: { id },
    })

    if (!sourceFile) {
      return { success: false, error: 'File not found' }
    }

    // Delete from storage
    try {
      await storage.delete(sourceFile.storagePath)
    } catch (e) {
      console.error('Failed to delete file from storage:', e)
    }

    // Delete from database (cascades to chunks)
    await prisma.sourceFile.delete({
      where: { id },
    })

    revalidatePath(`/projects/${projectId}`)

    return { success: true }
  } catch (error) {
    console.error('Failed to delete source file:', error)
    return { success: false, error: 'Failed to delete file' }
  }
}

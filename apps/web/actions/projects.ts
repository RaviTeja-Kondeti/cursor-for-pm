'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function createProject(formData: FormData) {
  const name = formData.get('name') as string
  const description = formData.get('description') as string | null

  if (!name || name.trim().length === 0) {
    return { success: false, error: 'Project name is required' }
  }

  try {
    const project = await prisma.project.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
      },
    })

    revalidatePath('/projects')

    return { success: true, data: project }
  } catch (error) {
    console.error('Failed to create project:', error)
    return { success: false, error: 'Failed to create project' }
  }
}

export async function getProjects() {
  try {
    const projects = await prisma.project.findMany({
      where: { status: 'ACTIVE' },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            sourceFiles: true,
            insights: true,
            decisions: true,
            specs: true,
            handoffs: true,
          },
        },
      },
    })

    return { success: true, data: projects }
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    return { success: false, error: 'Failed to fetch projects' }
  }
}

export async function getProject(id: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        sourceFiles: {
          orderBy: { createdAt: 'desc' },
        },
        insights: {
          orderBy: { createdAt: 'desc' },
          include: {
            citations: true,
          },
        },
        decisions: {
          orderBy: { createdAt: 'desc' },
          take: 1, // Get most recent decision
        },
        specs: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        handoffs: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        runs: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
        _count: {
          select: {
            documentChunks: true,
          },
        },
      },
    })

    if (!project) {
      return { success: false, error: 'Project not found' }
    }

    return { success: true, data: project }
  } catch (error) {
    console.error('Failed to fetch project:', error)
    return { success: false, error: 'Failed to fetch project' }
  }
}

export async function archiveProject(id: string) {
  try {
    await prisma.project.update({
      where: { id },
      data: { status: 'ARCHIVED' },
    })

    revalidatePath('/projects')

    return { success: true }
  } catch (error) {
    console.error('Failed to archive project:', error)
    return { success: false, error: 'Failed to archive project' }
  }
}

import fs from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'

export interface StorageProvider {
  save(file: Buffer, filename: string): Promise<string>
  read(storagePath: string): Promise<Buffer>
  delete(storagePath: string): Promise<void>
}

/**
 * Local file storage for development
 */
class LocalStorage implements StorageProvider {
  private baseDir: string

  constructor() {
    this.baseDir = process.env.UPLOAD_DIR || './uploads'
  }

  async save(file: Buffer, filename: string): Promise<string> {
    // Ensure upload directory exists
    await fs.mkdir(this.baseDir, { recursive: true })

    // Generate unique filename
    const ext = path.extname(filename)
    const uniqueName = `${randomUUID()}${ext}`
    const filePath = path.join(this.baseDir, uniqueName)

    await fs.writeFile(filePath, file)

    return uniqueName
  }

  async read(storagePath: string): Promise<Buffer> {
    const filePath = path.join(this.baseDir, storagePath)
    return fs.readFile(filePath)
  }

  async delete(storagePath: string): Promise<void> {
    const filePath = path.join(this.baseDir, storagePath)
    try {
      await fs.unlink(filePath)
    } catch (error) {
      // Ignore if file doesn't exist
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error
      }
    }
  }
}

/**
 * S3-compatible storage for production (stub - implement with AWS SDK)
 */
class S3Storage implements StorageProvider {
  async save(file: Buffer, filename: string): Promise<string> {
    // TODO: Implement with @aws-sdk/client-s3
    throw new Error('S3 storage not yet implemented')
  }

  async read(storagePath: string): Promise<Buffer> {
    throw new Error('S3 storage not yet implemented')
  }

  async delete(storagePath: string): Promise<void> {
    throw new Error('S3 storage not yet implemented')
  }
}

// Export singleton based on environment
export const storage: StorageProvider =
  process.env.STORAGE_TYPE === 's3' ? new S3Storage() : new LocalStorage()

// Helper to get storage type
export function getStorageType(): 'local' | 's3' {
  return (process.env.STORAGE_TYPE as 'local' | 's3') || 'local'
}

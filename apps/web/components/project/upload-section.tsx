'use client'

import { useState, useRef } from 'react'
import { uploadTranscript, deleteSourceFile } from '@/actions/upload'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { formatDate } from '@/lib/utils'
import { Upload, FileText, Trash2, CheckCircle, AlertCircle } from 'lucide-react'
import type { SourceFile } from '@cursor-pm/db'

interface UploadSectionProps {
  projectId: string
  files: SourceFile[]
}

export function UploadSection({ projectId, files }: UploadSectionProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)

    const result = await uploadTranscript(projectId, formData)

    if (!result.success) {
      setError(result.error || 'Upload failed')
    }

    setUploading(false)

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  async function handleDelete(fileId: string) {
    if (!confirm('Are you sure you want to delete this file?')) return
    await deleteSourceFile(fileId, projectId)
  }

  const statusIcon = (status: string) => {
    switch (status) {
      case 'PROCESSED':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'ERROR':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Spinner size="sm" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Source Documents</CardTitle>
        <CardDescription>
          Upload customer interview transcripts (.txt or .md)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <input
            type="file"
            ref={fileInputRef}
            accept=".txt,.md"
            onChange={handleUpload}
            className="hidden"
            disabled={uploading}
          />
          <Button
            variant="outline"
            className="w-full"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? (
              <>
                <Spinner size="sm" className="mr-2" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Upload Transcript
              </>
            )}
          </Button>
          {error && (
            <p className="text-sm text-destructive mt-2">{error}</p>
          )}
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 bg-muted rounded-lg"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="h-4 w-4 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {file.originalName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(file.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {statusIcon(file.status)}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleDelete(file.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {files.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No files uploaded yet
          </p>
        )}
      </CardContent>
    </Card>
  )
}

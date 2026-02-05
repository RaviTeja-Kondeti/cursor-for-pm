'use client'

import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import type { Project } from '@cursor-pm/db'

interface ProjectHeaderProps {
  project: Project & {
    _count: { documentChunks: number }
  }
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold">{project.name}</h1>
        <Badge variant="secondary">{project.status.toLowerCase()}</Badge>
      </div>
      {project.description && (
        <p className="text-muted-foreground">{project.description}</p>
      )}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>Created {formatDate(project.createdAt)}</span>
        <span>{project._count.documentChunks} chunks indexed</span>
      </div>
    </div>
  )
}

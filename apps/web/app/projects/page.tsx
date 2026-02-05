import Link from 'next/link'
import { getProjects } from '@/actions/projects'
import { CreateProjectDialog } from '@/components/project/create-project-dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import { FileText, Lightbulb, Target, FileCode, Wrench } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const result = await getProjects()

  if (!result.success) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Failed to load projects</p>
      </div>
    )
  }

  const projects = result.data || []

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-1">
            Manage your product discovery projects
          </p>
        </div>
        <CreateProjectDialog />
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">
              No projects yet. Create your first project to get started.
            </p>
            <CreateProjectDialog />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="h-full hover:border-primary/50 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="truncate">{project.name}</span>
                    <Badge variant="secondary" className="ml-2">
                      {project.status.toLowerCase()}
                    </Badge>
                  </CardTitle>
                  {project.description && (
                    <CardDescription className="line-clamp-2">
                      {project.description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-2 text-sm text-muted-foreground">
                    <div className="flex flex-col items-center gap-1">
                      <FileText className="h-4 w-4" />
                      <span>{project._count.sourceFiles}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Lightbulb className="h-4 w-4" />
                      <span>{project._count.insights}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Target className="h-4 w-4" />
                      <span>{project._count.decisions}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <FileCode className="h-4 w-4" />
                      <span>{project._count.specs}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Wrench className="h-4 w-4" />
                      <span>{project._count.handoffs}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Created {formatDate(project.createdAt)}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

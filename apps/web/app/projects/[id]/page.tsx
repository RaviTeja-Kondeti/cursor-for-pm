import { notFound } from 'next/navigation'
import { getProject } from '@/actions/projects'
import { ProjectHeader } from '@/components/project/project-header'
import { UploadSection } from '@/components/project/upload-section'
import { AgentControls } from '@/components/project/agent-controls'
import { InsightsSection } from '@/components/project/insights-section'
import { DecisionSection } from '@/components/project/decision-section'
import { SpecSection } from '@/components/project/spec-section'
import { HandoffSection } from '@/components/project/handoff-section'
import { RunsAuditLog } from '@/components/project/runs-audit-log'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export const dynamic = 'force-dynamic'

interface ProjectPageProps {
  params: { id: string }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const result = await getProject(params.id)

  if (!result.success || !result.data) {
    notFound()
  }

  const project = result.data

  return (
    <div className="space-y-8">
      <ProjectHeader project={project} />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left column: Upload and Controls */}
        <div className="space-y-6">
          <UploadSection projectId={project.id} files={project.sourceFiles} />
          <AgentControls
            projectId={project.id}
            hasFiles={project.sourceFiles.length > 0}
            hasInsights={project.insights.length > 0}
            hasDecision={project.decisions.length > 0}
            hasSpec={project.specs.length > 0}
          />
        </div>

        {/* Right column: Results */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="insights" className="space-y-4">
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="insights">
                Insights ({project.insights.length})
              </TabsTrigger>
              <TabsTrigger value="decision">
                Decision ({project.decisions.length})
              </TabsTrigger>
              <TabsTrigger value="spec">
                Spec ({project.specs.length})
              </TabsTrigger>
              <TabsTrigger value="handoff">
                Handoff ({project.handoffs.length})
              </TabsTrigger>
              <TabsTrigger value="runs">
                Runs ({project.runs.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="insights">
              <InsightsSection insights={project.insights} />
            </TabsContent>

            <TabsContent value="decision">
              <DecisionSection decision={project.decisions[0] || null} />
            </TabsContent>

            <TabsContent value="spec">
              <SpecSection spec={project.specs[0] || null} />
            </TabsContent>

            <TabsContent value="handoff">
              <HandoffSection handoff={project.handoffs[0] || null} />
            </TabsContent>

            <TabsContent value="runs">
              <RunsAuditLog runs={project.runs} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

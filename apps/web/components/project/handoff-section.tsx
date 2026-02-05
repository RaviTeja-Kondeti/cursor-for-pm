'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Copy, Check, Wrench, ArrowRight } from 'lucide-react'
import { EFFORT_ESTIMATES } from '@cursor-pm/core/constants'
import type { Handoff } from '@cursor-pm/db'

interface HandoffSectionProps {
  handoff: Handoff | null
}

interface EngineeringTask {
  id: string
  title: string
  description: string
  type: string
  priority: string
  estimatedEffort: string
  dependencies: string[]
  acceptanceCriteria: string[]
}

export function HandoffSection({ handoff }: HandoffSectionProps) {
  const [copied, setCopied] = useState(false)

  if (!handoff) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No handoff generated yet. Generate a spec first, then run the Handoff Agent.
        </CardContent>
      </Card>
    )
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(handoff.fullMarkdown)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tasks = handoff.tasks as EngineeringTask[]

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'backend':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
      case 'frontend':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100'
      case 'database':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
      case 'testing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
      case 'infrastructure':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'destructive'
      case 'high':
        return 'warning'
      case 'medium':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const getEffortLabel = (effort: string) => {
    return EFFORT_ESTIMATES[effort as keyof typeof EFFORT_ESTIMATES]?.hours || effort
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              {handoff.title}
            </CardTitle>
            <CardDescription className="mt-1">
              {handoff.summary}
            </CardDescription>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline">{tasks.length} tasks</Badge>
              <Badge variant="secondary">Est. {handoff.estimatedEffort}</Badge>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={copyToClipboard}>
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy Markdown
              </>
            )}
          </Button>
        </CardHeader>
      </Card>

      <Tabs defaultValue="tasks" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tasks">Tasks ({tasks.length})</TabsTrigger>
          <TabsTrigger value="api">API Notes</TabsTrigger>
          <TabsTrigger value="data">Data Model</TabsTrigger>
          <TabsTrigger value="test">Test Plan</TabsTrigger>
          <TabsTrigger value="rollout">Rollout</TabsTrigger>
          <TabsTrigger value="full">Full Document</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks">
          <div className="space-y-3">
            {tasks.map((task, index) => (
              <Card key={task.id}>
                <CardHeader className="py-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <span className="text-muted-foreground font-mono text-sm mt-1">
                        {index + 1}.
                      </span>
                      <div>
                        <CardTitle className="text-base">{task.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTypeColor(task.type)}>
                            {task.type}
                          </Badge>
                          <Badge variant={getPriorityColor(task.priority) as "default" | "secondary" | "destructive" | "outline"}>
                            {task.priority}
                          </Badge>
                          <Badge variant="outline">
                            {task.estimatedEffort} ({getEffortLabel(task.estimatedEffort)})
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {task.description}
                  </p>

                  {task.dependencies.length > 0 && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-muted-foreground">Depends on:</span>
                      {task.dependencies.map(dep => (
                        <Badge key={dep} variant="outline" className="text-xs">
                          {dep}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div>
                    <h5 className="text-sm font-medium mb-2">Acceptance Criteria:</h5>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {task.acceptanceCriteria.map((criterion, i) => (
                        <li key={i}>{criterion}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardContent className="pt-6">
              <article className="prose prose-sm max-w-none dark:prose-invert">
                <ReactMarkdown>{handoff.apiNotes}</ReactMarkdown>
              </article>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data">
          <Card>
            <CardContent className="pt-6">
              <article className="prose prose-sm max-w-none dark:prose-invert">
                <ReactMarkdown>{handoff.dataModelNotes}</ReactMarkdown>
              </article>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="test">
          <Card>
            <CardContent className="pt-6">
              <article className="prose prose-sm max-w-none dark:prose-invert">
                <ReactMarkdown>{handoff.testPlan}</ReactMarkdown>
              </article>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rollout">
          <Card>
            <CardContent className="pt-6">
              <article className="prose prose-sm max-w-none dark:prose-invert">
                <ReactMarkdown>{handoff.rolloutPlan}</ReactMarkdown>
              </article>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="full">
          <Card>
            <CardContent className="pt-6">
              <ScrollArea className="h-[600px] pr-4">
                <article className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{handoff.fullMarkdown}</ReactMarkdown>
                </article>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

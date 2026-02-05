'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { formatDate, formatDuration } from '@/lib/utils'
import { RUN_STATUSES } from '@cursor-pm/core/constants'
import {
  Lightbulb,
  Target,
  FileCode,
  Wrench,
  Play,
  Clock,
  Coins,
} from 'lucide-react'
import type { Run } from '@cursor-pm/db'

interface RunsAuditLogProps {
  runs: Run[]
}

export function RunsAuditLog({ runs }: RunsAuditLogProps) {
  if (runs.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No agent runs yet. Run an agent to see the audit log.
        </CardContent>
      </Card>
    )
  }

  const getAgentIcon = (agentType: string) => {
    switch (agentType) {
      case 'INSIGHT':
        return <Lightbulb className="h-4 w-4" />
      case 'DECISION':
        return <Target className="h-4 w-4" />
      case 'SPEC':
        return <FileCode className="h-4 w-4" />
      case 'HANDOFF':
        return <Wrench className="h-4 w-4" />
      case 'FULL_PIPELINE':
        return <Play className="h-4 w-4" />
      default:
        return <Play className="h-4 w-4" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'success'
      case 'FAILED':
        return 'error'
      case 'RUNNING':
        return 'info'
      case 'CANCELLED':
        return 'warning'
      default:
        return 'secondary'
    }
  }

  const getStatusLabel = (status: string) => {
    return RUN_STATUSES[status as keyof typeof RUN_STATUSES]?.label || status
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Audit Log</CardTitle>
          <CardDescription>
            History of all agent runs with execution details
          </CardDescription>
        </CardHeader>
      </Card>

      <Accordion type="multiple" className="space-y-2">
        {runs.map((run) => (
          <AccordionItem
            key={run.id}
            value={run.id}
            className="border rounded-lg px-4"
          >
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3 text-left w-full">
                {getAgentIcon(run.agentType)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      {run.agentType.toLowerCase().replace('_', ' ')} agent
                    </span>
                    <Badge variant={getStatusVariant(run.status) as "default" | "secondary" | "destructive" | "outline"}>
                      {getStatusLabel(run.status)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(run.createdAt)}
                  </p>
                </div>
                {run.durationMs && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {formatDuration(run.durationMs)}
                  </div>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4 text-sm">
                {/* Timing */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground">Started:</span>
                    <span className="ml-2">
                      {run.startedAt ? formatDate(run.startedAt) : 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Completed:</span>
                    <span className="ml-2">
                      {run.completedAt ? formatDate(run.completedAt) : 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Token Usage */}
                {run.totalTokens && (
                  <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                    <Coins className="h-4 w-4 text-muted-foreground" />
                    <div className="grid grid-cols-3 gap-4 flex-1">
                      <div>
                        <span className="text-muted-foreground">Input:</span>
                        <span className="ml-2 font-mono">{run.inputTokens?.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Output:</span>
                        <span className="ml-2 font-mono">{run.outputTokens?.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total:</span>
                        <span className="ml-2 font-mono font-medium">{run.totalTokens?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Model */}
                {run.modelName && (
                  <div>
                    <span className="text-muted-foreground">Model:</span>
                    <Badge variant="outline" className="ml-2">
                      {run.modelName}
                    </Badge>
                  </div>
                )}

                {/* Error */}
                {run.errorMessage && (
                  <div className="p-3 bg-destructive/10 rounded-lg">
                    <span className="text-destructive font-medium">Error:</span>
                    <p className="mt-1 text-muted-foreground">{run.errorMessage}</p>
                    {run.errorStack && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-xs text-muted-foreground">
                          Stack trace
                        </summary>
                        <pre className="mt-2 text-xs overflow-x-auto p-2 bg-muted rounded">
                          {run.errorStack}
                        </pre>
                      </details>
                    )}
                  </div>
                )}

                {/* Output Summary */}
                {run.output && (
                  <div>
                    <span className="text-muted-foreground">Output Summary:</span>
                    <pre className="mt-2 text-xs overflow-x-auto p-2 bg-muted rounded">
                      {JSON.stringify(run.output, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Retry Info */}
                {run.retryCount > 0 && (
                  <div>
                    <span className="text-muted-foreground">Retries:</span>
                    <span className="ml-2">{run.retryCount}</span>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

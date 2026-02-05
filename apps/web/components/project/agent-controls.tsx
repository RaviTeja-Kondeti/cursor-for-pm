'use client'

import { useState } from 'react'
import {
  runInsightAgent,
  runDecisionAgent,
  runSpecAgent,
  runHandoffAgent,
  runFullPipeline,
} from '@/actions/agents'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Lightbulb,
  Target,
  FileCode,
  Wrench,
  Play,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

interface AgentControlsProps {
  projectId: string
  hasFiles: boolean
  hasInsights: boolean
  hasDecision: boolean
  hasSpec: boolean
}

type AgentStatus = 'idle' | 'running' | 'success' | 'error'

export function AgentControls({
  projectId,
  hasFiles,
  hasInsights,
  hasDecision,
  hasSpec,
}: AgentControlsProps) {
  const [status, setStatus] = useState<Record<string, AgentStatus>>({
    insights: 'idle',
    decision: 'idle',
    spec: 'idle',
    handoff: 'idle',
    pipeline: 'idle',
  })
  const [error, setError] = useState<string | null>(null)

  const isAnyRunning = Object.values(status).some(s => s === 'running')

  async function handleRunAgent(
    agent: 'insights' | 'decision' | 'spec' | 'handoff' | 'pipeline'
  ) {
    setStatus(s => ({ ...s, [agent]: 'running' }))
    setError(null)

    let result
    switch (agent) {
      case 'insights':
        result = await runInsightAgent(projectId)
        break
      case 'decision':
        result = await runDecisionAgent(projectId)
        break
      case 'spec':
        result = await runSpecAgent(projectId)
        break
      case 'handoff':
        result = await runHandoffAgent(projectId)
        break
      case 'pipeline':
        result = await runFullPipeline(projectId)
        break
    }

    if (result.success) {
      setStatus(s => ({ ...s, [agent]: 'success' }))
      // Reset after 3 seconds
      setTimeout(() => {
        setStatus(s => ({ ...s, [agent]: 'idle' }))
      }, 3000)
    } else {
      setStatus(s => ({ ...s, [agent]: 'error' }))
      setError(result.error || 'Unknown error')
    }
  }

  const getIcon = (agentStatus: AgentStatus, Icon: React.ComponentType<{ className?: string }>) => {
    switch (agentStatus) {
      case 'running':
        return <Spinner size="sm" />
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Icon className="h-4 w-4" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Agent Controls</CardTitle>
        <CardDescription>
          Run agents to analyze your data and generate outputs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Individual Agent Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            onClick={() => handleRunAgent('insights')}
            disabled={!hasFiles || isAnyRunning}
            className="justify-start"
          >
            {getIcon(status.insights, Lightbulb)}
            <span className="ml-2">Insights</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => handleRunAgent('decision')}
            disabled={!hasInsights || isAnyRunning}
            className="justify-start"
          >
            {getIcon(status.decision, Target)}
            <span className="ml-2">Decision</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => handleRunAgent('spec')}
            disabled={!hasDecision || isAnyRunning}
            className="justify-start"
          >
            {getIcon(status.spec, FileCode)}
            <span className="ml-2">Spec</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => handleRunAgent('handoff')}
            disabled={!hasSpec || isAnyRunning}
            className="justify-start"
          >
            {getIcon(status.handoff, Wrench)}
            <span className="ml-2">Handoff</span>
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">or</span>
          </div>
        </div>

        {/* Run All Button */}
        <Button
          className="w-full"
          onClick={() => handleRunAgent('pipeline')}
          disabled={!hasFiles || isAnyRunning}
        >
          {status.pipeline === 'running' ? (
            <>
              <Spinner size="sm" className="mr-2" />
              Running Pipeline...
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Run Full Pipeline
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Pipeline runs all agents sequentially: Insights → Decision → Spec → Handoff
        </p>
      </CardContent>
    </Card>
  )
}

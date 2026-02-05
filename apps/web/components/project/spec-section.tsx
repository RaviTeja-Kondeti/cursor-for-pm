'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Copy, Check, FileText } from 'lucide-react'
import type { Spec } from '@cursor-pm/db'

interface SpecSectionProps {
  spec: Spec | null
}

export function SpecSection({ spec }: SpecSectionProps) {
  const [copied, setCopied] = useState(false)

  if (!spec) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No spec generated yet. Make a decision first, then run the Spec Agent.
        </CardContent>
      </Card>
    )
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(spec.fullMarkdown)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sections = [
    { key: 'problem', label: 'Problem', content: spec.problem },
    { key: 'users', label: 'Users', content: spec.users },
    { key: 'goals', label: 'Goals', content: spec.goals },
    { key: 'nonGoals', label: 'Non-Goals', content: spec.nonGoals },
    { key: 'userStories', label: 'User Stories', content: spec.userStories },
    { key: 'uxFlow', label: 'UX Flow', content: spec.uxFlow },
    { key: 'requirements', label: 'Requirements', content: spec.requirements },
    { key: 'dataModel', label: 'Data Model', content: spec.dataModel },
    { key: 'edgeCases', label: 'Edge Cases', content: spec.edgeCases },
    { key: 'acceptanceCriteria', label: 'Acceptance Criteria', content: spec.acceptanceCriteria },
    { key: 'openQuestions', label: 'Open Questions', content: spec.openQuestions },
  ]

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {spec.title}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline">v{spec.version}</Badge>
              <Badge variant="secondary">{spec.status.toLowerCase()}</Badge>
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

      <Tabs defaultValue="full" className="space-y-4">
        <TabsList>
          <TabsTrigger value="full">Full Spec</TabsTrigger>
          <TabsTrigger value="sections">By Section</TabsTrigger>
        </TabsList>

        <TabsContent value="full">
          <Card>
            <CardContent className="pt-6">
              <ScrollArea className="h-[600px] pr-4">
                <article className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{spec.fullMarkdown}</ReactMarkdown>
                </article>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sections">
          <div className="space-y-4">
            {sections.map((section) => (
              <Card key={section.key}>
                <CardHeader className="py-3">
                  <CardTitle className="text-base">{section.label}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <article className="prose prose-sm max-w-none dark:prose-invert">
                    <ReactMarkdown>{section.content}</ReactMarkdown>
                  </article>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

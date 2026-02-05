'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { INSIGHT_CATEGORIES, SEVERITY_LEVELS, FREQUENCY_LEVELS } from '@cursor-pm/core/constants'
import type { Insight, Citation } from '@cursor-pm/db'

interface InsightsSectionProps {
  insights: (Insight & { citations: Citation[] })[]
}

export function InsightsSection({ insights }: InsightsSectionProps) {
  if (insights.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No insights generated yet. Upload a transcript and run the Insight Agent.
        </CardContent>
      </Card>
    )
  }

  const getCategoryLabel = (category: string) => {
    return INSIGHT_CATEGORIES.find(c => c.value === category)?.label || category
  }

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'destructive'
      case 'HIGH':
        return 'warning'
      case 'MEDIUM':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const getFrequencyLabel = (frequency: string) => {
    return FREQUENCY_LEVELS.find(f => f.value === frequency)?.label || frequency
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {insights.length} Insight{insights.length !== 1 ? 's' : ''} Extracted
        </h3>
      </div>

      <Accordion type="multiple" className="space-y-2">
        {insights.map((insight, index) => (
          <AccordionItem
            key={insight.id}
            value={insight.id}
            className="border rounded-lg px-4"
          >
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <span className="text-muted-foreground text-sm w-6">
                  #{index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{insight.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {getCategoryLabel(insight.category)}
                    </Badge>
                    <Badge
                      variant={getSeverityVariant(insight.severity) as "default" | "secondary" | "destructive" | "outline"}
                      className="text-xs"
                    >
                      {insight.severity.toLowerCase()}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {getFrequencyLabel(insight.frequency)}
                    </Badge>
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                {/* Description */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {insight.description}
                  </p>
                </div>

                {/* Confidence */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium">Confidence</h4>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(insight.confidence * 100)}%
                    </span>
                  </div>
                  <Progress value={insight.confidence * 100} className="h-2" />
                </div>

                {/* Citations */}
                {insight.citations.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Evidence ({insight.citations.length} citation{insight.citations.length !== 1 ? 's' : ''})
                    </h4>
                    <div className="space-y-2">
                      {insight.citations.map((citation) => (
                        <div
                          key={citation.id}
                          className="bg-muted p-3 rounded-lg text-sm"
                        >
                          <p className="italic">&ldquo;{citation.quote}&rdquo;</p>
                          {citation.context && (
                            <p className="text-xs text-muted-foreground mt-2">
                              Context: {citation.context}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            Source: Chunk {citation.chunkId.slice(-8)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* User Quotes */}
                {insight.userQuotes && (insight.userQuotes as string[]).length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">Related Quotes</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {(insight.userQuotes as string[]).map((quote, i) => (
                        <li key={i}>{quote}</li>
                      ))}
                    </ul>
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

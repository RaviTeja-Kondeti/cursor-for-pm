'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { CheckCircle, XCircle, AlertTriangle, Lightbulb } from 'lucide-react'
import type { Decision } from '@cursor-pm/db'

interface DecisionSectionProps {
  decision: Decision | null
}

export function DecisionSection({ decision }: DecisionSectionProps) {
  if (!decision) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No decision generated yet. Generate insights first, then run the Decision Agent.
        </CardContent>
      </Card>
    )
  }

  const assumptions = decision.assumptions as string[]
  const risks = decision.risks as string[]
  const alternatives = decision.alternatives as Array<{
    title: string
    summary: string
    whyNotChosen: string
    strengthsOverRecommendation?: string[]
  }>
  const evidenceSummary = decision.evidenceSummary as string[]

  return (
    <div className="space-y-6">
      {/* Main Recommendation Card */}
      <Card className="border-primary/50">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl">{decision.title}</CardTitle>
              <CardDescription className="mt-1">
                Recommended Feature
              </CardDescription>
            </div>
            <Badge variant="default" className="text-sm">
              {decision.status.toLowerCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary */}
          <div>
            <p className="text-muted-foreground">{decision.summary}</p>
          </div>

          {/* Confidence */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium">Confidence Score</h4>
              <span className="text-sm font-bold">
                {Math.round(decision.confidence * 100)}%
              </span>
            </div>
            <Progress value={decision.confidence * 100} className="h-3" />
          </div>

          <Separator />

          {/* Rationale */}
          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Rationale
            </h4>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {decision.rationale}
            </p>
          </div>

          {/* Evidence Summary */}
          {evidenceSummary.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Supporting Evidence
              </h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {evidenceSummary.map((evidence, i) => (
                  <li key={i}>{evidence}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Assumptions */}
          {assumptions.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                Key Assumptions
              </h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {assumptions.map((assumption, i) => (
                  <li key={i}>{assumption}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Risks */}
          {risks.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                Identified Risks
              </h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {risks.map((risk, i) => (
                  <li key={i}>{risk}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Alternatives Considered */}
      {alternatives.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <XCircle className="h-5 w-5 text-muted-foreground" />
              Alternatives Considered
            </CardTitle>
            <CardDescription>
              Other options that were evaluated but not selected
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple">
              {alternatives.map((alt, index) => (
                <AccordionItem key={index} value={`alt-${index}`}>
                  <AccordionTrigger className="hover:no-underline">
                    <span className="text-left font-medium">{alt.title}</span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {alt.summary}
                    </p>
                    <div>
                      <h5 className="text-sm font-medium mb-1">Why Not Chosen:</h5>
                      <p className="text-sm text-muted-foreground">
                        {alt.whyNotChosen}
                      </p>
                    </div>
                    {alt.strengthsOverRecommendation && alt.strengthsOverRecommendation.length > 0 && (
                      <div>
                        <h5 className="text-sm font-medium mb-1">Strengths:</h5>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          {alt.strengthsOverRecommendation.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

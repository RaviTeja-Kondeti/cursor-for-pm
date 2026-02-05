import { z } from 'zod'

// ============================================
// SHARED SCHEMAS
// ============================================

export const citationSchema = z.object({
  chunkId: z.string(),
  quote: z.string(),
  context: z.string().optional(),
})

export type Citation = z.infer<typeof citationSchema>

// ============================================
// INSIGHT AGENT SCHEMAS
// ============================================

export const insightCategorySchema = z.enum([
  'PAIN_POINT',
  'FEATURE_REQUEST',
  'USABILITY_ISSUE',
  'WORKFLOW_FRICTION',
  'INTEGRATION_NEED',
  'PERFORMANCE_CONCERN',
  'SECURITY_CONCERN',
  'PRICING_FEEDBACK',
  'COMPETITIVE_INSIGHT',
  'OTHER',
])

export const severitySchema = z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])

export const frequencySchema = z.enum(['VERY_COMMON', 'COMMON', 'OCCASIONAL', 'RARE'])

export const extractedInsightSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: insightCategorySchema,
  severity: severitySchema,
  frequency: frequencySchema,
  confidence: z.number().min(0).max(1),
  citations: z.array(citationSchema).min(1),
  patterns: z.array(z.string()).optional(),
})

export const insightAgentOutputSchema = z.object({
  insights: z.array(extractedInsightSchema),
  summary: z.string(),
  totalChunksAnalyzed: z.number(),
  insufficientData: z.boolean(),
  insufficientDataReason: z.string().nullable().optional(),
})

export type InsightAgentOutput = z.infer<typeof insightAgentOutputSchema>

// ============================================
// DECISION AGENT SCHEMAS
// ============================================

export const alternativeSchema = z.object({
  title: z.string().min(1),
  summary: z.string(),
  whyNotChosen: z.string(),
  strengthsOverRecommendation: z.array(z.string()).optional(),
})

export const recommendationSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  rationale: z.string().min(1),
  confidence: z.number().min(0).max(1),
  assumptions: z.array(z.string()),
  risks: z.array(z.string()),
  evidenceSummary: z.array(z.string()),
  citations: z.array(citationSchema),
})

export const decisionAgentOutputSchema = z.object({
  recommendation: recommendationSchema,
  alternatives: z.array(alternativeSchema),
  insufficientData: z.boolean(),
  insufficientDataReason: z.string().nullable().optional(),
})

export type DecisionAgentOutput = z.infer<typeof decisionAgentOutputSchema>

// ============================================
// SPEC AGENT SCHEMAS
// ============================================

export const specSectionsSchema = z.object({
  problem: z.string().min(1),
  users: z.string().min(1),
  goals: z.string().min(1),
  nonGoals: z.string().min(1),
  userStories: z.string().min(1),
  uxFlow: z.string().min(1),
  requirements: z.string().min(1),
  dataModel: z.string().min(1),
  edgeCases: z.string().min(1),
  acceptanceCriteria: z.string().min(1),
  openQuestions: z.string().min(1),
})

export const specAgentOutputSchema = z.object({
  title: z.string().min(1),
  version: z.string().default('1.0'),
  sections: specSectionsSchema,
  fullMarkdown: z.string().min(1),
  insufficientData: z.boolean(),
  insufficientDataReason: z.string().nullable().optional(),
})

export type SpecAgentOutput = z.infer<typeof specAgentOutputSchema>

// ============================================
// HANDOFF AGENT SCHEMAS
// ============================================

export const taskTypeSchema = z.enum([
  'frontend',
  'backend',
  'database',
  'infrastructure',
  'testing',
  'documentation',
])

export const taskPrioritySchema = z.enum(['critical', 'high', 'medium', 'low'])

export const effortEstimateSchema = z.enum(['XS', 'S', 'M', 'L', 'XL'])

export const engineeringTaskSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  type: taskTypeSchema,
  priority: taskPrioritySchema,
  estimatedEffort: effortEstimateSchema,
  dependencies: z.array(z.string()),
  acceptanceCriteria: z.array(z.string()).min(1),
})

export const handoffAgentOutputSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  tasks: z.array(engineeringTaskSchema).min(1),
  apiNotes: z.string(),
  dataModelNotes: z.string(),
  testPlan: z.string(),
  rolloutPlan: z.string(),
  fullMarkdown: z.string().min(1),
  estimatedTotalEffort: z.string(),
  insufficientData: z.boolean(),
  insufficientDataReason: z.string().nullable().optional(),
})

export type HandoffAgentOutput = z.infer<typeof handoffAgentOutputSchema>

// ============================================
// UTILITY FUNCTIONS
// ============================================

export function validateInsightOutput(data: unknown): InsightAgentOutput {
  return insightAgentOutputSchema.parse(data)
}

export function validateDecisionOutput(data: unknown): DecisionAgentOutput {
  return decisionAgentOutputSchema.parse(data)
}

export function validateSpecOutput(data: unknown): SpecAgentOutput {
  return specAgentOutputSchema.parse(data)
}

export function validateHandoffOutput(data: unknown): HandoffAgentOutput {
  return handoffAgentOutputSchema.parse(data)
}

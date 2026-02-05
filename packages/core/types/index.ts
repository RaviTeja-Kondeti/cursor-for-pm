// ============================================
// AGENT INPUT/OUTPUT TYPES
// ============================================

export interface ChunkReference {
  chunkId: string
  quote: string
  context?: string
  sourceFile?: string
  chunkIndex?: number
}

export interface ExtractedInsight {
  title: string
  description: string
  category: InsightCategory
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  frequency: 'VERY_COMMON' | 'COMMON' | 'OCCASIONAL' | 'RARE'
  confidence: number
  citations: ChunkReference[]
  patterns?: string[]
}

export type InsightCategory =
  | 'PAIN_POINT'
  | 'FEATURE_REQUEST'
  | 'USABILITY_ISSUE'
  | 'WORKFLOW_FRICTION'
  | 'INTEGRATION_NEED'
  | 'PERFORMANCE_CONCERN'
  | 'SECURITY_CONCERN'
  | 'PRICING_FEEDBACK'
  | 'COMPETITIVE_INSIGHT'
  | 'OTHER'

export interface InsightAgentInput {
  projectId: string
  chunks: Array<{
    id: string
    content: string
    sourceFile: string
    chunkIndex: number
  }>
}

export interface InsightAgentOutput {
  insights: ExtractedInsight[]
  summary: string
  totalChunksAnalyzed: number
  insufficientData: boolean
  insufficientDataReason?: string
}

// ============================================
// DECISION AGENT TYPES
// ============================================

export interface Alternative {
  title: string
  summary: string
  whyNotChosen: string
  strengthsOverRecommendation?: string[]
}

export interface DecisionAgentInput {
  projectId: string
  insights: Array<{
    id: string
    title: string
    description: string
    category: string
    severity: string
    frequency: string
    confidence: number
    citations: ChunkReference[]
  }>
}

export interface DecisionAgentOutput {
  recommendation: {
    title: string
    summary: string
    rationale: string
    confidence: number
    assumptions: string[]
    risks: string[]
    evidenceSummary: string[]
    citations: ChunkReference[]
  }
  alternatives: Alternative[]
  insufficientData: boolean
  insufficientDataReason?: string
}

// ============================================
// SPEC AGENT TYPES
// ============================================

export interface SpecAgentInput {
  projectId: string
  decision: {
    id: string
    title: string
    summary: string
    rationale: string
    assumptions: string[]
    risks: string[]
  }
  insights: Array<{
    id: string
    title: string
    description: string
    category: string
  }>
}

export interface SpecAgentOutput {
  title: string
  version: string
  sections: {
    problem: string
    users: string
    goals: string
    nonGoals: string
    userStories: string
    uxFlow: string
    requirements: string
    dataModel: string
    edgeCases: string
    acceptanceCriteria: string
    openQuestions: string
  }
  fullMarkdown: string
  insufficientData: boolean
  insufficientDataReason?: string
}

// ============================================
// HANDOFF AGENT TYPES
// ============================================

export interface EngineeringTask {
  id: string
  title: string
  description: string
  type: 'frontend' | 'backend' | 'database' | 'infrastructure' | 'testing' | 'documentation'
  priority: 'critical' | 'high' | 'medium' | 'low'
  estimatedEffort: 'XS' | 'S' | 'M' | 'L' | 'XL'
  dependencies: string[] // IDs of tasks this depends on
  acceptanceCriteria: string[]
}

export interface HandoffAgentInput {
  projectId: string
  spec: {
    id: string
    title: string
    problem: string
    users: string
    goals: string
    requirements: string
    dataModel: string
    edgeCases: string
    acceptanceCriteria: string
  }
  decision: {
    id: string
    title: string
    summary: string
  }
}

export interface HandoffAgentOutput {
  title: string
  summary: string
  tasks: EngineeringTask[]
  apiNotes: string
  dataModelNotes: string
  testPlan: string
  rolloutPlan: string
  fullMarkdown: string
  estimatedTotalEffort: string
  insufficientData: boolean
  insufficientDataReason?: string
}

// ============================================
// RUN TRACKING TYPES
// ============================================

export interface RunResult<T> {
  success: boolean
  data?: T
  error?: string
  tokenUsage?: {
    input: number
    output: number
    total: number
  }
  modelName?: string
  durationMs?: number
}

export type AgentType = 'INSIGHT' | 'DECISION' | 'SPEC' | 'HANDOFF' | 'FULL_PIPELINE'

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

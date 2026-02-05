// ============================================
// AGENT CONFIGURATION
// ============================================

export const AGENT_CONFIG = {
  model: 'claude-sonnet-4-20250514',
  maxTokens: 4096,
  temperature: 0.3, // Lower for more deterministic outputs
  maxRetries: 3,
  retryDelayMs: 1000,
} as const

// ============================================
// CHUNKING CONFIGURATION
// ============================================

export const CHUNKING_CONFIG = {
  maxChunkSize: 2000, // Characters per chunk
  overlapSize: 200,   // Overlap between chunks for context
  minChunkSize: 100,  // Minimum chunk size to keep
} as const

// ============================================
// FILE UPLOAD CONFIGURATION
// ============================================

export const UPLOAD_CONFIG = {
  maxFileSizeMB: 10,
  allowedMimeTypes: [
    'text/plain',
    'text/markdown',
    'application/octet-stream', // Some systems send .md as this
  ],
  allowedExtensions: ['.txt', '.md'],
} as const

// ============================================
// INSIGHT CATEGORIES
// ============================================

export const INSIGHT_CATEGORIES = [
  { value: 'PAIN_POINT', label: 'Pain Point', color: 'red' },
  { value: 'FEATURE_REQUEST', label: 'Feature Request', color: 'blue' },
  { value: 'USABILITY_ISSUE', label: 'Usability Issue', color: 'orange' },
  { value: 'WORKFLOW_FRICTION', label: 'Workflow Friction', color: 'yellow' },
  { value: 'INTEGRATION_NEED', label: 'Integration Need', color: 'purple' },
  { value: 'PERFORMANCE_CONCERN', label: 'Performance Concern', color: 'pink' },
  { value: 'SECURITY_CONCERN', label: 'Security Concern', color: 'red' },
  { value: 'PRICING_FEEDBACK', label: 'Pricing Feedback', color: 'green' },
  { value: 'COMPETITIVE_INSIGHT', label: 'Competitive Insight', color: 'indigo' },
  { value: 'OTHER', label: 'Other', color: 'gray' },
] as const

export const SEVERITY_LEVELS = [
  { value: 'CRITICAL', label: 'Critical', color: 'red' },
  { value: 'HIGH', label: 'High', color: 'orange' },
  { value: 'MEDIUM', label: 'Medium', color: 'yellow' },
  { value: 'LOW', label: 'Low', color: 'green' },
] as const

export const FREQUENCY_LEVELS = [
  { value: 'VERY_COMMON', label: 'Very Common', percentage: '70%+' },
  { value: 'COMMON', label: 'Common', percentage: '40-70%' },
  { value: 'OCCASIONAL', label: 'Occasional', percentage: '15-40%' },
  { value: 'RARE', label: 'Rare', percentage: '<15%' },
] as const

// ============================================
// RUN STATUSES
// ============================================

export const RUN_STATUSES = {
  PENDING: { label: 'Pending', color: 'gray' },
  RUNNING: { label: 'Running', color: 'blue' },
  COMPLETED: { label: 'Completed', color: 'green' },
  FAILED: { label: 'Failed', color: 'red' },
  CANCELLED: { label: 'Cancelled', color: 'yellow' },
} as const

// ============================================
// EFFORT ESTIMATES
// ============================================

export const EFFORT_ESTIMATES = {
  XS: { label: 'Extra Small', hours: '< 2 hours' },
  S: { label: 'Small', hours: '2-4 hours' },
  M: { label: 'Medium', hours: '1-2 days' },
  L: { label: 'Large', hours: '3-5 days' },
  XL: { label: 'Extra Large', hours: '1-2 weeks' },
} as const

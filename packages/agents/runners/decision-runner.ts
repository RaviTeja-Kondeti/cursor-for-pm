import { BaseAgentRunner, RunnerConfig, RunnerResult } from './base-runner'
import {
  DECISION_SYSTEM_PROMPT,
  buildDecisionUserPrompt,
} from '../prompts/decision-prompt'
import {
  DecisionAgentOutput,
  validateDecisionOutput,
} from '../schemas'

export interface DecisionRunnerInput {
  projectId: string
  insights: Array<{
    id: string
    title: string
    description: string
    category: string
    severity: string
    frequency: string
    confidence: number
    citations: Array<{
      chunkId: string
      quote: string
      context?: string
    }>
  }>
}

export class DecisionRunner extends BaseAgentRunner {
  constructor(config?: RunnerConfig) {
    super({
      ...config,
      maxTokens: config?.maxTokens ?? 4096,
    })
  }

  async run(input: DecisionRunnerInput): Promise<RunnerResult<DecisionAgentOutput>> {
    if (input.insights.length === 0) {
      return {
        success: false,
        error: 'No insights provided for decision making',
        tokenUsage: { input: 0, output: 0, total: 0 },
        modelName: this.config.model,
        durationMs: 0,
      }
    }

    const userPrompt = buildDecisionUserPrompt(input.insights)

    return this.runWithRetry<DecisionAgentOutput>(
      DECISION_SYSTEM_PROMPT,
      userPrompt,
      validateDecisionOutput
    )
  }
}

export const decisionRunner = new DecisionRunner()

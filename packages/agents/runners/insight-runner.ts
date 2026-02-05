import { BaseAgentRunner, RunnerConfig, RunnerResult } from './base-runner'
import {
  INSIGHT_SYSTEM_PROMPT,
  buildInsightUserPrompt,
} from '../prompts/insight-prompt'
import {
  InsightAgentOutput,
  validateInsightOutput,
} from '../schemas'

export interface InsightRunnerInput {
  projectId: string
  chunks: Array<{
    id: string
    content: string
    sourceFile: string
    chunkIndex: number
  }>
}

export class InsightRunner extends BaseAgentRunner {
  constructor(config?: RunnerConfig) {
    super({
      ...config,
      maxTokens: config?.maxTokens ?? 4096,
    })
  }

  async run(input: InsightRunnerInput): Promise<RunnerResult<InsightAgentOutput>> {
    if (input.chunks.length === 0) {
      return {
        success: false,
        error: 'No chunks provided for analysis',
        tokenUsage: { input: 0, output: 0, total: 0 },
        modelName: this.config.model,
        durationMs: 0,
      }
    }

    const userPrompt = buildInsightUserPrompt(input.chunks)

    return this.runWithRetry<InsightAgentOutput>(
      INSIGHT_SYSTEM_PROMPT,
      userPrompt,
      validateInsightOutput
    )
  }
}

export const insightRunner = new InsightRunner()

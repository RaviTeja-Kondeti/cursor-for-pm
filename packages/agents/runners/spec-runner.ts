import { BaseAgentRunner, RunnerConfig, RunnerResult } from './base-runner'
import {
  SPEC_SYSTEM_PROMPT,
  buildSpecUserPrompt,
} from '../prompts/spec-prompt'
import {
  SpecAgentOutput,
  validateSpecOutput,
} from '../schemas'

export interface SpecRunnerInput {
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

export class SpecRunner extends BaseAgentRunner {
  constructor(config?: RunnerConfig) {
    super({
      ...config,
      maxTokens: config?.maxTokens ?? 8192, // Specs can be long
    })
  }

  async run(input: SpecRunnerInput): Promise<RunnerResult<SpecAgentOutput>> {
    if (!input.decision) {
      return {
        success: false,
        error: 'No decision provided for spec generation',
        tokenUsage: { input: 0, output: 0, total: 0 },
        modelName: this.config.model,
        durationMs: 0,
      }
    }

    const userPrompt = buildSpecUserPrompt(input.decision, input.insights)

    return this.runWithRetry<SpecAgentOutput>(
      SPEC_SYSTEM_PROMPT,
      userPrompt,
      validateSpecOutput
    )
  }
}

export const specRunner = new SpecRunner()

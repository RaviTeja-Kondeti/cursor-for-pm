import { BaseAgentRunner, RunnerConfig, RunnerResult } from './base-runner'
import {
  HANDOFF_SYSTEM_PROMPT,
  buildHandoffUserPrompt,
} from '../prompts/handoff-prompt'
import {
  HandoffAgentOutput,
  validateHandoffOutput,
} from '../schemas'

export interface HandoffRunnerInput {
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

export class HandoffRunner extends BaseAgentRunner {
  constructor(config?: RunnerConfig) {
    super({
      ...config,
      maxTokens: config?.maxTokens ?? 8192, // Handoffs can be long
    })
  }

  async run(input: HandoffRunnerInput): Promise<RunnerResult<HandoffAgentOutput>> {
    if (!input.spec) {
      return {
        success: false,
        error: 'No spec provided for handoff generation',
        tokenUsage: { input: 0, output: 0, total: 0 },
        modelName: this.config.model,
        durationMs: 0,
      }
    }

    const userPrompt = buildHandoffUserPrompt(input.spec, input.decision)

    return this.runWithRetry<HandoffAgentOutput>(
      HANDOFF_SYSTEM_PROMPT,
      userPrompt,
      validateHandoffOutput
    )
  }
}

export const handoffRunner = new HandoffRunner()

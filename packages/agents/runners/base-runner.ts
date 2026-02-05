import Anthropic from '@anthropic-ai/sdk'
import { AGENT_CONFIG } from '@cursor-pm/core/constants'

export interface RunnerConfig {
  maxTokens?: number
  temperature?: number
  model?: string
  maxRetries?: number
  retryDelayMs?: number
}

export interface RunnerResult<T> {
  success: boolean
  data?: T
  error?: string
  rawResponse?: string
  tokenUsage: {
    input: number
    output: number
    total: number
  }
  modelName: string
  durationMs: number
}

export class BaseAgentRunner {
  protected client: Anthropic
  protected config: Required<RunnerConfig>

  constructor(config?: RunnerConfig) {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    })

    this.config = {
      maxTokens: config?.maxTokens ?? AGENT_CONFIG.maxTokens,
      temperature: config?.temperature ?? AGENT_CONFIG.temperature,
      model: config?.model ?? AGENT_CONFIG.model,
      maxRetries: config?.maxRetries ?? AGENT_CONFIG.maxRetries,
      retryDelayMs: config?.retryDelayMs ?? AGENT_CONFIG.retryDelayMs,
    }
  }

  protected async runWithRetry<T>(
    systemPrompt: string,
    userPrompt: string,
    validator: (data: unknown) => T
  ): Promise<RunnerResult<T>> {
    const startTime = Date.now()
    let lastError: Error | null = null

    for (let attempt = 0; attempt < this.config.maxRetries; attempt++) {
      try {
        const response = await this.client.messages.create({
          model: this.config.model,
          max_tokens: this.config.maxTokens,
          temperature: this.config.temperature,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: userPrompt,
            },
          ],
        })

        const durationMs = Date.now() - startTime

        // Extract the text content
        const textContent = response.content.find(c => c.type === 'text')
        if (!textContent || textContent.type !== 'text') {
          throw new Error('No text content in response')
        }

        const rawResponse = textContent.text

        // Parse JSON from response
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/)
        if (!jsonMatch) {
          throw new Error('No JSON found in response')
        }

        const parsed = JSON.parse(jsonMatch[0])
        const validated = validator(parsed)

        return {
          success: true,
          data: validated,
          rawResponse,
          tokenUsage: {
            input: response.usage.input_tokens,
            output: response.usage.output_tokens,
            total: response.usage.input_tokens + response.usage.output_tokens,
          },
          modelName: this.config.model,
          durationMs,
        }
      } catch (error) {
        lastError = error as Error
        console.error(`Attempt ${attempt + 1} failed:`, error)

        // Check if error is retryable
        if (this.isRetryableError(error)) {
          await this.sleep(this.config.retryDelayMs * (attempt + 1))
          continue
        }

        // Non-retryable error, break immediately
        break
      }
    }

    const durationMs = Date.now() - startTime

    return {
      success: false,
      error: lastError?.message ?? 'Unknown error',
      tokenUsage: { input: 0, output: 0, total: 0 },
      modelName: this.config.model,
      durationMs,
    }
  }

  protected isRetryableError(error: unknown): boolean {
    if (error instanceof Anthropic.APIError) {
      // Retry on rate limits and server errors
      return error.status === 429 || error.status >= 500
    }
    return false
  }

  protected sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

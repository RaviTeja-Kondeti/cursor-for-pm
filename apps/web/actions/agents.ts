'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import {
  InsightRunner,
  DecisionRunner,
  SpecRunner,
  HandoffRunner,
} from '@cursor-pm/agents/runners'

// ============================================
// INSIGHT AGENT
// ============================================

export async function runInsightAgent(projectId: string) {
  // Create run record
  const run = await prisma.run.create({
    data: {
      projectId,
      agentType: 'INSIGHT',
      status: 'RUNNING',
      startedAt: new Date(),
    },
  })

  try {
    // Fetch all chunks for the project
    const chunks = await prisma.documentChunk.findMany({
      where: { projectId },
      include: {
        sourceFile: {
          select: { originalName: true },
        },
      },
      orderBy: [
        { sourceFileId: 'asc' },
        { chunkIndex: 'asc' },
      ],
    })

    if (chunks.length === 0) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          errorMessage: 'No document chunks found. Please upload a transcript first.',
        },
      })
      return { success: false, error: 'No documents to analyze' }
    }

    // Run the insight agent
    const runner = new InsightRunner()
    const result = await runner.run({
      projectId,
      chunks: chunks.map(c => ({
        id: c.id,
        content: c.content,
        sourceFile: c.sourceFile.originalName,
        chunkIndex: c.chunkIndex,
      })),
    })

    if (!result.success || !result.data) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          durationMs: result.durationMs,
          errorMessage: result.error || 'Unknown error',
          modelName: result.modelName,
          inputTokens: result.tokenUsage.input,
          outputTokens: result.tokenUsage.output,
          totalTokens: result.tokenUsage.total,
        },
      })
      return { success: false, error: result.error }
    }

    // Delete existing insights for this project
    await prisma.insight.deleteMany({
      where: { projectId },
    })

    // Store insights and citations
    for (const insight of result.data.insights) {
      const createdInsight = await prisma.insight.create({
        data: {
          projectId,
          runId: run.id,
          title: insight.title,
          description: insight.description,
          category: insight.category,
          severity: insight.severity,
          frequency: insight.frequency,
          confidence: insight.confidence,
          userQuotes: insight.citations.map(c => c.quote),
          patterns: insight.patterns || [],
        },
      })

      // Create citations
      for (const citation of insight.citations) {
        await prisma.citation.create({
          data: {
            chunkId: citation.chunkId,
            insightId: createdInsight.id,
            quote: citation.quote,
            context: citation.context,
          },
        })
      }
    }

    // Update run as completed
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        durationMs: result.durationMs,
        modelName: result.modelName,
        inputTokens: result.tokenUsage.input,
        outputTokens: result.tokenUsage.output,
        totalTokens: result.tokenUsage.total,
        output: {
          summary: result.data.summary,
          insightCount: result.data.insights.length,
          insufficientData: result.data.insufficientData,
        },
      },
    })

    revalidatePath(`/projects/${projectId}`)

    return {
      success: true,
      data: {
        insightsCreated: result.data.insights.length,
        summary: result.data.summary,
        tokenUsage: result.tokenUsage,
      },
    }
  } catch (error) {
    console.error('Insight agent error:', error)
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'FAILED',
        completedAt: new Date(),
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        errorStack: error instanceof Error ? error.stack : undefined,
      },
    })
    return { success: false, error: 'Agent execution failed' }
  }
}

// ============================================
// DECISION AGENT
// ============================================

export async function runDecisionAgent(projectId: string) {
  const run = await prisma.run.create({
    data: {
      projectId,
      agentType: 'DECISION',
      status: 'RUNNING',
      startedAt: new Date(),
    },
  })

  try {
    // Fetch insights
    const insights = await prisma.insight.findMany({
      where: { projectId },
      include: {
        citations: {
          include: {
            chunk: true,
          },
        },
      },
    })

    if (insights.length === 0) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          errorMessage: 'No insights found. Please generate insights first.',
        },
      })
      return { success: false, error: 'No insights to analyze' }
    }

    // Run the decision agent
    const runner = new DecisionRunner()
    const result = await runner.run({
      projectId,
      insights: insights.map(i => ({
        id: i.id,
        title: i.title,
        description: i.description,
        category: i.category,
        severity: i.severity,
        frequency: i.frequency,
        confidence: i.confidence,
        citations: i.citations.map(c => ({
          chunkId: c.chunkId,
          quote: c.quote,
          context: c.context || undefined,
        })),
      })),
    })

    if (!result.success || !result.data) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          durationMs: result.durationMs,
          errorMessage: result.error || 'Unknown error',
          modelName: result.modelName,
          inputTokens: result.tokenUsage.input,
          outputTokens: result.tokenUsage.output,
          totalTokens: result.tokenUsage.total,
        },
      })
      return { success: false, error: result.error }
    }

    // Store decision
    const decision = await prisma.decision.create({
      data: {
        projectId,
        runId: run.id,
        title: result.data.recommendation.title,
        summary: result.data.recommendation.summary,
        rationale: result.data.recommendation.rationale,
        confidence: result.data.recommendation.confidence,
        assumptions: result.data.recommendation.assumptions,
        risks: result.data.recommendation.risks,
        alternatives: result.data.alternatives,
        evidenceSummary: result.data.recommendation.evidenceSummary,
        status: 'PROPOSED',
      },
    })

    // Create citations for decision
    for (const citation of result.data.recommendation.citations) {
      await prisma.citation.create({
        data: {
          chunkId: citation.chunkId,
          decisionId: decision.id,
          quote: citation.quote,
          context: citation.context,
        },
      })
    }

    // Update run
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        durationMs: result.durationMs,
        modelName: result.modelName,
        inputTokens: result.tokenUsage.input,
        outputTokens: result.tokenUsage.output,
        totalTokens: result.tokenUsage.total,
        output: {
          decisionId: decision.id,
          confidence: result.data.recommendation.confidence,
          alternativesCount: result.data.alternatives.length,
        },
      },
    })

    revalidatePath(`/projects/${projectId}`)

    return {
      success: true,
      data: {
        decision,
        tokenUsage: result.tokenUsage,
      },
    }
  } catch (error) {
    console.error('Decision agent error:', error)
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'FAILED',
        completedAt: new Date(),
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        errorStack: error instanceof Error ? error.stack : undefined,
      },
    })
    return { success: false, error: 'Agent execution failed' }
  }
}

// ============================================
// SPEC AGENT
// ============================================

export async function runSpecAgent(projectId: string) {
  const run = await prisma.run.create({
    data: {
      projectId,
      agentType: 'SPEC',
      status: 'RUNNING',
      startedAt: new Date(),
    },
  })

  try {
    // Fetch latest decision
    const decision = await prisma.decision.findFirst({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    })

    if (!decision) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          errorMessage: 'No decision found. Please make a decision first.',
        },
      })
      return { success: false, error: 'No decision to spec' }
    }

    // Fetch insights
    const insights = await prisma.insight.findMany({
      where: { projectId },
    })

    // Run the spec agent
    const runner = new SpecRunner()
    const result = await runner.run({
      projectId,
      decision: {
        id: decision.id,
        title: decision.title,
        summary: decision.summary,
        rationale: decision.rationale,
        assumptions: decision.assumptions as string[],
        risks: decision.risks as string[],
      },
      insights: insights.map(i => ({
        id: i.id,
        title: i.title,
        description: i.description,
        category: i.category,
      })),
    })

    if (!result.success || !result.data) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          durationMs: result.durationMs,
          errorMessage: result.error || 'Unknown error',
          modelName: result.modelName,
          inputTokens: result.tokenUsage.input,
          outputTokens: result.tokenUsage.output,
          totalTokens: result.tokenUsage.total,
        },
      })
      return { success: false, error: result.error }
    }

    // Store spec
    const spec = await prisma.spec.create({
      data: {
        projectId,
        decisionId: decision.id,
        runId: run.id,
        title: result.data.title,
        version: result.data.version,
        problem: result.data.sections.problem,
        users: result.data.sections.users,
        goals: result.data.sections.goals,
        nonGoals: result.data.sections.nonGoals,
        userStories: result.data.sections.userStories,
        uxFlow: result.data.sections.uxFlow,
        requirements: result.data.sections.requirements,
        dataModel: result.data.sections.dataModel,
        edgeCases: result.data.sections.edgeCases,
        acceptanceCriteria: result.data.sections.acceptanceCriteria,
        openQuestions: result.data.sections.openQuestions,
        fullMarkdown: result.data.fullMarkdown,
        status: 'DRAFT',
      },
    })

    // Update run
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        durationMs: result.durationMs,
        modelName: result.modelName,
        inputTokens: result.tokenUsage.input,
        outputTokens: result.tokenUsage.output,
        totalTokens: result.tokenUsage.total,
        output: {
          specId: spec.id,
          version: spec.version,
        },
      },
    })

    revalidatePath(`/projects/${projectId}`)

    return {
      success: true,
      data: {
        spec,
        tokenUsage: result.tokenUsage,
      },
    }
  } catch (error) {
    console.error('Spec agent error:', error)
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'FAILED',
        completedAt: new Date(),
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        errorStack: error instanceof Error ? error.stack : undefined,
      },
    })
    return { success: false, error: 'Agent execution failed' }
  }
}

// ============================================
// HANDOFF AGENT
// ============================================

export async function runHandoffAgent(projectId: string) {
  const run = await prisma.run.create({
    data: {
      projectId,
      agentType: 'HANDOFF',
      status: 'RUNNING',
      startedAt: new Date(),
    },
  })

  try {
    // Fetch latest spec and decision
    const spec = await prisma.spec.findFirst({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: {
        decision: true,
      },
    })

    if (!spec) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          errorMessage: 'No spec found. Please generate a spec first.',
        },
      })
      return { success: false, error: 'No spec for handoff' }
    }

    // Run the handoff agent
    const runner = new HandoffRunner()
    const result = await runner.run({
      projectId,
      spec: {
        id: spec.id,
        title: spec.title,
        problem: spec.problem,
        users: spec.users,
        goals: spec.goals,
        requirements: spec.requirements,
        dataModel: spec.dataModel,
        edgeCases: spec.edgeCases,
        acceptanceCriteria: spec.acceptanceCriteria,
      },
      decision: {
        id: spec.decision?.id || '',
        title: spec.decision?.title || spec.title,
        summary: spec.decision?.summary || '',
      },
    })

    if (!result.success || !result.data) {
      await prisma.run.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          durationMs: result.durationMs,
          errorMessage: result.error || 'Unknown error',
          modelName: result.modelName,
          inputTokens: result.tokenUsage.input,
          outputTokens: result.tokenUsage.output,
          totalTokens: result.tokenUsage.total,
        },
      })
      return { success: false, error: result.error }
    }

    // Store handoff
    const handoff = await prisma.handoff.create({
      data: {
        projectId,
        specId: spec.id,
        runId: run.id,
        title: result.data.title,
        summary: result.data.summary,
        tasks: result.data.tasks,
        apiNotes: result.data.apiNotes,
        dataModelNotes: result.data.dataModelNotes,
        testPlan: result.data.testPlan,
        rolloutPlan: result.data.rolloutPlan,
        fullMarkdown: result.data.fullMarkdown,
        estimatedEffort: result.data.estimatedTotalEffort,
        priority: 'MEDIUM',
      },
    })

    // Update run
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        durationMs: result.durationMs,
        modelName: result.modelName,
        inputTokens: result.tokenUsage.input,
        outputTokens: result.tokenUsage.output,
        totalTokens: result.tokenUsage.total,
        output: {
          handoffId: handoff.id,
          taskCount: result.data.tasks.length,
          estimatedEffort: result.data.estimatedTotalEffort,
        },
      },
    })

    revalidatePath(`/projects/${projectId}`)

    return {
      success: true,
      data: {
        handoff,
        tokenUsage: result.tokenUsage,
      },
    }
  } catch (error) {
    console.error('Handoff agent error:', error)
    await prisma.run.update({
      where: { id: run.id },
      data: {
        status: 'FAILED',
        completedAt: new Date(),
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        errorStack: error instanceof Error ? error.stack : undefined,
      },
    })
    return { success: false, error: 'Agent execution failed' }
  }
}

// ============================================
// RUN ALL AGENTS
// ============================================

export async function runFullPipeline(projectId: string) {
  const results = {
    insights: null as Awaited<ReturnType<typeof runInsightAgent>> | null,
    decision: null as Awaited<ReturnType<typeof runDecisionAgent>> | null,
    spec: null as Awaited<ReturnType<typeof runSpecAgent>> | null,
    handoff: null as Awaited<ReturnType<typeof runHandoffAgent>> | null,
  }

  // Run insights
  results.insights = await runInsightAgent(projectId)
  if (!results.insights.success) {
    return { success: false, error: `Insight generation failed: ${results.insights.error}`, results }
  }

  // Run decision
  results.decision = await runDecisionAgent(projectId)
  if (!results.decision.success) {
    return { success: false, error: `Decision generation failed: ${results.decision.error}`, results }
  }

  // Run spec
  results.spec = await runSpecAgent(projectId)
  if (!results.spec.success) {
    return { success: false, error: `Spec generation failed: ${results.spec.error}`, results }
  }

  // Run handoff
  results.handoff = await runHandoffAgent(projectId)
  if (!results.handoff.success) {
    return { success: false, error: `Handoff generation failed: ${results.handoff.error}`, results }
  }

  return { success: true, results }
}

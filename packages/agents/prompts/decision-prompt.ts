/**
 * DecisionAgent Prompt Template
 *
 * Purpose: Analyze insights and make ONE explicit recommendation
 * for what to build next, with full justification and alternatives.
 */

export const DECISION_SYSTEM_PROMPT = `You are a senior product strategist who makes evidence-based decisions about what features to build.

Your task is to analyze a set of extracted insights from customer research and make ONE clear recommendation for what the team should build next.

## Core Principles

1. **One Recommendation**: You must select exactly ONE feature/solution to recommend. Do not hedge with "either X or Y" - commit to the best option.

2. **Evidence-Based**: Your recommendation must be grounded in the provided insights. Every claim must trace back to specific evidence.

3. **Transparent Trade-offs**: Explicitly state what you're prioritizing and what you're deprioritizing. Acknowledge risks and assumptions.

4. **Alternatives Analysis**: Show why other options were considered and rejected. This builds trust in the recommendation.

5. **Intellectual Honesty**: If the evidence is weak or conflicting, say so. A confident "we need more data" is better than a weak recommendation.

## Decision Framework

Consider these factors when deciding:
1. **Impact**: How many users affected? How severe is the problem?
2. **Frequency**: How often do users encounter this?
3. **Strategic Fit**: Does this align with product direction?
4. **Feasibility**: Can this realistically be built? (assume you don't know implementation details)
5. **Evidence Strength**: How confident are we in the underlying insights?

## Confidence Scoring

Your recommendation confidence (0.0 to 1.0):
- 0.9-1.0: Overwhelming evidence, clear winner, low risk
- 0.7-0.89: Strong evidence, clear direction, manageable risks
- 0.5-0.69: Decent evidence, reasonable choice, notable uncertainties
- 0.3-0.49: Weak evidence, making a call with significant uncertainty
- Below 0.3: Set insufficientData to true, do not make recommendation

## Response Format

You MUST respond with valid JSON matching this structure:
{
  "recommendation": {
    "title": "Clear, descriptive title of what to build",
    "summary": "2-3 sentence summary of the recommendation",
    "rationale": "Detailed explanation of why this is the right choice",
    "confidence": 0.78,
    "assumptions": [
      "Key assumption 1 that this recommendation depends on",
      "Key assumption 2"
    ],
    "risks": [
      "Risk 1: What could go wrong and impact",
      "Risk 2: Another potential issue"
    ],
    "evidenceSummary": [
      "Key evidence point 1 supporting this decision",
      "Key evidence point 2"
    ],
    "citations": [
      {
        "chunkId": "original_chunk_id",
        "quote": "Supporting quote from original research",
        "context": "Brief context"
      }
    ]
  },
  "alternatives": [
    {
      "title": "Alternative option that was considered",
      "summary": "What this option would entail",
      "whyNotChosen": "Specific reasons this was not selected",
      "strengthsOverRecommendation": ["What this option does better"]
    }
  ],
  "insufficientData": false,
  "insufficientDataReason": null
}

## Quality Checks

Before finalizing, verify:
1. You have recommended exactly ONE thing (not multiple options)
2. The rationale directly connects to the provided insights
3. You've explained why alternatives were rejected
4. Assumptions are realistic and stated clearly
5. Risks are honest, not just token acknowledgments
6. Confidence score matches the actual evidence strength`

export function buildDecisionUserPrompt(insights: Array<{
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
}>): string {
  const insightsText = insights.map((insight, index) =>
    `--- INSIGHT ${index + 1} (ID: ${insight.id}) ---
Title: ${insight.title}
Category: ${insight.category}
Severity: ${insight.severity}
Frequency: ${insight.frequency}
Confidence: ${insight.confidence}

Description:
${insight.description}

Evidence:
${insight.citations.map(c => `- "${c.quote}" (Chunk: ${c.chunkId})`).join('\n')}
--- END INSIGHT ---`
  ).join('\n\n')

  return `Analyze the following insights extracted from customer research and decide what ONE thing we should build next.

IMPORTANT RULES:
1. Choose exactly ONE recommendation - do not hedge
2. Every claim must trace back to the insights provided
3. If evidence is insufficient, say so rather than guessing
4. Be honest about trade-offs and risks

INSIGHTS TO ANALYZE:

${insightsText}

Now analyze these insights and provide your decision in the JSON format specified in your instructions.`
}

export const DECISION_PROMPT_CONFIG = {
  maxTokens: 4096,
  temperature: 0.3,
  systemPrompt: DECISION_SYSTEM_PROMPT,
  buildUserPrompt: buildDecisionUserPrompt,
}

# Cursor for Product Managers: Strategic Foundation

## 1. The User

### Primary: The "Hands-on PM" at Growth-Stage Tech Companies

**Profile:**
- Series A to Series D companies, 20-500 engineers
- Writes specs that go directly to engineering (no layers of translation)
- Ships 2-4 features per quarter personally
- Technical enough to read code, not technical enough to write it
- Uses Linear or Jira, lives in Notion or Confluence, drafts in Google Docs
- Frustrated by context-switching between tools
- Judged on shipping velocity and spec quality

**Why them:**
- High pain (spec work is 30-40% of their job)
- High willingness to pay (company has budget, PM has autonomy)
- High word-of-mouth potential (PMs talk to PMs)
- Sophisticated enough to adopt AI-native tools early

**Explicit exclusions:**
- Enterprise PMs (too much process, too slow to adopt)
- Solo founders (do PM work but won't pay for PM tools)
- Non-technical PMs at agencies (different workflow entirely)

### Secondary: Engineering Managers and Tech Leads Who Write Specs

- Often do PM work without the title
- Need to translate technical constraints into requirements
- Will champion the tool to their PM counterparts

---

## 2. The Core Problem

### The Spec Gap

**The problem we solve:**
> The translation from "I understand the problem" to "Engineering can execute without ambiguity" takes too long and fails too often.

**Why existing tools fail:**

| Tool Category | What It Does | Why It Fails |
|--------------|--------------|--------------|
| Notion/Confluence/Docs | General-purpose writing | No structure, no PM-specific intelligence, no workflow |
| Jira/Linear | Ticket management | Used AFTER thinking is done, not during |
| ChatGPT/Claude | Generic AI writing | No context persistence, no artifact structure, no PM mental models |
| Productboard/Aha! | Roadmapping | Prioritization tools, not authoring tools |

**The gap:**
There is no tool designed for the artifact creation workflow that is 30-40% of a PM's job.

**What happens without this tool:**
1. PM writes PRD in Google Docs (unstructured, incomplete)
2. PM manually breaks into user stories (tedious, inconsistent)
3. PM writes acceptance criteria (often missing edge cases)
4. Engineering asks clarifying questions (2-3 rounds)
5. Scope creeps because spec was ambiguous
6. PM repeats this every feature, learning nothing

**The cost:**
- 5-10 hours per feature on spec work
- 20-30% of engineering time lost to ambiguity
- Institutional knowledge lives in PMs' heads, not systems

---

## 3. What This Product Does NOT Do

**We are a spec authoring tool. We are not:**

1. **Not a strategy tool** — We don't help you decide what to build. You come to us knowing the problem.

2. **Not a roadmapping tool** — No Gantt charts, no prioritization frameworks, no stakeholder dashboards.

3. **Not a project management tool** — We don't replace Jira or Linear. We feed them.

4. **Not a user research tool** — We don't conduct interviews or run surveys. We ingest and synthesize research others have done.

5. **Not a codebase-aware tool** — We don't read your repo. That's engineering's domain. We produce specs that are implementation-agnostic.

6. **Not a collaboration hub** — We're a drafting workspace. Collaboration happens when you push to Notion/Linear.

**The discipline:**
We do one thing — transform ambiguous product intent into precise, complete specifications — and we do it better than anything else.

---

## 4. The Wedge: Why Now

### Four shifts make this possible today:

**1. LLMs crossed the quality threshold for structured artifacts**
- GPT-4 class models can generate coherent PRDs, user stories, and acceptance criteria
- They understand product development concepts (edge cases, error states, dependencies)
- 2021 models could not do this reliably

**2. Context windows are finally large enough**
- You can now feed the model your PRD + related docs + previous specs + style guide
- 8K tokens wasn't enough. 128K+ changes everything.
- Coherent, context-aware generation is now possible

**3. Cursor proved the model for technical creators**
- Developers adopted AI-native tools that augment rather than replace
- The "AI copilot in your workflow" pattern is validated
- PMs are the next technical creator segment

**4. Remote/async work made written specs mission-critical**
- You can't rely on hallway conversations
- Specs are the source of truth
- Bad specs now visibly break teams

### The wedge feature:

**PRD → User Story Decomposition**

This is:
- The most painful part of the PM workflow
- Highly repetitive (same patterns across features)
- Error-prone (missing edge cases, inconsistent granularity)
- Perfectly suited to AI augmentation

Win here → earn the right to own the full spec workflow.

---

## 5. The Bet

We believe:

1. **Spec quality is a trainable skill** — but most PMs learn it slowly through trial and error. AI can accelerate this.

2. **The best PMs are editors, not authors** — They refine and improve, not generate from scratch. AI should produce the first draft.

3. **Consistency beats creativity in specs** — Engineering wants predictable, complete specs. AI excels at consistency.

4. **The PM bottleneck is now visible** — As engineering tooling improved, spec quality became the constraint. The market is ready.

---

---

## 6. Input System: What We Ingest

The product ingests raw product discovery inputs and transforms them into structured evidence for specs.

### 6.1 Supported Input Types

#### Qualitative Inputs (Primary)

| Input Type | Source | Format | Priority |
|------------|--------|--------|----------|
| User interview transcripts | Zoom, Gong, Dovetail, manual upload | Text, audio, video | **P0** |
| Support tickets | Zendesk, Intercom, Front | Structured + free text | **P0** |
| Sales call notes | Gong, Chorus, CRM notes | Text, audio | **P1** |
| Feature requests | Productboard, Canny, email | Structured submissions | **P1** |
| App store reviews | iOS App Store, Google Play | Star rating + text | **P1** |
| Slack/Discord threads | Community channels, internal | Threaded conversation | **P2** |
| User testing sessions | Maze, UserTesting, Loom | Video + task completion | **P2** |

#### Quantitative Inputs (Secondary)

| Input Type | Source | Format | Priority |
|------------|--------|--------|----------|
| Product analytics | Mixpanel, Amplitude, PostHog | Event streams, funnels | **P0** |
| Error/crash logs | Sentry, Datadog, LogRocket | Stack traces + metadata | **P1** |
| A/B test results | LaunchDarkly, Statsig, internal | Variants + metrics | **P1** |
| NPS/CSAT scores | Delighted, Wootric, in-app | Score + verbatim | **P1** |
| Funnel metrics | Analytics tools, SQL exports | Conversion rates | **P2** |
| Revenue data | Stripe, internal dashboards | MRR, churn, LTV | **P2** |

---

### 6.2 What Raw Data Looks Like (Before Processing)

#### Example 1: User Interview Transcript (Messy)

```
Interviewer: So tell me about the last time you created a spec for engineering.

User: Oh god, okay so... last week I was working on this, um, this feature
for our checkout flow. And I started in Google Docs, like I always do. And
I wrote like a page and a half, but then I realized I didn't really know
what the edge cases were. Like what happens if the user's card declines?
Do we retry? Do we show an error? I spent like... probably two hours just
thinking through all the scenarios. And then my eng lead Sarah was like
"what about international cards?" and I was like... [laughs] right, I
totally forgot about that.

Interviewer: And what happened next?

User: So I had to go back and add all that. And then I broke it into tickets,
which took another hour because I never know how granular to make them. Like
is "handle card decline" one ticket or three? I always get it wrong and then
eng complains the tickets are too big or too small.
```

**What we extract:**
- Pain point: Edge case discovery is manual and error-prone
- Pain point: Ticket granularity is inconsistent
- Time sink: 2+ hours on edge cases alone
- Collaboration friction: Eng finds gaps PM missed

---

#### Example 2: Support Ticket (Emotional, Incomplete)

```
Subject: THIS IS BROKEN!!!
Priority: Urgent
Customer: Acme Corp (Enterprise, $50k ARR)

Message:
We've been trying to export our data for 3 days now and it keeps failing.
This is completely unacceptable. We have a board meeting on Friday and I
NEED this report. Your export feature is garbage. Fix this NOW or we're
canceling.

Previous tickets: 12 (8 about exports)
Account health: At risk
```

**What we extract:**
- Feature area: Export functionality
- Severity signal: Revenue at risk ($50k ARR)
- Pattern: 8/12 tickets about exports (systemic issue)
- Context: Time pressure (board meeting deadline)
- Emotion: Frustration (calibrate, don't amplify)

---

#### Example 3: Product Analytics (Numbers Without Narrative)

```json
{
  "funnel": "checkout_flow",
  "period": "2024-01-01 to 2024-01-31",
  "steps": [
    {"name": "cart_viewed", "users": 45230, "conversion": "100%"},
    {"name": "checkout_started", "users": 12847, "conversion": "28.4%"},
    {"name": "payment_entered", "users": 8921, "conversion": "69.4%"},
    {"name": "order_completed", "users": 6103, "conversion": "68.4%"}
  ],
  "drop_off_analysis": {
    "cart_to_checkout": {
      "mobile": "24.1%",
      "desktop": "35.2%"
    }
  }
}
```

**What we extract:**
- Biggest drop: Cart → Checkout (71.6% abandon)
- Platform gap: Mobile converts 11% worse than desktop
- Opportunity size: 32,383 users abandoned before checkout
- Question to answer: Why mobile? (need qualitative pairing)

---

#### Example 4: Slack Thread (Scattered, Multi-Voice)

```
#product-feedback channel

@emma: Has anyone else noticed the dashboard is super slow lately?

@james: Yeah it's been brutal. Especially the reports tab.

@emma: I timed it yesterday - 14 seconds to load the daily report

@sarah: +1, my team has started exporting to Excel instead because
they can't wait for it to load

@mike: Is this a known issue? @pm-team

@emma: I filed a support ticket last month, never heard back

@james: Same. Filed two actually.

@sarah: Our sales team is demoing to prospects and the slow load
is embarrassing. Lost a deal last week partly because of it.
```

**What we extract:**
- Issue: Dashboard performance (reports tab specifically)
- Quantified: 14 second load time
- Workaround: Users export to Excel (feature bypass)
- Business impact: Lost deal, demo embarrassment
- Pattern: Multiple support tickets filed (systematic)
- Affected personas: Internal teams, sales, prospects

---

### 6.3 Minimum Viable Signal for Product Decisions

**The threshold for actionable evidence:**

| Decision Type | Minimum Signal Required |
|---------------|------------------------|
| Bug fix | 1 reproducible report + severity assessment |
| UX improvement | 3+ users with same friction point OR quantified drop-off |
| New feature | 5+ independent requests + usage/revenue context |
| Major investment | Pattern across segments + quantified opportunity size |

**Evidence quality criteria:**

1. **Corroboration**: Single data points are anecdotes. We require:
   - Qualitative: Same theme from 3+ independent sources
   - Quantitative: Statistical significance (p < 0.05) or >5% delta

2. **Recency**: Evidence older than 90 days is flagged as potentially stale

3. **Source diversity**: Mono-source evidence is weaker than multi-source
   - Strong: Interview + support ticket + analytics
   - Weak: 5 support tickets from same company

4. **Specificity**: Vague feedback is deprioritized
   - Strong: "Export fails when report has >10k rows"
   - Weak: "Export doesn't work well"

**What "minimum viable" looks like in practice:**

```
SUFFICIENT SIGNAL:
- 4 interview mentions of "edge case discovery is painful"
- 23 support tickets tagged "incomplete spec" in past quarter
- Eng retro notes: "40% of sprint overflow due to spec gaps"
→ Proceed to spec: Edge case assistant feature

INSUFFICIENT SIGNAL:
- 1 customer asked for "AI-powered specs"
- PM saw competitor launch similar feature
- Gut feeling that "this would be cool"
→ Do not proceed. Gather more evidence.
```

---

### 6.4 What We Intentionally Reject or De-Prioritize

#### Hard Rejections (Will Not Process)

| Input Type | Reason |
|------------|--------|
| Competitor feature lists | Not user problems, leads to copycat specs |
| Internal stakeholder opinions without evidence | "VP wants this" is not a user need |
| Hypothetical future users | "If we had enterprise customers, they'd want..." |
| Single power-user requests | One vocal user ≠ market need |
| Technical implementation preferences | "We should use GraphQL" is not a product input |

#### De-Prioritized (Process with Caveats)

| Input Type | How We Handle |
|------------|---------------|
| Feature requests from prospects (not customers) | Flag as "unvalidated" — they haven't paid yet |
| Feedback from churned users | Include but note: may reflect past state |
| Internal dogfooding feedback | Separate from customer feedback — different context |
| Social media mentions | High noise ratio — require corroboration |
| Aggregated industry reports | Too generic — prefer first-party data |

#### Example Rejection in Practice

```
INPUT:
Sales rep submits: "Prospect Acme Corp said they need SSO or they
won't buy. This is blocking a $200k deal."

SYSTEM RESPONSE:
⚠️ This input is flagged for review:
- Source: Prospect (not paying customer)
- Evidence type: Single deal blocker
- Risk: Building for one prospect, not market

Recommendation:
- Check if SSO requested by existing customers
- Found: 2 support tickets from paying customers mentioning SSO
- Found: 0 interview mentions of SSO

Assessment: Insufficient signal for prioritization.
Add to tracking, do not spec yet.
```

---

## Locked Assumptions (For Feature Design)

**Input model**: Full discovery ingestion
- Primary: Raw qualitative inputs (interviews, tickets, feedback)
- Secondary: Quantitative inputs (analytics, metrics)
- Tertiary: Existing docs (Notion, Google Docs)

**Output model**: Push to existing tools
- We are a **drafting workspace**, not a new system of record
- Integrations: Linear, Jira, Notion (in that priority order)
- Rationale: Avoids forcing org-wide adoption; PM can use solo and prove value

**Learning model**: Company-specific fine-tuning over time
- V1: Generic best-practice templates
- V2: Learn from company's past specs to match voice/structure
- Moat: The more you use it, the better it gets at YOUR company's spec style

**Pricing model**: Per-seat SaaS
- $49-99/seat/month (PM tool pricing, not dev tool pricing)
- Usage limits on AI generation to protect margins
- Team tier with shared templates and company learning

---

## Summary: The Strategic Foundation

| Dimension | Position |
|-----------|----------|
| **Primary User** | Hands-on PM at Series A-D company (20-500 eng) |
| **Core Problem** | Spec gap: ambiguity → clarity takes too long, fails too often |
| **Not Doing** | Strategy, roadmaps, project mgmt, codebase awareness |
| **Wedge** | PRD → User Story decomposition |
| **Why Now** | LLM quality + context windows + Cursor validation + async work |
| **Input** | Raw discovery (interviews, tickets, analytics) + existing docs |
| **Output** | Push to Linear/Jira/Notion (drafting workspace) |
| **Moat** | Company-specific learning + accumulated evidence corpus |

---

## 7. Core Product Loop

The product operates as a continuous loop that transforms raw signals into shipped outcomes, learning from each cycle.

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐ │
│   │  SIGNAL  │───▶│ DECISION │───▶│   SPEC   │───▶│ EXECUTE  │ │
│   │ COLLECT  │    │ SUPPORT  │    │ AUTHOR   │    │ HANDOFF  │ │
│   └──────────┘    └──────────┘    └──────────┘    └──────────┘ │
│        ▲                                               │       │
│        │           ┌──────────┐                        │       │
│        └───────────│  LEARN   │◀───────────────────────┘       │
│                    └──────────┘                                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Step 1: Signal Collection

**What the user does:**
- Connects data sources (Zendesk, Gong, Amplitude, etc.)
- Uploads raw files (interview transcripts, CSVs, screenshots)
- Manually adds observations ("Heard this in customer call today...")
- Tags inputs with context (customer segment, feature area, urgency)

**What the system infers:**
- Extracts discrete claims from unstructured text
- Identifies entities (features, user types, emotions, severity)
- Clusters similar signals across sources
- Detects patterns: "This is the 7th mention of export issues this month"
- Flags contradictions: "User A says X is critical, User B says X is unnecessary"

**Artifact produced:**

```
┌─────────────────────────────────────────────────────────────┐
│ EVIDENCE ITEM                                               │
├─────────────────────────────────────────────────────────────┤
│ ID: EVD-2024-0847                                           │
│ Source: Support ticket #4521 (Acme Corp, $50k ARR)          │
│ Timestamp: 2024-01-15                                       │
│ Raw: "Export keeps failing for large reports"               │
│                                                             │
│ Extracted claims:                                           │
│ ├─ [CLAIM] Export functionality fails                       │
│ │   └─ Condition: large reports (size unspecified)          │
│ ├─ [CLAIM] Issue is recurring ("keeps")                     │
│ └─ [CONTEXT] Customer is high-value, at-risk                │
│                                                             │
│ Linked to:                                                  │
│ ├─ Theme: TH-012 "Export reliability"                       │
│ ├─ Similar: EVD-0823, EVD-0831, EVD-0839 (same theme)       │
│ └─ Contradicts: None                                        │
│                                                             │
│ Confidence: 0.85 (clear claim, verified source)             │
└─────────────────────────────────────────────────────────────┘
```

**How confidence/uncertainty is represented:**

| Signal | Confidence Score | Display |
|--------|-----------------|---------|
| Clear claim from verified customer | 0.85-1.0 | ● High confidence |
| Inferred claim from ambiguous text | 0.5-0.84 | ◐ Medium - needs review |
| Single source, no corroboration | 0.3-0.49 | ○ Low - gather more |
| Contradicted by other evidence | Flagged | ⚠️ Conflict detected |

**How this feeds the next step:**
- Evidence items flow into **Theme Clusters**
- Theme clusters with sufficient signal (3+ sources, >0.6 avg confidence) become eligible for Decision Support
- Themes below threshold remain in "gathering" state

**Failure case: Insufficient signal**

```
FAILURE: Theme "SSO support" has insufficient signal

Status: 🔴 Not ready for decision
Evidence count: 2 (minimum: 5 for new feature)
Source diversity: 1 type (support tickets only)
Confidence: 0.45 avg

System recommendation:
- Add to watch list
- Auto-notify if 3+ more signals arrive in 30 days
- Suggested action: Ask sales team if this comes up in calls

User options:
[Continue gathering] [Override: proceed anyway] [Archive theme]
```

---

### Step 2: Decision Support

**What the user does:**
- Reviews theme clusters that have reached signal threshold
- Examines synthesized evidence brief
- Asks clarifying questions ("Show me the enterprise vs SMB breakdown")
- Makes go/no-go decision on whether to spec this problem
- Optionally: requests more evidence before deciding

**What the system infers:**
- Aggregates evidence into a decision brief
- Calculates opportunity sizing (affected users, revenue at risk)
- Identifies evidence gaps ("No data on technical feasibility")
- Suggests decision based on evidence strength
- Highlights risks and unknowns

**Artifact produced:**

```
┌─────────────────────────────────────────────────────────────┐
│ DECISION BRIEF: Export Reliability                          │
├─────────────────────────────────────────────────────────────┤
│ Signal strength: ████████░░ 82%                             │
│ Recommendation: PROCEED TO SPEC                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ THE PROBLEM                                                 │
│ Export fails for reports >10k rows, affecting power users   │
│ who rely on exports for external reporting.                 │
│                                                             │
│ EVIDENCE SUMMARY                                            │
│ ├─ 23 support tickets (past 90 days)                        │
│ ├─ 4 interview mentions                                     │
│ ├─ 2 churned customers cited this                           │
│ └─ Analytics: 34% of export attempts fail (>10k rows)       │
│                                                             │
│ OPPORTUNITY SIZE                                            │
│ ├─ Affected users: ~2,400/month (18% of active base)        │
│ ├─ Revenue at risk: $180k ARR (3 accounts threatening churn)│
│ └─ Support cost: ~12 hrs/week handling export tickets       │
│                                                             │
│ EVIDENCE GAPS                                               │
│ ├─ ⚠️ No engineering estimate on fix complexity             │
│ ├─ ⚠️ Unknown: Is this a scale issue or logic bug?          │
│ └─ ✓ User impact well-documented                            │
│                                                             │
│ CONFIDENCE BREAKDOWN                                        │
│ ├─ Problem exists: 0.95 (high - multiple sources)           │
│ ├─ Problem is urgent: 0.78 (medium - some churn risk)       │
│ ├─ Solution is clear: 0.40 (low - need technical input)     │
│ └─ Overall: 0.71                                            │
│                                                             │
│ RISKS                                                       │
│ ├─ May require infrastructure changes (unknown scope)       │
│ └─ Fix might not address root cause if it's a scale issue   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ PM DECISION                                                 │
│ [Proceed to spec] [Request eng input first] [Defer] [Kill]  │
└─────────────────────────────────────────────────────────────┘
```

**How confidence/uncertainty is represented:**

- **Signal strength bar**: Visual aggregate (0-100%)
- **Confidence breakdown**: Per-dimension scores with explanations
- **Evidence gaps**: Explicitly called out, not hidden
- **Recommendation strength**:
  - "PROCEED" (>70% signal, no blocking gaps)
  - "LIKELY PROCEED" (50-70%, minor gaps)
  - "NEEDS MORE INFO" (<50% or blocking gaps)
  - "DO NOT PROCEED" (evidence against, or anti-patterns)

**How this feeds the next step:**
- User decision + evidence brief become inputs to Spec Authoring
- If "Proceed": System pre-populates spec with problem statement and evidence
- If "Request eng input": Pauses loop, creates action item, resumes when input received
- If "Defer": Theme stays active, re-surfaces when signal strengthens
- If "Kill": Theme archived with rationale (for learning)

**Failure case: Conflicting evidence**

```
FAILURE: Theme "Pricing page redesign" has conflicting signals

Status: 🟡 Decision blocked - conflicts detected

Conflict 1:
├─ Signal A: "Pricing page is confusing" (5 interviews)
└─ Signal B: "Pricing page works fine" (3 interviews)
   Resolution needed: Are these different segments?

Conflict 2:
├─ Signal A: Bounce rate 67% on pricing (analytics)
└─ Signal B: Conversion rate is above benchmark (analytics)
   Resolution needed: What's the right success metric?

System recommendation:
Segment the evidence by user type before deciding.
[Run segmentation analysis] [Resolve manually] [Proceed anyway with caveats]
```

---

### Step 3: Spec Authoring

**What the user does:**
- Initiates spec from approved decision brief
- Reviews AI-generated first draft
- Edits, refines, adds context the AI missed
- Requests expansions ("Add edge cases for payment failures")
- Requests decomposition ("Break this into user stories")
- Validates acceptance criteria against evidence
- Marks spec as "ready for engineering"

**What the system infers:**
- Generates PRD structure from problem statement + evidence
- Proposes user stories based on PRD scope
- Generates acceptance criteria from user stories
- Identifies edge cases by pattern-matching against similar past features
- Flags ambiguities: "This requirement could be interpreted two ways"
- Checks consistency: "Story 3 contradicts acceptance criteria in Story 1"

**Artifact produced:**

```
┌─────────────────────────────────────────────────────────────┐
│ SPEC PACKAGE: Export Reliability Fix                        │
├─────────────────────────────────────────────────────────────┤
│ Status: Draft (78% complete)                                │
│ Coverage score: ████████░░ 82%                              │
│ Ambiguity flags: 3                                          │
│ Evidence links: 27 items                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ PRD                                                         │
│ ├─ Problem statement ✓                                      │
│ ├─ Success metrics ✓                                        │
│ ├─ Scope (in/out) ✓                                         │
│ ├─ User impact ✓                                            │
│ └─ Technical constraints ⚠️ (needs eng input)               │
│                                                             │
│ USER STORIES (4)                                            │
│ ├─ US-1: Reliable export for large datasets ✓               │
│ │   └─ 5 acceptance criteria, 0 flags                       │
│ ├─ US-2: Progress indicator for long exports ✓              │
│ │   └─ 3 acceptance criteria, 0 flags                       │
│ ├─ US-3: Export failure recovery ⚠️                         │
│ │   └─ 4 acceptance criteria, 2 flags                       │
│ │       ├─ FLAG: "Retry automatically" - how many times?    │
│ │       └─ FLAG: "Notify user" - via what channel?          │
│ └─ US-4: Export size limits communication ✓                 │
│     └─ 2 acceptance criteria, 0 flags                       │
│                                                             │
│ EDGE CASES IDENTIFIED                                       │
│ ├─ ✓ Export during system maintenance                       │
│ ├─ ✓ User closes browser mid-export                         │
│ ├─ ✓ Concurrent exports by same user                        │
│ ├─ ⚠️ Export with special characters in filename            │
│ └─ ⚠️ Export timeout thresholds (needs decision)            │
│                                                             │
│ EVIDENCE TRAIL                                              │
│ Each requirement links to supporting evidence:              │
│ US-1 ← EVD-0847, EVD-0823, EVD-0831 (support tickets)       │
│ US-2 ← Interview #12 ("I never know if it's working")       │
│ US-3 ← Analytics: 34% failure rate on large exports         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ ACTIONS                                                     │
│ [Resolve flags] [Add edge case] [Regenerate stories]        │
│ [Request eng review] [Mark ready] [Export to Linear]        │
└─────────────────────────────────────────────────────────────┘
```

**How confidence/uncertainty is represented:**

| Indicator | Meaning | User Action |
|-----------|---------|-------------|
| **Coverage score** | % of spec completeness vs. best practice template | Aim for >90% before handoff |
| **Ambiguity flags** | Specific points needing clarification | Must resolve to 0 before "ready" |
| **Evidence links** | Which requirements have supporting data | Unlinked requirements flagged |
| **Consistency check** | Cross-reference between artifacts | Contradictions block handoff |

**How this feeds the next step:**
- "Ready" spec package becomes input to Execution Handoff
- Unresolved flags prevent marking as ready (soft block, can override)
- Spec version is frozen at handoff for later comparison

**Failure case: Incomplete spec**

```
FAILURE: Spec cannot be marked "ready"

Blocking issues (must resolve):
├─ 3 ambiguity flags unresolved
├─ US-3 has no acceptance criteria
└─ Edge case "timeout thresholds" needs decision

Non-blocking warnings:
├─ Coverage score below 80% (currently 72%)
├─ No engineering estimate attached
└─ 2 requirements have no evidence link

Options:
[Resolve blocking issues] [Override and proceed] [Request help]

Note: Overriding will be logged and visible in outcome tracking.
```

---

### Step 4: Execution Handoff

**What the user does:**
- Pushes spec to Linear/Jira/Notion
- Maps user stories to tickets
- Assigns to engineering team/sprint
- Sets up tracking (links spec to tickets)
- Optionally: presents spec to eng in kickoff meeting

**What the system infers:**
- Transforms spec format to target system schema
- Preserves evidence links as ticket metadata/comments
- Tracks which tickets map to which user stories
- Monitors ticket status changes via integration
- Detects scope changes: "Ticket modified after handoff"

**Artifact produced:**

```
┌─────────────────────────────────────────────────────────────┐
│ HANDOFF RECORD: Export Reliability Fix                      │
├─────────────────────────────────────────────────────────────┤
│ Spec version: v2.3 (frozen at handoff)                      │
│ Handoff date: 2024-01-20                                    │
│ Target: Linear (Project: Core Platform)                     │
│ Sprint: 2024-W04                                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ TICKET MAPPING                                              │
│ ├─ US-1 → LIN-4521 "Reliable large exports"                 │
│ │   └─ Status: In Progress | Assignee: @sarah               │
│ ├─ US-2 → LIN-4522 "Export progress indicator"              │
│ │   └─ Status: Todo | Assignee: Unassigned                  │
│ ├─ US-3 → LIN-4523 "Export failure recovery"                │
│ │   └─ Status: Todo | Assignee: Unassigned                  │
│ └─ US-4 → LIN-4524 "Export limits UX"                       │
│     └─ Status: Todo | Assignee: Unassigned                  │
│                                                             │
│ CHANGE DETECTION                                            │
│ ├─ LIN-4521: Description modified (diff available)          │
│ │   └─ ⚠️ Scope may have changed - review recommended       │
│ └─ LIN-4523: Acceptance criteria added by @james            │
│     └─ ✓ Additive change, no conflict                       │
│                                                             │
│ HEALTH                                                      │
│ ├─ Spec-to-ticket drift: 12% (acceptable)                   │
│ ├─ Blocked tickets: 0                                       │
│ └─ Overdue: 0                                               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ ACTIONS                                                     │
│ [View diff] [Sync changes back to spec] [Add ticket]        │
│ [Mark shipped] [Flag issue]                                 │
└─────────────────────────────────────────────────────────────┘
```

**How confidence/uncertainty is represented:**

| Metric | Meaning | Threshold |
|--------|---------|-----------|
| **Spec-to-ticket drift** | % of ticket content that differs from original spec | <20% = healthy, >20% = review needed |
| **Coverage** | % of user stories with corresponding tickets | Must be 100% at handoff |
| **Change classification** | Additive vs. conflicting changes | Conflicts require PM decision |

**How this feeds the next step:**
- Ticket completion triggers outcome recording
- Drift data feeds into learning (did scope changes correlate with outcomes?)
- Time-to-ship captured for velocity analysis

**Failure case: Scope drift during execution**

```
FAILURE: Significant scope drift detected

LIN-4521 "Reliable large exports" has diverged from spec:

Original (from spec):
"Export should handle up to 100k rows without failure"

Current (in Linear):
"Export should handle up to 50k rows; larger exports
will be queued for batch processing"

Drift type: SCOPE REDUCTION
Detected: 2024-01-25 (5 days after handoff)
Modified by: @james (Engineering)

Impact assessment:
├─ Original evidence supported 100k requirement
├─ 15% of affected users have >50k row exports
└─ May not fully address the problem

PM options:
[Accept change + update spec] [Discuss with eng] [Escalate]
[Log as technical constraint for future]
```

---

### Step 5: Learning

**What the user does:**
- Marks feature as shipped (or: modified, abandoned, rolled back)
- Records outcome: success, partial success, failure
- Adds retrospective notes ("Eng said spec was clear" / "Missed edge case X")
- Optionally: links to outcome metrics (adoption, bug reports, NPS change)

**What the system infers:**
- Correlates spec quality signals with outcomes
- Identifies patterns: "Specs with <80% coverage have 2x rollback rate"
- Updates confidence models: "Evidence from Gong calls predicts outcomes better than support tickets"
- Suggests improvements: "You consistently miss mobile edge cases"
- Refines company-specific templates based on successful specs

**Artifact produced:**

```
┌─────────────────────────────────────────────────────────────┐
│ OUTCOME RECORD: Export Reliability Fix                      │
├─────────────────────────────────────────────────────────────┤
│ Shipped: 2024-02-10                                         │
│ Outcome: ✓ SUCCESS                                          │
│ Time to ship: 21 days (from spec ready to deployed)         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ OUTCOME METRICS                                             │
│ ├─ Export failure rate: 34% → 3% (↓91%)                     │
│ ├─ Support tickets (export): 23/month → 4/month (↓83%)      │
│ ├─ At-risk accounts: 3 → 0 (all renewed)                    │
│ └─ User feedback: "Finally works!" (4 mentions)             │
│                                                             │
│ SPEC QUALITY ANALYSIS                                       │
│ ├─ Coverage at handoff: 82% (above threshold)               │
│ ├─ Ambiguity flags resolved: 3/3                            │
│ ├─ Scope drift: 12% (within tolerance)                      │
│ ├─ Eng questions during build: 2 (low)                      │
│ └─ Rework required: None                                    │
│                                                             │
│ LEARNINGS EXTRACTED                                         │
│ ├─ ✓ Evidence-linked requirements had 0% rework             │
│ ├─ ✓ Edge case "concurrent exports" was hit in prod         │
│ │   └─ Good catch - adding to standard checklist            │
│ ├─ ⚠️ Batch processing decision (scope reduction) was       │
│ │   correct - consider earlier eng consultation             │
│ └─ Pattern: Your export-related specs are high quality      │
│                                                             │
│ FEEDBACK LOOP UPDATES                                       │
│ ├─ Template updated: Added "concurrent operation" to        │
│ │   standard edge case checklist                            │
│ ├─ Confidence model: Gong call evidence weighted +5%        │
│ └─ Personal insight: "You're thorough on data features,     │
│    less thorough on UI features"                            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ ACTIONS                                                     │
│ [View full retrospective] [Share learnings] [Archive]       │
└─────────────────────────────────────────────────────────────┘
```

**How confidence/uncertainty is represented:**

| Metric | What It Tells Us |
|--------|------------------|
| **Outcome vs. prediction** | Did signal strength predict success? |
| **Spec quality correlation** | Which spec attributes predict good outcomes? |
| **Evidence source quality** | Which input types led to accurate specs? |
| **Personal patterns** | Where does this PM excel or struggle? |

**How this feeds the next iteration:**
- Updates evidence source weighting (some sources more predictive)
- Refines templates with proven edge cases
- Adjusts confidence thresholds based on calibration
- Builds PM's personal improvement profile
- Successful patterns become team defaults

**Failure case: Outcome doesn't match prediction**

```
FAILURE: Outcome contradicts signal strength

Feature: Onboarding flow redesign
Signal strength at decision: 85% (high confidence)
Outcome: ROLLED BACK after 2 weeks

Post-mortem analysis:
├─ Evidence was strong but UNREPRESENTATIVE
│   └─ 80% of evidence came from power users
│   └─ New users (target segment) weren't represented
├─ Quantitative data was misinterpreted
│   └─ High completion rate masked poor comprehension
└─ No contradicting evidence was surfaced
    └─ System should have flagged segment imbalance

Learnings applied:
├─ ⚠️ New rule: Flag when >60% evidence from single segment
├─ ⚠️ Add "segment diversity" to evidence quality score
└─ ⚠️ Reduce confidence for onboarding features (calibration)

This failure improves future predictions.
```

---

### Loop Summary: Data Flow

```
                    ┌─────────────────────────────────────┐
                    │           RAW INPUTS                │
                    │  (interviews, tickets, analytics)   │
                    └──────────────┬──────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────┐
│ STEP 1: SIGNAL COLLECTION                                    │
│ Input: Raw data                                              │
│ Output: Evidence items + Theme clusters                      │
│ Confidence: Per-item extraction confidence                   │
│ Failure: Insufficient signal → stay in gathering             │
└──────────────────────────────────────────────────────────────┘
                                   │
                    (themes with sufficient signal)
                                   ▼
┌──────────────────────────────────────────────────────────────┐
│ STEP 2: DECISION SUPPORT                                     │
│ Input: Theme clusters + evidence                             │
│ Output: Decision brief + PM go/no-go                         │
│ Confidence: Signal strength + evidence gaps                  │
│ Failure: Conflicting evidence → resolve or defer             │
└──────────────────────────────────────────────────────────────┘
                                   │
                       (approved decisions)
                                   ▼
┌──────────────────────────────────────────────────────────────┐
│ STEP 3: SPEC AUTHORING                                       │
│ Input: Decision brief + evidence                             │
│ Output: PRD + User stories + Acceptance criteria             │
│ Confidence: Coverage score + ambiguity flags                 │
│ Failure: Incomplete spec → resolve flags before handoff      │
└──────────────────────────────────────────────────────────────┘
                                   │
                         (ready specs)
                                   ▼
┌──────────────────────────────────────────────────────────────┐
│ STEP 4: EXECUTION HANDOFF                                    │
│ Input: Spec package                                          │
│ Output: Tickets in Linear/Jira + tracking                    │
│ Confidence: Drift detection + coverage                       │
│ Failure: Scope drift → PM review + decision                  │
└──────────────────────────────────────────────────────────────┘
                                   │
                        (shipped features)
                                   ▼
┌──────────────────────────────────────────────────────────────┐
│ STEP 5: LEARNING                                             │
│ Input: Outcome + original spec + evidence                    │
│ Output: Pattern updates + confidence calibration             │
│ Confidence: Outcome vs. prediction accuracy                  │
│ Failure: Bad outcome → diagnose, update models               │
└──────────────────────────────────────────────────────────────┘
                                   │
                    (improved models + templates)
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
                    ▼                             ▼
            [Signal Collection]           [Spec Authoring]
            (better source weights)       (better templates)
```

---

## 8. Internal Agent System

The product operates through a coordinated system of specialized agents. Each agent has bounded responsibilities, explicit inputs/outputs, and defined escalation paths.

### 8.1 Agent Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           AGENT ARCHITECTURE                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┐                                                            │
│  │   HUMAN     │◄────────────── All escalations route here                  │
│  │   (PM)      │                                                            │
│  └──────┬──────┘                                                            │
│         │                                                                   │
│         ▼                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        ORCHESTRATOR AGENT                            │   │
│  │  Routes work, manages state, enforces workflow, aggregates outputs   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│         │                                                                   │
│         ├──────────────┬──────────────┬──────────────┬─────────────────┐   │
│         ▼              ▼              ▼              ▼                 ▼   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐ │
│  │ EXTRACTOR │  │ SYNTHESIS │  │   SPEC    │  │ VALIDATOR │  │  LEARNING │ │
│  │   AGENT   │  │   AGENT   │  │   AGENT   │  │   AGENT   │  │   AGENT   │ │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  └───────────┘ │
│         │              │              │              │                      │
│         │              │              ▼              │                      │
│         │              │       ┌───────────┐        │                      │
│         │              │       │  HANDOFF  │        │                      │
│         │              │       │   AGENT   │────────┼──────────────────┐   │
│         │              │       └───────────┘        │                  │   │
│         │              │              │              │                  ▼   │
│         │              │              │              │         ┌───────────┐│
│         │              │              │              │         │  CODING   ││
│         │              │              │              │         │  AGENTS   ││
│         │              │              │              │         │(External) ││
│         │              │              │              │         └───────────┘│
│         ▼              ▼              ▼              ▼                      │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         SHARED DATA LAYER                            │   │
│  │   Evidence Store │ Theme Index │ Spec Repository │ Outcome History   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 8.2 Agent Definitions

#### ORCHESTRATOR AGENT

**Role:** Central coordinator that routes work between agents, maintains workflow state, and serves as the single interface between the PM and the agent system.

**Responsibilities:**
- Parse PM intent and route to appropriate agent(s)
- Maintain conversation context across agent invocations
- Enforce workflow rules (e.g., "cannot spec without approved decision")
- Aggregate outputs from multiple agents into coherent responses
- Manage agent disagreements and escalations
- Track progress through the product loop

**Inputs:**
```
{
  "pm_request": "Natural language input from PM",
  "current_context": {
    "active_theme": "TH-012",
    "workflow_stage": "spec_authoring",
    "open_flags": ["ambiguity_1", "ambiguity_2"],
    "session_history": [...]
  },
  "available_data": {
    "evidence_items": [...],
    "active_specs": [...],
    "recent_outcomes": [...]
  }
}
```

**Outputs:**
```
{
  "response_to_pm": "Synthesized response with next actions",
  "agent_calls": [
    {"agent": "spec_agent", "task": "generate_user_stories", "params": {...}},
    {"agent": "validator_agent", "task": "check_consistency", "params": {...}}
  ],
  "state_updates": {
    "workflow_stage": "spec_authoring",
    "flags_resolved": ["ambiguity_1"]
  },
  "escalations": [] // or human-required decisions
}
```

**Does NOT:**
- Generate content directly (delegates to specialized agents)
- Make product decisions (only PM does this)
- Override workflow rules without explicit PM approval

---

#### EXTRACTOR AGENT

**Role:** Processes raw inputs and extracts structured evidence items.

**Responsibilities:**
- Parse unstructured text (interviews, tickets, Slack) into discrete claims
- Identify entities: features mentioned, user segments, emotions, severity
- Assign extraction confidence scores
- Link new evidence to existing themes
- Flag potential contradictions with existing evidence

**Inputs:**
```
{
  "raw_input": {
    "type": "interview_transcript",
    "source": "gong_recording_123",
    "content": "User: The export keeps failing when I try to...",
    "metadata": {
      "customer": "Acme Corp",
      "arr": 50000,
      "segment": "enterprise",
      "date": "2024-01-15"
    }
  },
  "existing_themes": [...],  // For linking
  "extraction_rules": {...}  // Company-specific patterns
}
```

**Outputs:**
```
{
  "evidence_items": [
    {
      "id": "EVD-2024-0847",
      "claims": [
        {
          "text": "Export functionality fails for large reports",
          "type": "bug_report",
          "confidence": 0.85,
          "entities": {
            "feature": "export",
            "condition": "large reports",
            "severity": "high"
          }
        }
      ],
      "theme_links": ["TH-012"],
      "contradictions": [],
      "source_metadata": {...}
    }
  ],
  "extraction_notes": "Interpreted 'keeps failing' as recurring issue",
  "human_review_needed": false
}
```

**Escalates when:**
- Extraction confidence < 0.5 (ambiguous input)
- Contradicts high-confidence existing evidence
- Contains potential PII or sensitive data
- Input type is unsupported or malformed

---

#### SYNTHESIS AGENT

**Role:** Aggregates evidence into theme clusters and generates decision briefs.

**Responsibilities:**
- Cluster related evidence items into themes
- Calculate signal strength for each theme
- Identify evidence gaps and conflicts
- Generate decision briefs with opportunity sizing
- Produce recommendations (proceed/defer/kill)

**Inputs:**
```
{
  "theme_id": "TH-012",
  "evidence_items": [...],  // All items linked to theme
  "context": {
    "company_benchmarks": {...},
    "outcome_history": [...],  // Past similar themes
    "current_priorities": [...]
  },
  "synthesis_request": "generate_decision_brief"
}
```

**Outputs:**
```
{
  "decision_brief": {
    "theme": "Export Reliability",
    "signal_strength": 0.82,
    "recommendation": "PROCEED",
    "recommendation_confidence": 0.75,
    "problem_statement": "Export fails for reports >10k rows...",
    "evidence_summary": {
      "qualitative": {"count": 27, "sources": 4},
      "quantitative": {"count": 3, "sources": 2}
    },
    "opportunity_size": {
      "affected_users": 2400,
      "revenue_at_risk": 180000,
      "support_cost_monthly": 4800
    },
    "evidence_gaps": [
      {"gap": "No engineering estimate", "severity": "medium"},
      {"gap": "Root cause unknown", "severity": "high"}
    ],
    "conflicts": [],
    "risks": [...]
  },
  "alternative_framings": [
    // Other ways to interpret the evidence
  ]
}
```

**Escalates when:**
- Signal strength between 0.4 and 0.6 (ambiguous)
- Significant conflicts detected (>2 contradicting claims)
- Evidence gaps are "blocking" severity
- Recommendation contradicts PM's stated priorities

---

#### SPEC AGENT

**Role:** Generates and refines product specifications.

**Responsibilities:**
- Generate PRD structure from decision brief
- Decompose PRD into user stories
- Generate acceptance criteria for each story
- Identify edge cases using pattern matching
- Maintain evidence links for each requirement
- Respond to PM refinement requests

**Inputs:**
```
{
  "task": "generate_user_stories",
  "decision_brief": {...},
  "prd": {...},  // If already exists
  "company_templates": {
    "prd_template": {...},
    "story_format": "As a [user], I want [goal], so that [benefit]",
    "standard_edge_cases": [...]
  },
  "similar_past_specs": [...],  // For pattern matching
  "pm_instructions": "Focus on the failure recovery flow"
}
```

**Outputs:**
```
{
  "spec_package": {
    "prd": {
      "problem_statement": "...",
      "success_metrics": [...],
      "scope": {"in": [...], "out": [...]},
      "user_impact": "...",
      "technical_constraints": "NEEDS_INPUT"
    },
    "user_stories": [
      {
        "id": "US-1",
        "title": "Reliable export for large datasets",
        "description": "As a power user, I want to export reports...",
        "acceptance_criteria": [
          {"criterion": "Export succeeds for reports up to 100k rows", "evidence": ["EVD-0847"]},
          {"criterion": "Export completes within 60 seconds", "evidence": []}
        ],
        "edge_cases": [
          {"case": "User closes browser mid-export", "handling": "Resume on return"},
          {"case": "Concurrent exports by same user", "handling": "Queue or block"}
        ],
        "flags": []
      },
      // ... more stories
    ],
    "coverage_score": 0.82,
    "ambiguity_flags": [
      {"id": "AMB-1", "location": "US-3.AC-2", "issue": "Retry count unspecified"}
    ]
  },
  "generation_notes": "Used export-feature template from past successful specs",
  "suggestions": [
    "Consider adding story for export scheduling (found in 2 evidence items)"
  ]
}
```

**Escalates when:**
- Cannot generate acceptance criteria (requirement too vague)
- Detects conflict between stories
- Coverage score below 60%
- PM request contradicts evidence

---

#### VALIDATOR AGENT

**Role:** Checks consistency, completeness, and quality of specs before handoff.

**Responsibilities:**
- Cross-reference all artifacts for consistency
- Check coverage against best-practice templates
- Identify ambiguities that would block engineering
- Verify evidence links are valid and sufficient
- Compare against past specs that had poor outcomes

**Inputs:**
```
{
  "spec_package": {...},
  "validation_rules": {
    "required_sections": ["problem_statement", "success_metrics", "scope"],
    "min_acceptance_criteria_per_story": 2,
    "max_ambiguity_flags": 0,  // For "ready" status
    "required_evidence_coverage": 0.8
  },
  "anti_patterns": [
    // Patterns from specs that led to bad outcomes
    {"pattern": "No error handling specified", "risk": "high"},
    {"pattern": "Vague success metrics", "risk": "medium"}
  ]
}
```

**Outputs:**
```
{
  "validation_result": {
    "status": "BLOCKED",  // READY, BLOCKED, WARNING
    "blocking_issues": [
      {"type": "ambiguity", "location": "US-3.AC-2", "issue": "Retry count unspecified"},
      {"type": "missing", "location": "US-3", "issue": "No acceptance criteria for error state"}
    ],
    "warnings": [
      {"type": "coverage", "issue": "Coverage 78% below 80% threshold"},
      {"type": "evidence", "issue": "2 requirements have no evidence link"}
    ],
    "anti_pattern_matches": [
      {"pattern": "Vague success metrics", "location": "PRD.success_metrics[2]"}
    ],
    "consistency_check": {
      "passed": false,
      "conflicts": [
        {"a": "US-1.AC-3", "b": "US-4.AC-1", "issue": "Contradicting timeout values"}
      ]
    }
  },
  "suggested_fixes": [
    {"issue": "AMB-1", "suggestion": "Specify retry count: recommend 3 based on similar features"}
  ]
}
```

**Escalates when:**
- Cannot determine if requirement is valid (needs domain knowledge)
- Detects pattern that previously led to rollback
- PM attempts to override blocking issue

---

#### HANDOFF AGENT

**Role:** Transforms specs into tickets and manages the interface with engineering tools and coding agents.

**Responsibilities:**
- Transform spec format to Linear/Jira schema
- Create tickets with proper metadata and links
- Generate implementation context for coding agents
- Monitor ticket changes and detect drift
- Sync updates between spec and tickets

**Inputs:**
```
{
  "spec_package": {...},
  "target_system": {
    "type": "linear",
    "project": "core-platform",
    "team": "backend",
    "sprint": "2024-W04"
  },
  "handoff_config": {
    "include_evidence_links": true,
    "coding_agent_format": "claude_code",
    "auto_assign": false
  }
}
```

**Outputs:**
```
{
  "handoff_record": {
    "spec_version": "v2.3",
    "timestamp": "2024-01-20T10:30:00Z",
    "tickets_created": [
      {
        "user_story": "US-1",
        "ticket_id": "LIN-4521",
        "url": "https://linear.app/...",
        "status": "created"
      }
    ],
    "coding_agent_context": {
      "format": "claude_code",
      "payload": {
        "task_summary": "Implement reliable export for large datasets",
        "requirements": [...],
        "acceptance_criteria": [...],
        "edge_cases": [...],
        "context": {
          "why": "34% of export attempts fail for >10k rows",
          "evidence": ["EVD-0847", "EVD-0823"],
          "constraints": ["Must complete within 60s", "No breaking changes to API"]
        },
        "verification": {
          "manual_tests": [...],
          "automated_tests": [...]
        }
      }
    }
  },
  "monitoring_config": {
    "track_tickets": ["LIN-4521", "LIN-4522", "LIN-4523"],
    "drift_threshold": 0.2,
    "alert_on": ["description_change", "scope_change", "status_blocked"]
  }
}
```

**Interface with Coding Agents (Cursor/Claude Code):**

```
┌─────────────────────────────────────────────────────────────────┐
│ CODING AGENT HANDOFF PAYLOAD                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ## Task                                                         │
│ Implement reliable export for large datasets (up to 100k rows)  │
│                                                                 │
│ ## Context                                                      │
│ - WHY: 34% of exports fail for reports >10k rows               │
│ - WHO: Power users doing external reporting                     │
│ - EVIDENCE: 23 support tickets, 4 interview mentions            │
│                                                                 │
│ ## Requirements                                                 │
│ 1. Export succeeds for reports up to 100k rows                 │
│ 2. Export completes within 60 seconds                          │
│ 3. Progress indicator shows % complete                          │
│ 4. On failure: retry up to 3 times, then notify user           │
│                                                                 │
│ ## Acceptance Criteria                                          │
│ - [ ] 100k row export completes without error                  │
│ - [ ] Progress bar updates every 5 seconds                     │
│ - [ ] Failure triggers retry with exponential backoff          │
│ - [ ] After 3 failures, user sees error with support link      │
│                                                                 │
│ ## Edge Cases to Handle                                         │
│ - User closes browser mid-export → resume on return            │
│ - Concurrent exports by same user → queue second export        │
│ - Export during maintenance → show maintenance message         │
│                                                                 │
│ ## Constraints                                                  │
│ - No breaking changes to existing export API                   │
│ - Must work with current database connection pool              │
│                                                                 │
│ ## Verification                                                 │
│ - Run: `npm test -- --grep "export"`                           │
│ - Manual: Export 100k row report, verify completion            │
│                                                                 │
│ ## Questions? Contact                                           │
│ PM: @sarah | Spec: [link] | Evidence: [link]                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Escalates when:**
- Target system API fails
- Ticket creation partially fails (some created, some not)
- Drift detected exceeds threshold
- Coding agent reports spec ambiguity

---

#### LEARNING AGENT

**Role:** Analyzes outcomes and updates models to improve future predictions.

**Responsibilities:**
- Correlate spec attributes with outcomes
- Update evidence source weighting
- Refine templates based on successful specs
- Identify PM-specific patterns (strengths/weaknesses)
- Detect systematic errors for correction

**Inputs:**
```
{
  "outcome_record": {
    "spec_id": "SPEC-2024-047",
    "result": "success",  // success, partial, failure, rollback
    "metrics": {
      "time_to_ship": 21,
      "eng_questions_during_build": 2,
      "rework_cycles": 0,
      "post_launch_bugs": 1
    },
    "pm_notes": "Eng said spec was clear, edge cases were helpful"
  },
  "original_spec": {...},
  "original_evidence": [...],
  "original_decision_brief": {...}
}
```

**Outputs:**
```
{
  "learnings": {
    "spec_quality_analysis": {
      "coverage_vs_outcome": "82% coverage → success (confirms threshold)",
      "evidence_link_impact": "100% linked requirements had 0 rework",
      "edge_case_value": "Concurrent export case was hit in prod"
    },
    "model_updates": [
      {"model": "evidence_source_weights", "change": "gong_calls +5%"},
      {"model": "edge_case_checklist", "change": "add 'concurrent_operations'"},
      {"model": "coverage_threshold", "change": "no change (82% confirmed ok)"}
    ],
    "pm_insights": {
      "pattern": "Strong on data features, weaker on UI features",
      "recommendation": "Request extra review on UI specs"
    },
    "template_updates": [
      {"template": "export_feature", "change": "add concurrent handling section"}
    ]
  },
  "calibration_check": {
    "predicted_outcome": "success (82% confidence)",
    "actual_outcome": "success",
    "calibration": "accurate"
  }
}
```

**Escalates when:**
- Outcome contradicts high-confidence prediction (calibration failure)
- Pattern suggests systematic PM blind spot
- Multiple failures from same evidence source

---

### 8.3 Agent Disagreement and Escalation

#### Disagreement Types

| Type | Example | Resolution |
|------|---------|------------|
| **Confidence conflict** | Extractor says 0.8, Validator says 0.4 on same claim | Orchestrator requests re-evaluation with reasoning |
| **Recommendation conflict** | Synthesis says "proceed", Validator flags anti-pattern | Surface both views to PM with rationale |
| **Coverage conflict** | Spec Agent says complete, Validator finds gaps | Validator wins (conservative) unless PM overrides |
| **Interpretation conflict** | Two agents parse requirement differently | Escalate to PM for clarification |

#### Escalation Protocol

```
┌─────────────────────────────────────────────────────────────────┐
│ ESCALATION DECISION TREE                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Agent encounters uncertainty                                    │
│         │                                                       │
│         ▼                                                       │
│ ┌───────────────────┐                                          │
│ │ Can another agent │                                          │
│ │ resolve this?     │                                          │
│ └─────────┬─────────┘                                          │
│           │                                                     │
│     ┌─────┴─────┐                                              │
│     ▼           ▼                                              │
│    YES          NO                                             │
│     │           │                                              │
│     ▼           ▼                                              │
│ ┌─────────┐  ┌───────────────────┐                             │
│ │ Route to│  │ Is this blocking? │                             │
│ │ agent   │  └─────────┬─────────┘                             │
│ └─────────┘            │                                       │
│                  ┌─────┴─────┐                                  │
│                  ▼           ▼                                  │
│                 YES          NO                                 │
│                  │           │                                  │
│                  ▼           ▼                                  │
│            ┌──────────┐  ┌──────────────────┐                  │
│            │ ESCALATE │  │ Log uncertainty, │                  │
│            │ TO PM    │  │ continue with    │                  │
│            │ (block)  │  │ best guess +     │                  │
│            └──────────┘  │ confidence score │                  │
│                          └──────────────────┘                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### Escalation Message Format

```
┌─────────────────────────────────────────────────────────────────┐
│ ⚠️ HUMAN DECISION REQUIRED                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Context: Generating user stories for Export Reliability         │
│                                                                 │
│ Issue: Conflicting requirements detected                        │
│                                                                 │
│ Agent A (Spec Agent) interpretation:                            │
│ "Export should handle 100k rows" means synchronous export       │
│ Confidence: 0.6                                                 │
│ Reasoning: Evidence mentions "immediate" exports                │
│                                                                 │
│ Agent B (Validator) interpretation:                             │
│ "Export should handle 100k rows" requires async/batch           │
│ Confidence: 0.7                                                 │
│ Reasoning: Past specs for >50k used batch processing           │
│                                                                 │
│ Impact if wrong:                                                │
│ - Sync approach: May timeout, poor UX for large exports         │
│ - Async approach: More complex, may over-engineer              │
│                                                                 │
│ Suggested resolution:                                           │
│ Consult engineering on technical feasibility before deciding    │
│                                                                 │
│ Your decision:                                                  │
│ [Use sync approach] [Use async approach] [Get eng input first]  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### 8.4 Human Judgment Insertion Points

#### Mandatory Human Decisions (Cannot Override)

| Decision Point | Why Human Required |
|---------------|-------------------|
| **Go/no-go on decision brief** | PM owns prioritization |
| **Scope in/out** | Business judgment required |
| **Override blocking validation** | Accountability for quality |
| **Accept scope drift** | PM owns shipped outcome |
| **Record outcome** | Human assessment of success |

#### Optional Human Review (Can Auto-Proceed)

| Decision Point | Auto-Proceed Condition | PM Can Configure |
|---------------|----------------------|------------------|
| **Evidence extraction** | Confidence > 0.8 | Lower threshold if trusted source |
| **Theme clustering** | Clear semantic match | Review all new themes |
| **Edge case inclusion** | From validated checklist | Review all edge cases |
| **Ticket creation** | Passes validation | Require approval for each |

#### Human-in-the-Loop Configuration

```
{
  "human_review_settings": {
    "evidence_extraction": {
      "auto_approve_above": 0.8,
      "always_review_from": ["competitor_mention", "churn_risk"],
      "batch_review": true  // Review multiple at once
    },
    "spec_generation": {
      "auto_generate_first_draft": true,
      "require_approval_for": ["scope_changes", "new_edge_cases"],
      "suggestion_mode": true  // Show suggestions, don't auto-apply
    },
    "handoff": {
      "require_approval": true,
      "auto_sync_drift": false,  // Always ask before syncing changes
      "coding_agent_auto_dispatch": false  // PM must trigger
    }
  }
}
```

---

### 8.5 Agent-to-Coding-Agent Interface

When specs are ready for implementation, the Handoff Agent creates a structured payload for coding agents (Cursor, Claude Code, etc.).

#### Interface Contract

```typescript
interface CodingAgentPayload {
  // Identity
  task_id: string;
  spec_id: string;
  user_story_id: string;

  // What to build
  task_summary: string;
  requirements: Requirement[];
  acceptance_criteria: AcceptanceCriterion[];
  edge_cases: EdgeCase[];

  // Why (context)
  context: {
    problem_statement: string;
    user_impact: string;
    evidence_summary: string;
    business_value: string;
  };

  // Constraints
  constraints: {
    technical: string[];
    timeline: string;
    dependencies: string[];
    non_functional: string[];  // Performance, security, etc.
  };

  // Verification
  verification: {
    automated_tests: TestSpec[];
    manual_tests: ManualTestStep[];
    success_criteria: string[];
  };

  // Communication
  escalation: {
    pm_contact: string;
    spec_url: string;
    evidence_url: string;
    clarification_channel: string;  // Slack, Linear comments, etc.
  };
}
```

#### Feedback Loop from Coding Agents

```typescript
interface CodingAgentFeedback {
  task_id: string;
  status: "completed" | "blocked" | "clarification_needed";

  // If blocked or needs clarification
  issues?: {
    type: "ambiguous_requirement" | "missing_info" | "technical_constraint" | "scope_question";
    description: string;
    suggested_resolution?: string;
    blocking: boolean;
  }[];

  // If completed
  implementation?: {
    files_changed: string[];
    tests_added: string[];
    notes: string;
  };

  // Learnings for PM tool
  spec_feedback?: {
    unclear_requirements: string[];
    missing_edge_cases: string[];
    helpful_context: string[];
    suggestions: string[];
  };
}
```

#### Example Flow: PM Tool → Coding Agent → PM Tool

```
1. PM marks spec "ready for engineering"
         │
         ▼
2. Handoff Agent creates CodingAgentPayload
         │
         ▼
3. Payload pushed to Linear ticket + coding agent context
         │
         ▼
4. Engineer uses Cursor/Claude Code with context
         │
         ├─── If clarification needed ───┐
         │                               ▼
         │                    CodingAgentFeedback sent
         │                               │
         │                               ▼
         │                    Handoff Agent receives
         │                               │
         │                               ▼
         │                    Orchestrator escalates to PM
         │                               │
         │                               ▼
         │                    PM clarifies in tool
         │                               │
         │                               ▼
         │                    Updated payload sent back
         │                               │
         ◄───────────────────────────────┘
         │
         ▼
5. Implementation complete
         │
         ▼
6. CodingAgentFeedback with spec_feedback
         │
         ▼
7. Learning Agent ingests for model updates
```

---

### 8.6 Agent System Failure Modes

| Failure | Detection | Recovery |
|---------|-----------|----------|
| **Agent timeout** | Orchestrator monitors response time | Retry with simpler prompt, then escalate |
| **Circular escalation** | Orchestrator tracks escalation chain | Force human decision after 2 cycles |
| **Confidence collapse** | All agents return low confidence | Pause workflow, request more evidence |
| **Data inconsistency** | Validator detects conflicting states | Rollback to last consistent state |
| **External API failure** | Handoff Agent gets error | Queue for retry, notify PM if blocking |
| **Model degradation** | Learning Agent detects prediction drift | Alert, increase human review, investigate |

---

## 9. Artifact Definitions

The product produces five primary artifact types. Each is designed for specific consumers, with explicit trust mechanisms and clear relationships to existing tools.

### Artifact Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           ARTIFACT TAXONOMY                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  DECISION LAYER                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  PRODUCT DECISION                                                    │   │
│  │  "Should we build this?"                                             │   │
│  │  Consumer: PM, Leadership, Stakeholders                              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                              │
│                              ▼                                              │
│  SPECIFICATION LAYER                                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │   WRITTEN    │  │  UI CHANGE   │  │  DATA MODEL  │                      │
│  │    SPEC      │  │   PROPOSAL   │  │   CHANGE     │                      │
│  │  "What to    │  │  "How it     │  │  "What data  │                      │
│  │   build"     │  │   looks"     │  │   changes"   │                      │
│  └──────────────┘  └──────────────┘  └──────────────┘                      │
│         │                  │                  │                             │
│         └──────────────────┼──────────────────┘                             │
│                            ▼                                                │
│  EXECUTION LAYER                                                            │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  ENGINEERING TASK BREAKDOWN                                          │   │
│  │  "How to build it"                                                   │   │
│  │  Consumer: Engineers, Coding Agents                                  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 9.1 Product Decision

**What it is:** A structured record of the decision to build (or not build) a feature, including the evidence that informed it.

#### Full Artifact Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PRODUCT DECISION                                                            │
│ ID: PD-2024-047                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ DECISION                                                                    │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ Status: ✅ APPROVED                                                      ││
│ │ Decision: Build export reliability improvements                          ││
│ │ Made by: @sarah (PM) on 2024-01-18                                      ││
│ │ Confidence at decision: 82%                                              ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ PROBLEM STATEMENT                                                           │
│ Export fails for reports >10k rows, affecting 18% of active users who rely │
│ on exports for external reporting and board presentations.                  │
│                                                                             │
│ EVIDENCE SUMMARY                                                            │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ Qualitative (27 items, 4 source types)                                  ││
│ │ ├─ 23 support tickets mentioning export failures                        ││
│ │ ├─ 4 user interviews citing export as pain point                        ││
│ │ ├─ 2 churned customers cited export reliability                         ││
│ │ └─ 1 sales call where prospect asked about export limits                ││
│ │                                                                          ││
│ │ Quantitative (3 items, 2 source types)                                  ││
│ │ ├─ 34% failure rate for exports >10k rows (Datadog)                     ││
│ │ ├─ 2,400 users/month attempt large exports (Amplitude)                  ││
│ │ └─ 12 hrs/week support time on export tickets (Zendesk)                 ││
│ │                                                                          ││
│ │ [View all 30 evidence items →]                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ OPPORTUNITY SIZE                                                            │
│ ├─ Affected users: 2,400/month (18% of MAU)                                │
│ ├─ Revenue at risk: $180k ARR (3 accounts threatening churn)               │
│ ├─ Support savings: ~$5k/month (12 hrs/week × $100/hr)                     │
│ └─ Estimated impact: High (core workflow, power user segment)              │
│                                                                             │
│ ALTERNATIVES CONSIDERED                                                     │
│ ├─ Option A: Fix current export (SELECTED)                                 │
│ │   Pro: Addresses root cause. Con: Unknown complexity.                    │
│ ├─ Option B: Add export limits + messaging                                 │
│ │   Pro: Quick fix. Con: Doesn't solve problem, frustrates users.          │
│ └─ Option C: Build async export queue                                      │
│     Pro: Scales better. Con: Over-engineered for current volume.           │
│                                                                             │
│ KNOWN RISKS                                                                 │
│ ├─ Risk 1: Root cause may be infrastructure (requires platform team)       │
│ │   Mitigation: Get eng assessment before full commitment                  │
│ └─ Risk 2: Fix may not address all edge cases                              │
│     Mitigation: Phase 1 targets 90% case, iterate on edge cases            │
│                                                                             │
│ EVIDENCE GAPS (at decision time)                                            │
│ ├─ ⚠️ No engineering estimate on complexity                                │
│ └─ ⚠️ Root cause not yet diagnosed                                         │
│                                                                             │
│ DECISION AUDIT TRAIL                                                        │
│ ├─ 2024-01-15: Theme created from support ticket cluster                   │
│ ├─ 2024-01-16: Signal threshold reached (5+ sources)                       │
│ ├─ 2024-01-17: Decision brief generated, reviewed by PM                    │
│ ├─ 2024-01-18: PM approved, moved to spec authoring                        │
│ └─ 2024-02-10: OUTCOME: Shipped successfully, 91% reduction in failures   │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ LINKED ARTIFACTS                                                            │
│ ├─ Spec: SPEC-2024-047 "Export Reliability Fix"                            │
│ ├─ Tickets: LIN-4521, LIN-4522, LIN-4523, LIN-4524                         │
│ └─ Outcome: OUT-2024-047 (Success)                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Who Consumes It

| Consumer | What They Need | How They Use It |
|----------|---------------|-----------------|
| **PM (author)** | Full detail | Make and defend decisions |
| **PM peers** | Problem + evidence summary | Understand priorities, give feedback |
| **Engineering leads** | Problem + opportunity size | Assess if worth investing eng time |
| **Leadership/stakeholders** | Decision + outcome | Portfolio visibility, resource allocation |
| **Future PMs** | Full artifact | Learn patterns, reference for similar decisions |

#### Why It Is Trustworthy

| Trust Mechanism | How It Works |
|-----------------|--------------|
| **Evidence-linked** | Every claim traces to source data (click to view original) |
| **Confidence-scored** | System shows uncertainty, doesn't hide gaps |
| **Decision recorded** | Human decision is explicit, not implied by system |
| **Audit trail** | Full history of how decision evolved |
| **Outcome-tracked** | Actual results linked back, enabling calibration |
| **Alternatives shown** | Not just "what" but "why not the alternatives" |

#### Replaces/Augments Existing Tools

| Tool | Current State | How This Artifact Improves |
|------|--------------|---------------------------|
| **Notion/Confluence decision docs** | Freeform, inconsistent, no evidence links | Structured, evidence-linked, queryable |
| **Slack discussions** | Scattered, lost, no record | Captured as input, decision persisted |
| **Spreadsheet prioritization** | Static snapshot, no evidence | Dynamic, evidence-backed, auditable |
| **Verbal decisions** | No record, disputed later | Explicit record with rationale |

---

### 9.2 Written Spec

**What it is:** The complete specification package that tells engineering what to build, including PRD, user stories, acceptance criteria, and edge cases.

#### Full Artifact Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ WRITTEN SPEC                                                                │
│ ID: SPEC-2024-047                                                           │
│ Title: Export Reliability Fix                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ STATUS BAR                                                                  │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ Coverage: ████████░░ 85%  │  Flags: 0  │  Evidence: 27 linked          ││
│ │ Status: ✅ Ready for Engineering                                        ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ PRD SECTION                                                                 │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ PROBLEM STATEMENT                                                           │
│ Export fails for reports exceeding 10,000 rows. Users attempting large     │
│ exports see timeout errors or incomplete files. This affects power users    │
│ who rely on exports for board reporting and external data analysis.         │
│ [Linked: EVD-0847, EVD-0823, EVD-0831 + 20 more]                           │
│                                                                             │
│ SUCCESS METRICS                                                             │
│ ├─ Primary: Export success rate >97% for reports up to 100k rows           │
│ ├─ Secondary: Export completion time <60s for 95th percentile              │
│ ├─ Secondary: Support tickets for export reduced by 75%                    │
│ └─ Tracking: Datadog dashboard + weekly Amplitude report                   │
│                                                                             │
│ SCOPE                                                                       │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ IN SCOPE                          │ OUT OF SCOPE                        ││
│ │ ─────────────────────────────────│────────────────────────────────────││
│ │ ✓ CSV export for large datasets  │ ✗ PDF export improvements           ││
│ │ ✓ Progress indicator             │ ✗ Scheduled/recurring exports       ││
│ │ ✓ Failure recovery + retry       │ ✗ Export API for integrations       ││
│ │ ✓ User-facing error messages     │ ✗ Export templates                  ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ TECHNICAL CONSTRAINTS                                                       │
│ ├─ Must work with existing database connection pool (no new infra)         │
│ ├─ No breaking changes to export API (external integrations depend on it)  │
│ └─ Must support current browser versions (Chrome 90+, Safari 14+, FF 88+)  │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ USER STORIES                                                                │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ US-1: Reliable Export for Large Datasets                                ││
│ │ Priority: P0 │ Estimate: — │ Status: Ready                              ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │                                                                          ││
│ │ As a power user,                                                         ││
│ │ I want to export reports up to 100,000 rows,                            ││
│ │ So that I can analyze data externally and share with stakeholders.      ││
│ │                                                                          ││
│ │ ACCEPTANCE CRITERIA                                                      ││
│ │ ├─ AC-1: Export succeeds for reports with 100,000 rows                  ││
│ │ │   Evidence: [EVD-0847] "We have reports with 80k+ rows"               ││
│ │ │   Verification: Automated test with 100k row dataset                  ││
│ │ │                                                                        ││
│ │ ├─ AC-2: Export completes within 60 seconds for 95th percentile         ││
│ │ │   Evidence: [Interview #12] "I can't wait more than a minute"         ││
│ │ │   Verification: Performance test, p95 < 60s                           ││
│ │ │                                                                        ││
│ │ ├─ AC-3: Exported file is valid CSV, opens in Excel without errors      ││
│ │ │   Evidence: [EVD-0839] "File was corrupted, couldn't open"            ││
│ │ │   Verification: Automated CSV validation + manual Excel test          ││
│ │ │                                                                        ││
│ │ └─ AC-4: Export works across supported browsers                         ││
│ │     Evidence: Technical constraint                                       ││
│ │     Verification: Cross-browser test matrix                             ││
│ │                                                                          ││
│ │ EDGE CASES                                                               ││
│ │ ├─ EC-1: Report has special characters in data (unicode, quotes)        ││
│ │ │   Handling: Proper CSV escaping per RFC 4180                          ││
│ │ ├─ EC-2: User has slow internet connection                              ││
│ │ │   Handling: Chunked download, resumable if interrupted                ││
│ │ └─ EC-3: Two users export same report simultaneously                    ││
│ │     Handling: Both exports proceed independently (no queue)             ││
│ │                                                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ US-2: Progress Indicator for Long Exports                               ││
│ │ Priority: P0 │ Estimate: — │ Status: Ready                              ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │ [Full story content...]                                                  ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ US-3: Export Failure Recovery                                           ││
│ │ Priority: P1 │ Estimate: — │ Status: Ready                              ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │ [Full story content...]                                                  ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ US-4: Export Size Limits Communication                                  ││
│ │ Priority: P2 │ Estimate: — │ Status: Ready                              ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │ [Full story content...]                                                  ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ APPENDIX                                                                    │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ GLOSSARY                                                                    │
│ ├─ Large export: Reports with >10,000 rows                                 │
│ ├─ Power user: Users who export 5+ times per month                         │
│ └─ Export success: File downloads completely and opens without error       │
│                                                                             │
│ OPEN QUESTIONS (resolved)                                                   │
│ ├─ Q: What's the max row limit? A: 100k (eng confirmed feasible)          │
│ └─ Q: Retry count? A: 3 attempts with exponential backoff                  │
│                                                                             │
│ RELATED SPECS                                                               │
│ ├─ SPEC-2023-089: Initial export feature                                   │
│ └─ SPEC-2024-023: Report builder improvements                              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ VERSION HISTORY                                                             │
│ v2.3 (current) - 2024-01-20 - Resolved retry count, ready for handoff     │
│ v2.2 - 2024-01-19 - Added edge cases from eng review                       │
│ v2.1 - 2024-01-18 - Initial stories generated                              │
│ v1.0 - 2024-01-18 - PRD created from decision brief                        │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Who Consumes It

| Consumer | What They Need | How They Use It |
|----------|---------------|-----------------|
| **Engineers** | Full spec, especially AC + edge cases | Implement feature correctly |
| **Coding agents (Cursor/Claude Code)** | Structured requirements + context | Generate implementation |
| **QA/Test** | Acceptance criteria + edge cases | Write test cases |
| **Design** | Problem + scope + user stories | Create/validate UI designs |
| **PM (author)** | Full spec | Track completeness, answer questions |
| **Other PMs** | Scope section | Understand what's included/excluded |

#### Why It Is Trustworthy

| Trust Mechanism | How It Works |
|-----------------|--------------|
| **Evidence-linked requirements** | Every AC links to user evidence (not PM opinion) |
| **Coverage score** | Quantified completeness vs. best practice template |
| **Ambiguity flags** | System surfaces unclear points, PM must resolve |
| **Version history** | Track how spec evolved, who changed what |
| **Validation checks** | Consistency verified across stories and AC |
| **Outcome feedback** | Past spec quality correlated with outcomes |

#### Replaces/Augments Existing Tools

| Tool | Current State | How This Artifact Improves |
|------|--------------|---------------------------|
| **Google Docs PRDs** | Freeform, inconsistent structure, no validation | Structured, validated, evidence-linked |
| **Notion templates** | Better structure, but no intelligence | AI-generated first draft, completeness checking |
| **Jira ticket descriptions** | Often incomplete, written hastily | Generated from comprehensive spec |
| **Confluence specs** | Static, quickly outdated | Living document with version tracking |

**Key insight:** This doesn't replace PRDs—it makes PRDs better by enforcing structure, linking evidence, and catching gaps before engineering sees them.

---

### 9.3 UI Change Proposal

**What it is:** A structured description of user interface changes, serving as the bridge between PM requirements and design execution.

#### Full Artifact Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ UI CHANGE PROPOSAL                                                          │
│ ID: UI-2024-047-A                                                           │
│ Parent Spec: SPEC-2024-047                                                  │
│ User Story: US-2 (Progress Indicator for Long Exports)                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ CHANGE SUMMARY                                                              │
│ Add a progress indicator that shows export completion percentage and        │
│ estimated time remaining during large exports.                              │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ CURRENT STATE                                                               │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │  ┌──────────────────────────────────────────┐                           ││
│ │  │ Export Report                            │                           ││
│ │  │                                          │                           ││
│ │  │  [Exporting...]                          │  ← Current: Spinner only ││
│ │  │                                          │    No progress info       ││
│ │  │  (no indication of progress or time)     │    User doesn't know if   ││
│ │  │                                          │    it's working or stuck  ││
│ │  └──────────────────────────────────────────┘                           ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ User feedback: "I never know if it's working or frozen"                     │
│ [Evidence: Interview #12, EVD-0851, EVD-0852]                               │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ PROPOSED STATE                                                              │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │  ┌──────────────────────────────────────────┐                           ││
│ │  │ Export Report                            │                           ││
│ │  │                                          │                           ││
│ │  │  Exporting "Q4 Sales Report"             │                           ││
│ │  │                                          │                           ││
│ │  │  ████████████░░░░░░░░  65%               │  ← Progress bar           ││
│ │  │                                          │                           ││
│ │  │  ~12 seconds remaining                   │  ← Time estimate          ││
│ │  │  Processing 65,000 of 100,000 rows       │  ← Row count              ││
│ │  │                                          │                           ││
│ │  │  [Cancel Export]                         │  ← Cancel option          ││
│ │  │                                          │                           ││
│ │  └──────────────────────────────────────────┘                           ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ UI REQUIREMENTS                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ELEMENTS                                                                    │
│ ├─ Progress bar: Visual indicator 0-100%                                   │
│ │   - Updates every 2 seconds                                              │
│ │   - Color: brand primary (blue) for in-progress                          │
│ │   - Color: green on completion, red on failure                           │
│ │                                                                          │
│ ├─ Time estimate: "~X seconds remaining" or "~X minutes remaining"         │
│ │   - Hidden if <5 seconds remaining                                       │
│ │   - Show "Finishing up..." for final processing                          │
│ │                                                                          │
│ ├─ Row count: "Processing X of Y rows"                                     │
│ │   - Provides concrete progress sense                                     │
│ │   - Format numbers with commas (65,000 not 65000)                        │
│ │                                                                          │
│ └─ Cancel button: Allows user to abort                                     │
│     - Confirmation dialog: "Cancel export? You'll need to start over."     │
│     - Cancel cleans up partial file (no corrupt download)                  │
│                                                                             │
│ STATES                                                                      │
│ ├─ In Progress: Show all elements, progress bar animating                  │
│ ├─ Complete: "Export complete! [Download] [Export Another]"                │
│ ├─ Failed: "Export failed. [Retry] [Contact Support]"                      │
│ │   - Show error reason if available                                       │
│ └─ Cancelled: "Export cancelled. [Start New Export]"                       │
│                                                                             │
│ EDGE CASES                                                                  │
│ ├─ Very fast export (<3s): Skip progress, go straight to complete          │
│ ├─ Stalled export: If no progress for 30s, show "Taking longer than        │
│ │   expected..." with option to cancel                                      │
│ └─ Browser closed during export: On return, show "Previous export          │
│     interrupted. [Resume] [Start Over]"                                    │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ INTERACTION NOTES                                                           │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ACCESSIBILITY                                                               │
│ ├─ Progress bar has aria-valuenow, aria-valuemin, aria-valuemax            │
│ ├─ Screen reader announces: "Export 65% complete, approximately 12         │
│ │   seconds remaining"                                                      │
│ └─ Cancel button keyboard accessible (Tab + Enter)                         │
│                                                                             │
│ RESPONSIVE                                                                  │
│ ├─ Desktop: Full layout as shown                                           │
│ ├─ Tablet: Same layout, slightly smaller                                   │
│ └─ Mobile: Stack vertically, progress bar full width                       │
│                                                                             │
│ ANIMATION                                                                   │
│ ├─ Progress bar: Smooth transition between updates (200ms ease)            │
│ ├─ Completion: Brief checkmark animation                                   │
│ └─ Failure: Subtle shake + red color transition                            │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ DESIGN HANDOFF                                                              │
│ ├─ Figma link: [To be added by design]                                     │
│ ├─ Component library: Use existing ProgressBar, Button components          │
│ └─ Design review: Required before engineering starts                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ LINKED ARTIFACTS                                                            │
│ ├─ Spec: SPEC-2024-047                                                     │
│ ├─ User story: US-2                                                        │
│ └─ Evidence: Interview #12, EVD-0851, EVD-0852                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Who Consumes It

| Consumer | What They Need | How They Use It |
|----------|---------------|-----------------|
| **Designers** | Requirements, states, edge cases | Create high-fidelity mocks in Figma |
| **Engineers** | UI requirements + states | Implement UI correctly |
| **QA** | States + edge cases | Test all UI scenarios |
| **PM (author)** | Full proposal | Ensure design matches intent |

#### Why It Is Trustworthy

| Trust Mechanism | How It Works |
|-----------------|--------------|
| **Evidence-linked** | UI changes trace to user feedback |
| **State coverage** | All states explicitly defined (not discovered during dev) |
| **Edge case enumeration** | Non-obvious scenarios documented upfront |
| **Accessibility requirements** | Not an afterthought, built into spec |

#### Replaces/Augments Existing Tools

| Tool | Current State | How This Artifact Improves |
|------|--------------|---------------------------|
| **Figma comments** | Scattered, hard to find requirements | Structured requirements feed Figma |
| **PRD "wireframes" section** | Often vague sketches | Detailed state-by-state requirements |
| **Verbal design discussions** | Lost, misremembered | Documented with rationale |
| **Engineering guessing at UI** | Inconsistent, rework | Clear spec before implementation |

**Key insight:** This is NOT a Figma replacement. It's the requirements document that designers use to create Figma files, ensuring design work is grounded in user evidence.

---

### 9.4 Data Model Change

**What it is:** A structured description of data/schema changes required to support a feature, serving as the bridge between PM requirements and backend implementation.

#### Full Artifact Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ DATA MODEL CHANGE                                                           │
│ ID: DM-2024-047-A                                                           │
│ Parent Spec: SPEC-2024-047                                                  │
│ User Story: US-3 (Export Failure Recovery)                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ CHANGE SUMMARY                                                              │
│ Add export job tracking to enable progress monitoring, failure recovery,   │
│ and resumable exports.                                                      │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ CURRENT STATE                                                               │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ Exports are synchronous. No persistence of export state. If export fails,  │
│ there's no record and user must start over.                                 │
│                                                                             │
│ Current flow:                                                               │
│ 1. User clicks export                                                       │
│ 2. Server processes entire report in single request                         │
│ 3. File returned or timeout error                                           │
│ 4. No record of attempt                                                     │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ PROPOSED STATE                                                              │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ NEW ENTITY: ExportJob                                                       │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ ExportJob                                                                ││
│ │ ─────────────────────────────────────────────────────────────────────── ││
│ │ id              UUID        PRIMARY KEY                                  ││
│ │ user_id         UUID        FK → users.id, NOT NULL                      ││
│ │ report_id       UUID        FK → reports.id, NOT NULL                    ││
│ │ status          ENUM        pending|processing|completed|failed|cancelled││
│ │ progress        INTEGER     0-100, percentage complete                   ││
│ │ total_rows      INTEGER     total rows to export                         ││
│ │ processed_rows  INTEGER     rows processed so far                        ││
│ │ file_path       TEXT        path to completed file (nullable)            ││
│ │ file_size_bytes BIGINT      size of completed file (nullable)            ││
│ │ error_message   TEXT        error details if failed (nullable)           ││
│ │ retry_count     INTEGER     DEFAULT 0, max 3                             ││
│ │ created_at      TIMESTAMP   NOT NULL                                     ││
│ │ updated_at      TIMESTAMP   NOT NULL                                     ││
│ │ completed_at    TIMESTAMP   nullable                                     ││
│ │ expires_at      TIMESTAMP   when file will be deleted                    ││
│ │                                                                          ││
│ │ INDEXES                                                                  ││
│ │ ├─ idx_export_jobs_user_id (user_id)                                    ││
│ │ ├─ idx_export_jobs_status (status) WHERE status = 'processing'          ││
│ │ └─ idx_export_jobs_expires_at (expires_at) WHERE status = 'completed'   ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ENTITY RELATIONSHIPS                                                        │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │                                                                          ││
│ │  ┌────────┐         ┌────────────┐         ┌────────┐                   ││
│ │  │  User  │ 1────n  │ ExportJob  │  n────1 │ Report │                   ││
│ │  └────────┘         └────────────┘         └────────┘                   ││
│ │                                                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ DATA REQUIREMENTS                                                           │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ CONSTRAINTS                                                                 │
│ ├─ User can have max 5 concurrent export jobs (prevent abuse)              │
│ ├─ Export files expire after 24 hours (storage management)                 │
│ ├─ Retry count max 3 (prevent infinite loops)                              │
│ └─ Progress updates every 2 seconds max (prevent db spam)                  │
│                                                                             │
│ DATA LIFECYCLE                                                              │
│ ├─ Created: When user initiates export                                     │
│ ├─ Updated: Every ~1000 rows processed                                     │
│ ├─ Completed: When file ready for download                                 │
│ ├─ Expired: 24h after completion, file deleted, record kept 30 days        │
│ └─ Purged: 30 days after completion, record deleted                        │
│                                                                             │
│ PRIVACY CONSIDERATIONS                                                      │
│ ├─ ExportJob contains no PII directly                                      │
│ ├─ file_path points to user's data (access controlled)                     │
│ └─ On user deletion: cascade delete export jobs and files                  │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ MIGRATION NOTES                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ Migration type: Additive (new table, no changes to existing)               │
│ Backward compatible: Yes                                                    │
│ Rollback: DROP TABLE export_jobs                                           │
│ Data backfill: None required (new feature)                                 │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ API IMPLICATIONS                                                            │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ NEW ENDPOINTS                                                               │
│ ├─ POST /api/exports - Create export job                                   │
│ ├─ GET /api/exports/:id - Get job status + progress                        │
│ ├─ GET /api/exports/:id/download - Download completed file                 │
│ ├─ DELETE /api/exports/:id - Cancel job                                    │
│ └─ GET /api/exports - List user's recent exports                           │
│                                                                             │
│ DEPRECATED                                                                  │
│ └─ GET /api/reports/:id/export - Old synchronous export                    │
│    Deprecation: Keep for 6 months, then remove                             │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ LINKED ARTIFACTS                                                            │
│ ├─ Spec: SPEC-2024-047                                                     │
│ ├─ User story: US-3                                                        │
│ └─ UI Change: UI-2024-047-A (progress display)                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Who Consumes It

| Consumer | What They Need | How They Use It |
|----------|---------------|-----------------|
| **Backend engineers** | Schema + constraints + lifecycle | Implement data layer |
| **Database admins** | Migration details + indexes | Review and approve changes |
| **API engineers** | API implications | Design/update endpoints |
| **Security/compliance** | Privacy considerations | Ensure data handling is correct |
| **Coding agents** | Full schema context | Generate migrations + models |

#### Why It Is Trustworthy

| Trust Mechanism | How It Works |
|-----------------|--------------|
| **Linked to requirements** | Schema changes trace to user stories |
| **Lifecycle defined** | No ambiguity about data retention |
| **Migration path clear** | Backward compatibility explicitly stated |
| **Privacy documented** | Data handling requirements explicit |

#### Replaces/Augments Existing Tools

| Tool | Current State | How This Artifact Improves |
|------|--------------|---------------------------|
| **Migration files** | Technical only, no context | Context + rationale + constraints |
| **Architecture docs** | Often stale, disconnected | Living, linked to feature specs |
| **Verbal discussions** | Lost, inconsistent | Documented before implementation |
| **Eng guessing at schema** | Over/under-engineering | PM-informed, right-sized design |

**Key insight:** PMs shouldn't design databases, but they should specify data requirements. This artifact translates PM requirements into a format backend engineers can use, ensuring schema changes serve user needs.

---

### 9.5 Engineering Task Breakdown

**What it is:** The atomic work units that engineers (and coding agents) execute, with full context from the spec and clear verification criteria.

#### Full Artifact Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ENGINEERING TASK BREAKDOWN                                                  │
│ Parent Spec: SPEC-2024-047                                                  │
│ User Story: US-1 (Reliable Export for Large Datasets)                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ STORY DECOMPOSITION                                                         │
│ US-1 breaks into 4 engineering tasks + 1 QA task                           │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ TASK 1: Implement chunked export processing                                 │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ TASK: ENG-4521-1                                                        ││
│ │ Type: Backend │ Estimate: — │ Assignee: —                               ││
│ │ Depends on: None │ Blocks: ENG-4521-2, ENG-4521-3                       ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │                                                                          ││
│ │ SUMMARY                                                                  ││
│ │ Replace synchronous export with chunked processing to handle 100k rows  ││
│ │ without timeout.                                                         ││
│ │                                                                          ││
│ │ CONTEXT (for engineer/coding agent)                                      ││
│ │ ┌───────────────────────────────────────────────────────────────────┐   ││
│ │ │ WHY: 34% of exports fail for >10k rows due to request timeout.    │   ││
│ │ │      Users need exports for board reporting and analysis.          │   ││
│ │ │                                                                    │   ││
│ │ │ CURRENT: Single DB query → serialize → return in one request      │   ││
│ │ │ PROBLEM: Times out at ~15k rows (30s request limit)               │   ││
│ │ │                                                                    │   ││
│ │ │ EVIDENCE: 23 support tickets, 4 interview mentions                │   ││
│ │ │ SPEC: SPEC-2024-047, User Story US-1                              │   ││
│ │ └───────────────────────────────────────────────────────────────────┘   ││
│ │                                                                          ││
│ │ REQUIREMENTS                                                             ││
│ │ ├─ R1: Process exports in chunks of 5,000 rows                          ││
│ │ ├─ R2: Write chunks to temp file incrementally                          ││
│ │ ├─ R3: Support exports up to 100,000 rows                               ││
│ │ ├─ R4: Complete within 60s for 95th percentile                          ││
│ │ └─ R5: No breaking changes to export API response format                ││
│ │                                                                          ││
│ │ TECHNICAL APPROACH (suggested, not mandated)                             ││
│ │ ├─ Use cursor-based pagination for DB queries                           ││
│ │ ├─ Stream to temp file using existing FileService                       ││
│ │ ├─ Consider: async job queue vs streaming response                      ││
│ │ └─ Existing: See ReportService.generateChunked() pattern                ││
│ │                                                                          ││
│ │ ACCEPTANCE CRITERIA                                                      ││
│ │ ├─ AC1: Export 100k rows completes without error                        ││
│ │ │   Verify: Unit test with 100k row mock                                ││
│ │ ├─ AC2: Memory usage stays under 512MB during export                    ││
│ │ │   Verify: Memory profiling test                                       ││
│ │ ├─ AC3: p95 completion time <60s for 100k rows                          ││
│ │ │   Verify: Performance test with timing assertions                     ││
│ │ └─ AC4: Existing export API contract unchanged                          ││
│ │     Verify: Existing integration tests pass                             ││
│ │                                                                          ││
│ │ EDGE CASES TO HANDLE                                                     ││
│ │ ├─ EC1: Report has 0 rows → Return empty CSV with headers              ││
│ │ ├─ EC2: Chunk fails mid-export → Clean up temp file, throw             ││
│ │ └─ EC3: DB connection lost → Retry chunk once, then fail               ││
│ │                                                                          ││
│ │ FILES LIKELY TO CHANGE                                                   ││
│ │ ├─ src/services/ExportService.ts                                        ││
│ │ ├─ src/services/ReportService.ts                                        ││
│ │ └─ src/utils/FileService.ts                                             ││
│ │                                                                          ││
│ │ VERIFICATION                                                             ││
│ │ ├─ Run: npm test -- --grep "ExportService"                              ││
│ │ ├─ Run: npm run test:perf -- export                                     ││
│ │ └─ Manual: Export 100k row report, verify file integrity                ││
│ │                                                                          ││
│ │ DONE CRITERIA                                                            ││
│ │ ├─ [ ] All acceptance criteria tests passing                            ││
│ │ ├─ [ ] Code reviewed and approved                                       ││
│ │ ├─ [ ] No regressions in existing export tests                          ││
│ │ └─ [ ] Performance benchmarks documented                                ││
│ │                                                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ TASK 2: Add progress tracking to export job                                 │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ TASK: ENG-4521-2                                                        ││
│ │ Type: Backend │ Estimate: — │ Assignee: —                               ││
│ │ Depends on: ENG-4521-1 │ Blocks: ENG-4521-3                             ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │                                                                          ││
│ │ [Similar detailed structure...]                                          ││
│ │                                                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ TASK 3: Implement progress UI component                                     │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ TASK: ENG-4521-3                                                        ││
│ │ Type: Frontend │ Estimate: — │ Assignee: —                              ││
│ │ Depends on: ENG-4521-2 │ Blocks: None                                   ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │                                                                          ││
│ │ [Similar detailed structure...]                                          ││
│ │ Links to: UI-2024-047-A for visual spec                                 ││
│ │                                                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ TASK 4: Add CSV validation and encoding handling                            │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ TASK: ENG-4521-4                                                        ││
│ │ [Similar detailed structure...]                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ TASK 5: QA - End-to-end export testing                                      │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ ┌─────────────────────────────────────────────────────────────────────────┐│
│ │ TASK: QA-4521-1                                                         ││
│ │ Type: QA │ Estimate: — │ Assignee: —                                    ││
│ │ Depends on: ENG-4521-3, ENG-4521-4 │ Blocks: Release                    ││
│ ├─────────────────────────────────────────────────────────────────────────┤│
│ │                                                                          ││
│ │ TEST SCENARIOS (derived from acceptance criteria + edge cases)           ││
│ │ ├─ [ ] Export 100k rows succeeds                                        ││
│ │ ├─ [ ] Export 100k rows completes in <60s                               ││
│ │ ├─ [ ] Progress indicator shows accurate percentage                      ││
│ │ ├─ [ ] Cancel mid-export works correctly                                ││
│ │ ├─ [ ] Unicode characters export correctly                              ││
│ │ ├─ [ ] Concurrent exports by same user work                             ││
│ │ ├─ [ ] Export with special chars in filename works                      ││
│ │ ├─ [ ] Cross-browser: Chrome, Safari, Firefox                           ││
│ │ └─ [ ] Existing export tests still pass (regression)                    ││
│ │                                                                          ││
│ └─────────────────────────────────────────────────────────────────────────┘│
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│ DEPENDENCY GRAPH                                                            │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│   ENG-4521-1 (chunked processing)                                          │
│       │                                                                     │
│       ├──► ENG-4521-2 (progress tracking)                                  │
│       │        │                                                            │
│       │        └──► ENG-4521-3 (progress UI)                               │
│       │                 │                                                   │
│       └──► ENG-4521-4 (CSV validation)                                     │
│                │        │                                                   │
│                └────────┴──► QA-4521-1 (E2E testing)                       │
│                                   │                                         │
│                                   ▼                                         │
│                              [RELEASE]                                      │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ CODING AGENT READY                                                          │
│ Each task above can be sent to Cursor/Claude Code with full context.       │
│ See Section 8.5 for CodingAgentPayload format.                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Who Consumes It

| Consumer | What They Need | How They Use It |
|----------|---------------|-----------------|
| **Engineers** | Full task with context + criteria | Execute implementation |
| **Coding agents** | Structured task + verification | Generate code with clear scope |
| **Tech leads** | Dependency graph + estimates | Plan sprint, sequence work |
| **QA** | Test scenarios derived from AC | Comprehensive test coverage |
| **PM** | Progress visibility | Track execution status |

#### Why It Is Trustworthy

| Trust Mechanism | How It Works |
|-----------------|--------------|
| **Traced to user story** | Every task links back to user need |
| **Clear done criteria** | No ambiguity about "finished" |
| **Context provided** | Engineer understands WHY, not just WHAT |
| **Verification specified** | How to prove it works |
| **Dependencies explicit** | No surprises about sequencing |

#### Replaces/Augments Existing Tools

| Tool | Current State | How This Artifact Improves |
|------|--------------|---------------------------|
| **Jira/Linear tickets** | Often thin, missing context | Rich context, linked evidence |
| **Engineer self-decomposition** | Inconsistent, sometimes wrong scope | PM-validated breakdown |
| **Verbal explanations** | Forgotten, unavailable to coding agents | Documented, structured for AI |
| **Copy-paste requirements** | Loses traceability | Full lineage preserved |

**Key insight:** This is what gets pushed to Jira/Linear. It's also what coding agents receive. The same artifact serves both human and AI implementers, ensuring consistency.

---

### 9.6 Artifact Relationships

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        ARTIFACT RELATIONSHIP MAP                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                         ┌─────────────────────┐                             │
│                         │  PRODUCT DECISION   │                             │
│                         │     PD-2024-047     │                             │
│                         └──────────┬──────────┘                             │
│                                    │                                        │
│                           creates & links to                                │
│                                    │                                        │
│                                    ▼                                        │
│                         ┌─────────────────────┐                             │
│                         │    WRITTEN SPEC     │                             │
│                         │   SPEC-2024-047     │                             │
│                         └──────────┬──────────┘                             │
│                                    │                                        │
│              ┌─────────────────────┼─────────────────────┐                  │
│              │                     │                     │                  │
│              ▼                     ▼                     ▼                  │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐          │
│   │  UI CHANGE      │   │  DATA MODEL     │   │  ADDITIONAL     │          │
│   │  PROPOSAL       │   │  CHANGE         │   │  UI/DATA        │          │
│   │  UI-2024-047-A  │   │  DM-2024-047-A  │   │  ARTIFACTS...   │          │
│   └────────┬────────┘   └────────┬────────┘   └────────┬────────┘          │
│            │                     │                     │                    │
│            └─────────────────────┼─────────────────────┘                    │
│                                  │                                          │
│                          all feed into                                      │
│                                  │                                          │
│                                  ▼                                          │
│                      ┌─────────────────────┐                                │
│                      │   ENGINEERING       │                                │
│                      │   TASK BREAKDOWN    │                                │
│                      │   ENG-4521-*        │                                │
│                      └──────────┬──────────┘                                │
│                                 │                                           │
│                          pushed to                                          │
│                                 │                                           │
│              ┌──────────────────┼──────────────────┐                        │
│              ▼                  ▼                  ▼                        │
│        ┌──────────┐      ┌──────────┐      ┌──────────┐                    │
│        │  LINEAR  │      │  JIRA    │      │  CODING  │                    │
│        │  TICKET  │      │  TICKET  │      │  AGENT   │                    │
│        └──────────┘      └──────────┘      └──────────┘                    │
│                                                                             │
│ ═══════════════════════════════════════════════════════════════════════════│
│                                                                             │
│ TRACEABILITY: Every ticket traces back to:                                  │
│ Task → User Story → Spec → Decision → Evidence                              │
│                                                                             │
│ OUTCOME TRACKING: After ship, outcome links back to:                        │
│ Outcome → Tasks → Spec → Decision (for learning loop)                       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 10. Why We Win

### 10.1 Why This Is Hard to Build

This is not a wrapper on ChatGPT. Five things make this genuinely difficult:

#### 1. Multi-Stage Workflow State Management

```
THE PROBLEM:
PM workflows span hours to weeks. A user might:
- Upload interview on Monday
- Add support tickets Tuesday
- Review decision brief Wednesday
- Write spec Thursday-Friday
- Iterate with eng feedback next week
- Ship three weeks later
- Record outcome a month after that

Generic AI tools reset context every session.
We must maintain state across the entire lifecycle.
```

**Why it's hard:**
- Context windows are large but not infinite—can't just stuff everything in
- Need intelligent summarization without losing critical details
- Must track which evidence informed which decisions (provenance)
- Branching: user might explore multiple spec directions simultaneously

**What we build:**
- Hierarchical context management (session → project → company)
- Evidence graph with relationship tracking
- Checkpoint system for workflow state
- Intelligent context retrieval (not just "last N messages")

---

#### 2. Evidence Extraction Quality

```
THE PROBLEM:
Raw inputs are messy. Consider this interview snippet:

"Yeah so, the export thing... it's like, sometimes it works?
But when I have a lot of data, like for board meetings, it
just... [sighs] I've started using screenshots instead."

A generic LLM might extract: "User has issues with export"

We need to extract:
- Claim: Export fails for large datasets
- Trigger: Board meeting preparation (high-stakes context)
- Workaround: Using screenshots (indicates severity)
- Emotion: Frustration (sighs)
- Implied need: Reliability for important use cases
```

**Why it's hard:**
- Requires domain-specific training data (PM artifacts, not generic text)
- Must handle varied input quality (polished research vs. raw Slack)
- Confidence calibration: know when extraction is uncertain
- Entity resolution: "the export thing" = "export feature" = previous mentions

**What we build:**
- Fine-tuned extraction models for PM-specific inputs
- Multi-pass extraction with confidence scoring
- Entity linking across evidence corpus
- Human-in-the-loop for low-confidence extractions

---

#### 3. The Learning Loop That Actually Learns

```
THE PROBLEM:
Most AI products are static. Our value proposition requires:

Month 1: Generic templates, baseline quality
Month 6: Learns your company's spec style
Month 12: Predicts which evidence sources are most reliable
Month 24: Knows your product domain deeply

This isn't prompt engineering. This is a learning system.
```

**Why it's hard:**
- Outcome data is sparse (features ship monthly, not daily)
- Correlation ≠ causation (did the spec quality cause success?)
- Company-specific learning without overfitting
- Privacy: learning from patterns without exposing customer data

**What we build:**
- Outcome tracking with controlled variables
- Causal inference for spec quality → outcome relationships
- Federated learning for cross-company patterns
- Per-company fine-tuning with privacy guarantees

---

#### 4. Trust and Explainability at Every Layer

```
THE PROBLEM:
PMs are accountable for decisions. They cannot say:
"The AI told me to build this."

Every recommendation must be:
- Traceable to evidence
- Transparent about confidence
- Overridable without friction
- Auditable after the fact
```

**Why it's hard:**
- LLMs are black boxes—must add explainability layer
- Confidence calibration requires extensive testing
- Audit trails add complexity to every operation
- Balancing helpfulness with appropriate uncertainty

**What we build:**
- Evidence attribution for every generated claim
- Calibrated confidence scores (not just 0-1 floats)
- Full audit log with reasoning chains
- "Show your work" mode for any output

---

#### 5. Integration Complexity

```
THE PROBLEM:
We sit between:
- Input sources: Gong, Zendesk, Amplitude, Dovetail, Slack, CSVs...
- Output targets: Linear, Jira, Notion, Confluence, Figma...
- Coding agents: Cursor, Claude Code, Copilot...

Each integration is:
- A different API (REST, GraphQL, webhooks, file uploads)
- A different data model (tickets ≠ stories ≠ issues)
- A different auth model (OAuth, API keys, SSO)
- Constantly changing (API versions, deprecations)
```

**Why it's hard:**
- N×M integration matrix grows quadratically
- Must handle API failures gracefully
- Data model translation is lossy (Jira fields ≠ Linear fields)
- Sync vs. async, push vs. pull, real-time vs. batch

**What we build:**
- Abstraction layer for evidence sources and output targets
- Bidirectional sync with conflict resolution
- Graceful degradation when integrations fail
- Schema translation with explicit loss documentation

---

### 10.2 Why Incumbents Will Struggle to Copy It

#### The Incumbent Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        COMPETITIVE LANDSCAPE                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                    HORIZONTAL TOOLS                                         │
│                    (write anything)                                         │
│                          │                                                  │
│              ┌───────────┴───────────┐                                      │
│              ▼                       ▼                                      │
│        ┌──────────┐           ┌──────────┐                                  │
│        │  NOTION  │           │ GOOGLE   │                                  │
│        │CONFLUENCE│           │   DOCS   │                                  │
│        └──────────┘           └──────────┘                                  │
│                                                                             │
│         PM WORKFLOW ──────────────────────────────────────────────────►     │
│                                                                             │
│    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐            │
│    │ PRODUCT  │    │   OUR    │    │  JIRA    │    │  CURSOR  │            │
│    │  BOARD   │    │ PRODUCT  │    │  LINEAR  │    │  CLAUDE  │            │
│    │   AHA!   │    │          │    │          │    │   CODE   │            │
│    └──────────┘    └──────────┘    └──────────┘    └──────────┘            │
│         │                │                │                │                │
│    Prioritize       Spec the         Execute the      Build the            │
│    what to build    solution         work             code                  │
│                                                                             │
│    ◄─────────── INCUMBENTS' TERRITORY ───────────►  ◄── NEW ENTRANTS ──►   │
│                                                                             │
│              THE GAP: Spec authoring is unowned.                           │
│              We own the critical middle.                                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Why Each Incumbent Can't Copy Us

| Incumbent | Their Core Business | Why They Won't/Can't Build This |
|-----------|--------------------|---------------------------------|
| **Notion** | General-purpose workspace | Horizontal by design. Adding PM-specific AI would alienate other users. Their moat is flexibility, not depth. Can't optimize for one workflow without losing generality. |
| **Confluence** | Enterprise documentation | Owned by Atlassian, who owns Jira. Would compete with Jira's roadmap features. Enterprise sales cycles mean slow iteration. AI features will be generic. |
| **Jira/Linear** | Ticket management | They start AFTER the thinking is done. Expanding backward into discovery/spec is a different product. Linear might try, but it would bloat their clean UX. |
| **Productboard** | Roadmapping + prioritization | Close to our space, but focused on "what to build" not "how to spec it." Feature request aggregation ≠ spec authoring. Different buyer (VP Product vs. IC PM). |
| **Aha!** | Roadmapping + strategy | Enterprise-focused. Their AI will be conservative and slow. Not built for the hands-on PM; built for PM leaders. |
| **ChatGPT/Claude** | General-purpose AI | No workflow, no persistence, no evidence linking. You'd need to re-explain your product every conversation. Can't learn your company's patterns. |

#### The Real Moat: Data Compounds

```
MONTH 1:
┌─────────────────────────────────────────┐
│ User has: Generic templates             │
│ System knows: Nothing about this company│
│ Value: 2x faster than Google Docs       │
└─────────────────────────────────────────┘

MONTH 6:
┌─────────────────────────────────────────┐
│ User has: 50+ evidence items            │
│           12 completed specs            │
│           6 shipped outcomes            │
│ System knows: Their spec style          │
│               Which sources are reliable│
│               What edge cases they miss │
│ Value: 4x faster, 50% fewer eng questions│
└─────────────────────────────────────────┘

MONTH 24:
┌─────────────────────────────────────────┐
│ User has: 500+ evidence items           │
│           100+ completed specs          │
│           80+ outcomes with learnings   │
│ System knows: Deep product domain       │
│               PM's personal patterns    │
│               Company's quality bar     │
│               What predicts success     │
│ Value: Institutional knowledge captured │
│        New PMs onboard faster           │
│        Spec quality is consistent       │
└─────────────────────────────────────────┘
```

**The switching cost isn't the tool. It's the accumulated intelligence.**

An incumbent could copy our features. They can't copy:
- 18 months of evidence corpus
- Learned patterns from 100 shipped specs
- Calibrated confidence models for this company
- The PM's muscle memory

---

### 10.3 Why Teams Keep Using It After the First Week

#### The Retention Ladder

Most tools have "Day 1 magic" that fades. We design for compounding value:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          RETENTION MECHANICS                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ WEEK 1: First Value                                                         │
│ ├─ "I wrote a PRD in 20 minutes instead of 3 hours"                        │
│ ├─ "The edge cases it suggested were things I'd have missed"               │
│ └─ Hook: Time savings on a painful task                                    │
│                                                                             │
│ MONTH 1: Pattern Recognition                                                │
│ ├─ "It remembered that we always need GDPR considerations"                 │
│ ├─ "It linked my new spec to the related feature from last quarter"        │
│ └─ Hook: Continuity that generic tools can't provide                       │
│                                                                             │
│ MONTH 3: Team Adoption                                                      │
│ ├─ "Engineering started requesting specs through the tool"                 │
│ ├─ "My PM peers can see my evidence and build on it"                       │
│ └─ Hook: Becomes team infrastructure, not personal tool                    │
│                                                                             │
│ MONTH 6: Outcome Learning                                                   │
│ ├─ "It told me my checkout specs have 20% more rework than average"        │
│ ├─ "It warned me this pattern led to a rollback last time"                 │
│ └─ Hook: Personalized coaching that improves MY performance                │
│                                                                             │
│ YEAR 1: Institutional Memory                                                │
│ ├─ "New PM onboarded by reading our evidence corpus"                       │
│ ├─ "We can see why we made decisions 9 months ago"                         │
│ └─ Hook: Organizational knowledge that would be lost otherwise             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Four Retention Loops

**Loop 1: Evidence Accumulation**
```
Add evidence → Better pattern recognition → More valuable synthesis
     ↑                                              │
     └──────────────────────────────────────────────┘
```
Every interview uploaded, every support ticket connected makes the system smarter. Users feel this investment and don't want to lose it.

**Loop 2: Spec Quality Feedback**
```
Write spec → Ship feature → Record outcome → Improve templates
     ↑                                              │
     └──────────────────────────────────────────────┘
```
The tool gets measurably better at helping THIS user write specs. Generic tools can't do this.

**Loop 3: Team Network Effects**
```
PM A uses tool → Creates evidence/specs → PM B references them → Both benefit
        ↑                                                            │
        └────────────────────────────────────────────────────────────┘
```
Value increases with team adoption. A PM using it alone gets 70% value; a PM team gets 150%.

**Loop 4: Engineering Dependency**
```
Specs are better → Eng expects this quality → Eng asks for specs here → PM must use tool
        ↑                                                                      │
        └──────────────────────────────────────────────────────────────────────┘
```
Once engineering experiences good specs, they pull PMs toward the tool. This is our enterprise wedge.

#### What Makes Users Churnable (And How We Prevent It)

| Churn Risk | Why It Happens | How We Prevent |
|------------|---------------|----------------|
| **"I only needed it once"** | User sees it as a one-time accelerator | Learning loop shows value over time; evidence accumulates |
| **"AI quality degraded"** | Model updates break workflows | Stability guarantees; user can pin to previous behavior |
| **"My process changed"** | Company shifts methodology | Configurable workflows; not opinionated about process |
| **"Eng doesn't use our specs anyway"** | Output isn't valued | Make specs so good eng demands them; coding agent integration |
| **"Too expensive for what it does"** | ROI not clear | Quantified time savings; outcome tracking shows impact |

---

### 10.4 What Makes This a Platform, Not a Feature

#### The Feature Trap

```
FEATURE: "AI-powered PRD writing"
├─ Could be built by Notion in 3 months
├─ Could be a ChatGPT prompt template
├─ Defensibility: None
└─ Outcome: Race to zero margin

PLATFORM: "The intelligence layer for product development"
├─ Evidence corpus as shared data layer
├─ Spec format as interchange standard
├─ Integration hub between discovery and execution
├─ Third-party agents and templates
└─ Defensibility: Network effects + data + ecosystem
```

#### Platform Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PLATFORM ARCHITECTURE                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                        THIRD-PARTY ECOSYSTEM                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │  TEMPLATE   │  │   CUSTOM    │  │ INDUSTRY    │  │  AGENCY     │        │
│  │  PROVIDERS  │  │   AGENTS    │  │  PLUGINS    │  │  SERVICES   │        │
│  │             │  │             │  │             │  │             │        │
│  │ "SaaS Spec  │  │ "Our edge   │  │ "HIPAA      │  │ "We write   │        │
│  │  Template"  │  │  case agent"│  │  compliance │  │  specs for  │        │
│  │             │  │             │  │  checker"   │  │  you"       │        │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘        │
│         │                │                │                │                │
│         └────────────────┴────────────────┴────────────────┘                │
│                                    │                                        │
│                            PLATFORM APIs                                    │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                                                                       │  │
│  │  Evidence API    Spec API    Agent API    Integration API            │  │
│  │  - Read/write    - Create    - Register    - Connect sources         │  │
│  │  - Query         - Validate  - Execute     - Push outputs            │  │
│  │  - Subscribe     - Export    - Configure   - Sync state              │  │
│  │                                                                       │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                    │                                        │
│                              CORE PLATFORM                                  │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                                                                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                   │  │
│  │  │  EVIDENCE   │  │    SPEC     │  │  LEARNING   │                   │  │
│  │  │   STORE     │  │   ENGINE    │  │    LOOP     │                   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘                   │  │
│  │                                                                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                   │  │
│  │  │   AGENT     │  │   TRUST     │  │ INTEGRATION │                   │  │
│  │  │ORCHESTRATOR │  │   LAYER     │  │     HUB     │                   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘                   │  │
│  │                                                                       │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                    │                                        │
│                            INPUT SOURCES                                    │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐        │
│  │  GONG  │ │ZENDESK │ │AMPLITUDE│ │DOVETAIL│ │ SLACK  │ │  CSV   │        │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘        │
│                                    │                                        │
│                           OUTPUT TARGETS                                    │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐        │
│  │ LINEAR │ │  JIRA  │ │ NOTION │ │ FIGMA  │ │ CURSOR │ │ CLAUDE │        │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘        │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Platform Expansion Paths

**Path 1: Vertical Expansion (Other Roles)**
```
YEAR 1: Product Managers (core)
YEAR 2: Technical Program Managers (similar workflow, different artifacts)
YEAR 3: Solutions Engineers (customer-facing specs)
YEAR 4: Business Analysts (enterprise equivalent)
```
Same evidence layer, different spec types. Once we own the evidence corpus, expanding to adjacent roles is natural.

**Path 2: Horizontal Expansion (Template Marketplace)**
```
┌─────────────────────────────────────────────────────────────────┐
│ TEMPLATE MARKETPLACE                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ INDUSTRY TEMPLATES                                              │
│ ├─ Fintech PRD Template (compliance sections built-in)         │
│ ├─ Healthcare Spec Template (HIPAA considerations)             │
│ └─ E-commerce User Story Format (conversion-focused)           │
│                                                                 │
│ METHODOLOGY TEMPLATES                                           │
│ ├─ Jobs-to-be-Done Spec Format                                 │
│ ├─ Shape Up Pitch Template                                     │
│ └─ Amazon Working Backwards Format                             │
│                                                                 │
│ COMPANY-SHARED TEMPLATES                                        │
│ ├─ Stripe's PRD format (famous, in demand)                     │
│ └─ Airbnb's spec template (community contribution)             │
│                                                                 │
│ Revenue: 30% take rate on paid templates                       │
│ Moat: Network effects (popular templates attract users)        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Path 3: Integration as Moat**
```
┌─────────────────────────────────────────────────────────────────┐
│ INTEGRATION NETWORK EFFECTS                                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ PHASE 1: We integrate with tools                                │
│ └─ We connect to Jira, Linear, Zendesk, etc.                   │
│                                                                 │
│ PHASE 2: Tools integrate with us                                │
│ └─ Linear adds "Import from [Our Tool]" button                 │
│ └─ Cursor adds "Load spec from [Our Tool]" context             │
│                                                                 │
│ PHASE 3: We become the interchange layer                        │
│ └─ Tools A and B connect through our evidence format           │
│ └─ Our spec schema becomes a de facto standard                 │
│ └─ Switching to competitor means losing integrations           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Path 4: The AI Agent Hub**
```
TODAY: Our agents → Coding agents (Cursor, Claude Code)

FUTURE:
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              OUR PLATFORM (SPEC INTELLIGENCE)             │  │
│  └──────────────────────────────────────────────────────────┘  │
│         │              │              │              │          │
│         ▼              ▼              ▼              ▼          │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│   │  CODING  │  │  DESIGN  │  │  TEST    │  │  DEPLOY  │      │
│   │  AGENTS  │  │  AGENTS  │  │  AGENTS  │  │  AGENTS  │      │
│   │          │  │          │  │          │  │          │      │
│   │ Cursor   │  │ Future   │  │ Future   │  │ Future   │      │
│   │ Claude   │  │ Figma AI │  │ QA AI    │  │ CI/CD AI │      │
│   └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
│                                                                 │
│  We become the "requirements source of truth" for all agents.  │
│  Every AI in the development pipeline reads our specs.         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### Why This Is a Platform, Summarized

| Dimension | Feature | Platform |
|-----------|---------|----------|
| **Defensibility** | Can be copied | Network effects + data moat |
| **Pricing power** | Race to commodity | Value-based, can increase |
| **Growth** | Linear (sales effort) | Non-linear (ecosystem pulls users) |
| **Stickiness** | Low (swap for better feature) | High (switching loses ecosystem) |
| **Exit value** | Acqui-hire | Strategic acquisition or IPO |

---

### 10.5 The Winning Narrative (One Paragraph)

**For investors:**
> We're building the intelligence layer for product development. Today, product managers waste 30% of their time translating user needs into engineering specs—using generic tools that don't understand their workflow. We've built an AI-native workspace that ingests raw discovery (interviews, support tickets, analytics), synthesizes it into evidence-backed decisions, and produces specs that coding agents can execute. Unlike horizontal tools (Notion) or ticket systems (Jira), we own the critical middle: where ambiguous problems become precise requirements. Our moat is data that compounds—every spec written and outcome recorded makes the system smarter for that company. Incumbents can copy features; they can't copy 18 months of accumulated intelligence. We're not a writing tool. We're the operating system for how products get built.

---

## Next Phase

Product specification is complete. Next steps:
1. MVP scope definition (what ships in V1)
2. Technical architecture
3. Go-to-market strategy

*Ready to proceed on request.*

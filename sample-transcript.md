# Customer Interview - Sarah Chen, Product Manager at TechCorp
Date: January 15, 2024
Interviewer: Alex Johnson

---

## Background

**Alex:** Thanks for taking the time today, Sarah. Can you start by telling me about your role?

**Sarah:** Sure! I'm a product manager at TechCorp. We're a B2B SaaS company with about 200 employees. I manage our core analytics dashboard product. I've been in this role for about two years now.

**Alex:** Great. And what does your typical week look like?

**Sarah:** Honestly, it's chaotic. I spend probably 30% of my time in meetings - standups, stakeholder syncs, customer calls. Another 30% writing specs and documentation. The rest is a mix of data analysis, roadmap planning, and putting out fires.

---

## Pain Points Discussion

**Alex:** Let's talk about your biggest frustrations. What's the hardest part of your job right now?

**Sarah:** Oh god, where do I start? The biggest pain point is definitely the gap between what I write in specs and what engineering actually builds. I'll spend days writing a detailed PRD, and then during development, I get constant Slack messages asking for clarification.

**Alex:** Can you give me a specific example?

**Sarah:** Last month, I wrote a spec for a new filtering feature. I thought it was comprehensive - user stories, acceptance criteria, the works. But when engineering started building, they found like 15 edge cases I hadn't considered. What happens when a user applies conflicting filters? What about performance with large datasets? I hadn't thought through any of that.

**Alex:** How much time did that cost you?

**Sarah:** Easily an extra week of back-and-forth. And then we had to cut scope at the last minute because we were behind. It was super frustrating for everyone.

---

## Current Tools

**Alex:** What tools do you currently use for writing specs?

**Sarah:** Mostly Google Docs. Sometimes Notion. We've tried a few PM-specific tools but nothing stuck.

**Alex:** Why didn't they stick?

**Sarah:** They're either too rigid - like they force you into a template that doesn't fit our workflow - or they're just glorified text editors. What I really need is something that helps me think through the edge cases before engineering starts. Like, actively challenges my assumptions.

**Alex:** That's interesting. Tell me more about that.

**Sarah:** When I write specs, I'm often in tunnel vision mode. I'm focused on the happy path - the main user journey. But then engineering asks "what about this scenario?" and I realize I never considered it. I wish there was something that could look at my spec and say "hey, have you thought about what happens when X?"

---

## Feature Requests

**Alex:** If you could wave a magic wand and have any tool, what would it do?

**Sarah:** First, it would help me extract insights from customer interviews automatically. I do maybe 5-10 customer calls a month, and synthesizing all that feedback into actionable themes takes forever. Half the time I forget important details because I didn't capture them properly.

**Alex:** What else?

**Sarah:** It would help me make decisions about what to build. Right now, prioritization is mostly gut feel plus whoever shouts loudest. I want something that looks at all the customer feedback and says "based on the evidence, here's what you should focus on."

**Alex:** How do you prioritize today?

**Sarah:** We use a basic scoring system - impact vs effort. But the "impact" part is basically made up. We guess how many customers want something based on a few loud voices. We don't have a systematic way to aggregate all our customer feedback.

---

## Workflow Details

**Alex:** Walk me through your process when you decide to build something new.

**Sarah:** Okay, so it usually starts with me reviewing feedback from various sources - support tickets, sales calls, customer interviews. I try to find patterns. Then I write up a brief proposal, get buy-in from leadership, and start on the full spec.

**Alex:** How long does the spec take?

**Sarah:** Depends on complexity, but usually 3-5 days for a medium-sized feature. And that's just the first draft. Then there's review cycles, feedback incorporation... it can drag on for weeks.

**Alex:** What's the handoff to engineering like?

**Sarah:** We have a kickoff meeting where I walk through the spec. Then engineers ask questions - usually a lot of questions. I create Jira tickets based on the spec, and they start working.

**Alex:** Do you ever get feedback that your specs are unclear?

**Sarah:** All the time. Our tech lead constantly tells me "this is too vague" or "you need to define the error states." He's right, but it's hard to anticipate everything engineers need to know.

---

## Impact of Problems

**Alex:** How do these issues affect your team?

**Sarah:** Honestly, it slows everything down. We probably ship 30% slower than we could because of spec rework and clarification loops. And it's demoralizing - engineers hate building something only to find out it's wrong, and I hate feeling like I'm the bottleneck.

**Alex:** Have you tried to solve this before?

**Sarah:** We tried having engineers join the spec process earlier, but they're stretched thin and don't have time. We tried using templates, but they became checkbox exercises rather than actually improving quality. Nothing really worked.

---

## Closing

**Alex:** Any final thoughts on what would make your job easier?

**Sarah:** I want to spend less time on the mechanical parts of PM work - synthesizing feedback, writing specs, creating tickets - and more time on strategy and talking to customers. If AI could handle the former, I'd be thrilled.

**Alex:** Thanks so much, Sarah. This was really helpful.

**Sarah:** Happy to help! Let me know if you build something - I'd love to try it.

---

# Customer Interview - Marcus Williams, Senior PM at DataFlow
Date: January 18, 2024
Interviewer: Alex Johnson

---

## Background

**Alex:** Marcus, thanks for joining. Tell me about your role.

**Marcus:** I'm a senior PM at DataFlow, a data integration platform. About 500 employees, Series C. I own our enterprise integrations product - all the connectors to Salesforce, HubSpot, etc.

---

## Pain Points

**Alex:** What keeps you up at night?

**Marcus:** Technical debt in our specs, honestly. We've built 50+ integrations over 3 years, and there's no consistency in how they were specified. Every PM had their own style. Now when we need to update something, we're digging through docs trying to understand what was actually built versus what was specced.

**Alex:** How does that affect your work?

**Marcus:** Maintenance is a nightmare. A customer reports a bug, and we can't tell if it's a bug or just undocumented behavior. We end up reverse-engineering our own product from the code.

**Alex:** What would help?

**Marcus:** Structured specs with proper version history. And some way to link specs to the actual implementation, so we can trace back why decisions were made.

---

## Decision Making

**Alex:** How do you decide what integrations to build?

**Marcus:** It's mostly reactive. Sales closes a big deal contingent on a new integration, and suddenly that's top priority. We don't have a systematic way to evaluate which integrations would have the most impact across our customer base.

**Alex:** Does that cause problems?

**Marcus:** Absolutely. We've built integrations that only one customer uses, while ignoring ones that dozens of prospects have asked for. Our prioritization is broken.

**Alex:** What would better prioritization look like?

**Marcus:** Something that aggregates all the signals - support tickets, sales requests, usage data, churn reasons - and gives us an evidence-based view of what matters most. Not just who's shouting loudest.

---

## Current Process

**Alex:** Describe your spec process.

**Marcus:** Confluence. Templates that nobody follows. The quality varies wildly based on who wrote it and how rushed they were.

**Alex:** What's missing from your templates?

**Marcus:** They don't prompt you to think about the hard stuff. Error handling, edge cases, backwards compatibility - you have to remember to include those. Junior PMs especially miss them.

**Alex:** What happens when specs are incomplete?

**Marcus:** Engineers fill in the gaps themselves, usually without telling PM. Then QA finds inconsistencies. Then we have meetings to figure out what the actual requirements are. It's a mess.

---

## Closing

**Alex:** What would your ideal tool do?

**Marcus:** Three things: First, help me synthesize customer feedback from all our sources. Second, help me make evidence-based prioritization decisions. Third, help me write complete specs that engineering can actually build from without 50 questions.

**Alex:** And if it could only do one?

**Marcus:** The spec writing, probably. That's where the most time is wasted right now.

---

# Customer Interview - Priya Patel, PM at FinServe
Date: January 22, 2024
Interviewer: Alex Johnson

---

## Background

**Alex:** Priya, thanks for chatting. What's your role?

**Priya:** I'm a PM at FinServe, a fintech startup. Series A, about 50 people. I'm the only PM, so I own the entire product.

---

## Pain Points

**Alex:** What's your biggest challenge?

**Priya:** Time. There's just not enough of it. I'm doing PM work, research, design reviews, support escalations... I can't go deep on anything because I'm spread too thin.

**Alex:** Where does most of your time go?

**Priya:** Admin stuff, honestly. Creating Jira tickets from specs, updating stakeholders, documenting decisions. If I could automate all that, I'd have way more time for the strategic work.

**Alex:** Tell me about creating Jira tickets.

**Priya:** It's tedious. I write a spec, then I have to manually break it down into tickets, copy over the acceptance criteria, set up dependencies... It takes hours and it's error-prone. Sometimes I miss things and engineering gets confused.

---

## Feature Requests

**Alex:** What would make your life easier?

**Priya:** Auto-generated tickets from specs. Like, I write the spec once, and the system creates properly formatted Jira tickets with all the details. That alone would save me half a day per feature.

**Alex:** What else?

**Priya:** Better synthesis of customer feedback. I have recordings of dozens of user interviews but no time to go through them all. I need something that can pull out the key insights automatically.

---

## Current Tools

**Alex:** What tools do you use?

**Priya:** Google Docs for specs, Jira for tickets, Notion for roadmap, Figma for design. They don't talk to each other, so I'm constantly copy-pasting.

**Alex:** Have you looked at integrated tools?

**Priya:** Yeah, but they're either too expensive for our stage or too complex. I need something simple that just works.

---

## Closing

**Alex:** Final thoughts?

**Priya:** AI is going to change PM work dramatically. Right now I spend maybe 20% of my time on actual product thinking and 80% on execution overhead. I want to flip that ratio.

**Alex:** Thanks, Priya. Really appreciate your time.

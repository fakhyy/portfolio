---
title: 'The 2026 software engineering reset: AI made code cheap and judgment expensive'
description: 'Nearly every developer uses AI now, but review queues, code health and the junior job market tell a different story. What the 2025–2026 data shows, and what to learn next.'
pubDate: 'Dec 21 2026 10:00'
heroImage: '../../assets/covers/the-2026-software-engineering-reset.webp'
heroAlt: 'A hand-drawn diagram titled "The 2026 Software Engineering Reset": a robot at a laptop labelled "AI makes code cheap" and a brain in sunglasses labelled "Judgment expensive" lead to a rise of higher-level engineering and a focus on thinking, not just coding.'
tags: ['ai-agents', 'software-engineering', 'careers']
---

Almost every developer uses AI now. Depending on the survey, somewhere between 83% and 90% of developers work with AI tools, and a median developer spends about two hours a day with them.[^so2026][^dora]

So adoption isn't the interesting question anymore.

The interesting question is what happened _after_ adoption: to code quality, to review queues, to hiring, and to how people should be learning this job.

I went through the public studies, developer surveys, labor-market data and company disclosures from 2025 through December 2026. Where the numbers conflict, I'll say so. The short version fits in one line:

**AI made code cheap and judgment expensive.**

## The bottleneck moved from writing code to verifying it

The largest operational dataset we have comes from LinearB: 8.1 million pull requests from 4,800 teams in 42 countries.[^linearb] It doesn't show a writing problem. It shows a review problem:

| Signal | 2026 reading |
| --- | --- |
| PRs merged within 30 days | 32.7% AI-assisted vs 84.5% unassisted |
| Time waiting for first review | 4.6x longer (5.3x for agentic PRs) |
| PR size at the 75th percentile | 157 lines unassisted vs 400+ AI-assisted |
| PRs that refactor existing code | Near zero for AI-assisted |

The sentiment data points the same way. In Sonar's survey, 96% of developers don't fully trust AI-generated code, yet only 48% always check it before committing. 38% say AI code is harder to review, and 53% say it often _looks_ correct but isn't reliable.[^sonar] Stack Overflow's 2026 data shows that only 9.6% of developers use AI answers as-is. Most validate by running the code locally or comparing it against the codebase.[^so2026]

A caveat: merge rates also depend on PR size, repo norms and what counts as "AI-assisted." Treat the gap as a direction, not a precise causal estimate. But it's a strong direction.

**We've optimized the cheap part of the pipeline and overloaded the expensive part.**

## Code health is getting measurably worse

GitClear analyzed 623 million changed lines from 2023 to 2026 and tracked eight code-quality signals.[^gitclear] A few stand out:

- Duplicated code blocks rose **81%**.
- Refactored (moved) code fell from 13% to **3.8%** of changed lines.
- Two-week code churn rose 15%.
- Function connectivity fell **35%**.
- Error-masking constructs rose 47%.
- Heavy AI users produced 4–10x more output, but reported only a **25%** velocity gain over their own past work.

Read carefully, this doesn't say AI writes bad code. It says AI writes _disconnected, additive_ code, and that teams are under-investing in the integration work that keeps a codebase coherent. That cost doesn't vanish. It shows up later as slower delivery.

Security follows the same pattern. One analysis of vibe-coded applications found 434 exploitable issues, 23 of them critical, including hardcoded secrets and debug-mode remote code execution.[^securityweek] And 35% of developers access AI coding tools through personal accounts rather than work-sanctioned ones.[^sonar] That's a governance problem hiding inside a productivity story.

## The productivity "paradox" isn't really a paradox

You've probably seen both of these headlines:

- **AI makes developers faster.** Field experiments with 4,867 developers at Microsoft, Accenture and a Fortune 100 company found 26% more completed tasks. Juniors gained 27–39%, seniors 8–13%.[^mitsloan]
- **AI makes developers slower.** METR's randomized trial found experienced open-source developers were 19% _slower_ on real issues in mature repos. They expected a 24% speedup and still believed afterward that they had been 20% faster.[^metr]

Both can be true. Speedups are real in constrained, familiar work. Slowdowns are real in mature codebases where context is tacit and review is expensive. And at the organization level, gains are capped by review and integration capacity, which is exactly what the LinearB and GitClear data show.

DORA's framing fits this well: AI is an **amplifier** of a team's existing strengths and dysfunctions, not a substitute for engineering discipline.[^dora]

So productivity is no longer a property of the tool. It's a property of the tool, the codebase, the review system and the type of task together. "Learn AI tools" is optimizing the variable with the weakest link to outcomes.

## The job market split instead of collapsing

The labor story is usually told with one number. It needs at least three.

**Postings are recovering, but unevenly.** Software job postings are up about 15% from their February 2025 trough, but still roughly 27.5% below February 2020. Senior roles drove 71% of the increase.[^indeed]

**The junior rung is the real casualty.** Junior postings are down 64%, and the junior share of hires fell from 15% to 7%.[^sojobs] New-grad hiring at large tech companies is down about 65% compared with 2019.[^signalfire] Stanford's research on young workers suggests that this adjustment is happening mostly by _not hiring_ juniors, rather than through layoffs.[^stanford][^bootdev] The barrier is at the front door.

**The bar went up.** Postings asking for two years of experience or less fell from 19.3% to 14.1%, while those asking for 10+ years rose from 10.7% to 15.9%. Mentions of problem-solving, communication and collaboration rose 18% in entry-level postings, while mentions of named tools fell 11%.[^fortune]

A causality warning: companies cite AI when announcing cuts, but those cuts also reflect post-2021 overhiring, interest rates and plain restructuring. AI is a real and growing factor. It's also a convenient label.

## What companies are actually betting on

Across large employers the playbook has converged: **set AI usage targets, shrink or reshape headcount, spend the savings on compute.**

- **Alphabet** says 75% of its new code is AI-generated, up from 25% in 2024, with 2026 capex guidance of $175–185 billion.[^reuters]
- **Meta** has tied engineer goals to AI adoption, with some orgs targeting 50–80% AI-assisted code.[^businessinsider] Note that targets like these measure _usage_, not delivered value.
- **Microsoft** offered voluntary exits to about 60,000 employees. Gartner expects only 5–7% to accept, so this is a restructuring signal, not a 60,000-person layoff.[^cnbcmicrosoft] Its Cowork product was built by a team of 11 developers directing agents.[^fortunemicrosoft]
- **Amazon** cut 16,000 corporate roles in January 2026 after 14,000 in October 2025, alongside about $125 billion in capex.[^cnbcamazon]
- **Block** cut nearly half its staff and cited AI.[^bbc] Its own employees say AI can't do their jobs.[^guardian]
- **Salesforce** described its engineers as about 30% more productive, not 100%: a rare public step back from maximal claims.[^salesforceben]
- **Klarna** replaced customer-service staff with an AI assistant, then rehired humans over quality.[^cxdive]

The single most telling ratio: Microsoft, Alphabet, Amazon and Meta added nearly $500 billion in revenue (+44%) over three years, while their combined headcount grew about 2%.[^dcd] Hyperscaler capex is on track for about $900 billion in 2026.[^morningstar]

There's a correction coming as well. Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027 because of cost, unclear value or weak risk controls.[^gartner]

## What to learn now

The old path was easy to follow: learn a language, build some CRUD projects, get a junior role, learn on the job. In 2026 that middle rung is the one under pressure. Here's the curriculum I think the data supports, in three layers.

**Layer 1: Fundamentals (the part AI can't do for you)**

- Debugging from first principles: reading stack traces, bisecting, reproducing, writing a failing test.
- Data: SQL, schema design, indexes, transactions.
- Systems: HTTP, auth, queues, caching, concurrency, deployment, observability.
- Security: OWASP basics, secrets, authorization models.
- Reading code you didn't write, quickly, including large diffs.

**Layer 2: AI systems engineering (the new middle layer)**

- Context design: what goes into the window, in what order, with which tools.
- Evaluation: small eval sets, regression suites, acceptance criteria an agent can be graded against.
- Agent orchestration: tool surfaces, MCP, permissions, sandboxing, cost budgets.
- Spec-driven development: writing contracts precise enough to review generated code against.[^ibm]
- Review engineering: small diffs, risk-based review, automated checks that make AI output cheaper to trust.

**Layer 3: Judgment and product (the differentiator)**

- Depth in a domain: payments, health, logistics, whatever your market is.
- Economics: what a feature costs to _run_, not just to build.
- Writing decisions and trade-offs clearly.
- Taste: knowing which 20% of the codebase deserves human attention.

And a 12-month plan that matches the evidence:

| Quarter | Focus | Output |
| --- | --- | --- |
| Q1 | Fundamentals under constraints | Rebuild one non-trivial system without AI. Write a postmortem for every bug. |
| Q2 | Verification | Fix 10 issues in an unfamiliar open-source repo, writing the test first each time. |
| Q3 | AI systems engineering | Build an agent with a graded eval set, cost tracking and a failure taxonomy. |
| Q4 | Domain and proof of work | Ship something real people use in a narrow domain. Measure reliability, not lines of code. |

What I'd **deprioritize**: tutorial portfolios an agent can reproduce in an afternoon, "prompt engineering" as a standalone identity, and breadth without depth.

## A note for developers in Pakistan and similar markets

Pakistan's IT and IT-enabled services exports hit a record $4.6 billion in FY2025-26, up about 20%.[^dawn][^tribune] That looks great, but India shows the other side: its top five IT firms added only 17 net employees in the first nine months of FY26, compared with 17,764 a year earlier.[^computerworld]

Export growth and flat headcount can happen together. Body-shop capacity is being repriced downward, and product, platform and AI-integration capability is being repriced upward. Three moves make sense to me:

1. **Sell verification and integration.** The global bottleneck is review capacity. Teams that can audit, test and harden AI-generated code are harder to replace than teams that compete on coding hours.
2. **Build for a vertical.** Domain-specific product work in fintech, health, logistics or agriculture is where margins survive.
3. **Treat certificates as a signal, not proof.** Proof of shipped work is what's scarce.

## What would change my mind

To be fair to both sides:

- **The pessimistic case is wrong if** AI-assisted merge rates converge with human PRs as review tooling improves, junior hiring recovers, and refactoring and connectivity metrics stabilize.
- **The optimistic case is wrong if** AI-assisted merge rates stay near 30%, duplication and churn keep climbing for another year, and agentic project cancellations exceed Gartner's forecast.

I'll be watching both.

## The takeaway

Software engineering isn't being automated out of existence. It's being re-layered. Writing code became abundant, so the scarce skills moved in two directions at once: _down_ into systems, data, security and debugging, and _up_ into specification, evaluation, review and domain judgment.

The people pulling ahead stopped asking _"which AI tool should I learn?"_ and started asking:

**"What can I prove, and who can verify it?"**

---

_This post is based on the research report_ The 2026 Software Engineering Reset _(December 2026), which covers public research, developer surveys, labor-market data and company disclosures from 2025 through December 2026. Sources are listed below._

[^so2026]: Stack Overflow, [Developer Survey 2026: AI](https://survey.stackoverflow.co/2026/ai/data).
[^dora]: DORA, [2025 State of AI-assisted Software Development](https://dora.dev/research/2025/dora-report/); see also Google's [summary of the DORA 2025 report](https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/).
[^linearb]: LinearB, [2026 Software Engineering Benchmarks: AI coding adoption statistics](https://linearb.io/library/engineering-benchmarks-and-research/ai-coding-adoption-statistics).
[^sonar]: Sonar, [Sonar data reveals critical verification gap in AI coding](https://www.sonarsource.com/company/press-releases/sonar-data-reveals-critical-verification-gap-in-ai-coding/) (State of Code 2026).
[^gitclear]: GitClear, [The AI Code Quality Maintainability Gap](https://www.gitclear.com/the_ai_code_quality_maintainability_gap).
[^securityweek]: SecurityWeek, [Vibe-coded apps riddled with exploitable security flaws](https://www.securityweek.com/vibe-coded-apps-riddled-with-exploitable-security-flaws/).
[^mitsloan]: MIT Sloan, [How generative AI affects highly skilled workers](https://mitsloan.mit.edu/ideas-made-to-matter/how-generative-ai-affects-highly-skilled-workers) (on Cui et al.).
[^metr]: METR, [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/).
[^indeed]: Indeed Hiring Lab, [AI and job postings: from destruction to creation](https://hiringlab.indeed.com/2026/07/08/ai-and-job-postings-from-destruction-to-creation/).
[^sojobs]: Stack Overflow Blog, [Is AI really reshaping the developer market?](https://stackoverflow.blog/2026/10/22/is-ai-really-reshaping-the-developer-market)
[^signalfire]: SignalFire, [State of Tech Talent Report 2026](https://www.signalfire.com/blog/signalfire-state-of-talent-report-2026).
[^stanford]: Stanford SIEPR, [Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence](https://siepr.stanford.edu/publications/working-paper/canaries-coal-mine-six-facts-about-recent-employment-effects-artificial).
[^bootdev]: Boot.dev, [Learning to code in 2026: the job data](https://www.boot.dev/blog/jobs/job-data-on-learning-to-code-2026).
[^fortune]: Fortune, [Young workers, AI and entry-level software jobs: the bar is going up](https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code) (Burning Glass Institute and Girls Who Code data).
[^reuters]: Reuters, [Google puts AI agents at the heart of its enterprise money-making push](https://www.reuters.com/business/google-puts-ai-agents-heart-its-enterprise-money-making-push-2026-04-22/); see also Semafor, [Google CEO says 75% of company's new code is AI-generated](https://www.semafor.com/article/04/24/2026/google-ceo-says-75-of-companys-new-code-is-ai-generated).
[^businessinsider]: Business Insider, [Meta ties employee goals to AI tool adoption](https://www.businessinsider.com/meta-ai-push-employee-goals-tool-adoption-2-026-3).
[^cnbcmicrosoft]: CNBC, [Microsoft's buyout offer and AI's effect on its workforce](https://www.cnbc.com/2026/12/03/microsoft-buyout-ai-jobs-workforce.html).
[^fortunemicrosoft]: Fortune, [Satya Nadella on Microsoft's buyouts for 60,000 employees](https://fortune.com/2026/12/02/satya-nadella-microsoft-buyouts-60000-employees-ai).
[^cnbcamazon]: CNBC, [Amazon cuts 16,000 corporate roles](https://www.cnbc.com/2026/01/28/amazon-layoffs-anti-bureaucracy-ai.html); see also GeekWire, [Amazon cuts hundreds more corporate jobs](https://www.geekwire.com/2026/amazon-cuts-hundreds-more-corporate-jobs-in-hr-and-retail/).
[^bbc]: BBC News, [Block cuts almost half its workforce](https://www.bbc.com/news/articles/cq570d12y9do).
[^guardian]: The Guardian, [Block workers say AI can't do their jobs](https://www.theguardian.com/technology/2026/mar/08/block-ai-layoffs-jack-dorsey).
[^salesforceben]: Salesforce Ben, [AI can't replace software engineers yet, Marc Benioff says](https://www.salesforceben.com/ai-cant-replace-software-engineers-yet-marc-benioff-says/).
[^cxdive]: CX Dive, [Klarna reinvests in human talent for customer service](https://www.customerexperiencedive.com/news/klarna-reinvests-human-talent-customer-service-AI-chatbot/747586/).
[^dcd]: DatacenterDynamics, [Tech giants' capital spending surging to $700 billion amid robust AI demand](https://www.datacenterdynamics.com/en/opinions/tech-giants-capital-spending-surging-to-700-billion-amid-robust-ai-demand/).
[^morningstar]: Morningstar, [AI investment nearly doubled this year; investors are bracing for a slowdown in 2027](https://global.morningstar.com/en-ca/markets/ai-investment-nearly-doubled-this-year-investors-are-bracing-slowdown-2027).
[^gartner]: Gartner, [Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027).
[^ibm]: IBM, [What is spec-driven development?](https://www.ibm.com/think/topics/spec-driven-development)
[^dawn]: Dawn, [Pakistan's next frontier: technology, talent and the new face of economic independence](https://www.dawn.com/news/2023427/pakistans-next-frontier-technology-talent-and-the-new-face-of-economic-independence).
[^tribune]: The Express Tribune, [IT sector sets sights high to gain AI edge](https://tribune.com.pk/story/2621715/it-sector-sets-sights-high-to-gain-ai-edge).
[^computerworld]: Computerworld, [AI boom, hiring bust: Indian IT firms add just 17 net employees in nine months](https://www.computerworld.com/article/4119064/ai-boom-hiring-bust-indian-it-firms-add-just-17-net-employees-in-nine-months.html).

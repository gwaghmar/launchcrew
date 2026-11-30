---
name: ai-agent-playbook
description: Playbook for building, reviewing or fixing an AI agent or AI app end to end. Use when the work touches an agent loop or harness, tool calls or MCP tools, context size or token cost, evals and graders, guardrails and permissions, observability, RAG or document search, prompt injection or red-team tests, spend caps and rate limits, voice and file upload, human handoff, UI/UX for AI (plans, approvals, activity panels, errors), AI Elements UI (shadcn/ui AI Elements for new builds; the Vercel library is legacy, keep it only where it already exists), or what top AI apps do. Also use when the user says "make the AI answer better", "review the agent", "is this agent safe", "add evals", "the agent is slow or expensive", "refresh the playbook", "what kind of agent should I build", "is it ready to launch", or asks for "new practices" for AI apps. Covers the whole life cycle: plan, build, quick check, audit (scored review), fix, launch check, run, refresh.
---

# AI agent playbook

Rules come from guides dated Nov 2025 to Nov 2026, plus eight sources added 2026-11-30 (five Anthropic posts from Jun 2025 to Feb 2026 and three live official docs; PAIR is older, 2019/2021, used for trust and control only). Every source, date and trust label: `references/sources.md`.

Last refresh: 2026-11-30 (gap fill from official sources older than the 30-day window; Anthropic engineering index checked that day, 24 articles listed). If today is more than 30 days after this date, tell the user in one line that a refresh is due, then carry on with the task.

## Core rules, ranked by impact

1. **Grade the outcome, not the path or the claim.** Check the database row, file or API state. Never a fixed tool-call order. Partial credit. (Anthropic evals, Jan 2026)
2. **Start evals now: 20 to 50 tasks from real failures.** Each task has a reference solution two experts would grade the same. Test both sides of every behaviour. Run several trials; use pass^k when every run must work. Read the transcripts weekly. (Anthropic evals, Jan 2026)
3. **Separate the doer from the judge.** Agents grade their own work too kindly. Use a skeptical evaluator with live tools; set a hard minimum per criterion. (Anthropic harness, Mar 2026)
4. **Simplest harness; re-test on every new model.** Each harness part encodes a model limit that goes stale. Remove one part at a time and measure. (Anthropic harness, Mar 2026; Anthropic managed agents, Apr 2026)
5. **Keep context lean.** Defer-load tools past ~10K tokens or 10+ tools (about 85% fewer tokens). Aggregate big results in code. Terse, greppable logs. (Anthropic tool use, Nov 2025; Anthropic C compiler, Feb 2026)
6. **Durable state outside the window.** Progress file, feature list in JSON, git commits, append-only session log. Every fresh session: `pwd`, read log and progress, pick next item, run `init.sh`, smoke test. (Anthropic long-running, Nov 2025; Anthropic managed agents, Apr 2026)
7. **Layered permissions with a published miss rate.** Read-only allowlist, in-project edits via git, a classifier for shell, web and external actions. Drop blanket shell rules. Deny returns "find a safer path"; escalate after 3 consecutive or 20 total denials. Anthropic's own number: 0.4% false positives, 17% misses on real overeager actions. Secrets unreachable from generated code. Run loops in a container. (Anthropic auto mode, Mar 2026; Anthropic managed agents, Apr 2026; Anthropic C compiler, Feb 2026)
8. **Name tools distinctly; add input examples.** Verb-noun names, return format in the description, 1 to 5 realistic examples for IDs, dates and nested params (72% to 90% on complex params). (Anthropic tool use, Nov 2025)
9. **Exact work in code, intent in the model.** Arithmetic, lookups, comparisons and transactions run in typed code; the model chooses and explains. (MLflow, May 2026, vendor; backed by programmatic tool calling in Anthropic tool use, Nov 2025)
10. **Agent UX: plan, gate, panel, errors.** Show the plan before multi-step work. Gate irreversible actions with a contextual approval. Activity panel apart from chat, collapsed by default. Errors say what, why, next. Autonomy graduated and remembered per user. No bare percentages for confidence. (Zylos, May 2026, vendor; Mabellini, May 2026, blogger; PAIR, 2019/2021, older. Control, approval, confidence and errors: all three agree. Plan and panel: Zylos and Mabellini only) Build these with AI Elements where the stack fits (shadcn/ui AI Elements for new builds; the Vercel library is legacy, keep it only where it already exists: `references/ai-elements.md` §1); the components implement the rules, they do not replace them, and several rules have no component (`references/ai-elements.md` §4). Where the official component docs differ from this rule (step rows inside the chat turn, a running row open), follow the Conflict lines in `references/ai-elements.md` §7.
11. **Assume prompt injection gets through; limit what it can do.** Keep policy and authorization in code, not in the prompt. One agent holds at most two of: untrusted input, sensitive data, outside communication or state change. Fail-closed code hooks before every tool call and every reply. Least privilege for database users, tools and MCP servers. Injection regression suite in CI. (OWASP agentic guide v2, Nov 2026, standards body; OWASP red team manual, Oct 2026, standards body; `references/security-and-abuse.md` §1 to §5, §8; `references/guardrails-and-permissions.md` §12, §13)
12. **Stack three spend caps and prove each one blocks.** Provider or workspace cap, per-user budget, per-run step, time or token cap. A spend-cap error is not a rate limit: stop retrying. Catch loops by state, not by HTTP status. (Anthropic rate limits docs, read 2026-11-16, official doc; LiteLLM budgets docs, read 2026-11-16, official doc; OWASP agentic guide v2, Nov 2026, standards body; `references/security-and-abuse.md` §11 to §13)
13. **Answers from documents: test the simple option first, then cite, refuse and check access.** Measure a cached prompt or plain search before building an index. Use the API's citation feature and check citations in code. Say "not found" when nothing clears the threshold. Trusted code sets the user identity and checks permissions before the model sees a chunk. (Anthropic agent memory, Nov 2026; Anthropic citations docs, read 2026-11-16, official doc; vendor and practitioner sources named in `references/retrieval-rag.md` §1, §5, §6, §9)

Where sources disagree (tie-break order):
- Anthropic and other official docs or regulators beat vendor, blogger and practitioner posts.
- Setproduct (the main chat UI source) wins on chat screen layout and states, unless an official doc covers the same behaviour.
- Each specific clash is settled in exactly one "Conflict:" line in its home file (grep for it). Main ones: multi-agent router (harness-and-loop.md §1), visibility vs detail (ux-patterns.md §4). Reset vs compaction and evaluator timing are model-dependent: re-test (harness-and-loop.md §1, §5).
- Date rule (set 2026-11-16): new research uses only sources published or last updated in the 30 days before the research date. The last window was 2026-10-17 to 2026-11-16. Older rules stay. A newer source does not win by its date alone: on a clash, the "Conflict:" line in the home file rules. The 2026-11-30 gap fill used older official sources only where "Known gaps" said no in-window source existed (`references/sources.md`, "Added 2026-11-30").
- More Conflict lines: full transcripts vs keep little (memory-and-privacy.md §G); planner vs one loop (harness-and-loop.md §9); when to defer tools (tools.md §9); reset vs compaction (context-and-cost.md §12); eval sample size (evals.md §12); messages sent during a run (app-behavior.md §5).
- AI Elements rulings (ai-elements.md §7, confirmed 2026-11-21): the official shadcn docs win over older rules in four places. (1) Step rows sit inside the chat turn, which softens rule 10 ("activity panel apart from chat"). (2) A running row is open and closes when done. (3) Enter sends, not Cmd+Enter. (4) Scroll threshold 8 px, not 100 px. These rulings stand on AI Elements stacks.

## How to use this skill

### Pick the mode first
The full map, the agent chooser, the launch check and the run routine: `references/lifecycle.md`.

| You want | Mode | Follow |
|---|---|---|
| A new AI app or feature: what kind of agent, which screen | Plan | `references/lifecycle.md` §2 |
| To build it | Build mode | the 16 steps below, in the phases of `references/lifecycle.md` §3 |
| "Make the AI answer better", a fast look | Quick check | `references/quick-check-workflow.md` |
| A review or an audit | Review mode (the audit) | `references/review-workflow.md`. One area only (is it safe, is it slow or costly, the chat screen): only that area's reviewers, plus the facts pass when there is no fresh facts file |
| The findings fixed | Fix loop | `references/quick-check-workflow.md` Step 6; after an audit, `references/lifecycle.md` §4 |
| "Is it ready to launch", or a change is about to ship | Launch check | `references/lifecycle.md` §5 |
| To keep a live agent good | Run routine | `references/lifecycle.md` §6 |
| New practices in the skill | Refresh mode | `references/refresh-workflow.md` |

### Build mode (new agent or feature)
First pick the kind of agent and ask the user once (`references/lifecycle.md` §2, §3).
1. Read `references/harness-and-loop.md` and `references/tools.md`. Pick the simplest loop that fits. Before adding a subagent, router or planner, try one loop with skills and deferred tools against a small end-to-end eval; keep the extra part only if the eval scores worse without it (`references/harness-and-loop.md` §9).
2. Write 20 to 50 eval tasks before or with the first prompt (`references/evals.md`). Starter file: `assets/eval-tasks.starter.json`.
3. Decide the permission tiers and where secrets live (`references/guardrails-and-permissions.md`).
4. Security and abuse (before the agent reads any outside text or gets a paid key): hold at most two of untrusted input, sensitive data and outside communication, put fail-closed hooks before tool calls and replies, stack provider, per-user and per-run spend caps, and add an injection regression suite to CI (`references/security-and-abuse.md`; containment and MCP supply chain: `references/guardrails-and-permissions.md` §12, §13).
5. Put numbers, lookups and writes in typed code; give the model tools with examples (`references/tools.md` §2, §7).
6. Add transcript logging and per-task token and latency tracking (`references/observability.md`).
7. Design the UI from `references/ux-patterns.md`: intent, plan, approval, activity panel, 3-part errors. Where the stack is React with Tailwind, shadcn/ui and the AI SDK, build it with AI Elements (shadcn/ui AI Elements for new builds; the Vercel library is legacy, keep it only where it already exists): `references/ai-elements.md` §1. On any other stack, such as a Shopify theme, apply the same rules with that stack's components.
8. Files, images, voice, other languages: read `references/multimodal-and-languages.md` before building the composer, and `references/mobile.md` §1 to §5 before shipping on phones.
9. Budget cost and time from the reference numbers in `references/context-and-cost.md`.
10. Set how the app behaves when things break (Stop, resume, alerts, retries, fallback) from `references/app-behavior.md`.
11. Database app: give schema and read-only query tools, write column descriptions and formulas, eval by running canonical SQL (`references/data-grounding.md`). Trim prompts per model and test model choice on cost, quality and latency together (`references/prompts-and-models.md`).
12. Retrieval (if the agent answers from documents): first test whether a cached prompt or plain search is enough, then add hybrid search with a small reranked pool, API citations checked in code, a retrieval test set, and permission checks before the model (`references/retrieval-rag.md`).
13. Memory and privacy: write a memory contract, add remember/forget/list/correct, tell users it is AI at first contact (`references/memory-and-privacy.md`).
14. Handoff, incidents and logs: set handoff triggers, a handover message and fixed routing, write the off switch and user-notice steps into a runbook, and set masking and a retention period for every transcript store (`references/handoff-and-incidents.md`; `references/memory-and-privacy.md` §F, §G).
15. First use and metrics: one bot, example-prompt buttons, versioned prompts with alias rollback, accepted/edited/rejected tracking (`references/launch-and-measure.md`). Chat screen, message states, streaming and layout: `references/chat-interface.md` (the main chat UI source); phone extras in `references/mobile.md`.
16. Ship a regression suite in CI with a no-traffic revision and an eval gate (`references/evals.md` §8, `references/launch-and-measure.md` §2). Re-run it on every prompt, tool or model change.

### Quick check (existing app: a small test, one page, then a fix loop)
Start here when the user says "make the AI answer better" or wants a fast look. Run the full review mode only when they ask for a review or an audit.
A question about one area only (is it safe, is it slow or costly, the chat screen): run only that area's reviewers (`references/review-workflow.md`, "When the user asks a narrower question").
Follow `references/quick-check-workflow.md`:
1. Probe which routes work (live app, run records, database, login, code of the live deployment). Then ask the user once, at most 4 questions.
2. Limited test: about 3 live questions with the user's yes, and one run card for each that captures everything (answer, truth, tools, tokens, errors). Logs and traces first. If the app records no steps, logging is the first fix.
3. One strong-model agent at most scores the fast pass items from the cards, then from only the code they point to.
4. One recommendation page: each finding with its proof, how to fix it and how to re-test it. Then the fix loop: one fix, re-ask its question, compare.

### Review mode (the audit, existing app)
Fast and complete: follow `references/review-workflow.md`. Pass the model explicitly to every subagent; use a strong model for reviewers.
1. Reuse the last saved review; re-check only items whose files changed.
2. One agent writes a facts file once.
3. Eight reviewers score all 134 items (20 sections, A to T) in parallel, each with evidence. An item for a feature the app does not have is scored N/A with a reason.
4. Coverage check: every item scored or marked not checked; never guessed.
5. Report: verdict, top 5 fixes with source tags, section scores, skill notes in chat. Save `docs/ai-review/latest.md` (shape: `assets/review-report-template.md`).

### Refresh mode (update this skill)
Use when the user says "refresh the playbook", or when the last refresh is over 30 days old and the user says yes. When they only ask what the new practices are, answer from this skill and offer a refresh if the last one is old. Follow `references/refresh-workflow.md`: research the newest 30 days from the watch list, check each new rule against saved page text, show the user every new source, and merge only after the user's yes.
After a change to this skill, test what changed (`evals/evals.json`). Always: the pointer and row-count checks. Wording that starts the skill: the trigger test. Mode routing: eval 3. The Quick check path: eval 1. Evals 1 and 3 each cost about 130k to 165k tokens, so run them only for their own path.

### Reply style
Short lines, plain words, no em dashes. Lead with the verdict, then a numbered fix list. Tables for lists.

## Reference files

| File | What it holds |
|---|---|
| `references/harness-and-loop.md` | Loop design, evaluator agents, durable state and session log, startup ritual, reset vs compaction, parallel agents; single loop vs subagents, always-on agents (inbox, timers, outbox), agent memory and dreaming, restarts; multi-agent orchestration, scaling rule, briefs, cost multiples (§13) |
| `references/tools.md` | Naming, input examples, defer-loading, programmatic calling, code vs model; tools vs skills vs knowledge base, 30-50 tool ceiling, skill sprawl; designing task-shaped tools and testing them (§11), MCP tools as code (§12) |
| `references/agent-skills.md` | Packaging a skill: frontmatter limits, progressive disclosure, size rules, scripts, validation, skill security, allowed-tools Conflict line |
| `references/context-and-cost.md` | Window hygiene, caching, latency, dollar and token figures for each harness; message threads, append-only history, cost per successful task, effort before routers, context inertia and stale cues, memory index size |
| `references/evals.md` | Vocabulary, graders, pass@k vs pass^k, capability vs regression, the zero-to-one roadmap; grader calibration, sample size and significance, config reporting, simulated-user evals, run diffs, infrastructure noise (§16) |
| `references/guardrails-and-permissions.md` | Tiers, classifier design, block rules, miss rates, deny caps, secrets; containment for agents that read untrusted text (§12), MCP servers and skills as a supply chain (§13), MCP protocol-level security (§14), computer-use agents (§15) |
| `references/security-and-abuse.md` | Prompt injection through retrieved text, tool results and table rows (Rule of Two, two code gates, data exits); how to build and score an injection regression suite; per-user spend caps, behaviour at the limit, runaway-loop stops |
| `references/observability.md` | Transcripts, logs, metrics, monitoring, drift; scheduled eval drift alarm, trace mining, replay hooks, tracing multi-agent runs (§13) |
| `references/ux-patterns.md` | Delegation levels, approvals, plans, activity panel, confidence, errors, feedback |
| `references/ai-elements.md` | Component layer for agent UI: AI Elements (shadcn/ui AI Elements for new builds; the Vercel library is legacy, keep it only where it already exists; see §1). 21 patterns and base components, install, UX-rule-to-component map, AI SDK wiring, accessibility, known issues, Conflict lines (§7) |
| `references/what-top-apps-do.md` | a16z findings and the builder lessons drawn from them |
| `references/app-behavior.md` | Answer states, Stop and resume, toast vs banner vs modal, dropped streams, retries by error code, fallback and circuit breaker, safe errors; queued and steered messages, composer input (attachments, long pastes, dictation), connection and run-state marks |
| `references/data-grounding.md` | SQL tools, metadata, business-logic errors, canonical-SQL eval, model trial; pointer to retrieval for documents |
| `references/retrieval-rag.md` | Answers from documents: when to skip an index, chunking, hybrid search, reranking, citations and citation checks, refusing when nothing is found, retrieval evals, freshness, per-document access control |
| `references/prompts-and-models.md` | Trimming prompts per model, skill descriptions, defining done, router and model evals; effort sweeps, Claude Fable 5.2 prompt fixes with token costs, model-migration checks |
| `references/memory-and-privacy.md` | Memory contract, write/read gates, remember/forget/list/correct, EU AI disclosure, personal data; marking AI-made content (Art. 50(2) to 50(4), section F), transcript and trace retention (section G, Conflict line). Not legal advice |
| `references/handoff-and-incidents.md` | When to hand over to a person, ask-a-person mode, routing and queue, what to tell the user, handoff metrics; incidents: what counts, stop and contain, user notice, EU AI Act Article 73 reporting. Not legal advice |
| `references/multimodal-and-languages.md` | File and image upload limits (Claude and Gemini), what each file type really delivers to the model, scanned and large files, upload errors, file storage and tenants, voice agents (turn taking, captions, disclosure, idle close, evals), languages other than English, AI-media labels (2 rules) |
| `references/launch-and-measure.md` | First-use chatbot design, shadow revision and eval gate, prompt versions and rollback, AI product metrics |
| `references/chat-interface.md` | Chat screen guide: 9 parts, 8 message states, streaming, layouts incl. phone, when not to use chat, accessibility, anti-patterns (Setproduct, May 2026, the main chat UI source) |
| `references/mobile.md` | Phone-only extras (keyboard open, tablets) and pointers into chat-interface.md; long runs off the phone, reconnect, notifications, small-screen approvals, voice on phones |
| `references/lifecycle.md` | The modes end to end (plan, build, check, audit, fix, launch, run, refresh), the app-type to agent-type chooser, Build mode in phases, fix after a review, launch check, run routine. Skill's own framing; every line points to a home file |
| `references/review-workflow.md` | How to run a fast, complete review: facts pass, eight parallel reviewers, coverage check, saved results |
| `references/quick-check-workflow.md` | The Quick check, step by step: probe routes, ask once, limited live test with run cards, evidence ladder, scoring, recommendation page, fix loop, token rules |
| `references/review-checklist.md` | Scored audit, 134 items in 20 sections (A to T), home file per item, fast pass (the item order and gap rule for the Quick check) |
| `references/sources.md` | Every source with URL, date and trust label; dropped sources; plain warnings |
| `references/refresh-workflow.md` | How to update this skill: 30-day window, watch list, research, check, the user's yes, merge, verify, close |
| `evals/evals.json` | The saved tests for this skill itself: eval 1 a Quick check on a live app, eval 2 the plain "make the AI answer better" request, eval 3 a routing test over 8 requests. Run the one that fits the change. `evals/trigger-queries.json` holds the 20 requests used to test when the skill starts |
| `assets/eval-tasks.starter.json` | Starter file for the 20 to 50 eval tasks: fields from evals.md and 3 fake placeholder tasks to replace |
| `assets/quick-check-report-template.md` | Page shape for the Quick check: evidence used, verdict, run cards, findings with fix and re-test, items, tokens, skill notes |
| `assets/review-report-template.md` | Report shape for review mode: verdict, top 5 fixes, section scores, not-checked list, full table with all 134 item IDs |

Numbers to calibrate cost and time: `references/context-and-cost.md` §6.

## Known gaps
No approved source covers these yet. Do not invent rules; mark anything added "not source-backed". "No source" below means none dated 2026-10-17 to 2026-11-16 (the 30-day rule), unless the line says "not checked".
- Retrieval: no official rule or token threshold for long context vs retrieval vs agentic search; embedding model choice; contextual retrieval; default chunk settings of managed stores; faithfulness metrics beyond Google's grounding check; retrieval over images or non-English text.
- Prompt injection: no fresh lab numbers on attack success; no source on jailbreak defence design for app builders (only rating and testing); no regulator or national cyber centre guidance.
- Abuse controls beyond limits: sign-up and free-tier abuse, per-IP rules, bot checks, bans. No source gives a dollar figure for a per-user cap.
- Transcript retention: the clash is settled (memory-and-privacy.md §G), but by analogy from a session-replay text. Still open: a regulator text on chat-log retention with day counts (ICO and EDPS pages not checked), and masking tools for traces.
- Files and voice: OpenAI file limits; upload preview and progress states; a voice latency target in milliseconds; voice activity detection and barge-in settings; video and audio file input.
- Languages: right-to-left layout, mixed-direction text, automatic language detection.
- AI-made media: provenance signals (C2PA, watermarks). Only two label rules are backed.
- Handoff: wait-time estimates, queue position, staffing, the context packet for the person. All handoff rules rest on one vendor (Intercom).
- Incidents: rollback steps beyond the prompt alias, severity levels, post-incident review. GDPR breach notification and US reporting duties not read. Whether Article 73 binds before the high-risk dates is a legal question.
- App behaviour: badges, offline banner spec, and rules for edit, retry and regenerate. Mid-answer steering is covered only for apps with a server-held queue (app-behavior.md §5).
- Phones: battery and data use, iOS Live Activities and Android Live Updates, offline banner.
- EU AI Act Art. 50(2) to 50(4): the legal text is read (memory-and-privacy.md §F). Not read, both dated outside the window: which marking techniques count (Code of Practice measures) and guidelines sections 4 to 6.
- AI Elements: no component for Stop, stopped and error states, 3-part errors, confidence, autonomy levels, history rail, handoff banner or phone layout. Voice and workflow canvas exist in the legacy library only. The `/radix/` and `/aria/` variants were not read.
- Agent chooser: no source in the 30-day window gives an "app type to agent type" table. `references/lifecycle.md` §2 is the skill's own framing, built from rules already here. Workflow and agent patterns from older posts are not read.
- Fast pass: no source gives a number for "terse" tool output (D1) or a test for "distinct" tool names (C1). Score them by evidence. Partly closed 2026-11-30: tools.md §11 gives a 25,000-token default cap for one tool response and a concise-format example, which are a ceiling and an example, not a "terse" threshold.
- Lab guidance with no in-window post: agent observability and trace debugging (only three lines in observability.md §13 from a 2025 post; no OpenTelemetry agent-span convention read, because the old OTel page moved to a repo whose files were not read) and quality postmortems. Closed 2026-11-30 from older official sources: MCP security (guardrails-and-permissions.md §14), eval infrastructure noise (evals.md §16).
- Unread Anthropic posts that likely fill gaps: context engineering (read 2026-11-30, nothing new beyond context-and-cost.md, no rule added), containment, postmortems (`references/sources.md`, last table). Read 2026-11-30: writing tools, multi-agent research, code execution with MCP, Agent Skills, infrastructure noise.
- Still open after the 2026-11-30 fill (all not source-backed): MCP server design beyond security (tool annotations, transport choice, versioning; the MCP spec page read is a draft); computer-use rules from OpenAI or Google; a way to test that a skill triggers when it should beyond `evals/trigger-queries.json`; a dollar budget for long-running or multi-agent runs (only token multiples, harness-and-loop.md §13); agent trace schema (OpenTelemetry).

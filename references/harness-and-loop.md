# Harness and agent loop

The harness is the code around the model: the loop, tool routing, state, handoffs. Rules ranked by impact. Source tags are in references/sources.md.

## 1. Simplest harness first; re-test it on every new model
- Every harness part encodes an assumption about what the model cannot do alone. Those assumptions go stale (Anthropic harness, Mar 2026; Anthropic managed agents, Apr 2026).
- Cited advice from Building Effective Agents: find the simplest solution and add complexity only when needed (Anthropic harness, Mar 2026).
- When simplifying, remove one component at a time and measure. Removing many at once hid which parts carried the load (Anthropic harness, Mar 2026).
- Example of stale scaffolding: context resets built for Sonnet 4.5 were "dead weight" on Opus 4.5 (Anthropic managed agents, Apr 2026).
- What v2 changed on Opus 4.6: dropped the sprint construct; kept the planner (without it the generator under-scoped); moved the evaluator from per-sprint to one pass at the end (Anthropic harness, Mar 2026).
- Conflict: MLflow says multi-agent with a router is "almost always" right for production (MLflow, May 2026, vendor). Anthropic says start simple and add parts only when measured. Follow Anthropic.

## 2. Separate the doer from the judge
- Agents grade their own work too kindly, worst on subjective tasks. Use a separate evaluator agent and tune it to be skeptical (Anthropic harness, Mar 2026).
- "Out of the box, Claude is a poor QA agent." It finds issues then talks itself into approving. Fix loop: read evaluator logs, find where it disagrees with you, patch the QA prompt, repeat for several rounds (Anthropic harness, Mar 2026).
- Give the evaluator live tools (Playwright MCP) to click the real running app, API and database, not only read code (Anthropic harness, Mar 2026).
- Use an evaluator when the task sits at the edge of what the model does reliably alone. On stronger models it may become overhead (Anthropic harness, Mar 2026).
- Set a hard minimum per criterion. Any one below threshold fails the round (Anthropic harness, Mar 2026).

## 3. Durable state outside the context window
- Long sessions lose coherence as context fills. Two failure modes: one-shotting (tries everything, runs out mid-feature) and premature completion (later session sees progress and declares victory) (Anthropic long-running, Nov 2025).
- Keep state in files and git: `init.sh`, `claude-progress.txt`, a `feature_list.json` with a `passes` flag per feature, one commit per feature (Anthropic long-running, Nov 2025).
- JSON over Markdown for the feature list: models overwrite JSON less. Forbid editing or deleting tests in strong wording (Anthropic long-running, Nov 2025).
- Session = append-only event log, kept outside the window. The harness decides what enters context. Compaction and trimming are irreversible, so keep the full log elsewhere (Anthropic managed agents, Apr 2026).
- Three virtual parts: session (event log), harness (loop), sandbox (where code runs). Make harness and sandbox disposable; a fresh harness resumes from the session id (Anthropic managed agents, Apr 2026).

## 4. Startup ritual and smoke test for every fresh session
Order (Anthropic long-running, Nov 2025):
1. `pwd` to confirm the working directory.
2. Read git log and the progress file.
3. Read the feature list, pick the highest-priority unfinished item.
4. Run `init.sh`, then a basic end-to-end smoke test before new work.

## 5. Context reset vs compaction (model-dependent)
- Reset: clear the window, new agent, structured handoff (state so far plus next steps). Fixes coherence loss and "context anxiety" (model wraps up early near its limit) (Anthropic harness, Mar 2026).
- Compaction: summarise in place, same agent. Keeps continuity, anxiety can persist (Anthropic harness, Mar 2026).
- Sonnet 4.5 needed resets. Opus 4.5 mostly did not, so the later harness used one continuous session with SDK compaction. Re-test per model (Anthropic harness, Mar 2026).

## 6. Planner, generator, evaluator
- Planner expands 1 to 4 sentences into a product-level spec. Ambitious on scope, light on technical detail. Wrong early technical choices cascade (Anthropic harness, Mar 2026).
- Keep the planner: without it the generator under-scopes (Anthropic harness, Mar 2026).
- Sprint contract: before code, generator proposes what "done" means and how it is checked; evaluator agrees; then build; then QA (Anthropic harness, Mar 2026).
- Agents talk through files (Anthropic harness, Mar 2026).
- Cost of each harness: context-and-cost.md, section 6.
- Frontend design loop: typically 5 to 15 iterations, up to about 4 hours (Anthropic harness, Mar 2026).

## 7. Parallel agents only when work divides
- 16 agents built a 100K-line C compiler in about 2,000 sessions over 2 weeks (Anthropic C compiler, Feb 2026). Cost: context-and-cost.md, section 6.
- Coordination with no orchestrator: shared bare git repo, one container per agent, lock files in `current_tasks/`, agents resolve merge conflicts (Anthropic C compiler, Feb 2026).
- Anti-pattern: many agents on one indivisible task. All 16 hit the same bug and overwrote each other. Fix: a known-good oracle (GCC) to split the task into independent pieces (Anthropic C compiler, Feb 2026).
- Specialist roles help: dedupe, speed, generated-code quality, design critique, docs (Anthropic C compiler, Feb 2026).
- Run the loop in a container: guardrails-and-permissions.md, section 9.
- Most effort goes into the environment: tests, feedback, orientation docs. Write READMEs for a fresh agent with no context (Anthropic C compiler, Feb 2026).

## 8. Agents at scale change the bottleneck
- At high agent volume the bottleneck moves from writing code to source control, builds and CI (Anthropic source control, Oct 2026).
- Agents over-engineer and break constraints. Humans set boundaries and review intent, not every line (Anthropic source control, Oct 2026).
- Adversarial AI review can be too defensive and add complexity (Anthropic source control, Oct 2026).

## 9. One loop with skills and tools before subagents
Added 2026-11-16. Source is about enterprise agents on the Claude Platform.
- Target design: one model and one context window running an open-ended tool loop. Limits (turn and cost budgets, write gates) are set in the harness (Anthropic fold subagents, Oct 2026).
- Each turn the model emits a batch of tool calls. The harness runs them in parallel and returns raw results to the same model. The loop stops when the model answers or hits a budget. A goal or verifier check can run after the answer (Anthropic fold subagents, Oct 2026).
- The model writes its plan in context on the first turn and revises it as results arrive. No code step rewrites the plan from a rule catalog (Anthropic fold subagents, Oct 2026).
- Where things move: ordering and domain procedure go into skills. Hard limits (validation, approval gates) and mid-conversation lookups (memory) go into tools. Code still loads anything cheap and almost always relevant (an entity resolution step) and does mechanical work (payload construction, stream parsing) (Anthropic fold subagents, Oct 2026).
- Keep a subagent only when one of three things is true: a single loop shows measurable degradation from context bloat; tasks must run in parallel with fresh context that is thrown away after; or a single agent struggles to pick tools or has conflicting instructions (Anthropic fold subagents, Oct 2026).
- Anti-pattern: one subagent per team or problem type, so the agent copies the org chart. It brings lossy handoffs, subagent sprawl with no owner, a "Frankenprompt" of conflicting rules, evals tuned to each subtask, and latency (Anthropic fold subagents, Oct 2026).
- A common over-built design (intent classifier, fixed multi-step pipeline, user-segment buckets, recommendation branches, orchestrator on top) can often be replaced by one clear system prompt, 4-5 thin data tools and firm output guardrails (Anthropic fold subagents, Oct 2026).
- Latency: one customer saw a roughly 2x faster runtime with a single loop than with its multi-agent harness (Anthropic fold subagents, Oct 2026, unchecked claim: one unnamed customer).
- If you stay multi-agent: start with the simplest pattern. Split by context, not by problem type. Give each subagent work that needs little from the rest and have it hand back a compact result. Splitting by problem type causes a "telephone game" (Anthropic fold subagents, Oct 2026).
- Call a kept subagent as a tool so the main agent keeps the conversation. Use a full handoff only when the subagent must talk to the user directly (Anthropic fold subagents, Oct 2026).
- Migration order: build a small end-to-end eval first. Merge specialists that chain on each other's output, touch the same data, or are often called together. Then fold one subagent at a time into skills (its prompts) and MCP tools (its API calls). Compare evals with and without it. Keep it as a subagent only if the folded version scores worse (Anthropic fold subagents, Oct 2026).
- Look at which tasks flipped, not only the score. In Anthropic's sample support agent a fold lowered latency but broke a passing process: the main agent answered from the order lookup tool and did not ask the shipping specialist for the delivery date. It showed in one run out of two (Anthropic fold subagents, Oct 2026). Eval rules for this: evals.md §15.
- One small central team owns the system prompt and end-to-end quality and vets every new tool, skill and eval before it ships. Other teams own skills and tools, not agents (Anthropic fold subagents, Oct 2026).
- Why this works now: Anthropic cut Claude Code's system prompt for more advanced models by over 80%, partly by loading skills and tools on demand. Rigid multi-agent structures were often what stopped a new model from doing more of the work (Anthropic fold subagents, Oct 2026, unchecked claim: the 80% figure has no data linked).
- Conflict: §6 says keep the planner (Mar 2026, coding harness); this post folds routers and planners into the loop (Oct 2026, enterprise agents). Both are Anthropic. Follow the newer post for current models, and keep a planner only if your eval shows under-scoping without it.

## 10. Always-on agents: inbox, timers, outbox
Added 2026-11-16. Permissions for unattended runs are not covered here: guardrails-and-permissions.md.
- An always-on agent is asleep most of the time. A run = receive an event, do the task, save what happened. A run works inside a session (the transcript). Five primitives: event inbox, timers, memory, permissions, outbox (Anthropic always-on agents, Nov 2026).
- Do not let each event source call the agent directly. Two events at once start competing runs, and a crash loses the event (Anthropic always-on agents, Nov 2026).
- Inbox, simplest form: a durable list of events (a database table), a handler (HTTP endpoint) that writes to it, and a worker that reads from it. Track a status per event. Dedupe on the source's unique id. Start with one inbox per user (Anthropic always-on agents, Nov 2026).
- The handler acknowledges fast; webhook providers treat slow replies as failures. Deeper checks run during the run (Anthropic always-on agents, Nov 2026).
- The inbox is the source of truth. A woken worker pulls the latest events first, so a new worker can retry if one dies mid-run (Anthropic always-on agents, Nov 2026).
- One active worker per inbox. For an event that arrives mid-run pick one: push to the next run, fold into this run, or interrupt and restart. Batch pending events so several user messages get one reply (Anthropic always-on agents, Nov 2026).
- Events that continue earlier work (a user reply) resume the existing session. Everything else starts a new session (Anthropic always-on agents, Nov 2026).
- Timers live in their own durable store, apart from the inbox. Two kinds: follow-ups (a deadline the agent sets for itself) and schedules (recurring). A scheduler polls at a fixed interval, marks a follow-up done or moves a schedule to its next time, then adds an event to the inbox (Anthropic always-on agents, Nov 2026).
- A run ends in one of three ways: a message to the outbox, a decision that nothing needs sending, or a deferred tool call that asks for permission or input (Anthropic always-on agents, Nov 2026).
- A "send" tool is enough for most agents. Add an outbox table and a dispatcher only when you must pace messages or recover from send errors (Anthropic always-on agents, Nov 2026).
- Start quiet and earn more of the user's attention over time. Tune message volume with evals (Anthropic always-on agents, Nov 2026).
- Platform note: OpenAI's Agents API public beta added scheduled automations on Oct 23; an automations tool lets an agent schedule its own follow-ups in the current session (OpenAI API changelog, Oct 2026).

## 11. Agent memory across sessions
Added 2026-11-16. Privacy and user controls for memory: memory-and-privacy.md. These rules are about what makes memory help the agent.
- Tell the model what memory is for, not how to use it. On CL-Bench, a fixed rule "record only failures" took away much of the gain memory gave Opus 5 and Opus 4.7 (Anthropic agent memory, Nov 2026).
- Older models need steering. Prompting Sonnet 4.6 to read its memory files before answering and to test its theories nearly doubled its benchmark score. Sonnet 5 read memory unprompted 9 out of 10 times; Sonnet 4.6 less than half the time. Re-test the steering lines per model (Anthropic agent memory, Nov 2026).
- Store what the agent worked out, not what it can read again. Sonnet 3.7 wrote 413 memory files across 225 folders and earned one badge. Fable 5 wrote nine files in two folders plus one `global.md` and earned four. State that is visible every turn is redundant in memory and goes stale (Anthropic agent memory, Nov 2026).
- Same rule for products: memory holds only what the agent cannot look up again. If it lives in another system (an issue tracker), save a pointer (Anthropic always-on agents, Nov 2026).
- A dashboard file works: current goal, the plan, and the model's own rules for using memory. Detail sits in a few topic folders (Anthropic agent memory, Nov 2026).
- Four memory types for an always-on agent: user instructions (own file, loaded every run), user notes, past messages to the user (so nothing repeats), task progress (one file per ongoing task). For notes and progress load only an index at run start (Anthropic always-on agents, Nov 2026).
- Memory must outlive the worker: map the memory directory to a database or object store (Anthropic always-on agents, Nov 2026).
- A wrong note is read and trusted by later sessions. "Dreaming" is an offline pass that checks notes against the original transcripts and rewrites them. Keep the transcripts: they are the ground truth for the check (Anthropic agent memory, Nov 2026).
- Example: with one wrong location note the agent dropped back to an earlier route three times and never passed the area. After a dreaming pass fixed the note it went back into the cave and reached the next city (Anthropic agent memory, Nov 2026).
- A linked wiki built by dreaming helps on questions that span documents. On 24 merger questions, the items that needed several documents, judgment or math scored 87% with the wiki and 73% with search alone. On a corpus of about 350,000 files, search plus wiki rose from 54% to 61% as the wiki grew, against 53% for search alone, and saved about 20,000 tokens per question (Anthropic agent memory, Nov 2026).
- Limits: no clear gain when one document holds the answer. One wiki grew larger than its source files and abstracted nothing. Dreaming costs compute; aim it at information that changes (Anthropic agent memory, Nov 2026).
- Do not let several agents write one shared memory page. With a shared table 41 of 57 graded facts survived (72%) because agents overwrote each other. With one agent per page, quoting terms word for word, 57 of 57 survived (Anthropic agent memory, Nov 2026).
- Cautions pile up in memory. Old notes such as "never retry" keep being obeyed. Delete cautions whose reason is gone. Write "ask for approval before deleting files", not "never delete files" (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- After six months one long-running personal agent's skills and memories had built up fixes that conflict with each other. Plan for forgetting, not only remembering (Breunig, Oct 2026, practitioner, one person's account).
- How much memory to load at start: context-and-cost.md §13.

## 12. Restarts: checkpoints, idempotent writes, your own copy
Added 2026-11-16.
- A managed platform can detect an interruption and restart the work with its original input. Your code must save progress and intermediate results so the agent resumes from the last checkpoint. Conversation history alone is not enough to restore work in progress (Microsoft Foundry Copilot harness, Oct 2026, official vendor post).
- If the agent writes to another system, prevent duplicates on restart. Example: check whether the report already exists before creating it again (Microsoft Foundry Copilot harness, Oct 2026, official vendor post).
- Server-held conversation state is best-effort. With Claude message threads the app stays the source of truth: keep your own copy of every message and build the replay path from the start. A continue request that fails returns 404 `thread_not_found`; resend the full conversation in a new create request (Claude message threads doc, read 2026-11-16, official doc).
- Keep history append-only apart from compaction and context editing. On Claude Fable 5.2 a request that edits the system prompt, tools or an earlier message and then sends back a later thinking block returns a 400 error (Claude release notes, Nov 2026; Claude Fable 5.2 prompting guide, read 2026-11-16, official doc). Cost side: context-and-cost.md §9.

## 13. Multi-agent orchestration: when it pays, how to brief it (added 2026-11-30)
Added 2026-11-30. The source is older than the 30-day window; it is used because SKILL.md, "Known gaps", had no in-window source for this topic.
This is a 2025 post on a research system. §9 (Oct 2026) is the gate to pass first.
- Pattern: a lead agent plans, starts subagents in parallel, and combines their results. It fits breadth-first work that splits into independent parts and is bigger than one window. It fits badly when agents need shared context or have many dependencies, such as most coding work (Anthropic multi-agent research, Jun 2025).
- Cost: in the post, agents use about 4 times the tokens of chat and multi-agent systems about 15 times. Token use alone explained about 80% of the score spread on BrowseComp. Use it only where the task is worth that spend (Anthropic multi-agent research, Jun 2025; numbers are the lab's own evals).
- The post's result: an Opus 4 lead with Sonnet 4 subagents scored 90.2% higher than single-agent Opus 4 on its internal research eval, and parallel work cut research time by up to 90% (Anthropic multi-agent research, Jun 2025; internal eval, unchecked claim).
- Put a scaling rule in the lead's prompt: simple fact-finding, 1 agent and 3 to 10 tool calls; comparisons, 2 to 4 subagents with 10 to 15 calls each; complex research, more than 10 subagents. Observed failure without it: 50 subagents for a simple query (Anthropic multi-agent research, Jun 2025).
- Brief every subagent with an objective, an output format, guidance on tools and sources, and the task boundary. Vague briefs caused duplicate work and gaps (Anthropic multi-agent research, Jun 2025).
- Start searches short and broad, then narrow. Other failures seen: endless search for sources that do not exist, going on after enough results, preferring SEO pages over primary sources, and searching the web for facts that live in internal tools (Anthropic multi-agent research, Jun 2025).
- The lead saves its plan to memory, because context past 200,000 tokens is cut. Subagents write output to external storage and pass back a light reference, which loses less and costs fewer tokens (Anthropic multi-agent research, Jun 2025).
- Evals: judge the end state and a reasonable process, not a fixed step order. About 20 realistic queries are enough to start. One LLM-judge prompt with a rubric (factual accuracy, citation accuracy, completeness, source quality, tool efficiency) was the most consistent and closest to human judgment. Human testing still found edge cases and source biases. Small lead changes shift subagent behaviour, so test the interaction too (Anthropic multi-agent research, Jun 2025).
- Production: make runs resumable with checkpoints and retries, and tell the agent when a tool fails so it can adapt. Use rainbow deployments (old and new versions side by side) so a release does not cut running agents. A lead that waits for subagents is a bottleneck; async removes it but adds coordination and error-handling work (Anthropic multi-agent research, Jun 2025).
- Conflict: this post defaults to an orchestrator with parallel subagents, while §9 says one loop first and keeps a subagent for only three reasons. Both are Anthropic. Run §9 first. Parallel read-only research is the second §9 reason, so this section applies when you pass that test. Coding tasks stay on one loop.

## Do / Don't
- DO start with the simplest loop, measure, add parts one at a time.
- DO keep a progress file, feature list and git commits as the agent's memory.
- DO smoke-test at session start.
- DO use a skeptical evaluator with live tools for anything at the edge of reliability.
- DON'T let the agent grade itself on subjective work.
- DON'T rely on compaction alone for multi-session builds.
- DON'T store session state only inside a container.
- DON'T leave model-specific workarounds in place without re-testing.
- DO fold one subagent at a time into skills and tools, and keep it only if the folded version scores worse (§9).
- DO put every event through a durable inbox with one active worker (§10).
- DO store in memory only what the agent cannot look up again, and check notes against transcripts offline (§11).
- DO save checkpoints and make external writes safe to repeat (§12).
- DON'T give each team its own subagent.
- DON'T let several agents write the same memory page.
- DON'T edit earlier turns of a live conversation; append.
- DO write a scaling rule (agents and calls per task size) into the lead prompt (§13).
- DON'T start subagents for a task that does not split into independent parts (§13).

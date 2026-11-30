# Prompts and models: write less, define done, test the router

Two sources. OpenAI's post is short and about coding agents (Codex, AGENTS.md, skills). Microsoft's post is about Microsoft Foundry's model router (it picks a model per prompt). Both are official vendor posts. Lessons that go past their product are marked "not source-backed". Source tags are in references/sources.md.

## 1. Re-trim instructions when the model changes
- A new, stronger model needs fewer instructions. Old prompts built to steer weaker models can now hurt. Review every instruction on each model release. (OpenAI Astra post, Sep 2026)
- OpenAI's tip: ask the new model to audit your skills, AGENTS.md and prompts against the article, then clean them. You do not need to review by hand. (OpenAI Astra post, Sep 2026)
- This is core rule 4 for prompts: each line encodes a model limit that goes stale. Remove one at a time and re-run the evals (evals.md). (Anthropic harness, Mar 2026)
- Repo-level guidance is read by other people's agents too, which may run other models. Think about which models will read what you leave. (OpenAI Astra post, Sep 2026)

## 2. Skill and tool descriptions
- Keep each skill description as short as possible while saying WHEN to use it. Say the trigger, not the topic. (OpenAI Astra post, Sep 2026)
  - Bad: "Use when working with databases, queries, models, or persistence." (pulls the skill in for any database work)
  - Good: "Use when adding or changing a migration, or reviewing its rollout."
- Too many or too long descriptions get cut by the tool to fit. Then the model sees less of each and picks worse. Descriptions that contradict each other or oversell also load skills that do not help. (OpenAI Astra post, Sep 2026)
- Make the root file a small router that points to detail files and scripts. Do not make it read everything. (OpenAI Astra post, Sep 2026)
- Drop step-by-step itineraries. Models now handle nuance, so over-specific recipes can hurt. (OpenAI Astra post, Sep 2026)

## 3. Reading, testing and permission language
- Do not say "before every edit, read A, B and C". It burns context and slows work. Say which doc is for which kind of task: "architecture.md for service boundaries, database.md for schema changes". (OpenAI Astra post, Sep 2026)
- Drop "run the tests and check your work" lines written for older models. The new model does it alone and may over-test. (OpenAI Astra post, Sep 2026)
- Give explicit permission for a workflow you know is safe. Example from the post: "The local tests use disposable fixtures and have no production access. Run them, fix failures caused by the requested change, and rerun affected tests without asking for approval at each step." (OpenAI Astra post, Sep 2026)
- Old strong "ask first" wording may now make the model stop where you would be happy for it to continue. Re-read each boundary line. (OpenAI Astra post, Sep 2026)
- Conflict: that advice trims wording only. Keep the permission gate in code (core rule 7, guardrails-and-permissions.md): classifier or human approval for shell, web, writes and spend. Follow Anthropic. Soften the prompt, never the gate.

## 4. Define "done" before starting
- This model may stop early and come back for review. Define completion in the request: "get it running, inspect the result, fix what fails". (OpenAI Astra post, Sep 2026)
- A rule like "stop for review after the first implementation" pulls the model to an early stop. Keep it only if that is a decision you really need to make. (OpenAI Astra post, Sep 2026)
- To make it explore past a first pass, say what to explore and where to stop. (OpenAI Astra post, Sep 2026)
- Plain version: write the finish line in the prompt, and check it in real state (rule 1). The model's "done" is a claim, not proof. (skill's own link, not source-backed)

## 5. Choose and route models: test cost, quality and latency together
Source is about Microsoft's model router (28 frontier models at the time). The method works for any router or any two-model choice. (Microsoft Foundry router evals, May 2026)
- Ask four questions on YOUR prompts: Does the routed model match or beat the single model you would pick (quality)? Including the router's own input billing, do you really save money (cost)? Do the routing step and the chosen model's time cancel the savings (latency)? If you limit to a model subset for compliance, what does it cost in quality and price (subset impact)? (Microsoft Foundry router evals, May 2026)
- Measure all three in one run, plus quality-per-dollar and quality-per-second so trade-offs are plain. (Microsoft Foundry router evals, May 2026)
- Cost math: router input markup PLUS the price of the model it picked, worked out per response. (Microsoft Foundry router evals, May 2026)
- Judge with an LLM, but score each pair in both orders (A then B, B then A) to cancel position bias. (Microsoft Foundry router evals, May 2026)
- Check which models the router really uses, not only the average score. Do a dry run, then a real run of about 100 prompts, then diff two runs. (Microsoft Foundry router evals, May 2026)
- Router limits to check: effective context window is the SMALLEST model's window; routing looks at text only; set eval concurrency below your quota. Keep test prompts inside the smallest window. (Microsoft Foundry router evals, May 2026)
- Fit with the skill: a router is an extra part. Core rule 4 and the Anthropic-over-MLflow conflict line (harness-and-loop.md, section 1) apply: add it only if this eval shows a gain on your prompts. (skill's own inference, not source-backed)
- Also compare single models by the same method. See data-grounding.md for a 10 to 20 point model gap found by testing. (Microsoft ISE, May 2026)

## 6. Effort level is a cost and quality dial: sweep it per model
Added 2026-11-16. Sections 6 to 8 add Anthropic sources. The prompting guide is specific to Claude Fable 5.2 and Claude Mythos 5.2 (launched Nov 9, 2026); re-test on other models.
- On Claude Fable 5.2 effort sets how much the model thinks, how many tool calls it makes, how long a turn takes and how many tokens it uses. Tune it together with the prompt (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Start at `high`, the API default. Most of the capability gain comes at `high`. Move down to `medium` wherever your evals hold. Above `high`, gains are uneven and task-dependent (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- `low` suits quick back-and-forth, well-specified tasks and high-volume work such as subagents. `xhigh` only where you measured a gain. `max` for measuring the ceiling (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Re-run the effort sweep on each new model. Levels rank the same across Claude models but the thinking at each level differs. Migration step: set `high` explicitly, then run your evals at `medium` and `xhigh` too (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- "Answer directly without deliberating" does not stop thinking at `medium` and above. Remove such lines and lower the effort for those turns (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Effort has little effect on reply length. Use the prompt for length and tone (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- You can mix levels in one workflow: plan at `medium`, raise effort for the long unattended part (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc). Cache effect: context-and-cost.md §9.
- Google's test points the same way for Gemini: set the thinking level directly before adding a router (context-and-cost.md §11).

## 7. Early stops, approvals, silence, delegation (Claude Fable 5.2)
Added 2026-11-16. Each fix has a token price. Add one at a time and measure. The figures in this section are from Anthropic's own testing with no data linked, so they carry "unchecked claim".
- Early stops: on long tasks the model sometimes ends a turn by listing what is left, offering to continue, or stopping at an ordinary obstacle such as a timeout. More often at `low` and `medium`. Anthropic's fix is a system prompt block that says to keep going, to diagnose ordinary obstacles (errors, timeouts, locked files, failing tools) and work through them, and to leave deliberate blockers alone and report them (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Measured effect on replayed coding sessions at `medium`: about half as many sessions ended with unfinished work that could have continued. Output tokens rose by about 30 percent. It did not remove endings that list what remains and then stop (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, unchecked claim: Anthropic's own testing, no data linked).
- Because the model then asks less often, keep your own confirmation step for risky or irreversible actions (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc). This matches the Conflict line in §3: soften the prompt, never the gate.
- When you tell the model to continue, say exactly what: "Yes, run the migration on the staging database", not "go" (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Approval rules must name specific actions. A rule that listed "sending messages to people outside this conversation" made the model hold back about half of its routine requests to colleagues (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, unchecked claim: Anthropic's own testing, no data linked).
- The model treats "never" as absolute. Write "ask for approval before deleting files" if you want it to keep responsibility for the action. List the routine steps it may take alone; "act more freely" is too vague (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Code ownership: with no ownership statement the model adds to the existing structure, even when that duplicates code. The sentence "You are the owner and long-term maintainer of this codebase, and its design is up to you." raised consolidation of duplicated code from under 10 percent of runs to about 75 percent (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, unchecked claim: Anthropic's own testing, no data linked).
- Price of that sentence: output tokens rose by about 70 to 80 percent, the model made changes nobody asked for, and its closing summary often left out small changes. Leave it out where the user owns the code and wants minimal change. A scope rule does not cancel it (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, unchecked claim: Anthropic's own testing, no data linked).
- Silence during long tool runs: first check the client. Progress updates come back as thinking blocks whose text is empty at the default `thinking.display` of `"omitted"`. Set `display: "updates"` (beta) and render the non-empty thinking blocks (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Then a harness reminder: count consecutive tool-calling steps that give the user nothing to read. After several, append a turn-scoped system message: "The user hasn't heard from you in a while: say in a few words what you're doing, then continue." It roughly halved the longest silent stretch with no noticeable rise in tokens or time (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, unchecked claim: Anthropic's own testing, no data linked).
- A system prompt line asking for an opening line, brief updates and a standalone closing recap raised output tokens per task by roughly 20 percent. Use it where a human is directly in the loop (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, unchecked claim: Anthropic's own testing, no data linked).
- Delegation depends on the harness. Read system prompts, skills and agent files for standing "delegate" lines before you change the subagent tool (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc). Tool description: tools.md §9.
- Final reports: readers have not seen the tool calls. Ask for a self-contained message for a low-context reader, key points first, no made-up abbreviations (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Do not ask the model to write out its reasoning in the reply. Read summarized thinking blocks instead (`display: "summarized"`). A request to reproduce internal reasoning can be declined with `stop_reason: "refusal"` (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).

## 8. What to re-check when you move to a new model
Added 2026-11-16.
- Change system prompt text in new conversations only. On Claude Fable 5.2 a stored conversation resumed after you changed `system`, `tools` or an earlier message can fail the prefix check with a 400 error. Put mid-conversation instructions in the newest turn (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc; Claude release notes, Nov 2026).
- Things built for earlier models that raised cost or stopped working on Fable 5.2: standing "delegate" lines, a token budget shown to the model, harness code that edits earlier turns, "treat that answer as done" chat lines, "think less" lines, hard style rules (a limit such as "one instruction per sentence, in 20 words or fewer" can make prose choppy), and cautions built up in memory and notes (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- The "treat that answer as done" lines made the model far less likely to point out mistakes in its earlier answers. Test that before you keep them (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Migration order from the guide: set effort and sweep it; read every carried-over prompt, skill, memory file and harness text; run your longest agentic tasks and note early stops, needless approvals, silence, over-delegation; then add one fix at a time and measure its effect and token cost (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Switching models mid-conversation: Fable 5.2 reads other Claude models' thinking blocks on the Claude API, but no other model reads Fable 5.2's. Moving to a model outside the pair drops those blocks; the request still succeeds (Claude release notes, Nov 2026).
- Version pairing: computer use on Fable 5.2 needs `computer_toolset_20260801`; the earlier `computer_20251124` tool returns a 400 error except on Amazon Bedrock. With the advisor tool (beta) a Fable 5.2 executor accepts only Fable 5.2 or Mythos 5.2 as advisor (Claude release notes, Nov 2026).
- Dated removals: fast mode for Claude Opus 4.8 is deprecated, with removal on November 30, 2026. API version 2026-10-21 shipped with new SDK and CLI versions that have breaking changes (Claude release notes, Oct 2026).
- A simpler loop is easier to move to the next model (Anthropic fold subagents, Oct 2026). Anthropic's `/claude-api prompt-audit` skill flags instructions written for older models in prompts, skills and tool descriptions and proposes fixes as a diff (Anthropic fold subagents, Oct 2026). Same idea as the OpenAI tip in §1.
- A prompt tuned for a stronger model often loses quality when ported to a weaker one. Tune the prompt for the model you test (Google hill-climbing evals, Oct 2026).

## Do / Don't
DO
- Re-read all prompts, skills and AGENTS.md on each new model. Delete lines that only compensated for an old weakness.
- Write skill descriptions as "use when [trigger]", as short as possible.
- Point to docs by task. Make the root file a router.
- Write the finish line into the request. Say how far to explore.
- Give explicit permission for safe local workflows (disposable fixtures, no production access).
- Test quality, cost and latency in one run on your own prompts before you adopt a router or a cheaper model.
- Score judge pairs in both orders. Count router overhead in cost.
- Sweep the effort level on every new model and move down wherever your evals hold (§6).
- Say exactly which actions need approval, and write "ask before X", not "never X" (§7).
- Measure the token cost of each prompt fix you add (§7).
- Change system prompts in new conversations only (§8).
DON'T
- Don't keep "read everything before every edit" rules.
- Don't keep old "ask first" language without checking the new model still needs it. Do not remove the code gate.
- Don't write itinerary-style skills for models that handle nuance.
- Don't pick a model or router from a vendor benchmark alone.
- Don't send oversized prompts into a router and expect them to work.
- Don't tell a model to "think less" in the prompt; lower the effort setting (§6).
- Don't show the model a token budget without testing the run with and without it (§8, context-and-cost.md §11).
- Don't add the code-ownership sentence where the user wants minimal changes (§7).
- Don't ask the model to write its reasoning into the reply (§7).

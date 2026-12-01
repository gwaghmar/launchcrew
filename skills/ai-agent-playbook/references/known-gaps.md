# Known gaps

Topics with no approved source. The rule for them, and what "No source" means: SKILL.md, "Known gaps".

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

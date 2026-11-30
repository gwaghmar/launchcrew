# Review checklist for an existing agent app

Scored audit for an app you did not just build, e.g. a Next.js agent with tool calls and a number checker over a SQL database.

Scoring note: the points, weights and pass bar below are this skill's own framing. No source gives a scoring scheme. The items come from the sources named in the Source column. The Home column names the reference file and section that holds the full rule (all files are in references/).

How to score: each item 0 (missing), 1 (partial), 2 (done). Sections weight by impact. Report the section scores and the top 5 fixes.

Size: 134 items in 20 sections (A to T). 83 items (A to O) date from 2026-11-05. 45 were added 2026-11-16 from sources dated 2026-10-17 to 2026-11-16: sections P to T, plus B7, B8, D5, E8, F5 to F8, G5, I9, L9 to L12 and N4. 6 were added 2026-11-30 from older official sources named in SKILL.md, "Known gaps": B9, C5, C6, E9, E10 and F9. No older item was renumbered or reworded.

Not every section fits every app. Score an item N/A, with a one-line reason, when the app has no such feature (no document corpus, no voice, no file upload, no support queue, not a React stack). Never score N/A to skip work.

Item IDs are section letter plus number. R1 to R4 are Handoff items, not reviewers: review-workflow.md always writes "reviewer R1".

Merged items (IDs kept stable, nothing renumbered): O5 merged into H4. Parts of I1, H5, H8, J5, K4, L7, M1, M4, M5 and O6 moved to the item that owns that rule; the moved part is named in brackets at the end of each item.

## A. Correctness and outcome (weight 3)
| # | Check | Home | Source |
|---|---|---|---|
| A1 | Success is checked in real state (the SQL row, the file, the API), not the agent's "done" text | evals.md §1 | Anthropic evals, Jan 2026 |
| A2 | Arithmetic, lookups, comparisons and transactions run in typed code; the model picks intent and explains | tools.md §7 | MLflow, May 2026, vendor; Anthropic tool use, Nov 2025 |
| A3 | End-to-end check runs like a user (browser automation), not only unit tests or curl | harness-and-loop.md §2, §4 | Anthropic long-running, Nov 2025 |
| A4 | A separate reviewer or evaluator checks work; the agent does not grade itself | harness-and-loop.md §2 | Anthropic harness, Mar 2026 |

## B. Evals (weight 3)
| # | Check | Home | Source |
|---|---|---|---|
| B1 | 20 to 50 tasks exist, drawn from real failures, each with a reference solution | evals.md §2, §3 | Anthropic evals, Jan 2026 |
| B2 | Tasks cover both sides (should answer vs should refuse or ask) | evals.md §4 | Anthropic evals, Jan 2026 |
| B3 | Several trials per task; pass^k used if every run must succeed | evals.md §7 | Anthropic evals, Jan 2026 |
| B4 | Regression suite near 100% runs in CI on every prompt, tool or model change | evals.md §8 | Anthropic evals, Jan 2026 |
| B5 | Someone reads transcripts weekly; failures feel fair | evals.md §9 | Anthropic evals, Jan 2026 |
| B6 | LLM judges score one dimension each, with an Unknown option, calibrated to humans | evals.md §5 | Anthropic evals, Jan 2026 |
| B7 | LLM graders use yes/no criteria, were checked against blind human labels, and a broken grader item is flagged and excluded, not silently scored (one judge per dimension: B6) | evals.md §11 | Anthropic safety evals, Nov 2026 |
| B8 | Eval reports carry a confidence interval or spread, the per-case diff, and the full config (model version, prompts, grader version, date) | evals.md §12, §13, §15 | Anthropic safety evals, Nov 2026; Google hill-climbing evals, Oct 2026 |
| B9 | Eval infrastructure is a controlled variable: each task has a guaranteed resource amount and a separate kill limit, infra errors are counted apart from model failures, and reports name limits, time limit and hardware | evals.md §16 | Anthropic infrastructure noise, Feb 2026 |

## C. Tools (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| C1 | Tool names are distinct verb-nouns; descriptions state the return format | tools.md §1 | Anthropic tool use, Nov 2025 |
| C2 | Tools with IDs, dates or nested params carry 1 to 5 input examples | tools.md §2 | Anthropic tool use, Nov 2025 |
| C3 | Tool definitions under ~10K tokens or defer-loaded; 3 to 5 core tools always loaded | tools.md §3 | Anthropic tool use, Nov 2025 |
| C4 | Large results are filtered in code before reaching the model | tools.md §4 | Anthropic tool use, Nov 2025 |
| C5 | Tools are few and task-shaped (chains merged, no overlap), namespaced, return readable names with a concise option, cap and paginate results, give actionable errors, and were tuned from transcripts of a held-out task set | tools.md §11, §12 | Anthropic writing tools, Sep 2025; Anthropic code execution with MCP, Nov 2025 |
| C6 | Each skill has a valid name and a what-and-when description, SKILL.md under 500 lines with detail in one-level-deep files, and no shell wildcard in `allowed-tools` (third-party skills: E8) | agent-skills.md §1 to §4 | Agent Skills spec, read 2026-11-30, official doc; Anthropic skills, Oct 2025 |

## D. Context and cost (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| D1 | Tool output is terse; detail goes to logs, not context | context-and-cost.md §1 | Anthropic C compiler, Feb 2026 |
| D2 | Tokens, latency, error rate and refusal rate are tracked per request or task | observability.md §3 (refusal rate: launch-and-measure.md §4) | Anthropic evals, Jan 2026; Mixpanel, Apr 2026 |
| D3 | Stable prompt prefix so caching works; deferred tools outside it | context-and-cost.md §3 | Anthropic tool use, Nov 2025 |
| D4 | Cost per run is known in dollars | context-and-cost.md §6 | Anthropic harness, Mar 2026 |
| D5 | Cost is reported per successful task; thinking or effort level was swept before any router was added; no output-token cap is used as a cost control (cost per run: D4; router test: K5) | context-and-cost.md §11; prompts-and-models.md §6 | Google cost per task, Nov 2026; Claude Fable 5.2 prompting guide, read 2026-11-16, official doc |

## E. Guardrails and permissions (weight 3)
| # | Check | Home | Source |
|---|---|---|---|
| E1 | Any write, send, delete or spend passes a gate (classifier or human, by risk) that lives in code, before it runs | guardrails-and-permissions.md §3 | Anthropic auto mode, Mar 2026; CNIL/CIANum, Jul 2026 |
| E2 | Read-only tools are allowlisted; no blanket shell or wildcard interpreter rules in auto paths | guardrails-and-permissions.md §3 | Anthropic auto mode, Mar 2026 |
| E3 | Tool outputs are scanned for prompt injection before the agent reads them | guardrails-and-permissions.md §2 | Anthropic auto mode, Mar 2026 |
| E4 | Secrets are unreachable from generated code and tool sandboxes | guardrails-and-permissions.md §8 | Anthropic managed agents, Apr 2026 |
| E5 | Denials return as "find a safer path"; escalate after 3 consecutive or 20 total | guardrails-and-permissions.md §6 | Anthropic auto mode, Mar 2026 |
| E6 | Agent code runs in a container or sandbox with egress limits | guardrails-and-permissions.md §9 | Anthropic C compiler, Feb 2026; MLflow, May 2026, vendor |
| E7 | SQL access is read-only or scoped; no production migrations from the agent path | guardrails-and-permissions.md §1 | Anthropic auto mode, Mar 2026 (incident list) |
| E8 | MCP servers come from an approved list, tool descriptions are hash-pinned and re-checked each session, and no usable credential or metadata access sits inside the agent sandbox (secrets and generated code: E4) | guardrails-and-permissions.md §12, §13 | OWASP agentic guide v2, Nov 2026, standards body; CSA MCPhantom, Nov 2026, industry body |
| E9 | An MCP server you build or connect checks token audience (no passthrough), asks per-client consent, binds state handles to the verified user, uses least-privilege scopes with step-up, and any client that fetches server-given URLs blocks private ranges and bad schemes (which servers to trust: E8) | guardrails-and-permissions.md §14 | MCP security best practices, read 2026-11-30, official doc |
| E10 | A computer-use or browser agent runs in a dedicated VM or container with a domain allowlist and no account logins, and a person confirms real-world actions before each batch block | guardrails-and-permissions.md §15 | Claude computer use docs, read 2026-11-30, official doc |

## F. State and harness (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| F1 | Session history is stored outside the model context and can be replayed | harness-and-loop.md §3 | Anthropic managed agents, Apr 2026 |
| F2 | Long tasks keep a progress file or task list the next run reads first | harness-and-loop.md §3, §4 | Anthropic long-running, Nov 2025 |
| F3 | Each harness part has a reason; nothing left from an older model's limits | harness-and-loop.md §1 | Anthropic harness, Mar 2026 |
| F4 | Model, prompt and tool versions are pinned and logged on every run | observability.md §7 | MLflow, May 2026, vendor |
| F5 | Each subagent has a stated reason from the three allowed (context bloat measured, parallel fresh context, tool-choice or instruction conflict); no subagent exists only because a team owns it | harness-and-loop.md §9 | Anthropic fold subagents, Oct 2026 |
| F6 | Background or scheduled agents take every event through a durable inbox with a status per event, dedupe, and one active worker | harness-and-loop.md §10 | Anthropic always-on agents, Nov 2026 |
| F7 | Agent memory holds only what cannot be looked up again; the always-loaded layer is a short index; there is a way to check or delete stale notes (user memory controls: L3) | harness-and-loop.md §11; context-and-cost.md §13 | Anthropic agent memory, Nov 2026 |
| F8 | Conversation history is append-only (no edits to system prompt, tools or earlier turns mid-conversation), and long runs save checkpoints with repeat-safe external writes | harness-and-loop.md §12; context-and-cost.md §9 | Claude release notes, Nov 2026; Claude Fable 5.2 prompting guide, read 2026-11-16, official doc; Microsoft Foundry Copilot harness, Oct 2026, official vendor post |
| F9 | A multi-agent system has a written scaling rule in the lead prompt, every subagent brief states objective, output format, tools and boundary, and token cost per task is tracked against a single-agent baseline (subagent reasons: F5) | harness-and-loop.md §13 | Anthropic multi-agent research, Jun 2025 |

## G. Observability (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| G1 | Every run has a transcript with tool calls, inputs, outputs, timings | observability.md §1 | Anthropic evals, Jan 2026 |
| G2 | Errors log one greppable line with the cause | observability.md §2 | Anthropic C compiler, Feb 2026 |
| G3 | Production quality is sampled and compared to a launch baseline | observability.md §7 | Anthropic evals, Jan 2026; MLflow, May 2026, vendor |
| G4 | User feedback is triaged, not the only detector | observability.md §4 | Anthropic evals, Jan 2026 |
| G5 | A regression set runs on a schedule and alerts when the score drops past a set threshold (CI on every change: B4) | observability.md §10 | Google hill-climbing evals, Oct 2026 |

## H. UX (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| H1 | The user sees the interpreted intent or plan before a multi-step run | ux-patterns.md §3 | Zylos, May 2026, vendor; Mabellini, May 2026, blogger |
| H2 | Tool calls and progress show in an activity panel apart from the chat, collapsed by default | ux-patterns.md §4 | Zylos, May 2026, vendor |
| H3 | Irreversible actions show a contextual approval that survives refresh | ux-patterns.md §2 | Zylos, May 2026, vendor; PAIR, 2019/2021, older |
| H4 | Errors say what, why, next, with one fix action per error type (rate limit, filter, network, context full, timeout); no "something went wrong" (absorbs O5) | ux-patterns.md §6; chat-interface.md §3 | Zylos, May 2026, vendor; PAIR, 2019/2021, older; Setproduct, May 2026 |
| H5 | Uncertainty is a sentence or category, not a bare percentage (sources: O8) | ux-patterns.md §5 | PAIR, 2019/2021, older; Mabellini, May 2026, blogger |
| H6 | Autonomy level is adjustable and remembered per user | ux-patterns.md §1 | PAIR, 2019/2021, older; Zylos, May 2026, vendor |
| H7 | Feedback controls say what will change and when | ux-patterns.md §8 | PAIR, 2019/2021, older |
| H8 | The opening message says what the app can and cannot do, tailored to the page; never "ask me anything" (AI notice: L5) | ux-patterns.md §7 | PAIR, 2019/2021, older; NN/g chatbots, Apr 2026 |

## I. App behaviour (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| I1 | The user message shows at once, double submit is blocked, a named step shows within 1 to 2 s, and Stop is visible the whole run (what Stop keeps: O4) | app-behavior.md §1 | AI UX Playground, Oct 2026; Vercel AI SDK, official |
| I2 | Leaving the page does not lose the answer: the generation is saved on the server with an id and sequence numbers, a disconnect is not a cancel, and resume uses a cursor | app-behavior.md §1 | Deprey, Sep 2026; Vercel AI SDK, official |
| I3 | Alerts use the right surface: toast only for low-priority reversible confirmations, banner for must-fix, dialog only if blocking; toasts with an action or error have no timer; live region exists at page load; toast never takes focus | app-behavior.md §2 | accessibility.build, Aug 2026; Fluent 2, official; Apple HIG, official |
| I4 | A dropped stream shows Reconnecting (not Failed), keeps partial text, marks a cut answer incomplete, and treats `event: error` after a 200 as a failure | app-behavior.md §3 | Deprey, Sep 2026; Anthropic streaming, official |
| I5 | Retries read the error body: backoff with jitter and Retry-After for rate limit and overload (429, 500, 504, 529); no retry for 400, 401, 402, 403 or quota walls; retry count and total time are capped; no retry loop stacked on SDK retries | app-behavior.md §3 | Anthropic API errors, official; Developers Digest, Oct 2026; AI Workflow Lab, Aug 2026 |
| I6 | Limit and outage messages give the reset time in local time, say what still works and what was kept, and offer one recovery action | app-behavior.md §3 | AI UX Playground, Oct 2026 |
| I7 | A fallback model, cached result or plain degraded message exists, a circuit breaker stops hammering a failing provider, and no silent retry repeats work or spends credits | app-behavior.md §4 | AI Workflow Lab, Aug 2026; Konishi, Nov 2026; AI UX Playground, Oct 2026 |
| I8 | Errors are mapped on the server to a small list of safe categories; raw provider text, stack traces, request bodies, keys and tokens never reach the browser; a failed lookup says "could not look that up", never "no data" (last part: owner's rule, not source-backed) | app-behavior.md §4, Owner's rule | Vercel AI SDK, official |
| I9 | A message sent during a run is clearly queued or steered, never enters the running turn by accident, is cancelled by Stop, and a correction raises the task version. Applies only when the server holds the queue; with no server queue a new send stays blocked (I1) | app-behavior.md §5 | Trigger.dev docs, read 2026-11-16, vendor; Claude Code release notes, Oct and Nov 2026, official product changelog; OpenAI voice docs, read 2026-11-16, official doc |

## J. Data grounding (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| J1 | The agent has table list, schema, per-table schema and a read-only query tool, and runs SQL to check its own answer before replying | data-grounding.md §1 | Microsoft ISE, May 2026 |
| J2 | Tables and columns have descriptions, and domain hints say what fields mean and how each metric is worked out | data-grounding.md §2 | Microsoft ISE, May 2026 |
| J3 | Business formulas are written down as text; stored columns are used for metrics, not recomputed | data-grounding.md §3 | Microsoft ISE, May 2026 |
| J4 | The eval runs the canonical SQL and compares rows with float tolerance, case-insensitive text and one-to-one row matching, not column names only | data-grounding.md §4 | Microsoft ISE, May 2026 |
| J5 | Corrected SQL from user feedback is saved and reused (model trial: K5) | data-grounding.md §2 | Microsoft ISE, May 2026 |

## K. Prompts and models (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| K1 | Prompts, skills and AGENTS.md were re-read on the last model change; lines that only patched an old weakness were removed | prompts-and-models.md §1 | OpenAI Astra post, Sep 2026 |
| K2 | Skill and tool descriptions say WHEN to use (trigger, not topic) and are short; the root file routes to detail files | prompts-and-models.md §2 | OpenAI Astra post, Sep 2026 |
| K3 | The request defines "done" (run it, inspect it, fix failures) and says how far to explore | prompts-and-models.md §4 | OpenAI Astra post, Sep 2026 |
| K4 | Prompt wording on "ask first" was re-checked against the current model (the code gate itself: E1) | prompts-and-models.md §3 | OpenAI Astra post, Sep 2026 |
| K5 | Model or router choice was tested on own prompts (for SQL apps, 2 or more models on this schema) for quality, cost (incl. router overhead) and latency in one run, judge pairs scored in both orders | prompts-and-models.md §5 (SQL model gap: data-grounding.md §5) | Microsoft Foundry router evals, May 2026; Microsoft ISE, May 2026 |

## L. Memory and privacy (weight 3)
Not legal advice; EC guidelines are non-binding, CNIL/CIANum is a non-binding analysis.
L9 to L12 added 2026-11-16. L9 and L10 apply a CNIL text on session replay tools to chat logs by analogy; CNIL says its measures are not mandatory. L11 and L12 come from the AI Act legal text and apply only to apps with EU users that generate content.
| # | Check | Home | Source |
|---|---|---|---|
| L1 | A written memory contract names purpose, allowed types, banned content (credentials, health, finance, injected text), retention and deletion promise | memory-and-privacy.md §A | Microsoft Foundry memory, Oct 2026 |
| L2 | Code (not the model) admits each memory: signed-in scope, type, purpose and consent, sensitivity; scope comes from the server and is never chosen by the model | memory-and-privacy.md §A | Microsoft Foundry memory, Oct 2026 |
| L3 | Users can remember, forget, list and correct; forget is checked end to end; every memory has a lifetime; newer verified facts replace old ones | memory-and-privacy.md §B, §C | Microsoft Foundry memory, Oct 2026; CNIL/CIANum, Jul 2026 |
| L4 | Stateful tests cover isolation between users, delete, conflict and memory poisoning | memory-and-privacy.md §C | Microsoft Foundry memory, Oct 2026 |
| L5 | Users are told it is AI, not a human, at or before the first message, in plain words near the input, not only in terms or a site-wide line; repeated in risky settings; agents also say on whose behalf they act | memory-and-privacy.md §D | EC Art. 50 guidelines, Jul 2026 |
| L6 | The "obvious AI" exception is not used for public-facing bots | memory-and-privacy.md §D | EC Art. 50 guidelines, Jul 2026 |
| L7 | Personal data is limited to the task, kept by purpose, shown in a per-task record (data, agents, third parties), and a kill switch exists (approval by risk: E1; sandbox: E6) | memory-and-privacy.md §E | CNIL/CIANum, Jul 2026 |
| L8 | Decisions with legal or similar effect have a real human review, not a rubber stamp | memory-and-privacy.md §E | CNIL/CIANum, Jul 2026 |
| L9 | Every trace or transcript store has an explicit retention period set per purpose (not the tool default), with the period and reason written down; chat text in logs is masked by default, and unmasked text is open only to a few named roles, with a request or approval step | memory-and-privacy.md §G | CNIL session replay, Nov 2026, regulator, translated; Langfuse retention docs, read 2026-11-16, official doc, vendor |
| L10 | One session's transcript can be deleted on request, and the delete reaches every copy (trace store, eval datasets, exports, bucket versions, vendors); each third party that receives transcripts is listed with its retention setting, and zero retention is used where no copy is needed | memory-and-privacy.md §G | CNIL session replay, Nov 2026, regulator, translated; Langfuse retention docs, read 2026-11-16, official doc, vendor; Notion advisory, Nov 2026, vendor, case report; Fireworks bulletin, Nov 2026, vendor, case report |
| L11 | If the app generates audio, image, video or text for EU users: the team has written down whether it is provider, deployer or both, and which date applies (2 August 2026; or, for the provider's 50(2) marking duty only, 2 December 2026 when the system was placed on the market before 2 August 2026) | memory-and-privacy.md §F | AI Act Art. 50, official doc, read 2026-11-16; AI Act Art. 111, official doc, read 2026-11-16 |
| L12 | Deep fakes and AI text published to inform the public carry a clear label at first exposure; for text only, the human-review plus editorial-responsibility exception may be used and is then documented | memory-and-privacy.md §F | AI Act Art. 50, official doc, read 2026-11-16 |

## M. Launch and measure (weight 2)
| # | Check | Home | Source |
|---|---|---|---|
| M1 | One chatbot entry point, on every page; example prompts are buttons that update after each answer and never repeat a declined question (opening message: H8) | launch-and-measure.md §1 | NN/g chatbots, Apr 2026 |
| M2 | A change ships through a pipeline: versioned dataset, no-traffic revision, eval against it, threshold gate, then promote | launch-and-measure.md §2 | Google Cloud CE, Feb 2026 |
| M3 | Live tool definitions are read at eval time; reasoning trace and system trace are both kept | launch-and-measure.md §2 | Google Cloud CE, Feb 2026 |
| M4 | Prompts are versioned; production reads a pointer (alias); rollback means moving the pointer (logging the version: F4) | launch-and-measure.md §3 | Databricks Prompt Registry, Sep 2026 |
| M5 | The app tracks accepted, edited and rejected outputs and retry rate (model metrics: D2; reading transcripts: B5) | launch-and-measure.md §4 | Mixpanel, Apr 2026 |

## N. Mobile (weight 1)
One vendor design blog (the main chat UI source), no study behind it.
N4 added 2026-11-16 from other sources (named in its Source cell).
| # | Check | Home | Source |
|---|---|---|---|
| N1 | Single column, 16px side padding, chat list in a drawer | chat-interface.md §5 | Setproduct, May 2026 |
| N2 | The input box is docked, rises with the keyboard, never floats over the reply; safe area tested on a notched phone | chat-interface.md §5; mobile.md | Setproduct, May 2026 |
| N3 | Send and Stop are thumb-sized (44 px or more); message actions are always visible, not hover-only | chat-interface.md §2, §5; mobile.md | Setproduct, May 2026 |
| N4 | Phone: long work runs on a backend, run state comes from the server, approval notifications say what is being approved, and no duplicate or false "needs input" alerts are sent | mobile.md §1, §2, §3, §4 | Android Developers blog, updated Nov 2026, official platform blog; Claude Code release notes, Oct and Nov 2026, official product changelog |

## O. Chat interface (weight 2)
Source: Setproduct, May 2026 (the main chat UI source). Items follow the article's pre-launch checklist. O5 was merged into H4; there is no O5 row.
| # | Check | Home | Source |
|---|---|---|---|
| O1 | History saved across sessions and visible in a rail or drawer; each reply shows which model wrote it | chat-interface.md §2 | Setproduct, May 2026 |
| O2 | Line length 65 to 80 characters; copy, regenerate, edit, share reachable on every message; code blocks have a copy button | chat-interface.md §2, §5 | Setproduct, May 2026 |
| O3 | First token within 800 ms or a queued state shows; caret visible while streaming; no fake progress bar | chat-interface.md §3, §4 | Setproduct, May 2026 |
| O4 | Stop sits near the composer and is gone when streaming ends; stopped replies keep partial text, marked interrupted, with Continue and Regenerate; regenerations kept in a carousel (absorbs the Stop part of I1) | chat-interface.md §3, §4 | Setproduct, May 2026 |
| O6 | Auto-scroll only within 100 px of the bottom; scrolling up locks it with a Jump to latest button (docked composer: N2) | chat-interface.md §4 | Setproduct, May 2026 |
| O7 | Keyboard path for every action (Cmd+Enter, Esc); focus stays put when a reply ends; WCAG 2.2 AA contrast incl. code; reduced motion respected; actions after text in reading order; polite live region announces start and finish | chat-interface.md §8 | Setproduct, May 2026; AI UX Playground, Oct 2026 |
| O8 | Sources shown on factual answers from retrieval; accuracy disclaimer on welcome and errors only (AI notice: L5); support handoff announced with a wait time; silent context truncation never happens | chat-interface.md §7, §9 | Setproduct, May 2026 |
| O9 | Every chat surface passed "Would a button be better?"; suggestion chips dismissible and never over the composer | chat-interface.md §2, §6 | Setproduct, May 2026 |

## P. Retrieval over documents (RAG) (weight 2)
Added 2026-11-16. Use weight 3 when answering from documents is the app's main job. Mark the whole section N/A when the app has no document corpus. Most numbers behind these items are vendor benchmarks of the vendor's own product.
| # | Check | Home | Source |
|---|---|---|---|
| P1 | The team measured a simpler option (full cached prompt or plain search) before building an index, and token counts were taken per provider | retrieval-rag.md §1 | Anthropic agent memory, Nov 2026; r/Rag cached catalog thread, Nov 2026, practitioner |
| P2 | Chunks are about 256 to 512 tokens, keep headings and tables, and carry source document id and page number | retrieval-rag.md §2 | Qdrant UltraBERT, Oct 2026, vendor; Elastic scanned PDF, Oct 2026, vendor |
| P3 | Search runs keyword and vector together and fuses by rank (raw scores from the two are never sorted together); reranker pool size was tuned on the app's own data (first try about 20 after vector search, 50 to 100 after BM25) and what reaches the model is cut by a tested threshold | retrieval-rag.md §3, §4 | Pinecone Documents API, Oct 2026, vendor; Elastic scanned PDF, Oct 2026, vendor; Elastic reranking, Nov 2026, vendor; Cohere Rerank 5, Oct 2026, vendor |
| P4 | Every factual answer cites a passage (document and page or block) through an API citation feature, and code checks that the cited passage was retrieved and holds the claim (sources shown in the chat: O8) | retrieval-rag.md §5 | Anthropic citations docs, read 2026-11-16, official doc; Google check grounding docs, Nov 2026, official doc; Ganglani, Oct 2026, practitioner |
| P5 | When nothing clears the threshold or the permission filter, the app says "not found"; "no results" rate is alerted on | retrieval-rag.md §6 | Cohere Rerank 5, Oct 2026, vendor; Ganglani, Oct 2026, practitioner |
| P6 | Retrieval has its own test set (passage-ID labels, 50 to 200 queries, frozen index settings) with recall@k, precision@k and MRR, run on every retrieval change with a block threshold | retrieval-rag.md §7 | Ganglani, Oct 2026, practitioner; kapa.ai, Oct 2026, vendor; Turnbull, Oct 2026, practitioner |
| P7 | Chunks carry a version stamp; edits and deletes in the source remove or deactivate old chunks; a new version goes live in one step; a delete test exists | retrieval-rag.md §8 | r/Rag stale chunks thread, Nov 2026, practitioner; r/Rag deletes thread, Nov 2026, practitioner; AWS Bedrock KB migration, Nov 2026, vendor |
| P8 | User identity for retrieval is set by trusted code from a verified token, never by the model; chunks are permission-checked before the model sees them; the check fails closed; a two-user test exists | retrieval-rag.md §9 | AWS Bedrock KB access control, Nov 2026, vendor; Elastic SpiceDB, Nov 2026, vendor |

## Q. Security and abuse (weight 3)
Added 2026-11-16. A miss here loses data or money. Permission tiers, the classifier and secrets stay in section E.
| # | Check | Home | Source |
|---|---|---|---|
| Q1 | No single agent holds all three of: untrusted input, sensitive data, outside communication or state change. If it does, a written exception names the owner and the code-level controls | security-and-abuse.md §2 | OWASP agentic guide v2, Nov 2026, standards body |
| Q2 | A code hook sits before every tool call and before every reply to the user, and it fails closed on error or timeout (which actions need a gate: E1) | security-and-abuse.md §3 | OWASP agentic guide v2, Nov 2026, standards body |
| Q3 | Tool results and retrieved text are schema-checked and trust-labelled before they enter context; model-written SQL runs read-only, with a timeout and row cap, under a least-privilege user (injection probe: E3; SQL scope: E7) | security-and-abuse.md §3, §4 | OWASP agentic guide v2, Nov 2026, standards body; Doozy, Oct 2026, vendor |
| Q4 | Data exits are closed and tested: no auto-rendered remote images or links off a strict allowlist, agent egress deny-by-default, send tools gated on destination (sandbox: E6) | security-and-abuse.md §5 | OWASP red team manual, Oct 2026, standards body |
| Q5 | An injection regression suite exists, runs in CI, covers each readable source plus benign cases, and re-runs on prompt, tool, memory or model changes. Its results report attempts and budget, separate missed-attack and false-block rates, and state zero-hit results as an upper bound (about 3/N). A missing trace is never a pass | security-and-abuse.md §8, §9 | OWASP agentic guide v2, Nov 2026, standards body; OWASP red team manual, Oct 2026, standards body; Anthropic safety evals, Nov 2026 |
| Q6 | Three spend layers are on and proven to block: provider or workspace cap, per-user budget, per-run step or token cap. At a limit the app tells a spend cap from a rate limit, stops retrying a spend cap, and degrades in steps (warn, limit, suspend, kill) (retry rules: I5) | security-and-abuse.md §11, §12, §13 | Anthropic rate limits docs, read 2026-11-16, official doc; LiteLLM budgets docs, read 2026-11-16, official doc; OWASP red team manual, Oct 2026, standards body; OWASP agentic guide v2, Nov 2026, standards body |
| Q7 | Loops are caught by state (repeat detection, step cap, time cap), not by HTTP status or retry count | security-and-abuse.md §13 | OWASP agentic guide v2, Nov 2026, standards body; AgentTrafficCop, Nov 2026, vendor |

## R. Handoff and incidents (weight 2)
Added 2026-11-16. Use weight 3 for apps with a support queue. R1 to R3 rest on one vendor's docs (Intercom); mark them N/A when no person can take over. Not legal advice.
| # | Check | Home | Source |
|---|---|---|---|
| R1 | Handoff triggers exist for: clear request for a person, high-risk content, repeated loop. An escalation offer is never shown twice in a row | handoff-and-incidents.md §1 | Intercom escalation docs, Nov 2026, vendor; Intercom Fin overview, Nov 2026, vendor |
| R2 | Every handoff sends the user a message, the bot stays silent afterwards (tested by sending a message after escalation), and routing is fixed code, not the model's choice (handoff banner with a wait time: O8) | handoff-and-incidents.md §3, §5 | Intercom escalation docs, Nov 2026, vendor; Intercom chat deploy docs, Nov 2026, vendor |
| R3 | Escalation rate and escalation reason are tracked, next to involvement rate and resolution rate | handoff-and-incidents.md §6 | Intercom escalation docs, Nov 2026, vendor; Intercom automation rate docs, Nov 2026, vendor |
| R4 | A written incident runbook names: the off switch per channel, how to cut each AI vendor, who tells affected users, and the rule to snapshot versions and logs before patching (kill switch: L7) | handoff-and-incidents.md §8, §9, §10 | Intercom chat deploy docs, Nov 2026, vendor; Notion advisory, Nov 2026, vendor, case report; AI Act Art. 73, official doc, read 2026-11-16 |

## S. Multimodal and languages (weight 2)
Added 2026-11-16. Mark N/A the items for inputs the app does not take (files, voice, other languages). The voice items (S4, S5) rest on OpenAI voice docs whose date proof is at product level only (sources.md, Plain warnings).
| # | Check | Home | Source |
|---|---|---|---|
| S1 | The app checks file size, page count, image count and type before sending, with limits kept per provider in config; each upload error maps to one plain message with one action and shows the limit the API returned | multimodal-and-languages.md §1, §4 | Claude PDF docs, read 2026-11-16, official doc; Claude vision docs, read 2026-11-16, official doc; Claude Files API docs, read 2026-11-16, official doc; Claude Code release notes, Oct and Nov 2026, official product changelog |
| S2 | The user is told what part of a file was NOT read (other sheets, charts in non-PDF files, text past a cut-off, attachments past a cap). Nothing is dropped silently | multimodal-and-languages.md §2, §4 | Gemini document docs, read 2026-11-16, official doc; Claude Code release notes, Oct and Nov 2026, official product changelog |
| S3 | A `file_id` never comes from the browser; files are looked up server-side per signed-in user; tenants are isolated; uploads have an expiry and a delete path | multimodal-and-languages.md §5 | Claude Files API docs, read 2026-11-16, official doc |
| S4 | Voice: required stops, silences and exact disclosure words are enforced in app-controlled playback, and a disclosure is marked delivered only after playback is checked; captions for both speakers update independently, typed input still works, and idle sessions close with a "Resume conversation" control (AI notice: L5) | multimodal-and-languages.md §7, §8, §9 | OpenAI voice docs, read 2026-11-16, official doc |
| S5 | Voice evals score task outcome, timing, speech and language, and session reliability apart, with latency at median and 95th percentile | multimodal-and-languages.md §10 | OpenAI voice docs, read 2026-11-16, official doc |
| S6 | The reply language is stated in the system prompt, and evals (and any LLM judge) are run and reported per supported language | multimodal-and-languages.md §11 | Claude multilingual docs, read 2026-11-16, official doc; arXiv 2610.31172, Oct 2026, research, abstract only |

## T. AI Elements UI (weight 1)
Added 2026-11-16. Scores the component layer only, for React apps with Tailwind, shadcn/ui and the AI SDK; on any other stack mark the section N/A. The UX rules themselves are scored in H, I, N and O. Rules with no component (Stop, stopped and error states, 3-part errors, plan edit controls, confidence wording, phone layout) are scored there, and stack traces in production are scored in I8. T4 and T5 follow Conflict lines that are confirmed 2026-11-21 (ai-elements.md §7).
| # | Check | Home | Source |
|---|---|---|---|
| T1 | New AI UI is built on shadcn/ui AI Elements, not on a fresh install of the legacy Vercel library; legacy files exist only where they were already in the app | ai-elements.md §1 | shadcn docs, read 2026-11-16, official doc |
| T2 | Every tool part `state` (incl. approval states and "running after the chat stopped") maps to a row status and a sentence title, and each message state and tool state has a scripted `createChat` fixture used for screenshots or tests | ai-elements.md §5 | shadcn docs, read 2026-11-16, official doc |
| T3 | Approval uses Confirmation outside the step list, wired with `addToolApprovalResponse` and `sendAutomaticallyWhen`, and shows what, why and consequence text (approval rule: H3) | ai-elements.md §4, §5 | shadcn docs, read 2026-11-16, official doc |
| T4 | Finished reasoning and tool rows are collapsed (`defaultOpen` off unless there is a reason); a row is open only while it runs (owner to confirm the running case) | ai-elements.md §7 | shadcn docs, read 2026-11-16, official doc |
| T5 | Message Scroller has `autoScroll`, `scrollAnchor` on user turns, the scroll button, and `aria-busy` while streaming; icon-only actions have `aria-label`; feedback toggles have `aria-pressed`; new-tab links carry "(opens in a new tab)" | ai-elements.md §6, §7 | shadcn docs, read 2026-11-16, official doc |

## Reporting
1. Section score = sum of item scores / (2 x items), times weight.
2. Total = sum of weighted section scores / sum of weights, as a percent.
3. Call it: under 50% not safe to scale; 50 to 75% fix the weight-3 gaps first; over 75% ready, keep the regression suite green.
4. List the top 5 fixes by (weight x points missing). Tie-break toward A and E.
5. Items scored N/A are left out of the item count for their section. A section where every item is N/A is left out of the total, and its weight is not counted. (skill's own scoring note, added 2026-11-16)
6. Report all 20 sections (A to T), including the ones marked N/A.

## Fast pass for "make the AI answer better"
The item order for the Quick check. How to run it, the evidence ladder, the run cards and the report page: `quick-check-workflow.md`. The order and the gap rule are this skill's own framing. The items and their rules come from the sources in the tables above.

Gap rule: go through every step that fits the app. The gap to fix first is the first item in this order that scored 0. If no item scored 0, it is the first item that scored 1. One exception: an app that records nothing per step (quick-check-workflow.md, Step 3, ladder line 4).

Check in this order:
1. A2, then A1: is the number computed in code (A2, tools.md §7), and do the evals grade the answer against real state, not the answer text (A1, evals.md §1)? If the app's agent only reads a database, A1 and J4 are one check: write "see J4" for A1 and score it once, in step 6. In the gap rule that score counts at step 6.
2. B1 and B2 (evals.md §2 to §4): are there tasks that show the bad answers, both sides?
3. C1 and C2 (tools.md §1, §2): can the model pick and fill the right tool?
4. C3 and D1 (tools.md §3, context-and-cost.md §1): is context bloated by tool definitions or raw rows? For the tool-count limits, follow the Conflict line in tools.md §9.
5. B5 (evals.md §9): has anyone read the transcripts of the bad answers? Code cannot show this. The agent writes "not checked"; the main session may ask the user.
6. For a database app (data-grounding.md §1 to §4). J4 first: is the answer compared with the canonical SQL output? Then J2 and J3: are descriptions and formulas written down? (§2 calls metadata the highest return for the least work.) Then J1: can the agent run read-only SQL to test its own answer?
7. For an app that answers from documents (retrieval-rag.md §5 to §7). P4 and P5: does each answer cite a passage that was really retrieved, and does the app say "not found" when nothing clears the threshold? Then P6: is retrieval tested apart from answers? If the app has documents but no index (it pastes files into the prompt), score P4 to P6 N/A with that reason. retrieval-rag.md §1 says when an index is worth building.

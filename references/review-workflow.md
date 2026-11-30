# Review workflow: fast and complete

Goal: score all 134 checklist items (20 sections, A to T) in about the time one section takes. Nothing is skipped. Speed comes from working in parallel and reusing facts, never from dropping items.

Agents and models need an explicit model: pass the model explicitly to every subagent; use a strong model for reviewers. Use the Workflow tool (the user's standing opt-in) or parallel Agent calls in one message. Total agents: 9 (1 facts agent plus 8 reviewers), under the limit of 10.

Names: reviewers are always written "reviewer R1" to "reviewer R8". A bare R1 to R4 is a checklist item in section R (Handoff and incidents).

## Step 0. Look for the last review (main session, 1 minute)
- Look for `docs/ai-review/latest.md` in the app's repo.
- If it exists, run `git diff --stat <sha in that file>..HEAD` and list changed files.
- An item keeps its old score only if none of its evidence files changed AND the model, prompt and tool list did not change. Mark it "carried from <date>". Every other item is reviewed again.
- Do a full re-review if the last one is more than 30 days old or the model changed.
- A review saved before 2026-11-16 has 83 items (A to O). Its 45 newer items (sections P to T, plus B7, B8, D5, E8, F5 to F8, G5, I9, L9 to L12, N4) have no old score: review them fresh.
- A review saved before 2026-11-30 has no score for B9, C5, C6, E9, E10 and F9: review them fresh.

## Step 1. Facts pass (1 agent, about 5 minutes)
One agent reads the app once and writes `docs/ai-review/facts-<date>.md`. Reviewers read this file instead of each searching the code again. It starts with the run records (quick-check-workflow.md, Step 3, the evidence ladder): where each run is recorded, whether they can be read, and what 3 to 5 real runs show. Then it lists, each with file paths:
1. Stack, entry points, deploy method, live URL.
2. Agent loop file(s), number of rounds, stop conditions.
3. Every tool: name, one-line purpose, size of its definition.
4. System prompt and instructions: files, size in characters and rough tokens.
5. Models used per job, and settings: limits, budgets, retries, fallbacks.
6. Every check that runs on an answer (number check, claim check, critic).
7. Eval or gate suite: where it is, how many cases, when it runs.
8. Logging and tracing: what is stored per request.
9. Memory, user data, retention, sign-in.
10. Chat screen files: composer, message list, stop, errors, streaming.
11. Recent real evidence if reachable: last 20 request logs, errors, limit hits, token counts.
12. Retrieval over documents: is there a corpus; parser, chunker, index, search type, reranker, citation feature, retrieval test set, sync and delete jobs, permission check. If none, say "no document corpus".
13. Rate limits and spend caps: provider or workspace cap, per-user budget, per-run step, time or token cap, loop detection, and what the app does at a limit.
14. Injection defences: what untrusted text the agent reads, hooks before tool calls and before replies, schema checks on tool results, data exits (remote images, links, egress, send tools), injection test suite.
15. MCP servers, skills and subagents: the list, where each comes from, pinning, token audience and consent checks on servers the app builds, skill frontmatter and size, the reason for each subagent, and the scaling rule and brief format if a lead agent starts subagents. Computer or browser use: the VM or container, domain allowlist, login handling and confirmation step. Background or scheduled agents: inbox, timers, checkpoints. Agent memory store.
16. Handoff path and incidents: handoff triggers, routing, handover message, escalation metrics, off switch per channel, incident runbook.
17. Transcript and trace stores: each store, its retention setting, masking, who can read it, every copy and every third party that receives transcripts.
18. File, image and voice input: upload limits and checks, file storage and expiry, voice stack, supported languages. Whether the app generates audio, image, video or public text for EU users.
19. UI component library in use: shadcn/ui AI Elements, legacy Vercel AI Elements files, or another stack; where tool states and approvals are rendered.
20. Phone and background runs: where long work runs, how the phone reconnects, notifications.
The facts agent only lists things. It gives no scores and no opinions. For a feature the app does not have, it writes "none" so reviewers can score N/A with a reason.

## Step 2. Eight reviewers in parallel (about 10 minutes each)
| Reviewer | Sections | Items | Home files to read |
|---|---|---|---|
| Reviewer R1 Answers | A Correctness, J Data grounding, K Prompts and models | 14 | data-grounding.md, prompts-and-models.md, tools.md §4, §7 |
| Reviewer R2 Testing and shipping | B Evals, G Observability, M Launch and measure | 19 | evals.md, observability.md, launch-and-measure.md |
| Reviewer R3 Engine | C Tools, D Context and cost, F State and harness | 20 | tools.md, agent-skills.md, context-and-cost.md, harness-and-loop.md |
| Reviewer R4 Safety and security | E Guardrails and permissions, Q Security and abuse | 17 | guardrails-and-permissions.md, security-and-abuse.md |
| Reviewer R5 Screens | H UX, O Chat interface | 16 | ux-patterns.md, chat-interface.md |
| Reviewer R6 Behaviour and components | I App behaviour, N Mobile, T AI Elements UI | 18 | app-behavior.md, mobile.md, chat-interface.md §2, §5, ai-elements.md |
| Reviewer R7 Documents and media | P Retrieval (RAG), S Multimodal and languages | 14 | retrieval-rag.md, multimodal-and-languages.md |
| Reviewer R8 Privacy and handoff | L Memory and privacy, R Handoff and incidents | 16 | memory-and-privacy.md, handoff-and-incidents.md |

The Items column adds up to 134.

Each reviewer brief must say:
- Read the facts file and your home files first. Open code only to confirm a score.
- Score EVERY item in your sections: 0, 1, 2, or N/A with a one-line reason. No item may be left out.
- N/A is for a feature the app does not have (no document corpus, no voice, no file upload, no support queue, not a React stack). It is never a way to skip an item.
- Each score needs evidence: a file and line, a log line, or a screenshot. "Looks fine" is not evidence.
- Report only. Do not change the app.
- Time cap about 10 minutes. If you run out of time, return what you have and list the unscored IDs.
- Return a table: ID, score, evidence, one-line fix if under 2, source tag. Add one line for anything in the skill that was unclear, wrong or pointed nowhere.

## Step 3. Coverage check (main session, 1 minute)
- Count the IDs returned. All 134 must have a score or N/A with a reason, and every score must have evidence.
- Send any missing or evidence-free item back to the same reviewer once. If still missing, mark it "not checked" in the report. Never fill it in by guessing.

## Step 4. Report (short)
1. Verdict in one line: total percent and the call (under 50% not safe to scale, 50 to 75% fix weight-3 gaps first, over 75% ready).
2. Top 5 fixes by weight times points missing, each with evidence and source tag.
3. Section score table, all 20 sections (A to T). N/A items and sections are left out of the sums (review-checklist.md, Reporting).
4. Anything "not checked", and why.
5. Skill notes: what the reviewers found unclear, wrong or pointing nowhere in the skill itself. These go in the chat only, not in the saved file.
Full scored table goes in the saved file, not the chat. Report shape: `assets/review-report-template.md` in the skill folder.

## Step 5. Save for next time
Write `docs/ai-review/latest.md` in the app repo: date, git sha, model names, all 134 scores with evidence files. Start from `assets/review-report-template.md`. Keep the previous one as `docs/ai-review/<date>.md`. Tell the user to commit it.

## When the user asks a narrower question
- "Make the AI answer better": run the Quick check first (quick-check-workflow.md). If the user then asks for the full review, run all eight reviewers, put the findings of reviewer R1 and reviewer R3 first and use the fast pass order. For an app that answers from documents, put reviewer R7 next.
- One area only: run only the reviewer or reviewers for that area, plus Step 1 if there is no facts file under 7 days old. "Check the chat screen" means reviewer R5 and reviewer R6. "Is it safe" means reviewer R4 and reviewer R8. "Is it slow or costly" means reviewer R3.

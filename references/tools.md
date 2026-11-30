# Tools and tool calls

How to define, load and call tools. Ranked by impact. Source tags are in references/sources.md.

## 1. Name and describe tools clearly
- Prefer `search_customer_orders` over `query_db_orders`. Near-duplicate names cause wrong picks, e.g. `notification-send-user` vs `notification-send-channel` (Anthropic tool use, Nov 2025).
- Tell the system prompt which tool categories exist (Anthropic tool use, Nov 2025).
- Document the return format in the description so the model can write parsing code (Anthropic tool use, Nov 2025).

## 2. Add input examples for tricky parameters
- JSON Schema cannot show conventions: date formats, ID styles, which nested fields go together. Add an `input_examples` array (Anthropic tool use, Nov 2025).
- Accuracy on complex parameters rose from 72% to 90% (Anthropic tool use, Nov 2025).
- Use 1 to 5 realistic examples, varied, no "string" placeholders. Skip for simple tools (Anthropic tool use, Nov 2025).
- Example set: three calls (full, partial, title-only) teach dates as YYYY-MM-DD, IDs as USR-XXXXX, kebab-case labels (Anthropic tool use, Nov 2025).

## 3. Defer-load tools when the list is big
- 5 MCP servers = 58 tools = about 55K tokens of definitions. Jira alone about 17K. Seen up to 134K (Anthropic tool use, Nov 2025).
- Mark tools `defer_loading: true`; add the Tool Search Tool (`tool_search_tool_regex_20251119`, regex or BM25 built in). Deferred tools sit outside the initial prompt so prompt caching holds (Anthropic tool use, Nov 2025).
- Result: about 77K tokens upfront drops to about 8.7K, roughly 85% fewer. MCP eval accuracy: Opus 4 49% to 74%; Opus 4.5 79.5% to 88.1% (Anthropic tool use, Nov 2025).
- Use when definitions pass ~10K tokens, 10+ tools, several MCP servers, or tool choice is poor. Skip under 10 tools or when most tools run every session. Keep the 3 to 5 most used tools always loaded (Anthropic tool use, Nov 2025).
- Principle: agents should discover and load tools on demand (Anthropic tool use, Nov 2025).

## 4. Programmatic tool calling for big or chained data
- Problem: big intermediate results pollute context (a 10MB log); every tool call costs a model pass (Anthropic tool use, Nov 2025).
- Claude writes Python in the code execution sandbox; the script calls tools, filters, and returns only final stdout. Enable `code_execution_20250825` and set `allowed_callers` per tool (Anthropic tool use, Nov 2025).
- Example: 200KB of expense rows for 20 users becomes about 1KB (the 2 or 3 people over budget) (Anthropic tool use, Nov 2025).
- Average tokens 43,588 to 27,297 (-37%) on complex research. 20+ calls in one block removes 19+ inference passes (Anthropic tool use, Nov 2025).
- Use for aggregates over large data, 3+ dependent calls, filtering, many parallel calls. Skip for single calls or when the model must reason over every intermediate (Anthropic tool use, Nov 2025).
- Opt in only idempotent (retry-safe) tools (Anthropic tool use, Nov 2025).

## 5. Layer by bottleneck, not all at once
- Context bloat from definitions: Tool Search. Big intermediate results: programmatic calling. Parameter errors: input examples (Anthropic tool use, Nov 2025).

## 6. One uniform tool interface for every execution place
- Every "hand" (container, phone, emulator) exposes the same `execute(name, input) -> string`. Containers are disposable and provisioned only when needed (Anthropic managed agents, Apr 2026).
- A dead container returns as a tool error; the model can retry and a new one is provisioned (Anthropic managed agents, Apr 2026).

## 7. Put exact work in code, not the model
- Arithmetic, currency conversion, status lookups, DB queries and rule-based decisions belong in typed, testable code. Reserve the LLM for intent and ambiguity (MLflow, May 2026, vendor).
- Anthropic's programmatic calling points the same way: compute in a script, give the model only the result (Anthropic tool use, Nov 2025).
- For a number checker on a SQL database: the SQL and the comparison run in code; the model picks the question and explains the result.

## 8. Put approval policy on the tool, not in the prompt
- Mark a tool `approval_mode="always_require"` style so the gate lives in the definition (Zylos, May 2026, vendor; describes a Microsoft framework option).
- Which actions go through a classifier: guardrails-and-permissions.md, section 3.

## 9. Tools, skills or knowledge base: pick by job
Added 2026-11-16.
- Tools fit when the agent must take an action, read live data from a system, or return a result in a fixed shape (Anthropic fold subagents, Oct 2026).
- Skills fit when the agent must know how a team does work: the steps, rules and judgment calls a specialist subagent's prompt used to hold (Anthropic fold subagents, Oct 2026).
- A knowledge base fits reference material needed only some of the time (policies, metric definitions, product specs). Put it behind a search or lookup tool the model calls, or ship it as reference files inside a skill. Avoid code that retrieves this context and pastes it into prompts (Anthropic fold subagents, Oct 2026).
- Group tools by user intent, not one tool per API. Past 30-50 tool definitions in the system prompt, tool choice tends to degrade (Anthropic fold subagents, Oct 2026).
- Conflict: §3 says defer-load from 10+ tools or about 10K tokens; this post puts the degrade point at 30-50 loaded definitions. Both are Anthropic. Use the lower number to start deferring, and treat 30-50 loaded definitions as the ceiling.
- Limit hard preconditions; move the needed ones into the tools. If tool Y needs tool X's output, Y checks for it and returns an instruction the model can act on (Anthropic fold subagents, Oct 2026).
- Stop skill sprawl: one named owner (DRI) per team keeps its skills well crafted, distinct and shipped with evals. Anthropic's `/skill-doctor` shows what each skill costs and how often it is used, so dead ones can be deleted (Anthropic fold subagents, Oct 2026).
- Failure report: one enterprise's agents got much worse after its software loaded 600 skills for every engineer at startup. Suggested fix: a loadout step that filters which tools and skills are exposed per task (Breunig, Oct 2026, practitioner, unchecked claim: unnamed team).
- Subagent tool description: say what a subagent adds to the session cost, when delegation is worth it and when not, and how to brief one. At high effort a longer cost-focused description roughly halved the number of subagents Claude Fable 5.2 started, compared with a shorter one. Change it only if the model over-delegates (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, model-specific, unchecked claim: Anthropic's own testing, no data linked).
- Platform note: in OpenAI's Agents API public beta you can update the tools of an existing session. The update replaces the full tool list. Function tools and MCP servers change on the next model call; built-in tools by the next turn (OpenAI API changelog, Oct 2026).

## 10. When the model fights your tool's shape
Added 2026-11-16. One practitioner's view; use as a debugging hint.
- Models are trained on certain tools and environments. A tool that looks different from the training ones gets botched first calls; smaller models often fail the first attempt and then fix the parameters (Breunig, Oct 2026, practitioner).
- A prompt that repeats one instruction many times or uses all-caps is a sign you are working against trained behaviour ("fighting the weights"). His example: tool instructions that ask for parallel tool calls again and again (Breunig, Oct 2026, practitioner).

## Do / Don't
- DO give each tool a distinct verb-noun name and a return-format note.
- DO add 1 to 5 input examples where formats or IDs are non-obvious.
- DO count your tool tokens; defer-load past about 10K tokens or 10+ tools.
- DO return aggregates from code, not raw rows.
- DON'T load every MCP server's tools up front.
- DON'T opt non-idempotent tools into programmatic calling.
- DON'T let the model do the arithmetic the database can do.
- DO group tools by user intent and keep loaded definitions under 30-50 (§9).
- DO put preconditions inside the tool and return an instruction the model can act on (§9).
- DO give each skill an owner and delete skills nobody uses (§9).
- DON'T paste retrieved reference text into the prompt from code; let the model look it up (§9).
- DON'T read repetition and all-caps in a prompt as a fix; it is a sign the tool's shape fights trained behaviour (§10).

# Data grounding: answers that come from the database

How to make an agent answer from real data (SQL, tables) and not from guesses. Source tags are in references/sources.md. The one source here is a Microsoft engineering blog (official vendor). Its test set was medium SELECT queries over databases with 10+ tables and messy names. Its best results were about 75 to 81%. Treat the numbers as a guide, not a promise for your schema.

## 1. Give the agent four small tools
- Use four tools: `get_db_table_list()`, `get_db_schema()` (all tables: columns, types, constraints, foreign keys), `get_tb_table_schema(name)` (one table), `query_db(sql)` (runs SQL, returns rows). Keep the loop simple: one agent in a plain loop was enough. No sub-agents. (Microsoft ISE, May 2026)
- The agent should look at the real data before it writes the final SQL. It should not answer early or loop on one idea. (Microsoft ISE, May 2026, from the RAISE paper)
- Let the agent run queries to test its own SQL. When query ability was removed (GPT-5 Mini ablation), accuracy fell to 38.46%. Metadata alone was not enough. (Microsoft ISE, May 2026)
- Keep `query_db` read-only. This is the owner's safety rule, tied to checklist E7. Not source-backed.

## 2. Metadata and business hints
- Give two kinds of context. Technical metadata: table and column descriptions, types, relationships. Domain hints: what fields mean, how metrics are worked out, plain-language value lists (for example income bands). (Microsoft ISE, May 2026)
- Effect of metadata: AI/BI Genie went from 9.50% (empty space) to 69.23% (column descriptions plus domain instructions). Claude Sonnet 4.5 in Copilot CLI went from 66.70% to 80.77%. GPT-5 Mini in Agent Framework went from 55.60% to 65.38% (69.23% with a domain-knowledge helper tool, 76.92% after rewriting the agent instructions). (Microsoft ISE, May 2026)
- Metadata is the highest return for the least work. Start there, then runtime querying. (Microsoft ISE, May 2026)
- Save corrected SQL patterns and learned joins from user feedback. In Genie, 3 rounds of this lifted accuracy from 69.23% to 88.50% (+19.27 points). Best for repeated question types. In Genie the reuse step was mostly manual. (Microsoft ISE, May 2026)
- Handle messy data in the prompt: odd names, JSON columns, missing foreign keys, mixed spelling. The blog's example SQL used `TRIM(UPPER(...))` and JSON field access. (Microsoft ISE, May 2026)

## 3. Business logic errors are the long tail
- Most remaining failures ran fine but were wrong: a total with 5 of 8 required fields (46% too low), a recomputed value where a stored column existed, a fuzzy match where an exact value was meant. (Microsoft ISE, May 2026)
- More metadata and prompt tuning did not fix these. Write formulas and constraints down explicitly, in the prompt or a knowledge base. Do not expect the model to guess them. Plan for a domain expert to review. (Microsoft ISE, May 2026)
- Prefer a pre-calculated column over recomputing a metric. Same reason: units, decimals and rules stay aligned. This also matches core rule 9. (Microsoft ISE, May 2026; Anthropic tool use, Nov 2025)

## 4. Evaluate by running the canonical SQL
Per question, in this order: (Microsoft ISE, May 2026)
1. Run the canonical (known-good) SQL on the database and keep the exact rows.
2. Give the agent only the plain-language question.
3. Log every message and tool call, for tracing and for finding why it failed.
4. Run the SQL the agent produced.
5. Compare the two result sets with a flexible match: float tolerance you can set; text compared ignoring case; each expected row matched to exactly one returned row (bipartite matching, so duplicate values count right).
- Same answer in different shape is still right. Example: expected one column `wcr_percent` = 53.30; the agent returned totals plus `percent_with_warranty_claim` = 53.30. A strict column-name match marked it wrong. (Microsoft ISE, May 2026)
- Design the eval early and tune it to your data: tight tolerance for money, flexible columns for messy schemas. A few agent answers were better than the canonical SQL (cleaner whitespace and date filters). Read the failures before blaming the agent. (Microsoft ISE, May 2026)
- This is outcome grading on real state, so it fits core rule 1. (Anthropic evals, Jan 2026)

## 5. Pick the model by trying it
- On the same prompt and data, Claude Sonnet 4.5 reached 80.77%, Gemini 3.0 Pro Preview 74.07%, GPT-5 Mini 69.23%. The authors say this is one setup, not a ranking. Gaps of 10 to 20 points were common. Test on your schema, with your latency, cost and error limits. (Microsoft ISE, May 2026)

## Where this source meets the skill rules
- The ~25% error left at the end means a number checker (rule 9) still matters. Do not treat 75 to 81% as safe for money or legal answers. (Microsoft ISE, May 2026; skill's own inference, not source-backed)

## 6. Answers from documents, not tables
- This file covers SQL and tables only. For documents (PDFs, wikis, tickets, policies) use retrieval-rag.md: when to build an index at all (§1), chunking (§2), hybrid search and reranking (§3, §4), citations (§5), refusing when nothing is found (§6), retrieval evals (§7), freshness (§8) and per-document access control (§9).

## Do / Don't
DO
- Give the 4 DB tools. Keep `query_db` read-only.
- Write table and column descriptions plus domain hints before tuning anything else.
- Write business formulas down as text. Point to stored columns for metrics.
- Run the canonical SQL and compare rows with tolerance, case-insensitive text and one-to-one row matching.
- Save corrected SQL from user feedback and reuse it.
- Try 2 to 3 models on your schema (method: prompts-and-models.md, section 5).
DON'T
- Don't remove the ability to run queries. Accuracy fell to 38.46% without it.
- Don't expect more metadata to fix business logic errors.
- Don't match result columns by name only.
- Don't recompute a metric when a stored column exists.
- Don't read 75 to 81% as safe for high-stakes answers.

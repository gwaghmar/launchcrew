# Retrieval over documents (RAG)

How to make an agent answer from documents: when to build an index at all, how to chunk, search, rerank, cite, refuse, test and keep the index fresh and private. SQL grounding is in data-grounding.md. Source tags are in references/sources.md.
Most numbers here are vendor benchmarks of the vendor's own product. Use them as a first setting, then test on your own documents.

## 1. Decide if you need a retrieval index at all
- A small, stable corpus can go whole into a cached prompt. One report: about 700 products, around 110k tokens, in the system prompt with prompt caching. First message after the cache expires cost about $0.014, later ones about $0.001, first token in under 2 seconds. The author would switch to retrieval at thousands of products or a catalog that changes every few minutes (r/Rag cached catalog thread, Nov 2026, practitioner, unchecked claim).
- Count tokens per provider before you choose. The same non-English prompt was 110k tokens on one provider and 162k on another. Cache lifetime ran from 5 minutes to an hour by provider (r/Rag cached catalog thread, Nov 2026, practitioner, unchecked claim).
- Keep live values out of the cached text. The model picks product IDs; code reads stock and price right before the answer. A cached price gets quoted stale "with full confidence" (r/Rag cached catalog thread, Nov 2026, practitioner).
- A search tool over raw files can carry a big corpus. Anthropic gave Claude a search tool over about 350,000 files (roughly 420M tokens). Search alone scored 53% of graded criteria on 25 questions. The post does not say what kind of search it was (Anthropic agent memory, Nov 2026).
- If the answer sits in one document, plain search is enough. On a legal brief task where most criteria could be met from a single document, a pre-built wiki showed no clear gain over text search (Anthropic agent memory, Nov 2026).
- If the answer needs several documents, add a linked summary layer (a wiki the agent builds and keeps). On 24 merger questions, more than half needing several documents, Claude scored 87% with the wiki and 73% with search alone (Anthropic agent memory, Nov 2026).
- Give the agent both the summary layer and search. Search plus wiki rose from 54% to 61% as the wiki grew, against 53% for search alone and a best of 48% for wiki alone. It also saved about 20,000 tokens per question (Anthropic agent memory, Nov 2026).
- In the summary layer, quote key terms word for word. One page per source document, one writer per page. A shared summary table kept 41 of 57 graded facts (72%); one page per contract with quoted terms kept 57 of 57 (Anthropic agent memory, Nov 2026).
- Check the size of the summary layer. On one task the wiki grew larger than the raw files and "abstracted nothing". It also needs compute to stay correct (Anthropic agent memory, Nov 2026).
- Grep driven by a capable model is enough for code. It is not enough for mixed company knowledge. Code has strict syntax and identifiers spelled the same everywhere. Docs, tickets and forums each use their own words, with typos and synonyms (kapa.ai, Oct 2026, vendor).
- Grep finds but does not select. On kapa.ai's own bench a grep agent matched their retriever on recall, but only about one in twenty-five returned chunks was needed, and their retriever returned eight times fewer text tokens (kapa.ai, Oct 2026, vendor, own benchmark of own product).
- Multi-step ("agentic") retrieval costs more per query. AWS adds $4 per 1,000 queries for its managed agentic retrieval, about $6 to $9 per 1,000 in total. A self-built agentic workflow on a Bedrock model is put at roughly $18 to $24 per 1,000 queries (AWS Bedrock KB migration, Nov 2026, vendor).
- Still open: no in-window official source gives a token threshold for "long context versus retrieval". Decide by measuring on your corpus.

## 2. Parse and chunk
- Start with 512-token chunks. Test 256 for single-fact lookups. On a needle test, recall@1 was 0.713 at 512 tokens and 0.858 at 256 (Qdrant UltraBERT, Oct 2026, vendor).
- Keep chunks even when the whole document fits one embedding. With a 32K-token embedding model, chunks beat one whole-document vector on multi-hop questions (nDCG@10 0.991 vs 0.929), meeting notes (0.712 vs 0.536) and 200,000 Wikipedia articles (0.683 vs 0.509). The whole-document vector won only when the query described the whole document (0.974 vs 0.954) (Qdrant UltraBERT, Oct 2026, vendor).
- One vector cannot hold every detail. The whole-document vector ranked the right essay first 84% of the time at 256 tokens and 30% at 32K tokens; 512-token chunks got 56% at that length (Qdrant UltraBERT, Oct 2026, vendor).
- Do not expect "whole document plus chunks" fusion to help. It added at most 0.02 to 0.03 on two tasks and was worse than chunks alone on three (Qdrant UltraBERT, Oct 2026, vendor).
- Parse first, chunk second. Keep headings as headings and tables as tables. Drop running headers, footers and printed page numbers so they do not pollute retrieval (Elastic scanned PDF, Oct 2026, vendor).
- Write the page number into each chunk at ingest, from the ingestion loop, so the answer can cite the page (Elastic scanned PDF, Oct 2026, vendor).
- Remove boilerplate and near-duplicates before indexing. Flag spans that appear in more than 5% of chunks and chunk pairs with similarity above 0.95 (Ganglani, Oct 2026, practitioner, own rule of thumb).
- If you override chunk settings on a managed store, read them back. OpenAI's vector store example sets `chunking_strategy` to static with `max_chunk_size_tokens: 1200` and `chunk_overlap_tokens: 200`, and its own sample code checks the file because a batch "returned default chunking despite overrides" (OpenAI retrieval docs, read 2026-11-16, official doc).

## 3. Keyword, vector and hybrid search
- Use keyword search (BM25) for exact strings: product codes, error messages, SKUs, botanical names, short codes like "VL". Use vector search for questions in the user's own words (Pinecone Documents API, Oct 2026, vendor; Elastic scanned PDF, Oct 2026, vendor).
- Run both and fuse by rank. Never sort the two lists by raw score: in one example BM25 scored 3.38 and cosine similarity 0.43, and the scales are not comparable. Fuse by rank, or send the joined list to a reranker (Pinecone Documents API, Oct 2026, vendor).
- Named settings for rank fusion: Elasticsearch `rrf` retriever over a `match` query and a `semantic` query on the same text; OpenAI `ranking_options.hybrid_search` with `embedding_weight` and `text_weight`; Qdrant 1.20 `text` query on a full-text index created with `"scoring": {"type": "bm25"}`, combined with dense search (Elastic scanned PDF, Oct 2026, vendor; OpenAI retrieval docs, read 2026-11-16, official doc; Qdrant 1.20, Oct 2026, vendor).
- Embed the query with the same model that embedded the documents (Pinecone Documents API, Oct 2026, vendor).
- Before you rebuild around embeddings, try a reranker on the keyword search you have. Embeddings alone cut error by 25.7% on average against BM25, but only 4.2% against BM25 plus a reranker over 100 candidates. On half of the BEIR sets BM25 plus reranking won (Elastic reranking, Nov 2026, vendor, own models).
- Both together still score best: embeddings plus reranker beat BM25 plus reranker on every benchmark, by 13.26% error on average (Elastic reranking, Nov 2026, vendor, own models).
- Filter on metadata inside the search, before ranking, so top-k slots are not spent on documents you would drop. OpenAI attribute filters run before semantic search; Elasticsearch kNN `filter` runs during the vector search (OpenAI retrieval docs, read 2026-11-16, official doc; Elastic SpiceDB, Nov 2026, vendor).
- A `filename` filter in OpenAI vector stores matches only a `filename` attribute you set yourself. It does not match the uploaded file's name (OpenAI retrieval docs, read 2026-11-16, official doc).
- Query rewriting is a switch in some stores. OpenAI: `rewrite_query=true`; the rewritten text comes back in `search_query`. Log it (OpenAI retrieval docs, read 2026-11-16, official doc).
- For code search by keyword, use a tokenizer that splits identifiers on underscores and case changes, so `getUserName`, `get_user_name` and `user name` match each other (Qdrant 1.20, Oct 2026, vendor).
- If you compress vectors, measure the loss and keep rescoring on. 1-bit quantization cut a vector from 3,072 bytes to 104 (30x). It kept 95% of search quality, 98% with rescoring. Rescoring from disk added 4 to 11 ms per query, over 100 ms on a cold cache (Qdrant UltraBERT, Oct 2026, vendor, own product).
- Embedding inside the database saves a round trip: 26 ms median and 39 ms p90 for one call, against 92 ms and 109 ms for embed-then-search, same region (Pinecone Documents API, Oct 2026, vendor, own test).

## 4. Rerank and choose what the model sees
- Send a small pool to a listwise reranker. After BM25, quality peaked at 100 candidates (average error cut 0.2097); 50 candidates gave 0.1875 for half the tokens. After vector search it peaked at 20 (0.0848). With 200 candidates the vector path was worse than no reranker at all (-0.0239) (Elastic reranking, Nov 2026, vendor, own models, 25 benchmarks).
- First settings to try in Elasticsearch: `rank_window_size` 100 then 50 after BM25; 20 after semantic search (Elastic reranking, Nov 2026, vendor).
- The better the first search, the less the reranker adds and the smaller the pool it needs: about 21% error cut after BM25, about 8.5% after vector search (Elastic reranking, Nov 2026, vendor).
- A reranker can lose. On two hard sets (BRIGHT LeetCode, CoSQA) reranking scored below the retriever alone at every pool size. Best pool size varied by dataset, so test on your own data (Elastic reranking, Nov 2026, vendor).
- Pass documents by score threshold, not by a fixed top-k, when the reranker's scores are calibrated. Narrow questions then pass few documents and broad ones pass more (Cohere Rerank 5, Oct 2026, vendor).
- Check calibration before you trust a threshold. Cohere says a Rerank 5 score of 0.7 means a 70% chance the document is useful, with "more likely useful than not" at 0.50 (Pro) and 0.45 (Fast). In the same test, documents a competing reranker scored around 0.55 were useful only 24% of the time (Cohere Rerank 5, Oct 2026, vendor, own test of own and rival models).
- Re-tune thresholds when you change store, reranker or mode. Score scales differ between knowledge base types and between reranking modes. Hold the mode constant while comparing (AWS Bedrock KB migration, Nov 2026, vendor).
- Trim inside documents, not only between them. Cohere's span filter (`relevant_spans` with a `threshold`) kept 96% of answer quality with half the retrieved text removed, and 87% with three-quarters removed (Cohere Rerank 5, Oct 2026, vendor, own benchmark).
- Less context can raise accuracy. A search agent on BM25 scored 46%; with a reranker 49%; with span trimming at threshold 0.4, 58% and 34% fewer tokens per task (Cohere Rerank 5, Oct 2026, vendor, own benchmark, 17 datasets of 50 questions).
- Watch what is lost after search. In kapa.ai's pipeline, 34% of the gold chunks that search found were never shown to the model. About half of failed cases now fail after search (kapa.ai, Oct 2026, vendor, own benchmark).
- Showing more chunks buys recall at falling returns. Top 5 to top 10 chunks per search raised the share of questions where the answer model got the gold chunks by 14%. Retrieved chunks are about two-thirds of query cost in their assistants. The worst noise looks relevant: an outdated page or a similar feature in another product (kapa.ai, Oct 2026, vendor).
- Know your store's result limits. OpenAI vector store search returns 10 results by default, up to 50 with `max_num_results`, and takes a `score_threshold` from 0.0 to 1.0 (OpenAI retrieval docs, read 2026-11-16, official doc).

## 5. Citations: make the answer point at the passage
- Use the API's citation feature, not a "please cite" prompt. In Claude's API set `citations: {enabled: true}` on each document. The API extracts `cited_text` itself, so citations are "guaranteed to contain valid pointers to the provided documents". `cited_text` does not count toward output tokens (Anthropic citations docs, read 2026-11-16, official doc).
- Citations must be on for all documents in a request or for none (Anthropic citations docs, read 2026-11-16, official doc).
- Know what a citation points at. PDF: page number range (1-indexed). Plain text: character range (0-indexed). Custom content: block index range (0-indexed) (Anthropic citations docs, read 2026-11-16, official doc).
- Chunk shape sets citation detail. Plain text and PDF documents are split into sentences for you. To cite single sentences from your own chunks, pass each chunk as a plain text document. To stop further splitting, pass chunks as custom content (Anthropic citations docs, read 2026-11-16, official doc).
- From your own retriever, return `search_result` blocks with a `source` (a URL or a stable id such as `kb://article-1234`), a `title` and `citations: {enabled: true}`. Citations are off by default. Claude cites whole text blocks, so split content into smaller blocks for finer citations (Anthropic search results docs, read 2026-11-16, official doc).
- Do not mix citations with structured outputs. The request returns a 400 error. For a citation per field, ask for one line per field as "field: value", parse the lines in code, and check that each field has a value and at least one citation. The API guarantees neither (Anthropic citations docs, read 2026-11-16, official doc).
- Do not prompt "return only JSON" on a cited request. The response may carry few or no citations (Anthropic citations docs, read 2026-11-16, official doc).
- Label each source with the document name and page in the UI, and tell the model to cite by name and page (Elastic scanned PDF, Oct 2026, vendor).
- Check citations in code, with four checks: the cited passage ID is a relevant one; any quoted span exists word for word in the cited passage; each claim sentence maps to a passage; and count "cited but not retrieved" cases, which signal made-up citations or cache bugs (Ganglani, Oct 2026, practitioner).
- A grounding checker can run on every reply. Google's check grounding API returns a support score from 0 to 1 and per-claim citations, with latency under 500ms. One sentence is one claim. A claim that is only partly supported counts as not grounded (Google check grounding docs, Nov 2026, official doc).
- Settings and limits for that checker: citation threshold default 0.6 (higher gives fewer, stronger citations); answer up to 4096 tokens; up to 200 facts of at most 10k characters each. Split one large fact into smaller facts with attributes such as title, author or URL (Google check grounding docs, Nov 2026, official doc).
- Claim positions from that API are UTF-8 byte offsets, not characters. Convert before you highlight text in the UI (Google check grounding docs, Nov 2026, official doc).
- Prompt injection through retrieved text: see security-and-abuse.md.

## 6. Refuse when nothing is found
- Put the rule in the prompt: answer only from the sources, and say so if the answer is not present (Elastic scanned PDF, Oct 2026, vendor).
- Gate on score. If no document clears the reranker threshold, rewrite the query or say "I don't know". Do not answer from whatever ranked first (Cohere Rerank 5, Oct 2026, vendor).
- Show only what the model grounded. In Elastic's shop demo the model returns a hidden line of the SKUs it recommended, the server strips it and shows only those products, so an unanswerable question gets an honest reply and no product cards (Elastic scanned PDF, Oct 2026, vendor).
- Track whether anything passed the permission filter. Elastic's sample sets `authorization_passed` true only when at least one document is authorized (Elastic SpiceDB, Nov 2026, vendor).
- An empty result is not proof that nothing exists. On AWS, ACL mistakes return no error and the documents are "silently left out"; a query with no `userContext` gets nothing from an ACL-enabled source (AWS Bedrock KB access control, Nov 2026, vendor).
- Alert on a sudden rise in the "no results" rate and in filter-empty results (Ganglani, Oct 2026, practitioner).

## 7. Evaluate retrieval apart from answers
- Score retrieval and generation separately. Grading only the final answer cannot tell you whether embeddings, chunking, filters or the reranker broke (Ganglani, Oct 2026, practitioner).
- Metrics: recall@k (share of relevant passages in the top k), precision@k (share of the top k that is relevant), hit rate@k (at least one relevant passage), MRR (how early the first relevant passage appears), nDCG@k (ranking with graded labels) (Ganglani, Oct 2026, practitioner).
- Always report precision next to recall. Recall alone rewards the retriever that returns the most text (kapa.ai, Oct 2026, vendor).
- Trace each gold chunk through the stages (found by search, kept by the reranker, shown to the model) to see where it was lost (kapa.ai, Oct 2026, vendor).
- Measure the retriever before the reranker. A fall in retriever recall@100 can hide behind a steady MRR@10 for a while (Ganglani, Oct 2026, practitioner).
- Label by passage ID, not by text, so a re-index does not break the test set (Ganglani, Oct 2026, practitioner).
- Freeze what the test runs against: the documents, chunker settings (size, overlap, cleanup rules), embedding model and version, and index settings (HNSW `M`, `efConstruction`, query `efSearch`). Change any one and you are testing a new retriever (Ganglani, Oct 2026, practitioner).
- Test set size: 30 queries to start, 50 to 200 as a working set, add 5 to 20 a week. Keep 10 to 20 hard "canary" queries that you never remove. Spread queries across intents (definition, how-to, comparison, policy, edge cases) (Ganglani, Oct 2026, practitioner, own rule of thumb).
- Gate releases: run recall@10 on every change to retrieval settings. Block on a drop of more than 2 to 3 points in recall@10 or MRR against the last release; investigate at 1 point (Ganglani, Oct 2026, practitioner, own bands).
- Check the test set for leaks: near-duplicate chunks, repeated boilerplate, and chunks that hold the labelled answer string word for word. A bigger overlap (50 to 200 tokens) can lift scores just by copying the answer into more chunks (Ganglani, Oct 2026, practitioner).
- Do not read "unlabeled" as "irrelevant". Labels are often made from the current ranker's top results, so they favour that ranker. For regression checks, ignore unlabeled results and score only the order of labeled ones (Turnbull, Oct 2026, practitioner).
- A perfect ranking score can still mean bad results when the corpus has nothing good for the query. Score against the best possible grade, not the best labeled document. By that measure one public set averaged about 0.77 at 10 results and a healthier one about 0.93 (Turnbull, Oct 2026, practitioner).
- Labeling is ongoing work, not a one-time golden set. Data, rankers and user expectations shift (Turnbull, Oct 2026, practitioner).
- Public benchmarks do not predict your corpus. Best reranker pool size ranged from 10 to 200 across datasets in one vendor's own test (Elastic reranking, Nov 2026, vendor).
- When you swap the retrieval backend, run the same representative queries on both. Compare the top document by object key (normalize `s3://` and `https://` locations first), and review each query where it changes. `numberOfResults` is a maximum, not a promise (AWS Bedrock KB migration, Nov 2026, vendor).
- Answer faithfulness: use a per-claim grounding check (section 5) and log its score beside the retrieval metrics (Google check grounding docs, Nov 2026, official doc).

## 8. Freshness and index upkeep
- Sync changes, not the whole corpus. On AWS managed knowledge bases, syncs after the first pick up only changes, on demand or on a schedule, and a deletion safeguard limits how much one sync can remove (AWS Bedrock KB migration, Nov 2026, vendor).
- Handle deletes on purpose. Most frameworks can delete by document ID; the usual gap is that nothing triggers it, so a retired policy keeps being quoted (r/Rag deletes thread, Nov 2026, practitioner).
- Use a change feed plus a scheduled reconcile: list what the source has now, diff against the index, remove chunks whose documents are gone. Delete only after a complete, successful listing with the same access the indexer had. On a partial page or a permission error, skip the pass (r/Rag deletes thread, Nov 2026, practitioner).
- "Removed" in a change feed can mean the connector lost access, not that the file was deleted. Do not purge for everyone on that flag alone (r/Rag deletes thread, Nov 2026, practitioner, cites Google Drive API docs).
- Suggested delete test: index a document with three chunks, put its removal on page 2 of a mocked change response, replay the response twice. All three chunks must vanish, other documents must stay, the replay must change nothing. The commenter says this is a proposal, not a test they ran (r/Rag deletes thread, Nov 2026, practitioner).
- Put a version or content stamp on every chunk. It shows a chunk that no longer matches its source and limits re-embedding to chunks that changed. An age score only moves ranking; it detects nothing (r/Rag stale chunks thread, Nov 2026, practitioner).
- Publish a new document version in one step: build its chunks, check the import finished, then switch retrieval to it. If the import fails, the old version stays live whole. Test by killing ingestion halfway through an edit (r/Rag stale chunks thread, Nov 2026, practitioner).
- A stamp is a floor. It misses a document whose meaning changed because something it depends on changed (r/Rag stale chunks thread, Nov 2026, practitioner).
- Keyword statistics must follow the data. BM25 stored as sparse vectors fixes the average document length inside every stored vector; updating it means converting all documents again. A full-text index derives it from the data (Qdrant 1.20, Oct 2026, vendor).
- A summary layer needs repair passes. A second pass on one wiki found nine links to a missing page and repointed them (Anthropic agent memory, Nov 2026).

## 9. Access control per document
- Never let the model choose who it searches as. If the search tool takes the user identity as an argument, the model sets it, and a prompt injection or a model error can search as someone else (AWS Bedrock KB access control, Nov 2026, vendor).
- Set identity in trusted code from a verified token. AWS pattern: a request interceptor reads the email from the validated JWT and always overwrites the `userContext` tool argument; a policy then denies any call where the two differ; a resource policy denies every caller except the gateway role (AWS Bedrock KB access control, Nov 2026, vendor).
- A permission filter is not authentication. AWS ACL awareness trusts the `userContext` it receives; passing a verified one is the caller's job (AWS Bedrock KB access control, Nov 2026, vendor).
- Check permissions after retrieval and before the model, in a fixed code step the agent cannot skip. Elastic's graph has no edge from retrieve to generate; the only path runs through authorize. "Anything that reaches the model can end up in its answer" (Elastic SpiceDB, Nov 2026, vendor).
- Fail closed. A chunk with no `doc_id`, or a permission check that errors, is dropped. If the permission service cannot be reached, stop before generation (Elastic SpiceDB, Nov 2026, vendor).
- Store the source document id (`doc_id`) on every chunk. It is the key that joins the index to the permission system (Elastic SpiceDB, Nov 2026, vendor).
- Overfetch when you filter after retrieval. Fetch k times N candidates, check permissions, keep the first k that pass. Elasticsearch `num_candidates` defaults to 1.5 times k and is capped at 10,000 (Elastic SpiceDB, Nov 2026, vendor).
- For users who can see very little, pre-filter instead: look up the allowed document ids and pass them as a `terms` filter in the kNN query, up to the default 65,536 terms. The lookup gets expensive above roughly 10,000 results (Elastic SpiceDB, Nov 2026, vendor).
- Add a coarse filter in the query (for example classification in `public`, `internal`) and keep the fine check after it (Elastic SpiceDB, Nov 2026, vendor).
- Know how fast a permission change takes effect. Permissions kept outside the index change with one write and no re-index. Permissions ingested with the content (AWS S3 ACLs) apply only after the next sync; a document with no ACL entry is not ingested (Elastic SpiceDB, Nov 2026, vendor; AWS Bedrock KB access control, Nov 2026, vendor).
- Check whether your connector verifies permissions live. On AWS, connectors such as SharePoint and Confluence also check the source in real time and catch permission changes since the last sync. S3 has no real-time ACL check (AWS Bedrock KB migration, Nov 2026, vendor; AWS Bedrock KB access control, Nov 2026, vendor).
- Test with two users: ask the same question as each and compare. Include content the signed-in user must not receive (Elastic SpiceDB, Nov 2026, vendor; AWS Bedrock KB migration, Nov 2026, vendor).

## Do / Don't
DO
- Measure first whether a cached full prompt or plain search answers the question before you build an index.
- Give the agent search plus a linked summary layer when answers span several documents.
- Start at 512-token chunks; test 256 for single facts; keep page numbers and headings in each chunk.
- Run keyword and vector search together and fuse by rank.
- Send a small pool to the reranker (about 20 after vector search, 50 to 100 after BM25), then tune on your data.
- Use API citations, then check in code that each cited passage holds the claim.
- Say "not found" when nothing clears the threshold.
- Score retrieval (recall, precision, MRR) apart from answers, on a frozen index, with passage-ID labels.
- Stamp chunks with a version; handle deletes; switch versions in one step.
- Set user identity in trusted code and filter chunks by permission before the model sees them.
DON'T
- Don't replace chunks with one whole-document vector.
- Don't sort BM25 and vector results by raw score.
- Don't feed 200 candidates to a listwise reranker.
- Don't trust a fixed threshold on scores that are not calibrated.
- Don't combine API citations with structured outputs or a "JSON only" prompt.
- Don't report recall without precision.
- Don't treat unlabeled results as wrong, or a one-time golden set as finished.
- Don't purge the index on a partial listing or a "removed" flag alone.
- Don't let the model set `userContext` or decide whether permissions apply.
- Don't read an empty result as "no such document" before you rule out a permission or sync fault.

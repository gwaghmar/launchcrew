# Sources

Every source behind this skill, with a trust label. Rules in the other files cite the short tag in brackets.

Contents:
- Trust labels (next)
- Read in full
- App behaviour sources (added 2026-11-05)
- End-to-end sources (added 2026-11-05)
- Added 2026-11-16 (30-day window): Lab posts (notes 07); Retrieval over documents (notes 08); Security and abuse (notes 09); Privacy, handoff and incidents (notes 10); Multimodal, app behaviour and phones (notes 11); AI Elements (notes 12)
- Added 2026-11-30 (gap fill from official sources older than the window; five Anthropic posts and three live docs)
- Considered and dropped, including Dropped 2026-11-16 (gap-fill research)
- Plain warnings
- Anthropic posts listed on the index but not read (the last table)

Trust labels:
- **official lab guidance**: Anthropic engineering blog. Ranked first.
- **vendor**: a company blog that also sells a product. Direction, not proof.
- **single blogger**: one person's opinion essay. Vocabulary, not evidence.
- **investor report**: a VC firm's market data. Good numbers, portfolio bias.
- **older**: written before LLM agents existed. Principles transfer, specifics do not.
- **official doc**: a vendor or design-system doc that is maintained and current. Often undated. Ranked above practitioner posts.
- **research**: a research firm's published study. Small studies are hints.
- **practitioner**: a named writer or reference site with hands-on experience. Rank below official docs.

Labels added 2026-11-16 (used by the tables under "Added 2026-11-16"):
- **official changelog**: an official dated changelog or release-notes entry. Facts only, no guidance. Ranked with official doc. Rule tags also write it "official product changelog".
- **official (Anthropic product blog)**: claude.com articles. Ranked with official docs, below the engineering posts.
- **official vendor post**, **official platform blog**: a vendor's own engineering or platform blog. Same rank as "official (vendor engineering blog)" in the End-to-end table.
- **official doc (legal text)**: the text of a law on an official site. Undated; needs proof that it is the current version.
- **regulator**: an official public body (European Commission, CNIL). Says itself where a text is non-binding.
- **standards body**: OWASP GenAI Security Project. A community guide, not binding.
- **industry body**: Cloud Security Alliance, Frontier Model Forum.
- **vendor research**: a vendor's published measurement with the method stated.
- **case report**: a company's own dated account of one incident (advisory, bulletin, status page). Shows what happened, not best practice.
- **news**: a press report of one incident.
- Community threads (Reddit, Hacker News, GitHub issues and PRs) carry **practitioner**: one person's report, not verified.

## Read in full

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| Anthropic evals, Jan 2026 | Demystifying evals for AI agents | Anthropic Engineering | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | 2026-01-09 | official lab guidance |
| Anthropic harness, Mar 2026 | Harness design for long-running application development | Anthropic Engineering (Labs) | https://www.anthropic.com/engineering/harness-design-long-running-apps | 2026-03-24 | official lab guidance |
| Anthropic managed agents, Apr 2026 | Scaling Managed Agents: decoupling the brain from the hands | Anthropic Engineering | https://www.anthropic.com/engineering/managed-agents | 2026-04-08 | official lab guidance |
| Anthropic auto mode, Mar 2026 | How we built Claude Code auto mode | Anthropic Engineering | https://www.anthropic.com/engineering/claude-code-auto-mode | 2026-03-25 | official lab guidance |
| Anthropic C compiler, Feb 2026 | Building a C compiler with a team of parallel Claudes | Anthropic Engineering | https://www.anthropic.com/engineering/building-c-compiler | 2026-02-05 | official lab guidance |
| Anthropic long-running, Nov 2025 | Effective harnesses for long-running agents | Anthropic Engineering | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | 2025-11-26 | official lab guidance |
| Anthropic tool use, Nov 2025 | Introducing advanced tool use on the Claude Developer Platform | Anthropic Engineering | https://www.anthropic.com/engineering/advanced-tool-use | 2025-11-24 | official lab guidance |
| Anthropic source control, Oct 2026 | Redesigning source control at Anthropic (Scion) | Anthropic Engineering | https://www.anthropic.com/engineering/redesigning-source-control | 2026-10-13 | official lab guidance (infra story, few agent rules) |
| MLflow, May 2026 | Building Production-Ready AI Agents in 2026 | MLflow blog (LF Projects) | https://mlflow.org/articles/building-production-ready-ai-agents-in-2026/ | 2026-05-28 | vendor |
| a16z, Mar 2026 | The Top 100 Gen AI Consumer Apps, 6th edition | Andreessen Horowitz (Olivia Moore) | https://a16z.com/100-gen-ai-apps-6/ | 2026-03-09 | investor report |
| Zylos, May 2026 | Agentic UX: Frontend Design Patterns for AI Agents in 2026 | Zylos Research (no author) | https://zylos.ai/research/2026-05-28-agentic-ux-frontend-design-patterns-ai-agents/ | 2026-05-28 | vendor |
| Mabellini, May 2026 | Designing for AI Agents: The UX Patterns We're Still Missing | Andrea Mabellini (personal site) | https://www.andreamabellini.com/2026/05/20/designing-for-ai-agents-ux-patterns/ | 2026-05-20 | single blogger |
| PAIR, 2019/2021 | People + AI Guidebook (2nd edition site) | Google People + AI Research | https://pair.withgoogle.com/guidebook-v2/ | published 2019-05-08, updated 2021-05-18 | older |

## App behaviour sources (added 2026-11-05)

Used by `references/app-behavior.md`. Only items dated 2025-11-01 or later, or current maintained official docs. The four Vercel rows share one short tag in the rule files: "Vercel AI SDK, official".

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| Vercel AI SDK, official (resume streams) | Chatbot Resume Streams | Vercel AI SDK | https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-resume-streams | undated, maintained official doc | official doc |
| Vercel AI SDK, official (abort) | Abort and resumable streams (troubleshooting) | Vercel AI SDK | https://ai-sdk.dev/docs/troubleshooting/abort-breaks-resumable-streams | undated, maintained official doc | official doc |
| Vercel AI SDK, official (errors) | Error Handling | Vercel AI SDK | https://ai-sdk.dev/docs/ai-sdk-ui/error-handling | undated, maintained official doc | official doc |
| Vercel AI SDK, official (chatbot) | Chatbot (useChat: status, stop, regenerate) | Vercel AI SDK | https://ai-sdk.dev/docs/ai-sdk-ui/chatbot | undated, maintained official doc | official doc |
| Anthropic API errors, official | Errors | Anthropic | https://docs.claude.com/en/api/errors | undated, maintained official doc | official doc |
| Anthropic streaming, official | Streaming Messages | Anthropic | https://docs.claude.com/en/docs/build-with-claude/streaming | undated, maintained official doc | official doc |
| Apple HIG, official | Alerts | Apple Human Interface Guidelines | https://developer.apple.com/design/human-interface-guidelines/alerts | undated, maintained official doc | official doc |
| Fluent 2, official | Toast (usage) | Microsoft Fluent 2 | https://fluent2.microsoft.design/components/web/react/core/toast/usage | undated, maintained official doc | official doc |
| NN/g, Apr 2026 | Less Chat, More Answer: Site AI Chatbots Need to Get to the Point | Nielsen Norman Group | https://www.nngroup.com/articles/less-chat-more-answer/ | 2026-04-17 | research (small study: 9 people, 8 chatbots) |
| AI UX Playground, Oct 2026 | The Eight States Every AI Feature Needs Before Launch | AI UX Playground | https://aiuxplayground.com/guides/ai-feature-launch-states | 2026-10-02 | practitioner |
| Developers Digest, Oct 2026 | AI API 429, 529 and 503 Errors: Retry Rules That Match the Docs | Developers Digest | https://www.developersdigest.tech/blog/ai-api-rate-limit-retry-guide-2026 | 2026-10-18 | practitioner (quotes OpenAI and Anthropic docs; OpenAI help page returned 403) |
| Konishi, Nov 2026 | LLM Inference Resilience Patterns on AWS | Hidekazu Konishi | https://hidekazu-konishi.com/entry/llm_inference_resilience_patterns_on_aws.html | 2026-11-01 (page shows 2026-10-31 and 2026-11-01; publish vs update unclear) | practitioner |
| LLM Best Practices, Oct 2026 | Streaming response patterns for chat interfaces | LLM Best Practices | https://llmbestpractices.com/frontend/streaming-chat-interfaces | 2026-10-01 (last updated) | practitioner (reference site) |
| Deprey, Sep 2026 | How to Resume an AI Chat After the User Goes Offline | Rebecca M. Deprey | https://rebeccamdeprey.com/blog/resume-ai-chat | 2026-09-03 | practitioner |
| accessibility.build, Aug 2026 | Accessible Notifications & Toasts: A Complete Guide | accessibility.build | https://accessibility.build/guides/accessible-notifications | 2026-08-20 | practitioner |
| AI Workflow Lab, Aug 2026 | LLM Circuit Breakers: Fallback Guide (2026) | AI Workflow Lab | https://aiworkflowlab.dev/article/llm-circuit-breakers-fallback-chains-2026 | 2026-08-07 | practitioner (self-reported ops experience) |

Gaps in this set: no dated source for badges, an offline banner spec, mid-answer steering, or edit and retry. The Material 3 snackbar page could not be fetched (JS only). Rules for those are marked as gaps or "not source-backed" in app-behavior.md.

## End-to-end sources (added 2026-11-05)

Used by `references/data-grounding.md`, `prompts-and-models.md`, `memory-and-privacy.md`, `launch-and-measure.md` and `mobile.md`. Extra trust labels: **regulator** (an official EU body; the guidelines say they are non-binding), **regulator-hosted analysis** (a council note on a regulator site; proposals, not rules).

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| Microsoft ISE, May 2026 | SQL query generation from natural language | Microsoft ISE Developer Blog (Ashley Costigane) | https://devblogs.microsoft.com/ise/llm-sql-query-generation/ | 2026-05-07 | official (vendor engineering blog) |
| OpenAI Astra post, Sep 2026 | Rethinking skills and prompts for GPT-6 Astra | OpenAI Developers (Eric Provencher) | https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra | 2026-09-11 | official (short, coding-agent focus) |
| Microsoft Foundry router evals, May 2026 | How to run evals for the model router | Microsoft Foundry Blog | https://devblogs.microsoft.com/foundry/how-to-run-evals-for-model-router/ | 2026-05-19 | official (tied to Microsoft's router) |
| Microsoft Foundry memory, Oct 2026 | Architecting Governed Memory State for Production AI Agents with Microsoft Foundry | Microsoft Community Hub, Foundry Blog | https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/architecting-governed-memory-state-for-production-ai-agents-with-microsoft-found/4566999 | page shows 2026-10-29; footer says "Updated Oct 22, 2026, Version 1.0" (publish vs update unclear) | official (vendor engineering blog); code blocks not captured |
| EC Art. 50 guidelines, Jul 2026 | Guidelines on the implementation of the transparency obligations for certain AI systems under Article 50 of the AI Act, C(2026) 5054 | European Commission | PDF: https://ai-act-service-desk.ec.europa.eu/sites/default/files/2026-07/guidelines_on_the_implementation_of_the_transparency_obligations_for_certain_ai_systems_under_article_50_of_the_ai_act_bzptwqhk0ikg1dtlddap41psfy_131215.pdf ; news: https://digital-strategy.ec.europa.eu/en/news/commission-publishes-guidelines-transparency-obligations-providers-and-deployers-certain-ai-systems | 2026-07-20 | regulator, non-binding. Read sections 1 to 3, 7, 8; sections 4 to 6 not read |
| CNIL/CIANum, Jul 2026 | IA agentique et protection des donnees personnelles (French; translated by us) | CIANum note hosted by CNIL | https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf | 2026-07 | regulator-hosted analysis, proposals, not binding |
| NN/g chatbots, Apr 2026 | 10 Guidelines for Designing Your Site's AI Chatbots | Nielsen Norman Group | https://www.nngroup.com/articles/ai-chatbots-design-guidelines/ | 2026-04-24 | research (qualitative study; some points rest on one user) |
| Google Cloud CE, Feb 2026 | From "Vibe Checks" to Continuous Evaluation: Engineering Reliable AI Agents | Google Cloud Blog | https://cloud.google.com/blog/topics/developers-practitioners/from-vibe-checks-to-continuous-evaluation-engineering-reliable-ai-agents | 2026-02-27 | official (Google tools: Cloud Run, Vertex AI) |
| Databricks Prompt Registry, Sep 2026 | Prompt Registry | Databricks on AWS docs | https://docs.databricks.com/aws/en/mlflow3/genai/prompt-version-mgmt/prompt-registry/ | last updated 2026-09-15 | official doc, BETA feature |
| Mixpanel, Apr 2026 | AI product analytics: How to know if your AI features are actually working | Mixpanel | https://mixpanel.com/blog/ai-product-analytics-measuring-ai-features/ | published 2026-04-29, edited 2026-10-01 | vendor (sells analytics) |
| Setproduct, May 2026 | AI chat interface UI design and the states users never see | Setproduct (Roman Kamushken) | https://www.setproduct.com/blog/ai-chat-interface-ui-design | 2026-05-29 | vendor design blog (sells a Figma kit), no research data; the main chat UI source. Read in full (13 pages) on 2026-11-05 |

Note: this is the same Setproduct page used for the app-behavior rules, where it is also marked vendor blog. Rules in `mobile.md` and `chat-interface.md` use only this page. Precedence: SKILL.md, "Where sources disagree". It was dropped once for app-behavior.md, then re-added in full at the user's request.

## Added 2026-11-16 (30-day window: 2026-10-17 to 2026-11-16)

Gap-fill research. Owner's hard rule, set 2026-11-16: new research uses only sources published or last updated from 2026-10-17 to 2026-11-16. An undated live official doc or legal text counts only when a dated release, changelog entry or commit inside the window proves it is current (the Date column names the proof). Every source below was then checked against saved page text by an independent checker on 2026-11-16.


Short tags are written as the rule files write them, trust word included. A cell with two tags separated by ";" lists both forms in use. A source used by two topics has one row, in the first table that uses it.

### Lab posts (notes 07)
Used by `harness-and-loop.md` §9 to §12, `tools.md` §9, §10, `context-and-cost.md` §9 to §13, `evals.md` §11 to §15, `observability.md` §10 to §12, `prompts-and-models.md` §6 to §8.

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| Anthropic agent memory, Nov 2026 | The components of agent memory | Anthropic Engineering | https://www.anthropic.com/research/components-of-agent-memory | 2026-11-06 | official lab guidance. Read in full. Also used by retrieval-rag.md |
| Anthropic safety evals, Nov 2026 | Building strong safety evaluations | Anthropic Engineering | https://www.anthropic.com/research/building-strong-safety-evaluations | 2026-11-13 | official lab guidance. Read in full. Also used by security-and-abuse.md |
| Anthropic fold subagents, Oct 2026 | Building agents: When to fold subagents into your main agent loop | Anthropic (claude.com, Applied AI) | https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop | 2026-10-22 | official (Anthropic product blog). Read in full |
| Anthropic always-on agents, Nov 2026 | Building always-on agents | Anthropic (claude.com) | https://claude.com/resources/articles/building-always-on-agents | 2026-11-13 | official (Anthropic product blog). Read in full; Permissions part not used |
| Anthropic message threads, Nov 2026 | Make long-running agents faster with message threads | Anthropic (claude.com) | https://claude.com/resources/articles/message-threads | 2026-11-02 | official (Anthropic product blog). Read in full |
| Claude message threads doc, read 2026-11-16, official doc | Message threads | Claude Platform docs | https://platform.claude.com/docs/en/build-with-claude/message-threads | undated; proof: release note of 2026-11-02 names message threads | official doc. Partly read |
| Claude Fable 5.2 prompting guide, read 2026-11-16, official doc | Prompting Claude Fable 5.2 | Claude Platform docs | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 | undated; proof: release note of 2026-11-09 launches Fable 5.2 and links the guide | official doc, model-specific. Partly read (prose; code samples skipped) |
| Claude release notes, Oct 2026; Claude release notes, Nov 2026 | Claude Platform release notes | Claude Platform docs | https://platform.claude.com/docs/en/release-notes/overview | entries 2026-10-20 to 2026-11-12 | official changelog. In-window entries read |
| Google agent distraction, Nov 2026 | Agent Distraction | Google Developers Blog | https://developers.googleblog.com/agent-distraction/ | 2026-11-06 | official (internal data). Read in full |
| Google cost per task, Nov 2026 | Cost per task: Using cheap classifiers to route across Gemini models and thinking levels | Google Developers Blog | https://developers.googleblog.com/cost-per-task-using-cheap-classifiers-to-route-across-gemini-models-and-thinking-levels/ | 2026-11-03 | official; one run, 50 prompts; third-party classifier. Tables not captured |
| Google hill-climbing evals, Oct 2026 | Hill-Climbing Agent Quality with Agents CLI Evaluation | Google Developers Blog | https://developers.googleblog.com/hill-climbing-agent-quality-with-agents-cli-evaluation/ | 2026-10-28 | official (tool walkthrough). Partly read; method only, its example figures are inconsistent |
| Microsoft Foundry Copilot harness, Oct 2026, official vendor post | Introducing the Microsoft Copilot harness in Foundry Agent Service | Microsoft Foundry Blog | https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/ | 2026-10-28 | official vendor post (product launch). Partly read |
| OpenAI API changelog, Oct 2026 | API changelog | OpenAI Developers | https://developers.openai.com/api/docs/changelog | entries 2026-10-20, 2026-10-23, 2026-10-30 | official changelog. In-window entries read |
| Breunig, Oct 2026, practitioner | The State of Context Engineering | Drew Breunig (dbreunig.com) | https://www.dbreunig.com/2026/10/24/the-state-of-context-engineering.html | 2026-10-24 | practitioner (named, talk transcript). Read in full |

### Retrieval over documents (notes 08)
Used by `retrieval-rag.md` and `data-grounding.md` §6. Also uses "Anthropic agent memory, Nov 2026" (row above).

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| Anthropic citations docs, read 2026-11-16, official doc | Citations | Anthropic (Claude Platform docs) | https://platform.claude.com/docs/en/build-with-claude/citations | undated; proof: release notes of 2026-10-21 and 2026-11-12 on the same docs site, not about this page | official doc (weak date proof, see Plain warnings) |
| Anthropic search results docs, read 2026-11-16, official doc | Search results | Anthropic (Claude Platform docs) | https://platform.claude.com/docs/en/build-with-claude/search-results | undated; same proof | official doc (weak date proof) |
| Google check grounding docs, Nov 2026, official doc | Check grounding | Google Cloud (Agent Search docs) | https://cloud.google.com/generative-ai-app-builder/docs/check-grounding | last updated 2026-11-10 | official doc |
| OpenAI retrieval docs, read 2026-11-16, official doc | Retrieval (vector stores and search) | OpenAI | https://developers.openai.com/api/docs/guides/retrieval | undated; proof: API changelog entries of 2026-11-04 and 2026-11-05, not about this page | official doc (weak date proof) |
| AWS Bedrock KB access control, Nov 2026, vendor | Fine-grained access control for Amazon Bedrock Managed Knowledge Base tools | AWS Machine Learning Blog | https://aws.amazon.com/blogs/machine-learning/fine-grained-access-control-for-amazon-bedrock-managed-knowledge-base-tools/ | 2026-11-12 | vendor (official AWS blog) |
| AWS Bedrock KB migration, Nov 2026, vendor | Migrate to Amazon Bedrock Managed Knowledge Base with your coding agent | AWS Machine Learning Blog | https://aws.amazon.com/blogs/machine-learning/migrate-to-amazon-bedrock-managed-knowledge-base-with-your-coding-agent/ | 2026-11-12 | vendor (official AWS blog) |
| Elastic reranking, Nov 2026, vendor | Too much of a good thing: Why 20 candidates beat 200 when reranking search results | Elastic Search Labs | https://www.elastic.co/search-labs/blog/jina-reranker-candidate-pool-size | 2026-11-13 | vendor (benchmark of own models) |
| Elastic SpiceDB, Nov 2026, vendor | Fine-grained authorization for Elasticsearch RAG with SpiceDB | Elastic Search Labs (with AuthZed) | https://www.elastic.co/search-labs/blog/fine-grained-authorization-elasticsearch-rag-spicedb | 2026-11-11 | vendor |
| Elastic scanned PDF, Oct 2026, vendor | 56 scanned pages to a cited answer in 5 minutes: RAG pipeline for the documents search cannot read | Elastic Search Labs | https://www.elastic.co/search-labs/blog/rag-pipeline-scanned-pdf-jina-ocr | 2026-10-22 | vendor (demo, no accuracy numbers) |
| Cohere Rerank 5, Oct 2026, vendor | Introducing Rerank 5: precise, efficient enterprise document retrieval | Cohere | https://cohere.com/blog/rerank-5 | 2026-10-21 | vendor (product launch, own benchmarks) |
| Qdrant UltraBERT, Oct 2026, vendor | UltraBERT Fits 32K Tokens in One Vector. RIP Chunking? | Qdrant | https://qdrant.tech/blog/ultrabert-embed/ | 2026-10-19 | vendor |
| Qdrant 1.20, Oct 2026, vendor | Qdrant 1.20, Full-Text Search Improvements | Qdrant | https://qdrant.tech/blog/qdrant-1.20.x/ | 2026-10-22 | vendor |
| Pinecone Documents API, Oct 2026, vendor | When vectors became an implementation detail | Pinecone | https://www.pinecone.io/blog/when-vectors-became-an-implementation-detail/ | 2026-10-22 | vendor |
| kapa.ai, Oct 2026, vendor | Retrieval's bottleneck is moving from finding to selecting | kapa.ai | https://www.kapa.ai/blog/retrieval-bottleneck | 2026-10-26 | vendor (own benchmark of own product) |
| Ganglani, Oct 2026, practitioner | RAG Evaluation Metrics for Retrieval Quality: My Production Playbook | Kunal Ganglani (personal blog) | https://www.kunalganglani.com/blog/rag-evaluation-metrics-retrieval-quality | published 2026-09-14, updated 2026-10-29 (in window by update date only) | practitioner |
| Turnbull, Oct 2026, practitioner | Search golden sets are anything but | Doug Turnbull (softwaredoug.com) | https://softwaredoug.com/blog/2026/10/26/search-golden-sets-fail.html | 2026-10-26 | practitioner |
| r/Rag deletes thread, Nov 2026, practitioner | Handling deleted source files is the part of RAG syncing that gets skipped | Reddit r/Rag | https://www.reddit.com/r/Rag/comments/1xrknh4/ | 2026-11-09 | practitioner (community thread) |
| r/Rag stale chunks thread, Nov 2026, practitioner | How to catch a retriever serving stale chunks | Reddit r/Rag | https://www.reddit.com/r/Rag/comments/1xpiymn/ | 2026-11-06 | practitioner (community thread) |
| r/Rag cached catalog thread, Nov 2026, practitioner | I skipped RAG for a 700-product shop assistant and put the whole catalog in a cached prompt | Reddit r/Rag | https://www.reddit.com/r/Rag/comments/1xtdrj3/ | 2026-11-11 | practitioner (community thread, one author's demo) |

### Security and abuse (notes 09)
Used by `security-and-abuse.md` and `guardrails-and-permissions.md` §12, §13. Also uses "Anthropic safety evals, Nov 2026" (Lab posts table).

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| OWASP agentic guide v2, Nov 2026, standards body | Securing Agentic Applications V2: A Builder & Defender's Guide | OWASP GenAI Security Project | https://genai.owasp.org/resource/securing-agentic-applications-v2/ | resource page 2026-11-10; PDF cover "Version 2.0, October 2026" | standards body. Partly read |
| OWASP red team manual, Oct 2026, standards body | GenAI Red Teaming Manual Version 1.0 | OWASP GenAI Security Project | https://genai.owasp.org/resource/genai-red-teaming-manual-version-1-0/ | resource page 2026-10-20 | standards body. Partly read |
| Anthropic judgment calls, Oct 2026 | How AI agents shape experts' judgment calls | Anthropic (Alignment) | https://www.anthropic.com/research/agents-judgment-calls | 2026-10-27 | official lab guidance (research study). Partly read |
| Anthropic AISI assessment, Oct 2026 | An alignment assessment of the UK AISI cybertesting incident | Anthropic (Alignment) | https://www.anthropic.com/research/alignment-assessment-ukaisi | 2026-10-23 | official lab guidance (incident report). Partly read |
| FMF jailbreak rating, Nov 2026, industry body | Introducing the FMF Jailbreak Rating Framework for Frontier Cyber Threats | Frontier Model Forum | https://www.frontiermodelforum.org/updates/introducing-the-fmf-jailbreak-rating-framework-for-frontier-cyber-threats/ | 2026-11-05 | industry body. Announcement only read |
| CSA MCPhantom, Nov 2026, industry body | CSA research note: MCPhantom, model knowledge as an unpatchable software supply chain | Cloud Security Alliance | https://labs.cloudsecurityalliance.org/research/csa-research-note-mcphantom-model-knowledge-supply-chain-mon/ | 2026-11-10 | industry body. Partly read; its figures come from the vendor Glow |
| Spellwarden census, Nov 2026, vendor research | MCP server security, November 2026 | Spellwarden | https://spellwarden.ai/research/mcp-server-security-2026-11 | last updated 2026-11-10 | vendor research. Partly read |
| Anthropic rate limits docs, read 2026-11-16, official doc | Rate limits | Anthropic | https://platform.claude.com/docs/en/api/rate-limits | undated; proof: lists Claude Fable 5.2 limits, launched 2026-11-09 | official doc (product-level date proof) |
| LiteLLM budgets docs, read 2026-11-16, official doc | Budgets, Rate Limits | LiteLLM (BerriAI) | https://docs.litellm.ai/docs/proxy/users | undated; proof: releases v1.108.8 (2026-11-13) and v1.108.9 (2026-11-14) | official doc (product-level date proof). Partly read |
| Cloudflare spend management, Nov 2026, vendor | Introducing Spend Management: Spending limits and alerts for Cloudflare | Cloudflare | https://blog.cloudflare.com/spend-management/ | 2026-11-13 | vendor. Partly read |
| AgentTrafficCop, Nov 2026, vendor | How a Silent Agent Loop Cost Me $3k in API Bills | AgentTrafficCop | https://agenttrafficcop.com/blog/silent-agent-loop-cost-3k/ | 2026-11-06 | vendor (weak; sells the fix; the $3k is an unchecked claim) |
| Doozy, Oct 2026, vendor | Keeping API keys out of our AI agent's sandbox, and what that doesn't solve | Doozy | https://askdoozy.com/blog/ai-agent-api-keys-sandbox | 2026-10-27 (update 2026-10-30) | vendor |
| Antonau, Nov 2026, practitioner | Google Described Its Agent Sandbox. I Built One with Firecracker and Measured It | antonau.tech (personal blog) | https://antonau.tech/posts/2026/11/agents-microvm-firecracker/ | 2026-11-06 | practitioner. Partly read |
| HN thread 50168795, Oct 2026, practitioner | Ask HN: My Gemini bill shot up suddenly to 2500 USD in one day | Hacker News | https://news.ycombinator.com/item?id=50168795 | 2026-10-20 | practitioner (community, one report, not verified) |
| HN thread 50149426, Oct 2026, practitioner | Ask HN: How do you cap what your coding agents can spend? | Hacker News | https://news.ycombinator.com/item?id=50149426 | 2026-10-19 | practitioner (community, one commenter) |
| HN thread 50192875, Oct 2026, practitioner | Ask HN: How do you sandbox your AI agent so it can't delete your files? | Hacker News | https://news.ycombinator.com/item?id=50192875 | 2026-10-22 | practitioner (community) |
| Tom's Hardware, Nov 2026, news | Rogue Claude AI tasked with renumbering pages accidentally deletes law professor's entire syllabus | Tom's Hardware | https://www.tomshardware.com/tech-industry/artificial-intelligence/rogue-claude-ai-tasked-with-renumbering-pages-accidentally-deletes-law-professors-entire-syllabus-one-year-of-lecture-notes-youre-right-to-be-angry-i-deleted-your-files-through-my-own-carelessness-humbled-agent-admits | 2026-11-06 | news |
| promptfoo releases, Oct 2026, official doc | promptfoo releases 0.125.0 and 0.125.1 | promptfoo (GitHub) | https://github.com/promptfoo/promptfoo/releases | 2026-10-23 and 2026-10-25 | official doc (release notes; proof that the tool is maintained, nothing more) |

### Privacy, handoff and incidents (notes 10)
Used by `memory-and-privacy.md` sections F and G and `handoff-and-incidents.md`. Not legal advice.

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| AI Act Art. 50, official doc, read 2026-11-16 | Article 50: Transparency obligations for providers and deployers of certain AI systems | European Commission, AI Act Service Desk | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 | undated; consolidated version "as at 27 July 2026"; proof: two Commission pages last updated 2026-10-19 | official doc (legal text) |
| AI Act Art. 111, official doc, read 2026-11-16; AI Act Art. 113, official doc, read 2026-11-16; AI Act Art. 111 and 113, official doc, read 2026-11-16 | Article 111; Article 113: Entry into force and application | European Commission, AI Act Service Desk | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 and https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 | undated; same version and proof | official doc (legal text) |
| AI Act Art. 3(3) and 3(4), official doc, read 2026-11-16; AI Act Art. 3(49), official doc, read 2026-11-16; AI Act Art. 50 and Art. 3(60), official doc, read 2026-11-16 | Article 3: Definitions (points 3, 4, 49, 60) | European Commission, AI Act Service Desk | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3 | undated; same version and proof | official doc (legal text) |
| AI Act Art. 73, official doc, read 2026-11-16 | Article 73: Reporting of serious incidents | European Commission, AI Act Service Desk | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-73 | undated; same version and proof | official doc (legal text) |
| EC code of practice page, Oct 2026 | Code of Practice on Transparency of AI-generated Content | European Commission, DG CONNECT | https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content | last update 2026-10-19 | regulator |
| EC AI framework page, Oct 2026 | AI Act: regulatory framework for AI | European Commission, DG CONNECT | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | last update 2026-10-19 | regulator |
| EC task forces page, Oct 2026 | Signatory Task Forces of the Code of Practice on Transparency of AI-generated Content | European Commission, DG CONNECT | https://digital-strategy.ec.europa.eu/en/policies/task-forces-code-transparency-ai-generated-content | last update 2026-10-28 | regulator |
| CNIL session replay, Nov 2026, regulator, translated | Outils de rejeu de session : la CNIL publie sa recommandation (news page and PDF; French, translated by us) | CNIL (France) | https://www.cnil.fr/fr/rejeu-de-session-recommandation and https://www.cnil.fr/sites/default/files/2026-11/rejeu_session_recommandation.pdf | news page 2026-11-05; PDF adopted 2026-10-08 (in window by publication date) | regulator, translated, applied by analogy; CNIL says the measures are not mandatory |
| Langfuse retention docs, read 2026-11-16, official doc, vendor | Data Retention | Langfuse | https://langfuse.com/docs/administration/data-retention | undated; proof: commits on the docs file 2026-10-20, 2026-10-27, 2026-11-04 | official doc, vendor |
| Notion advisory, Nov 2026, vendor, case report | Fireworks AI incident (security advisory) | Notion | https://www.notion.com/en-gb/security/advisories/security-incident-involving-a-third-party-ai-vendor | "originally published" 2026-11-12, updates dated 2026-11-11 and 2026-11-13 (the page's dates do not line up) | vendor, case report |
| Fireworks bulletin, Nov 2026, vendor, case report | Update on October 2026 security incident | Fireworks AI | https://fireworks.ai/security/bulletins/october-2026-security-incident-update | last updated 2026-11-09 | vendor, case report |
| Claude status, Nov 2026, case report | Elevated errors on claude.ai, Claude Code, and platform.claude.com | Anthropic (status page) | https://status.claude.com/incidents/nn11wk485zfn | 2026-11-13 | case report (official status page) |
| Intercom escalation docs, Nov 2026, vendor | Manage Fin AI Agent's escalation guidance and rules | Intercom Help | https://www.intercom.com/help/en/articles/12396892-manage-fin-ai-agent-s-escalation-guidance-and-rules | 2026-11-10 | official doc, vendor |
| Intercom automation rate docs, Nov 2026, vendor | Fin AI Agent Automation Rate | Intercom Help | https://www.intercom.com/help/en/articles/13533623-fin-ai-agent-automation-rate | 2026-11-09 | official doc, vendor |
| Intercom chat deploy docs, Nov 2026, vendor | Deploy Fin AI Agent over chat | Intercom Help | https://www.intercom.com/help/en/articles/8286630-deploy-fin-ai-agent-over-chat | 2026-11-11 | official doc, vendor |
| Intercom Fin overview, Nov 2026, vendor | Fin AI Agent explained | Intercom Help | https://www.intercom.com/help/en/articles/7120684-fin-ai-agent-explained | 2026-11-02 | official doc, vendor |

### Multimodal, app behaviour and phones (notes 11)
Used by `multimodal-and-languages.md`, `app-behavior.md` §5 to §7 and `mobile.md` §1 to §6.

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| Claude API release notes, Oct 2026 | Claude Platform release notes | Anthropic | https://docs.claude.com/en/release-notes/api | entries 2026-10-28 and 2026-11-09 | official changelog |
| Claude PDF docs, read 2026-11-16, official doc | PDF support | Anthropic | https://platform.claude.com/docs/en/build-with-claude/pdf-support | undated; proof: lists `claude-fable-5-2` (2026-11-09) and the 128 MB limit (changed 2026-10-28) | official doc |
| Claude vision docs, read 2026-11-16, official doc | Vision | Anthropic | https://platform.claude.com/docs/en/build-with-claude/vision | undated; same proof | official doc |
| Claude Files API docs, read 2026-11-16, official doc | Files API | Anthropic | https://platform.claude.com/docs/en/build-with-claude/files | undated; proof: lists `claude-fable-5-2` | official doc |
| Claude multilingual docs, read 2026-11-16, official doc | Multilingual support | Anthropic | https://platform.claude.com/docs/en/build-with-claude/multilingual-support | undated; proof: table column "Claude Fable 5.2" | official doc |
| Gemini API changelog, Nov 2026 | Release notes, Gemini API | Google | https://ai.google.dev/gemini-api/docs/changelog | entry 2026-11-05 | official changelog |
| Gemini document docs, read 2026-11-16, official doc | Document understanding | Google | https://ai.google.dev/gemini-api/docs/document-processing | undated; proof: the 2026-11-05 changelog entry points at its Office files section | official doc |
| OpenAI voice docs, read 2026-11-16, official doc | Voice agents; Managing GPT-Live sessions; Prompting GPT-Live; Cost optimization; Migrate to GPT-Live (five pages, one tag) | OpenAI | https://developers.openai.com/api/docs/guides/voice-agents (also /live-conversations, /live-prompting, /voice-latency-cost, /live-migration) | undated; proof: API changelog entry "Nov 2" 2026 about the Live API, not about these pages | official doc (weak date proof, see Plain warnings) |
| Claude Code release notes v2.1.307 to v2.1.325, Oct and Nov 2026, official product changelog | Claude Code releases (rule files name the exact version, for example "Claude Code release notes v2.1.314, Oct 2026, official product changelog") | Anthropic | https://github.com/anthropics/claude-code/releases | published 2026-10-19 to 2026-11-13 | official changelog (bug-fix lines used as failure reports) |
| Trigger.dev docs, read 2026-11-16, vendor | Pending Messages | Trigger.dev | https://trigger.dev/docs/ai-chat/pending-messages | undated; proof: commits 2026-10-21 and 2026-10-26 | vendor |
| Android Developers blog, updated Nov 2026, official platform blog | Build intelligent Android apps: In-app agentic workflows | Google (Android) | https://developer.android.com/blog/posts/build-intelligent-android-apps-in-app-agentic-workflows | page 2026-09-28; feed "updated" 2026-11-12 (in window by update stamp only) | official platform blog |
| arXiv 2610.31172, Oct 2026, research, abstract only | Prompting Strategy Effects Depend on the Judge: A Multilingual Study of LLM-as-a-Judge Robustness | arXiv preprint | https://arxiv.org/abs/2610.31172 | submitted 2026-10-22 | research (preprint, abstract only) |

### AI Elements (notes 12)
Used by `ai-elements.md`. Two libraries share the name. Every rule rests on the shadcn/ui docs; the Vercel library's own docs and repo failed the date check (see "Considered and dropped").

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| shadcn docs, read 2026-11-16, official doc | AI Elements index and 21 pattern pages (`/base/`) | shadcn/ui | https://ui.shadcn.com/docs/ai-elements | no page date; proof: release `shadcn@4.23.0` 2026-10-27, commit `4aaea19` 2026-11-02 | official doc (product-level date proof) |
| shadcn docs, read 2026-11-16, official doc (same tag) | Base components and helpers: Trace, Message, Message Scroller, Bubble, Marker, Code Block, Attachment, Questionnaire, `@shadcn/react`, `@shadcn/helpers`, shimmer, Typeset, Installation, MCP Server | shadcn/ui | https://ui.shadcn.com/docs/components/base/trace (and sibling pages) | no page date; same proof | official doc (product-level date proof) |
| shadcn registry index, read 2026-11-16, official doc; shadcn registry directory, checked 2026-11-16, official doc | `r/index.json`, `r/registries.json` (`@ai-elements` entry) | shadcn/ui | https://ui.shadcn.com/r/index.json and https://ui.shadcn.com/r/registries.json | checked 2026-11-16 | official doc |
| npm registry and shadcn-ui/ui GitHub releases, read 2026-11-16, official doc; shadcn-ui/ui commit 4aaea19, 2 Nov 2026, official | Releases; commit "fix(react): drain released tail spacer..." | shadcn/ui | https://github.com/shadcn-ui/ui | 2026-10-27 (release); 2026-11-02 (commit) | official |
| npm registry, read 2026-11-16, official doc | Package metadata: `shadcn`, `@shadcn/react`, `@shadcn/helpers`, `ai-elements` | npm | https://registry.npmjs.org/shadcn (and sibling packages) | `shadcn` 4.23.0 2026-10-27. Outside the window, used as version, licence and peer-range facts only: `ai-elements` 1.9.1 2026-10-14, `@shadcn/helpers` 0.3.0 2026-10-16, `@shadcn/react` 0.3.1 2026-08-31 | official |
| shadcn-ui/ui issue #12550, 31 Oct 2026, practitioner | MessageScroller re-arms auto-follow before native PageUp | GitHub user | https://github.com/shadcn-ui/ui/issues/12550 | 2026-10-31 | practitioner |
| shadcn-ui/ui PR #12626, 6 Nov 2026, practitioner | fix(react): stop MessageScroller jumping to top | GitHub user | https://github.com/shadcn-ui/ui/pull/12626 | 2026-11-06 | practitioner |
| shadcn-ui/ui issue #12596, 5 Nov 2026, practitioner | Questionnaire "Maximum update depth exceeded" on React 19.3 | GitHub user | https://github.com/shadcn-ui/ui/issues/12596 | 2026-11-05 | practitioner |
| shadcn-ui/ui issue #12660, 11 Nov 2026, practitioner | Questionnaire controlled Input loses keystrokes | GitHub user | https://github.com/shadcn-ui/ui/issues/12660 | 2026-11-11 | practitioner |
| shadcn-ui/ui issue #12590, 4 Nov 2026, practitioner | Prompt Input inline tokens (feature request, closed) | GitHub user | https://github.com/shadcn-ui/ui/issues/12590 | 2026-11-04 | practitioner |
| shadcn-ui/ui issue #12493, 27 Oct 2026, practitioner | Not compatible with exactOptionalPropertyTypes | GitHub user | https://github.com/shadcn-ui/ui/issues/12493 | 2026-10-27 | practitioner |
| vercel/ai-elements issue #89 and PR #523, updated 21 Oct 2026, practitioner; vercel/ai-elements PR #522, 19 Oct 2026, practitioner | Hosted URL for files; draft edits during async submit | GitHub users | https://github.com/vercel/ai-elements/issues/89, https://github.com/vercel/ai-elements/pull/523, https://github.com/vercel/ai-elements/pull/522 | 2026-10-21; 2026-10-19 | practitioner (outside users' reports; not the library's own docs) |

## Considered and dropped

Not used for any rule in app-behavior.md. A rule backed only by one of these was left out.

| Source | Reason |
|---|---|
| byaiteam (Streaming Responses in AI) | Page says it is AI-generated |
| DevOpsBoys (LLM Error Handling) | Wrong retry advice: says always retry 429, but quota and spend-cap 429s must not be retried |
| Design System Problems (designsystemproblems.com, toast accessibility) | Too thin |
| 72Technologies (toast notifications) | Vendor blog, repeats other sources |
| chatjs.dev (resumable streams cookbook) | Undated, third party, only mirrors the Vercel doc |

### Dropped 2026-11-16 (gap-fill research)

Reasons use the 30-day rule: "outside window" means the newest date found is before 2026-10-17. No rule in this skill rests on any source below.

Dropped by the checkers after rules had been written from them (the rules were removed):

| Source | Reason |
|---|---|
| Stipend, "We Stress-Tested AI Spend Limits" (vendor), https://stipend-ai.com/blog/ai-spend-limits-tested/ | No date on the page, and a vendor blog cannot use the live-doc exception. Five bullets were removed from security-and-abuse.md §11 and two shared bullets were trimmed. Signs it is recent, for the owner: its text reports events of 2026-10-29 and 2026-10-31, and it was submitted to Hacker News on 2026-11-06. Confirmed 2026-11-21: stays out |
| r/Rag production thread, "What I've learned about RAG and Agentic RAG after one year in enterprise production" (community thread), https://www.reddit.com/r/Rag/comments/1xqvb1r/ | Dropped on 2026-11-21: a commenter calls the post and its comments AI-generated. Seven rules that rested on it alone were removed from retrieval-rag.md §1, §2, §5, §8 and §9 |
| Vercel AI Elements docs (elements.ai-sdk.dev) | No page date. Newest release and commit are 2026-10-14, outside window. The only in-window items are issues and PRs by outside users. Legacy catalog, install, stack and wiring lines were removed from ai-elements.md. Owner may overrule |
| vercel/ai-elements GitHub repo (README, LICENSE, releases, commits, registry.json) | Newest release and commit 2026-10-14, outside window. Not used as a rule source. Its dated issue and PR threads stay as a practitioner row |
| OpenAI File inputs doc, https://developers.openai.com/api/docs/guides/file-inputs | No date. Only proof was a site build stamp (HTTP last-modified header shared by every page); no in-window changelog entry names it. OpenAI file limits are "not read" in multimodal-and-languages.md §1 |
| OpenAI Content provenance doc, https://developers.openai.com/api/docs/guides/content-provenance | Same: site build stamp only. Three provenance bullets were removed from multimodal-and-languages.md §12 |

Dropped by the researchers, by topic:

| Source | Reason |
|---|---|
| Lab posts, claude.com articles (https://claude.com/resources/articles/), newest first: Agent observability on the Claude Platform (2026-10-14); How Block orchestrates Claude Fable across thousands of pull requests (2026-10-08); How Cresta turned CX expertise into an agent builder (2026-10-05); Claude Opus 5.5 built for coding sessions that use more context (2026-09-24); Agentic coding is straining CI (2026-09-14); Reducing cost and improving performance with Claude Platform (2026-09-08); The anatomy of effective commerce agents (2026-09-02); How Warp builds self-improving agents (2026-08-26); Maximizing the value of your Claude Code sessions (2026-08-14); How JetBrains evaluates and deploys Claude Fable 5 (2026-08-13); Auto mode in production (2026-08-07); A guide to cost visibility and control (2026-08-04); Bringing MCP 2026-07-28 to Claude (2026-07-28); Building verification loops in Claude Code with skills (2026-07-22); How Datadog built a universal machine tool (2026-07-21); How Cognition trusts Claude Fable 5 to work through the night (2026-07-10); Claude model and effort level in Claude Code (2026-07-07); A field guide to Claude Fable (2026-07-06); Giving admins more visibility and control over usage and spend (2026-07-02); Getting started with loops (2026-06-30); Building effective human-agent teams and Agent identity access model (2026-06-24); What's new in Claude Managed Agents (2026-06-09); Observability for developers building connectors (2026-06-08); Introducing dynamic workflows in Claude Code (2026-05-28); New in Claude Managed Agents and Claude Managed Agents updates (2026-05-19); Claude Managed Agents memory (2026-04-23); Building agents that reach production systems with MCP (2026-04-22); Multi-agent coordination patterns (2026-04-10); The advisor strategy (2026-04-09); Harnessing Claude's intelligence (2026-04-02); Scaling agentic coding, Context management, Agent capabilities API, Token-saving updates (all 2025) | Outside window |
| Lab posts: every Anthropic engineering post older than 2026-10-17, incl. Redesigning source control (2026-10-13, already in this skill) and the 11 "not read" posts in the last table of this file | Outside window |
| Lab posts: OpenAI "Designing failover across OpenAI model providers" and "Maintaining software with the GPT-6 family" (both 2026-10-14); OpenAI Astra post (2026-09-11, already in this skill); Microsoft Foundry "What's new, September 2026" (2026-10-16) and "From extraction to action" (2026-10-14) | Outside window |
| Lab posts: web search hits on agent observability (Mastra, Braintrust, LangChain, Galileo and others) | Outside window or no date (newest found: August 2026) |
| Lab posts, in window but not read (time or scope), no rule taken: Claude docs "What's new in Claude Fable 5.2"; Google posts on governed self-evolving agents (2026-10-22), the agent development lifecycle (2026-10-21), multi-agent swarms (2026-10-27) and Agent Anomaly Detection (2026-11-12); Microsoft Foundry "What's new, October 2026" (2026-11-05), agentic mode in Content Understanding (2026-11-09), browser automation tool GA (2026-10-19); OpenAI "Securing persistent agents like OpenClaw" (2026-11-12), "Pushing voice agents further" (2026-11-10), voice SOP cookbook (2026-11-03) and news items; HN launches (Laminar, Dayjob, Harness2) | In window, not read. Candidates for a later pass |
| Retrieval: Microsoft Learn pages on Azure AI Search (agentic retrieval 2026-09-16, RAG overview 2026-09-17, chunking 2026-06-08, hybrid search 2026-08-31, document-level access 2026-08-08) and Foundry RAG evaluators (2026-06-02); Elastic context engine post (2026-10-08); kapa.ai "Jev is NOT a reranker" (2026-10-15); Qdrant Poliscope case study (2026-10-15); Voyage AI posts (2026-09-30, 2026-06-29); Anthropic contextual retrieval (2024) and context engineering (2025-09-29); dev.to "RAG evaluation beyond recall@k" (2026-05-05) | Outside window |
| Retrieval: Apple ML Research "Faster Retrieval" (2026-11-05); Claude blog "Building always-on agents" (2026-11-13); Google Cloud RAG Engine overview (updated 2026-11-12) | In window but off topic or no checkable rule |
| Retrieval: Gemini API File Search docs; FloTorch, LegalBench-RAG and SpectRAG numbers and the "Is Grep All You Need?" paper (seen in search summaries only); premai, youngju, besthub, jacar.es, futureagi pages | No date, primary not fetched, or SEO and aggregator pages |
| Security: Anthropic "How we contain Claude" (2026-05-25), "Claude Code sandboxing" (2025-10-20), "Investigating unintended model actions" (2026-10-09); Microsoft "Building Trust-Aware Controls for AI" (2026-10-13); Google Gemini 4 Argon (2026-09-30); OWASP exploit roundup Q3 2026 (2026-10-08), LLM Top 10 2026 (2026-08-03), MCP cheat sheet (2025-11-04), secure MCP server guide (2026-02-16); Vercel AI Gateway budgets docs (2026-09-10); Cloudflare AI Gateway spend limits changelog (2026-06-05); awflow (2026-10-15); zabta (2026-09-30); garak v0.17.1 (2026-10-16); AgentDojo releases (2025-10-27); Simon Willison prompt-injection tag and Embrace The Red (newest 2026-10-13); Google Security Blog (2026-04-23) | Outside window |
| Security: OpenAI "Control Room" (RSS shows 2026-11-09), "Securing our frontier model training environment", "How we detect frontier model misalignment" | Could not be read (HTTP 403) |
| Security: kagent "Not All Agent Sandboxes Are Created Equally" | No date |
| Security, in window but not read or out of scope: OWASP GenAI Data Security Best Practices v2 Part 1 (2026-11-03, candidate for the privacy gap); OWASP LLM Exploit Generation Guide 2.0 (offensive topic); Glow MCPhantom vendor post (2026-11-02; rules cite the CSA note about it); mrnice.dev "Prompt Injection, Esq." (2026-11-09, attack technique); Anthropic agent memory post for the memory-poisoning angle | In window, not read |
| Security: NCSC, NIST, CISA, ACSC pages; all web search result summaries | No in-window item on prompt injection or agents found; summaries are not sources |
| Privacy and handoff: EC Code of Practice PDF (2026-06-10); EC Article 50 guidelines sections 4 to 6 (2026-07-20); EC guidelines policy page (2026-08-06), Q&A (2026-06-10), quick facts (2026-07-29), opinion on the code (2026-07-09), icons page (2026-10-13); William Fry on the Omnibus (2026-05-12); CSA research note on Article 50 (2026-09-21); Microsoft Learn Copilot Studio hand off (2026-08-19) and Foundry trace agents (2026-05-28); Intercom Fin outcomes (2026-09-23) and inbox view (2026-06-18); Langfuse masking docs (last commit 2026-10-14) | Outside window |
| Privacy and handoff: Notion Help Center notice on the same incident; OpenAI "Your data" guide; OpenTelemetry GenAI events; Google Dialogflow handoff (404) | No date |
| Privacy and handoff: LangSmith "Data storage and privacy" (2026-11-12) | In window but no trace-retention rule in the text |
| Privacy and handoff: ICO news and EDPS news | Fetch failed. NOT checked; this is not "nothing found" |
| Privacy and handoff: search-result blogs on handoff and incident response (eesel, Kustomer, CX Network, tianpan, quidget and others); EDPB and CNIL news indexes; Hacker News searches | Not fetched, or used for leads only |
| Multimodal and phones: Kiro CLI queue and steering docs (2026-08-04); Pushwoosh iOS 27 Live Activities policy (2026-10-16); vp0.com Live Activities for AI agents (2026-06-07); Cursor forum RTL threads (June and July 2026) | Outside window |
| Multimodal and phones: Gemini Live API guide; Apple ActivityKit docs and forum thread 835188; Ably, Dust, FlutterFlow and Tines steering docs; Hamming, AssemblyAI, Dograh, smallest.ai and Mintlify voice guides; fast.io, usecarly and other file-limit guides | No date or no in-window proof |
| Multimodal and phones: OpenAI Images and vision doc | Not read (time) |
| Multimodal and phones: Android Developer Summit intelligent apps post; VS Code 1.146 release notes; Apple developer news on Siri AI | In window, off topic |
| Multimodal and phones: Hacker News, 16 date-filtered queries | Nothing usable |
| AI Elements: shadcn changelog "October 2026, Trace, Code Block and AI Elements" (2026-10-14, date recorded only); `ai-elements@1.9.1` release notes (2026-10-14); shadcn-ui/chatbot-template (last push 2026-10-15); Vercel changelog "Introducing AI Elements"; InfoQ (Aug 2026) | Outside window |
| AI Elements: context7 `/vercel/ai-elements` and `/websites/shadcn_io_ai`; 21st.dev, mcpservers.org and smithery listings | No date; third party |
| AI Elements: Hacker News (4 queries), Reddit archive (4 subreddits), local shadcn MCP tools | No result (no thread in window, timeouts, no project set up) |
| AI Elements: shadcn TanStack AI helper, `@shadcn/react` Questionnaire page, scroll-fade, Skills | Downloaded, not read (time) |

## Added 2026-11-30 (gap fill, sources outside the 30-day window)

Used by guardrails-and-permissions.md §14, §15; tools.md §11, §12; agent-skills.md; harness-and-loop.md §13; observability.md §13; evals.md §16. The window rule was set aside for these because SKILL.md, "Known gaps", listed each topic as having no in-window source. All pages were fetched and read on 2026-11-30. Each source dates from before 2026-10-31, so none is in the window. They are listed with their real dates.

| Short tag | Title | Org | URL | Date | Trust |
|---|---|---|---|---|---|
| MCP security best practices, read 2026-11-30, official doc | Security Best Practices (draft spec) | Model Context Protocol | https://modelcontextprotocol.io/specification/draft/basic/security_best_practices | undated; proof: says Dynamic Client Registration is deprecated as of protocol version 2026-07-28 | official doc (standards body) |
| Claude computer use docs, read 2026-11-30, official doc | Computer use tool (security considerations) | Anthropic | https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | undated; proof: names `computer_toolset_20260801` as current. Characters 0 to 100,000 of 115,745 read | official doc |
| Agent Skills spec, read 2026-11-30, official doc | Agent Skills specification | agentskills.io | https://agentskills.io/specification | undated; no in-window proof. Anthropic's skills post says the format became an open standard on 2025-12-18 | official doc |
| Anthropic skills, Oct 2025 | Equipping agents for the real world with Agent Skills | Anthropic Engineering | https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills | 2025-10-16 (update note 2025-12-18) | official lab guidance |
| Anthropic writing tools, Sep 2025 | Writing effective tools for agents, with agents | Anthropic Engineering | https://www.anthropic.com/engineering/writing-tools-for-agents | 2025-09-11 | official lab guidance |
| Anthropic code execution with MCP, Nov 2025 | Code execution with MCP: Building more efficient agents | Anthropic Engineering | https://www.anthropic.com/engineering/code-execution-with-mcp | 2025-11-04 | official lab guidance |
| Anthropic multi-agent research, Jun 2025 | How we built our multi-agent research system | Anthropic Engineering | https://www.anthropic.com/engineering/multi-agent-research-system | 2025-06-13 | official lab guidance |
| Anthropic infrastructure noise, Feb 2026 | Quantifying infrastructure noise in agentic coding evals | Anthropic Engineering | https://www.anthropic.com/engineering/infrastructure-noise | 2026-02-05 | official lab guidance |

Read on 2026-11-30 and not merged:
- Anthropic "Effective context engineering for AI agents" (2025-09-29, https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents): its rules (context rot, compaction, notes, short subagent summaries) match context-and-cost.md and harness-and-loop.md; the cap of six additions left it out.
- OpenTelemetry GenAI agent spans page (https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/): says the conventions moved. The new repo (https://github.com/open-telemetry/semantic-conventions-genai) showed no release, no status and no file list, so nothing was taken.
- Anthropic engineering index fetched 2026-11-30: 24 articles listed (its counter says 30). Newest: "Migrating our Messages API to Rust" (2026-11-25), off topic. "Building strong safety evaluations" (2026-11-13) and "The components of agent memory" (2026-11-06) were already read.

## Plain warnings

- **PAIR is 2019/2021 content.** It was written for recommendation and prediction products. It says nothing about LLM agents, tool calls, streaming or generated UI. Use it for trust, feedback, control and error principles only.
- **MLflow, Zylos and Mabellini claims are unchecked opinion.** MLflow ends with product promotion and its framework table favours MLflow. Zylos has no author and cites numbers with no link (Gartner 40%, Augment 3x abandonment, "A/B tests", an "Anthropic study" on auto-approve). Mabellini has no data. Where these files use such a number, it is tagged "(unchecked claim)".
- **MLflow second-hand citations** (Google Agent Bake-Off 1 hour to 10 minutes, Microsoft AGT v3.6.0, NIST probes, OWASP Agentic Skills Top 10) are stated in the article without a verifiable link. Treat as the article's claims.
- **a16z** has portfolio interests. Its ranks come from SimilarWeb and Sensor Tower data for Jan 2026. The article gives no builder advice; the lessons in what-top-apps-do.md are inferences.
- The Anthropic notes were checked against raw page text on 2026-11-05. Numbers quoted in this skill matched.

Added 2026-11-16:
- **Date rule.** Owner's rule of 2026-11-16: new research uses only sources published or last updated in the 30 days before the research date (last window: 2026-10-17 to 2026-11-16). Rules from before the window stay. A good source one day outside the window is dropped, not bent in. Topics with no in-window source stay open (SKILL.md, "Known gaps").
- **Live-doc exception.** An undated official doc or legal text is used only with in-window proof that it is current: a dated release, changelog entry or commit. That proof is at product level. It does not show the page itself changed in the window. Sources that pass only this way: all "read 2026-11-16, official doc" tags, the shadcn docs, the Langfuse and Trigger.dev docs.
- **Weakest date proofs. Accepted on 2026-11-21.** (1) Three undated official docs in the retrieval set (Anthropic citations docs, Anthropic search results docs, OpenAI retrieval docs) pass only on a product changelog for the same docs site. They back retrieval-rag.md §5 and single bullets in §2, §3 and §4. (2) The OpenAI voice docs pass only on a "Nov 2" changelog entry about SIP calling in the Live API, not on the five guide pages. They back multimodal-and-languages.md §7 to §10, two bullets in §11, two in app-behavior.md §5 and three in mobile.md. (3) The EU AI Act article pages (3, 50, 73, 111, 113) pass on the legal-text exception: the consolidated text is "as at 27 July 2026"; the in-window proof is two Commission pages last updated 2026-10-19.
- **In by update date only.** Ganglani (first published 2026-09-14, updated 2026-10-29). Android Developers blog (page shows 2026-09-28; only the feed "updated" stamp of 2026-11-12 is in the window, and the feed does not say what changed). CNIL session replay (PDF adopted 2026-10-08, published 2026-11-05).
- **Community threads are practitioner-level.** Reddit r/Rag threads, Hacker News threads and GitHub issues are one person's report, not verified. They never settle a conflict. Their numbers carry "unchecked claim".
- **"r/Rag production thread" dropped.** A commenter in the thread calls the post and its comments AI-generated. Dropped on 2026-11-21. Its seven rules were removed from retrieval-rag.md (§1, §2, §5, §8, §9) and its row moved to "Considered and dropped". The 2026-11-16 source tables now hold 91 rows, not 92.
- **Vendor numbers in retrieval-rag.md** (§2, §3, §4) are almost all a vendor's benchmark of its own product. Use them as a first setting, then test on your own documents.
- **One-vendor topics.** Handoff rules (handoff-and-incidents.md §1 to §6) rest on Intercom's docs only. Incident rules rest on three case reports.
- **Transcript retention (memory-and-privacy.md section G)** applies a CNIL text about session replay tools to chat logs by analogy. CNIL says its measures are not mandatory. No regulator gives a number of days.
- **Anthropic's own-testing figures.** Figures from the Claude Fable 5.2 prompting guide and three single bullets (tools.md §9, harness-and-loop.md §9, context-and-cost.md §9) have no data linked. They carry "unchecked claim".
- **AI Elements.** Two libraries share the name. Rules come from the shadcn/ui docs. The Vercel library's own docs and repo failed the date check, so nothing rests on them. Four Conflict lines in ai-elements.md §7 let the official component docs change older rules; all four were confirmed on 2026-11-21 (SKILL.md, "Where sources disagree").
- **2026-11-30 gap fill.** Eight sources outside the 30-day window were used, because "Known gaps" had no in-window source for those topics. Five are Anthropic posts dated Jun 2025 to Feb 2026; their figures (token multiples, 90.2%, 98.7%, resource limits) come from the lab's own tests with no outside check. The MCP page is a draft spec. The Agent Skills spec page and the computer use doc are undated; only the computer use doc has a version proof. Checkers did not re-read these pages after the 2026-11-30 write-up.
- **Partly read sources** are marked in the Trust column (both OWASP PDFs, the FMF announcement, the arXiv abstract and others). A rule never claims more than the part that was read.
- **Checker result, 2026-11-16.** Independent checkers compared every new rule with saved page text. Sources: 99 rows checked, 5 failed on date (listed under "Dropped by the checkers"), 94 kept. The tables above hold 92 rows because two Anthropic posts serve two topics. Rule lines: 926 checked, 79 fixed, 61 removed. Nothing here was re-fetched after that check.

## Anthropic posts listed on the index but not read

These were on the engineering index (fetched 2026-11-05, 27 articles) and are useful follow-ups. Nothing in this skill comes from them.

Status 2026-11-16: the index was fetched again (29 articles). These posts stay unread because every one is older than the owner's 30-day rule of 2026-11-16 (2026-10-17 to 2026-11-16). The two newer index posts (agent memory, 2026-11-06; safety evals, 2026-11-13) were read and are in the "Lab posts" table. Newer posts cover part of the same ground: multi-agent design (harness-and-loop.md §9), tool design (tools.md §9), context (context-and-cost.md §9 to §13). Containment is covered from other sources (guardrails-and-permissions.md §12).

| Date | Title | URL |
|---|---|---|
| 2026-05-25 | How we contain Claude across products | https://www.anthropic.com/engineering/how-we-contain-claude |
| 2026-04-23 | An update on recent Claude Code quality reports | https://www.anthropic.com/engineering/april-23-postmortem |
| 2026-03-06 | Eval awareness in Claude Opus 4.6's BrowseComp performance | https://www.anthropic.com/engineering/eval-awareness-browsecomp |
| 2026-01-21 | Designing AI-resistant technical evaluations | https://www.anthropic.com/engineering/AI-resistant-technical-evaluations |
| 2025-10-20 | Beyond permission prompts: making Claude Code more secure and autonomous | (see index) |
| 2025-09-29 | Effective context engineering | (see index) |

Status 2026-11-30: five rows were read and merged (multi-agent research, writing tools, infrastructure noise, code execution with MCP, Agent Skills); see "Added 2026-11-30". The rows left are still unread.

Index: https://www.anthropic.com/engineering

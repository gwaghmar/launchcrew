# Memory and privacy

What an agent may remember, how users control it, and the privacy and disclosure duties that come with it. Source tags are in references/sources.md.

Source status, plainly:
- Microsoft Foundry memory blog: official vendor engineering blog. Design advice, not law. Its code blocks did not survive the text copy, so only the prose was used.
- EC Art. 50 guidelines (C(2026) 5054, 20 Jul 2026): regulator. The Commission says they are NON-binding; only the EU Court of Justice can interpret the AI Act for good. Read in part: sections 1 to 3 (chatbots and agents, exceptions), 7 (timing and form), 8 (penalties, start date). Sections 4 to 6 (marking AI content, emotion recognition, deep fakes) were not read.
- CNIL/CIANum note (Jul 2026, French): a council analysis hosted by CNIL. It proposes ways forward ("should", "could"). It is not CNIL guidance and not binding. Rules below are translated into English and marked "translated".
- This is not legal advice. Ask a lawyer before launch in the EU. (skill's own note, not source-backed)

## A. What to remember or refuse (memory contract)
- Write a one-page memory contract BEFORE building: purpose, allowed memory types, banned content, scope key, default retention, deletion promise, owners, audit evidence. (Microsoft Foundry memory, Oct 2026)
- Remember: language, accessibility format, approved product defaults, a prior issue or open commitment, a proven method. (Microsoft Foundry memory, Oct 2026)
- Do not quietly keep: credentials, health details, financial data, prompt-injection payloads, or a stale instruction that changes how a tool behaves. (Microsoft Foundry memory, Oct 2026)
- Four memory types: user profile (read near session start; long retention only with clear user value and consent); chat summary (retrieve by relevance per turn; shorter retention; never replaces the source record); procedural (a reusable method; retrieve only for a matching task; needs stronger source proof and testing); session state (temp data, tool results, plans; keep OUT of long-term memory; expires with the session). (Microsoft Foundry memory, Oct 2026)
- Keep three stores apart, each with its own retention: conversation thread, distilled memory, and the system of record (orders, consent, cases). Memory is never the authoritative profile or the consent system. (Microsoft Foundry memory, Oct 2026)
- Write gate: the model may PROPOSE a memory, but fixed code decides. Check: signed-in scope, allowed type, purpose and consent, sensitivity, lifetime tags. Then remove duplicates and settle conflicts. Log why it was admitted, apart from the user-visible text. (Microsoft Foundry memory, Oct 2026)
- Procedures learned from an untrusted web page, an uploaded prompt, or a failed tool run must not become lasting rules. Promote only from successful, tested runs or after human review. (Microsoft Foundry memory, Oct 2026)
- Read gate: fetch less. Profile facts once near the start; summaries only when relevant; procedures only when intent and tool match. Apply a minimum score, freshness rule, type allowlist and token budget. Mark retrieved memory as untrusted context. (Microsoft Foundry memory, Oct 2026)
- Isolation: derive the scope from the signed-in, tenant-qualified user, never from an email in the prompt. Use an opaque (keyed HMAC) scope id. The model must never choose or change it. Separate store per agent or trust boundary where you can. Session id is not the user id. (Microsoft Foundry memory, Oct 2026)
- Same idea from the French note: each agent gets its own isolated memory, with no automatic access to other agents' data. (CNIL/CIANum, Jul 2026, translated)
- Narrow first release: one agent, one purpose, one store, one approved profile category. Run candidate extraction in shadow mode first (log what would be saved, save nothing). (Microsoft Foundry memory, Oct 2026)

## B. User controls: remember, forget, list, correct
- Build four real product features, not hidden settings: remember a fact, forget a fact, list what is kept, correct a memory. Before saving, show the normalised fact, its purpose and how long it will live. (Microsoft Foundry memory, Oct 2026)
- Server steps: authenticate; derive scope on the server; parse into a typed command (the model may help, the endpoint validates); run the same sensitivity and purpose gate as automatic saves; use an idempotency key so retries do not duplicate; write an audit event (actor, scope hash, operation, policy version, outcome, correlation id). (Microsoft Foundry memory, Oct 2026)
- Forget means delete or tombstone, clear caches, then CHECK that retrieval no longer returns it. (Microsoft Foundry memory, Oct 2026)
- Let the user choose which data the agent can reach, especially sensitive data. Only data needed for the task should be processed. (CNIL/CIANum, Jul 2026, translated)

## C. Wrong and stale memories
- Newer verified fact replaces the old one. Both stay explainable in the audit trail. Alternating between conflicting facts is a release blocker. (Microsoft Foundry memory, Oct 2026)
- Put a lifetime (TTL) on every item and run a scheduled purge. Chat summaries live shorter than profile facts. (Microsoft Foundry memory, Oct 2026)
- Limit memory size, let items expire on their own or be replaced by newer ones, and compare memories across agents to keep personal data consistent. (CNIL/CIANum, Jul 2026, translated)
- Why it matters: several memories can hold different, contradictory or obsolete facts, and a wrong fact can spread between agents. Hallucinations can spread without any alert to the user. (CNIL/CIANum, Jul 2026, translated)
- Hard case: when a user deletes a sensitive file, it can stay in the agent's memory and be used again. Test deletes end to end. (CNIL/CIANum, Jul 2026, translated)
- Tests (stateful, repeated, memory on vs off): isolation (user A never sees user B); lifecycle (deleted or expired fact never changes an answer); conflict; poisoning (untrusted text cannot create a lasting procedure, change a system instruction, permission or tool schema); utility. Repeat each several times: pass once is not production-ready. (Microsoft Foundry memory, Oct 2026)
- Do not enable production writes until staging shows: isolation, banned-data rejection, user-visible deletion, trace redaction and rollback. (Microsoft Foundry memory, Oct 2026)
- Trace memory decisions without copying the memory text: log type, hashed scope, policy version, result count, latency, score spread, outcome. Alert on write rejection rate, empty retrieval rate, stale-memory rate, forget completion time, cross-scope failures. (Microsoft Foundry memory, Oct 2026)

## D. Telling people it is AI (EU AI Act, Article 50)
Applies from 2 Aug 2026 to systems already on the market too. Fine up to EUR 15M or 3% of worldwide turnover, whichever is higher (lower for small firms). The 2 Dec 2026 transition applies only to marking AI-made content (50(2)), not to chatbot disclosure. (EC Art. 50 guidelines, Jul 2026)
- Who: the PROVIDER of a system that talks directly to people must design it to tell them it is AI. This covers chatbots, voice assistants, AI hotlines, companions, avatars, bots, coding agents, and agents in multi-agent setups. Building your own chatbot for your own use also makes you the provider. (EC Art. 50 guidelines, Jul 2026)
- Not covered: recommenders, spam filters, translation or transcription tools, search without generated content, autocomplete, backend decision support the user cannot talk to, and machine-to-machine calls that do not reach a person. A tool where staff use AI to write replies themselves is indirect. But a mix of AI answers and human content still needs disclosure on the AI parts, unless a human reviewed and sent them as the main speaker. (EC Art. 50 guidelines, Jul 2026)
- Agents: must show both that they are AI AND on whose behalf they act. If you cannot tell in advance whether the agent will meet a person, build it to disclose in every situation where that is reasonably likely, including when the person acts for a company. Agents should also say so to the person who instructs them at key steps (authorisation, reporting, validation) and at every new interaction. Verifiable AI identity (credentials) is encouraged. (EC Art. 50 guidelines, Jul 2026)
- Timing: at the latest at the first interaction, and again for each new person. At least once at the start of a session. (EC Art. 50 guidelines, Jul 2026)
- Form: clear and distinguishable. Easy to notice and understand, separate from other text, and not hidden in a manual, menus or terms. Plain words, near the input box. Pick a way that fits the audience; for children use child-friendly, age-appropriate wording, and consider older people and people with disabilities. Voice: say it at the start, with reminders in long calls. Tones alone do not count. Best practice: mix methods (a first message plus a label that stays visible). (EC Art. 50 guidelines, Jul 2026)
- Not enough on their own: terms and conditions or links only; hidden machine marks; vague words like "assistant"; human-like pictures or names that mislead; a blanket line like "Services on this website use AI"; "this system uses LLMs" with no meaning for the user. (EC Art. 50 guidelines, Jul 2026)
- Repeat the disclosure in riskier settings: vulnerable people, long or emotional chats, companions, finance, insurance, legal, health, complaints, and when users need to stay in control of what agents do. Always disclose when asked what it is, or when the person seems confused. Avoid reminder overload ("banner blindness"). (EC Art. 50 guidelines, Jul 2026)
- Exception, "obvious" AI: restrictive. Only when almost no doubt is left for an average person in the real audience. OK: coding and review assistants only for professional developers; trained staff using an internal assistant; single-player game characters. NOT OK: a helpdesk chatbot on a public site; realistic avatars or voices; a robot pet. If children, older people or less AI-literate people can use it, do not rely on the exception. (EC Art. 50 guidelines, Jul 2026)
- Other EU law still applies (consumer rules may require telling buyers a service is AI-driven before they sign; GDPR notices stay separate). (EC Art. 50 guidelines, Jul 2026)
- Note: AI image, video, audio and text-for-the-public output (rules 50(2) to 50(4)) is not covered in this section. See section F. (skill's own note, not source-backed)

## E. Personal data (GDPR view for agents)
All from CNIL/CIANum, Jul 2026, translated. They apply the GDPR to agents. Agents are fully under the GDPR.
- Purpose: use data only for the task given. No reuse for incompatible aims.
- Minimisation: do not pull in whole inboxes, history or files when the task needs a little. Needing it all is hard to justify.
- Accuracy: wrong or stale data is a duty problem, not only a quality problem.
- Retention: keep short and proportionate. Several scattered memories make this hard to control. Use limited, expiring memories.
- Rights (access, correct, delete, object, limit): be able to answer "which agent got this, where is it, who got it, who do I ask". Keep a trace so you can find and fix it.
- Profiling: persistent memory and extra sources (mail, calendar, files, web) build very exact user profiles and let the agent infer more over time. Do not mix purposes. Use a separate session or memory per purpose to stop over-personalisation.
- Task trace: for each task, the user should be able to see which personal data was used, which agents and third parties were involved, what was exchanged, and when.
- Automated decisions (GDPR Art. 22): decisions with legal or similarly significant effect, made only by machine, are restricted. A human check must be REAL (able to change the outcome). A rubber stamp does not remove the rule (EU Court, SCHUFA case). Ask a lawyer when the agent decides about credit, work, benefits, health.
- Risk-rank each action per service (read; change or delete; send outside; type of data such as finance or health). Keep a kill switch that stops any agent process at any time. Risk-based approval and a sandbox with minimum access: same rule as guardrails-and-permissions.md, sections 3 and 9; user-chosen approval levels: ux-patterns.md, section 1.
- Filter and watch: filter misuse in requests, watch agent actions live, alert on odd behaviour, test robustness before and during use. Apply filters at every agent step, not only the first request.
- Responsibility is unclear when many agents and services are chained. Keep a named controller and traceable steps.

## F. Marking AI-made content (EU AI Act, Article 50(2) to 50(4))
Added 2026-11-16. Practical builder guidance, not legal advice. Read: the legal text of Articles 3, 50, 111 and 113 on the Commission's AI Act Service Desk (consolidated version "as at 27 July 2026") and three Commission pages updated inside the 30-day window. NOT read: the Code of Practice PDF (10 June 2026) and sections 4 to 6 of the guidelines (20 July 2026). Both are dated outside the window, so no rule here comes from them.
- Status on 2026-11-16: the Article 50 transparency obligations are "applicable from 2 August 2026". The "AI Omnibus" changed the AI Act: the proposal "was adopted on 19 November 2025, a political agreement was reached on 7 May 2026 and entered into force on 27 July 2026". (EC code of practice page, Oct 2026, for the first date; EC AI framework page, Oct 2026, for the Omnibus dates)
- 50(2), who and what: PROVIDERS of AI systems (general-purpose ones too) that generate synthetic audio, image, video or text must make sure the outputs are "marked in a machine-readable format and detectable as artificially generated or manipulated". (AI Act Art. 50, official doc, read 2026-11-16)
- 50(2), quality bar: the technical solution must be "effective, interoperable, robust and reliable as far as this is technically feasible". The text lets you weigh the content type, the cost and the state of the art. (AI Act Art. 50, official doc, read 2026-11-16)
- 50(2), not covered: systems that "perform an assistive function for standard editing", or that "do not substantially alter the input data provided by the deployer or the semantics thereof". Also uses authorised by law for criminal offences. (AI Act Art. 50, official doc, read 2026-11-16)
- 50(2), dates: a generating system placed on the market BEFORE 2 August 2026 must comply "by 2 December 2026" (Article 111(4), new). The extra time is only for those older systems and only for 50(2). A system placed on the market on or after 2 August 2026 gets no extra time in that paragraph: the general date, 2 August 2026, applies (Article 113). (AI Act Art. 111 and 113, official doc, read 2026-11-16)
- This refines section D above: the 2 December 2026 date covers marking under 50(2) only, and only for systems already on the market before 2 August 2026. (AI Act Art. 111, official doc, read 2026-11-16)
- 50(3): DEPLOYERS of an emotion recognition or biometric categorisation system must tell the people exposed to it that it is running, and handle the personal data under the GDPR. (AI Act Art. 50, official doc, read 2026-11-16)
- 50(4), deep fakes: DEPLOYERS of a system that generates or manipulates image, audio or video that is a deep fake must disclose that it is artificially generated or manipulated. Deep fake means content that "resembles existing persons, objects, places, entities or events and would falsely appear to a person to be authentic or truthful". (AI Act Art. 50 and Art. 3(60), official doc, read 2026-11-16)
- 50(4), art and satire: for an "evidently artistic, creative, satirical, fictional or analogous work", the duty shrinks to disclosing that such content exists, in a way that does not spoil the work. (AI Act Art. 50, official doc, read 2026-11-16)
- 50(4), text: DEPLOYERS must disclose AI-made or AI-changed text that is "published with the purpose of informing the public on matters of public interest". Exception: the text went through "human review or editorial control" AND a person or company "holds editorial responsibility" for it. Both parts are needed. (AI Act Art. 50, official doc, read 2026-11-16)
- 50(5), how: give the information "in a clear and distinguishable manner at the latest at the time of the first interaction or exposure", and meet accessibility requirements. (AI Act Art. 50, official doc, read 2026-11-16)
- Which role are you: provider = you develop the AI system (or have it developed) and place it on the market or put it into service "under its own name or trademark", paid or free. Deployer = you use an AI system "under its authority", except personal non-professional use. One app can hold both roles. Marking (50(2)) sits with the provider. Deep-fake and public-text labels (50(4)) sit with the deployer. (AI Act Art. 3(3) and 3(4), official doc, read 2026-11-16)
- The Code of Practice on Transparency of AI-generated Content is voluntary, but the Article 50 duties are law. It has 2 sections: providers (marking and detection) and deployers (labelling deep fakes and text). The Commission and the AI Board confirmed it as an adequate voluntary tool. (EC code of practice page, Oct 2026)
- Signing matters for proof: signatories "can rely on its measures to demonstrate compliance". Those who comply another way "will have to demonstrate that those measures are adequate", judged case by case by market surveillance authorities. About 190 companies and organisations had signed by the end of July 2026. (EC code of practice page, Oct 2026)
- The EU made a set of icons that deployers "may use" to label AI-made content. The code does not replace the AI Act or the Commission's Article 50 guidelines. (EC code of practice page, Oct 2026)
- If the Commission finds the code inadequate, it may set common rules by implementing act (Article 50(7), amended). (AI Act Art. 50, official doc, read 2026-11-16)
- The details still move. Two signatory task forces started on 30 September 2026 (over 90 signatories). Task force 1 works on interoperable marking and detection, standard interfaces, provider-neutral solutions, public benchmarks and red-teaming; its interoperability group met on 23 October 2026. Task force 2 works on the EU icon (with an audio-only version), an interactive second layer behind the icon, and an audio "earcon"; those two working groups launch in January 2027. Re-check the page before each release that touches labels. (EC task forces page, Oct 2026)
- Still open: which marking techniques count (the code's measures), and the guidelines on scope. No in-window source. Do not write rules for them from memory. (skill's own note, not source-backed)

## G. Transcripts and traces: how much to keep, how long
Added 2026-11-16. Practical builder guidance, not legal advice. The regulator source is CNIL's recommendation on session replay tools (adopted 8 October 2026, published 5 November 2026, French, translated by us). It is about tools that record what users do on a site or app. It names the content of exchanges with conversational agents ("les contenus des échanges avec des agents conversationnels") as data to mask. We apply it to chat transcripts and traces by analogy. CNIL says its measures are not mandatory: other measures are fine if you can show they meet the law.

Conflict: observability.md section 1 says record the full transcript; section E here says keep little. Privacy wins on content, access and lifetime; observability wins only on keeping a record of every run. Rule: log every run, mask chat text by default, keep readable text only for a named purpose and only that purpose's lifetime (CNIL: "quelques mois", a few months, for finding errors; "quelques heures après la fin de la session", a few hours after the session ends, for support), unmask for a few authorised people. Why: both sides are official sources; on personal data the regulator leads, and the lab rule keeps its core (a record of every run). (CNIL session replay, Nov 2026, regulator, translated, by analogy)

- Name the purpose BEFORE you collect, not after. Each purpose gets its own settings. (CNIL session replay, Nov 2026, regulator, translated)
- Collect less. Pick one: L1 random sampling of sessions. L2 record only when a set trigger event happens; if you truly need history and cannot get it another way, record all sessions and delete quickly those where no trigger fired. L3 review recorded sessions and delete quickly the ones not needed (for example the user had no problem, or the support case is closed). (CNIL session replay, Nov 2026, regulator, translated)
- Mask by default (M0). The tool must let you hide, by rule and by hand: forms, text fields, fields filled with account data, and the content of exchanges with conversational agents. With no configuration, masking should cover every category. (CNIL session replay, Nov 2026, regulator, translated)
- Choose what happens to masked data: M1 collected, unmasked only on request, by a limited number of authorised users, after an internal validation step. M2 collected and encrypted; the keys are released only on a reasoned request. M3 not collected at all. (CNIL session replay, Nov 2026, regulator, translated)
- Limit identifiers: I1 a random session id, short-lived, that cannot link two sessions of one user or link to an account. I2 a pseudonymous per-user id, for example a hash. I3 an id limited to one domain. (CNIL session replay, Nov 2026, regulator, translated)
- Retention by purpose, in CNIL's words. Finding and understanding errors: a few months ("quelques mois"), to stay on problems of the current version, with a random session id (I1): CNIL sees no reason to tie the session to a user id. Improving UX: a few months ("quelques mois"), also I1. Support: limited to a few hours after the end of the session ("limitée à quelques heures après la fin de la session"), with a documented reason for the period. (CNIL session replay, Nov 2026, regulator, translated)
- Support unmasking: check with the user before any unmasking. (CNIL session replay, Nov 2026, regulator, translated)
- Build per-session delete. The store must be able to remove one session, for example when a support case closes, and in every case to honour deletion requests. Retention and delete rules must be configurable per purpose. (CNIL session replay, Nov 2026, regulator, translated)
- Security: S1 block collection of passwords and bank data. S2 access by role, with separate rights per kind of data, reviewed on a schedule and updated when people leave or move. (CNIL session replay, Nov 2026, regulator, translated)
- Ship the most protective setting as the default (GDPR Article 25, data protection by default). (CNIL session replay, Nov 2026, regulator, translated)
- Trace stores do not delete on their own. Langfuse: "Without a retention policy, Langfuse does not automatically delete event data"; self-hosted data "is stored indefinitely by default". The Cloud "data access window" (Hobby 30 days, Core 90 days, Pro and Enterprise 3 years) limits what you can view but "does not delete data". Set a retention policy in every project. (Langfuse retention docs, read 2026-11-16, official doc, vendor)
- Langfuse settings: retention is per project, in days, minimum 3 days. Deletion runs nightly. Deleted data cannot be recovered. There is no organisation-wide setting, so set each project (UI or Organization Management API; `LANGFUSE_INIT_PROJECT_RETENTION` for the startup project when self-hosted). (Langfuse retention docs, read 2026-11-16, official doc, vendor)
- Copies outlive the trace. A trace added to a dataset is saved as a separate dataset item (input, expected output, metadata) and stays after the trace expires. Audit logs are not touched by retention. A Blob Storage Export keeps data past the window. On versioned buckets, delete markers and old versions must be removed by hand or by a lifecycle rule. List every copy and give each one a rule. (Langfuse retention docs, read 2026-11-16, official doc, vendor)
- Case, why this matters: in November 2026 Notion said a breach at its vendor Fireworks AI exposed Notion AI chat transcripts that had been sent there for an analytics feature ("Insights"), for under 1% of workspaces. Notion later revoked Notion API keys "found in affected user messages" and reported third-party API keys to their issuers. Users paste secrets into chats, so a transcript store is a secret store. (Notion advisory, Nov 2026, vendor, case report)
- Same case: most transcripts were "unattributable" (no user or workspace label), yet Notion still told customers to treat the data as exposed and rotate credentials. Removing ids does not clean the text. (Notion advisory, Nov 2026, vendor, case report)
- Same case, vendor side: Fireworks found no impact on its Inference, Training SDK and Nexus products, "which are all zero data retention (ZDR) by default". The impact was in stored data (billing data, datasets, secrets, incomplete model weights). Every vendor that stores your transcripts is one more place to leak; prefer zero retention where you do not need the copy. (Fireworks bulletin, Nov 2026, vendor, case report)
- Still open: no in-window EDPB or ICO text on chat-log retention was found (ICO and EDPS pages could not be fetched, so they were not checked). No fixed number of days comes from a regulator here. Pick the period per purpose and write down why. (skill's own note, not source-backed)

## Where this meets the skill rules
- Rule 6 (durable state outside the window) and this file agree: store state outside the model, but govern it. Progress files are not user memory. Do not put personal data in progress files. (skill's own inference, not source-backed)
- Conflict: Setproduct (vendor, chat-interface.md, section 9) says show the "AI can make mistakes" line once at welcome and on errors. The EC (regulator, official) says repeat the AI notice in riskier settings and at key agent steps. Follow the EC where it applies.
- Link: core rule 10 says "autonomy graduated and remembered per user". Treat that remembered setting as a user memory item: list it, let the user change it, delete it with the account.

## Do / Don't
DO
- Write the memory contract first. Name banned content (credentials, health, finance, injected text).
- Let the model propose memories. Let code admit them.
- Derive scope from the signed-in user on the server. One store per agent or purpose.
- Ship remember, forget, list and correct, and verify delete end to end.
- Put a lifetime on every memory. Newer verified facts replace old ones.
- Tell users it is AI before the first message, in plain words near the input, for every new person. Repeat in risky settings. Say on whose behalf an agent acts.
- Keep a per-task record of data used, agents and third parties. Keep a kill switch. Ask for approval by action risk.
- Test memory with multi-session runs, on vs off, with poisoning and cross-user attempts.
- If the app makes audio, images, video or text: find out if you are provider, deployer or both, and check the 2 August 2026 and 2 December 2026 dates (section F).
- Label deep fakes and AI text published to inform the public, at first exposure. For text only, no label is needed when a human reviewed it and someone holds editorial responsibility (section F).
- Log every run, mask chat text by default, and set a retention period per purpose in every trace project (section G).
- Give unmasked transcripts to a few named roles only. Build per-session delete (section G).
- List every copy of a transcript: trace store, eval datasets, exports, bucket versions, vendors (section G).
DON'T
- Don't let the model choose or rewrite the scope.
- Don't store secrets, health or finance data, or lessons from untrusted pages or failed runs.
- Don't treat memory as the customer record or consent record.
- Don't hide the AI notice in terms, links, menus or a blanket site line.
- Don't use the "obvious" exception for public-facing bots.
- Don't mix purposes in one memory. Don't read all mail or files for a small task.
- Don't count a rubber-stamp human check as review.
- Don't log memory text in traces.
- Don't assume the 2 December 2026 date covers a system launched on or after 2 August 2026 (section F).
- Don't write marking rules from memory. The code of practice measures were not read (section F).
- Don't trust a trace store's default: with no policy it may keep data for ever (section G).
- Don't treat a transcript with ids removed as safe. The text still holds names and keys (section G).
- Don't send transcripts to an extra vendor for analytics without a retention rule there too (section G).

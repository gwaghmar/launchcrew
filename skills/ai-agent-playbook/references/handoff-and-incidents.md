# Human handoff and incidents

When the AI passes a chat to a person, and what to do when the AI app goes wrong. Practical builder guidance, not legal advice. Source tags are in references/sources.md.

Source status, plainly (all read 2026-11-16, all dated inside 2026-10-17 to 2026-11-16):
- Handoff rules come from ONE vendor's product docs (Intercom Fin, updated Nov 2026). They describe how that product behaves. Treat them as a worked example, not a standard.
- Incident rules come from three case reports (Notion and Fireworks security notices, a Claude status page entry) and the legal text of the EU AI Act (Articles 3 and 73, Commission Service Desk).
- No in-window source was found for: wait-time estimates and queue position, the exact context payload for the human, rollback steps, post-incident review. Those stay open (see section 11).

## 1. When to hand over
- Three default triggers in Intercom Fin: the customer clearly asks for a human; strong frustration or anger (Fin may try to fix the issue first); the customer is stuck in a repeating loop. (Intercom escalation docs, Nov 2026, vendor)
- Always hand over on high-risk content. Fin does so for self-harm, harmful content involving minors, jailbreak attempts, and high-risk medical, legal or financial advice. (Intercom Fin overview, Nov 2026, vendor)
- Split offering a person from escalating at once. Fin OFFERS a person when: the customer asks how to contact support; shows frustration; says "agent" or "support" without clarity; repeats themselves across three turns; or tries to escalate right after the bot introduces itself. Fin ESCALATES at once on a clear request for a human, or when a rule or guidance says so. (Intercom escalation docs, Nov 2026, vendor)
- Never offer twice in a row. If the offer triggers again right after a previous offer, escalate straight away. This stops an offer loop. (Intercom escalation docs, Nov 2026, vendor)
- Use two kinds of trigger. Data rules fire on structured values: sentiment is "Negative", issue type is "Bug", order total over a set value, a `VIP_customer` flag. Guidance is plain language for intent with no structured data. (Intercom escalation docs, Nov 2026, vendor)
- When a data rule matches, the bot does not answer the question. It posts a short handoff line (example: "Let me connect you with a teammate") and routes. (Intercom escalation docs, Nov 2026, vendor)
- Tool or API failure as a trigger: Fin cannot branch on an HTTP status code. Put a status field in the API's JSON reply, store it as a conversation attribute, and write a rule on it (examples given: 402 payment error, 403 forbidden). (Intercom escalation docs, Nov 2026, vendor)
- Keep guidance narrow. Intercom says broad guidance causes "a sharp increase in escalations" and a drop in resolution rate, and that most customers accept an escalation offer even when the bot could have solved it (unchecked claim, no data given). Avoid "escalate if the customer is upset" unless that is always right. (Intercom escalation docs, Nov 2026, vendor)
- Intercom limits: up to 100 active guidance rules; only the single applied guidance is used per reply. (Intercom escalation docs, Nov 2026, vendor)
- No person available: with no human routing target ("bot only" mode) Fin does not offer escalation; the chat ends with a "get more help" outcome. The other option is to close and give another route (a contact number or a link). Decide this on purpose. (Intercom escalation docs and chat deploy docs, Nov 2026, vendor)

## 2. Ask a person without handing over
- "Ask for input" (Human in the Loop, beta on email and chat): the bot holds its answer, shows a teammate its draft and what it needs, then sends the final reply once the teammate answers. The chat stays with the bot. (Intercom escalation docs, Nov 2026, vendor)
- Settings: a threshold (higher means the bot asks more often), who to ask, and a time limit (wait indefinitely, or send the bot's original draft after a set time). Know which you chose: on timeout the unreviewed draft goes out. (Intercom escalation docs, Nov 2026, vendor)
- Use it where the team "usually just confirms something". It cuts full handovers. (Intercom escalation docs, Nov 2026, vendor)
- If the teammate takes over instead, count it as an escalation with the reason "Teammate took over". (Intercom escalation docs, Nov 2026, vendor)
- Link: this is the same control as approval gates in ux-patterns.md and the real-human-check rule in memory-and-privacy.md section E. (skill's own link, not source-backed)

## 3. Routing and the queue
- Keep WHEN apart from WHAT NEXT. Rules and guidance decide WHEN to escalate. A workflow decides routing, the message, extra questions and ticket creation. (Intercom escalation docs, Nov 2026, vendor)
- The model does not pick the team. In Fin, guidance and rules cannot name a teammate or inbox. Routing is a workflow branch, for example by plan: free plan gets a message pointing to the community; everyone else gets a pickup message and goes to the "Tier 2 Support" inbox. (Intercom escalation docs, Nov 2026, vendor)
- Branch on the escalation reason, plus customer type or language. Route by attributes the bot sets (topic, sentiment, urgency) or by a keyword, for example "billing" goes to the Billing team. (Intercom escalation docs and chat deploy docs, Nov 2026, vendor)
- After handover the bot must stay silent. Fin ends its session on escalation, but a workflow trigger that fires on every customer message sends the chat back to the bot. In Fin only a customer-visible reply from a teammate ends the bot's session; an internal note does not. Test it: send a message after escalation and check who answers. (Intercom chat deploy docs, Nov 2026, vendor)
- The bot's timers stop at handover. Fin's auto-close applies only while its workflow controls the chat. Once the chat is in a team inbox the inactivity timer stops, so the queue needs its own closing rule. (Intercom chat deploy docs, Nov 2026, vendor)
- Give staff a saved view of escalated chats. (Intercom chat deploy docs, Nov 2026, vendor)

## 4. What to pass to the person
- Collect context before the handover. Fin has a toggle to ask for more information when a customer asks for the team. Stated gain: the teammate spends less time gathering context and can troubleshoot faster. (Intercom chat deploy docs, Nov 2026, vendor)
- The cost: that extra question can get in the way when a customer has clearly asked for a human. Intercom's fix is to turn the setting off for those cases. (Intercom chat deploy docs, Nov 2026, vendor)
- Record which rule or guidance fired. Fin exposes it as a workflow branch condition for routing and as a report attribute. (Intercom escalation docs, Nov 2026, vendor)
- The transcript you pass is personal data. Masking, access and retention: memory-and-privacy.md section G. (skill's own link, not source-backed)

## 5. What to tell the user
- Always send a handover message. If Fin's handover message is disabled, the customer gets NO reply when the chat escalates. That is the silent handoff chat-interface.md section 7 forbids. (Intercom escalation docs, Nov 2026, vendor)
- Example wording from the docs: "Let me connect you with a teammate"; and for guidance, "When routing to a human agent, inform the customer that support will assist shortly." (Intercom escalation docs and chat deploy docs, Nov 2026, vendor)
- The offer names both choices: "Would you like to speak with a human teammate, or would you prefer to continue working with me?" (Intercom escalation docs, Nov 2026, vendor)
- While waiting before handover, Fin can show buttons to confirm the issue is solved or to keep waiting. (Intercom escalation docs, Nov 2026, vendor)
- Quiet user: in Messenger and chat, Fin's inactivity follow-up is fixed at 4 minutes and can offer escalation at that point. (Intercom chat deploy docs, Nov 2026, vendor)
- Let users choose a person or the AI up front where it fits (workflow buttons). (Intercom escalation docs, Nov 2026, vendor)

## 6. Measure it
- Track three things: escalated conversations (count), escalation rate (share of bot conversations that ended in a handover), and the escalation reason (for example "Guidance applied", "Escalation rule applied", "Teammate took over"). (Intercom escalation docs, Nov 2026, vendor)
- Automation Rate = Involvement Rate x Resolution Rate. Automation rate: conversations the bot resolved / all conversations. Involvement rate: conversations the bot was involved in / all conversations. Resolution rate: conversations the bot resolved / conversations it was involved in. (Intercom automation rate docs, Nov 2026, vendor)
- A low number has two causes. Split it: low involvement means routing keeps the bot out; low resolution means the bot fails when it is in. Break it down by topic, channel and customer segment. (Intercom automation rate docs, Nov 2026, vendor)
- Pair the rate with a quality score (Intercom uses its CX Score) so more automation does not hide worse service. (Intercom automation rate docs, Nov 2026, vendor)
- A person helping does not always count as a handover. If the person approves the draft and the bot sends the reply, it is a bot resolution. If the person takes over, it is an escalation. (Intercom automation rate docs, Nov 2026, vendor)
- Fix list: improve content for the top 10 drivers of escalation. (Intercom automation rate docs, Nov 2026, vendor)
- Roll out in steps: a small internal audience first; review the whole path from greeting to answer to handover; then widen. (Intercom chat deploy docs, Nov 2026, vendor)

## 7. Incidents: what counts
- Legal floor in the EU: a "serious incident" is an incident or malfunction of an AI system that directly or indirectly leads to (a) death or serious harm to health, (b) serious and irreversible disruption of critical infrastructure, (c) a breach of EU-law duties that protect fundamental rights, or (d) serious harm to property or the environment. (AI Act Art. 3(49), official doc, read 2026-11-16)
- In-window cases show two more kinds a builder must plan for: a breach at an AI vendor that exposed chat transcripts (Notion and Fireworks, Nov 2026), and a sign-in outage across products (Claude status, 13 Nov 2026). (Notion advisory, Nov 2026, vendor, case report; Claude status, Nov 2026, case report)

## 8. Stop and contain
- Keep one known off switch per channel. Intercom's is a toggle: "To pause Fin at any time, return to Fin AI Agent > Deploy > Chat and toggle Fin off." Write yours in the runbook. General kill-switch rule: memory-and-privacy.md section E. (Intercom chat deploy docs, Nov 2026, vendor)
- Cut the vendor link first, ask later. Notion was told on the evening of 2 November that data had been accessed. By the morning of 3 November it had disconnected its systems from the vendor. On 4 November it deleted all its data in the vendor's system. It also switched off the feature that used the vendor ("Insights") during the investigation. (Notion advisory, Nov 2026, vendor, case report)
- Vendor-side containment list from Fireworks: revoke and replace credentials and service accounts; remove unneeded elevated privileges; isolate affected systems on the network; tighten access to data stores; secure the logging and monitoring systems; disable risky self-serve features (dataset upload and download) while the investigation runs. (Fireworks bulletin, Nov 2026, vendor, case report)
- Search the exposed transcripts for secrets and revoke them. Notion revoked its own API keys found in affected user messages (11 November) and reported third-party keys to the vendors that issued them (12 November). (Notion advisory, Nov 2026, vendor, case report)
- Rollback of a bad prompt or model: no in-window source. The existing rule is launch-and-measure.md section 3 (alias rollback). (skill's own link, not source-backed)

## 9. Tell users
- Tell affected users directly, and tell everyone else they are clear for now. Notion: "If you haven’t heard from us, we haven’t identified your workspace as affected, and no action is needed right now." (Notion advisory, Nov 2026, vendor, case report)
- Speed seen in the case: vendor confirmed the final data set on 8 November; Notion contacted affected customers on 9 November; the public bulletin reads "Originally published on 12 November 2026" and carries update entries dated 11 and 13 November 2026 (the page's own dates do not line up; all are in November 2026). (Notion advisory, Nov 2026, vendor, case report)
- Publish a dated timeline, one row per day, and give the scope as a number ("<1% of Notion workspaces"). (Notion advisory, Nov 2026, vendor, case report)
- Do not call the first finding final. On 2 November the finding was test data only and no customer data. On 6 November the vendor said customer data may have been accessed. Fireworks' first bulletin also knew of fewer affected data types than its update. Date every finding and say the investigation is ongoing. (Notion advisory and Fireworks bulletin, Nov 2026, vendor, case reports)
- Correct in the open. Notion states that it updated the timeline on 12 November and links the previous version. (Notion advisory, Nov 2026, vendor, case report)
- Give users the data and the action: let them retrieve and review their affected data, tell them to treat it as exposed, and tell them to rotate any passwords, API keys or other credentials they pasted into the AI. (Notion advisory, Nov 2026, vendor, case report)
- For outages use a status page with fixed stages and times. Example: Investigating 09:58 UTC, Monitoring (fix deployed) 11:05 UTC, Resolved 11:58 UTC, with the list of affected products. (Claude status, Nov 2026, case report)
- Say what you changed and give one contact address for the incident. Fireworks listed its hardening steps, named its outside forensics firm, said it notified law enforcement, and gave a security contact. (Fireworks bulletin, Nov 2026, vendor, case report)

## 10. Reporting duty (EU AI Act, Article 73, high-risk systems only)
- Who: providers of HIGH-RISK AI systems placed on the EU market. Report to the market surveillance authority of the Member State where the incident happened. If your system is not high-risk, this article does not apply to you. (AI Act Art. 73, official doc, read 2026-11-16)
- Clock: report immediately once you establish a causal link (or a reasonable likelihood of one), and "not later than 15 days" after you become aware. Widespread infringement or critical-infrastructure disruption: "not later than two days". Death of a person: "not later than 10 days". (AI Act Art. 73, official doc, read 2026-11-16)
- You may send an incomplete first report and complete it later. (AI Act Art. 73, official doc, read 2026-11-16)
- After reporting: investigate without delay, with a risk assessment and corrective action. Do not change the system in a way that could affect later evaluation of the cause before you inform the authorities. So snapshot the versions and logs before you patch. (AI Act Art. 73, official doc, read 2026-11-16)
- Dates: the high-risk requirements (Chapter III, Sections 1 to 3) apply from 2 December 2027 for Annex III systems and 2 August 2028 for Annex I systems. Ask a lawyer when Article 73 starts to bind your system. (AI Act Art. 113, official doc, read 2026-11-16)
- Personal data breaches have their own GDPR duties. They were not read here (no in-window source). Ask a lawyer. (skill's own note, not source-backed)

## 11. Still open (no source in the 30-day window)
- Wait-time estimates, queue position, staffing and service-level targets for the human queue.
- The exact context packet for the person (summary, transcript, tool results) and how to measure whether the customer had to repeat themselves.
- Rollback steps during an incident, severity levels, and post-incident review format.
- GDPR breach notification and any US duties.

## Do / Don't
- DO hand over on a clear request for a person and on high-risk content. Offer a person after three repeats.
- DO escalate at once when an offer would repeat. Never offer twice in a row.
- DO keep routing in fixed workflow code. The model decides when, not where.
- DO send a handover message every time, and keep the bot silent after it.
- DO log the escalation reason and track escalation rate with involvement and resolution rates.
- DO keep a written off switch per channel and a way to cut each AI vendor.
- DO tell affected users directly, with a dated timeline, the scope as a number, and the action to take.
- DO snapshot versions and logs before patching after a serious incident.
- DON'T write broad escalation guidance, such as escalating whenever a customer is upset.
- DON'T let a timeout send an unreviewed draft on a risky topic without knowing it.
- DON'T leave the queue with no closing rule once the bot's timers stop.
- DON'T present the first finding of an investigation as final.
- DON'T assume transcripts are free of secrets. Search them and revoke what you find.

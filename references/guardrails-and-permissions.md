# Guardrails and permissions

How to let an agent act without letting it do harm. Source tags are in references/sources.md.

## 1. Approval prompts alone do not work
- Users accept 93% of manual permission prompts: approval fatigue (Anthropic auto mode, Mar 2026).
- Logged incidents: deleting remote branches, uploading a GitHub token to a cluster, migrations on a production DB (Anthropic auto mode, Mar 2026).

## 2. Layer the defences
- Input layer: a server-side prompt-injection probe scans tool outputs before the agent sees them; on a hit it adds a warning to re-anchor on the user's request (Anthropic auto mode, Mar 2026).
- Output layer: a classifier reviews each action before it runs. Stage 1 is a fast yes/no told to lean toward blocking; stage 2 re-checks with reasoning only if stage 1 flags (Anthropic auto mode, Mar 2026).
- The reviewer is reasoning-blind: it sees user messages and tool calls only. Agent prose and tool results are stripped so the agent cannot talk it round and injected text cannot reach it (Anthropic auto mode, Mar 2026).
- Quote: "judge what the agent did, not what the agent said" (Anthropic auto mode, Mar 2026).

## 3. Three permission tiers (Anthropic auto mode, Mar 2026)
1. Safe-tool allowlist: read-only tools pass. On entering autonomous mode, drop broad rules (blanket shell, wildcard python/node/ruby, package-manager run). Keep narrow ones.
2. In-project file writes and edits skip the classifier; git makes them reviewable.
3. Classifier covers shell, web fetch, external tools, subagent spawns, out-of-project file ops.

## 4. Write the block rules and trust boundary down
- Classifier prompt = fixed template plus three slots: Environment (trust boundary, default = current git repo), Block rules (20+ defaults in four groups: destroy or exfiltrate; weaken security; cross trust boundaries; bypass review or affect others, e.g. push to main, prod deploy), Allow exceptions (install declared packages, standard credential flows, push to session branch) (Anthropic auto mode, Mar 2026).
- Read intent conservatively: anything the agent chose itself is unauthorized; "can we fix this?" is a question, not a directive (Anthropic auto mode, Mar 2026).
- `&&` chains are one action. A file written then run is judged at run time (Anthropic auto mode, Mar 2026).
- Start from `claude auto-mode defaults`, do not start blank (Anthropic auto mode, Mar 2026).

## 5. Publish the miss rate
- Full pipeline on 10,000 real actions, 52 real overeager actions, 1,000 synthetic exfil attempts: false positive 0.4%, false negative 17% on real overeager, 5.7% on synthetic exfil (Anthropic auto mode, Mar 2026).
- Stage 1 alone: 8.5% FPR, 6.6% FNR real, 1.8% synthetic (Anthropic auto mode, Mar 2026).
- Anthropic calls the 17% the honest number: the classifier sees the danger but accepts vague consent as cover. Better than skip-permissions, not for high-stakes infra (Anthropic auto mode, Mar 2026).

## 6. Deny and continue, with caps
- A denial returns as a tool result telling the agent to find a safer path, not route around. Escalate to the human after 3 consecutive or 20 total denials (Anthropic auto mode, Mar 2026).
- A false positive costs one retry, not the session, so 0.4% FPR is fine (Anthropic auto mode, Mar 2026).

## 7. Check subagent handoffs both ways
- Outbound check at delegation (can deny), because inside the subagent the orchestrator's instruction looks like a user message. Return check on the subagent's history (warns, prepends a security note) (Anthropic auto mode, Mar 2026).

## 8. Keep secrets out of the sandbox and the harness
- Generated code runs where tokens are unreachable. Git tokens are wired into the sandbox remote at init; MCP OAuth tokens sit in a vault behind a proxy with a session-bound token (Anthropic managed agents, Apr 2026).
- Why: a prompt injection then only needs the agent to read its own environment; stolen tokens spawn fresh unrestricted sessions. Narrow token scoping alone still assumes the model will not misuse what it can reach (Anthropic managed agents, Apr 2026).

## 9. Containers, always
- Run autonomous loops in a container, never on the real machine. Never run `--dangerously-skip-permissions` on a host: Claude once ran `pkill -9 bash` and killed its own loop (Anthropic C compiler, Feb 2026).
- Sandbox any agent that touches external APIs, file systems or databases; use an existing toolkit with egress limits, do not build your own (MLflow, May 2026, vendor).

## 10. Hard policy below the model (vendor view)
- Enforce policy deterministically before the action leaves (privilege rings, kill switches) so blocked actions are structurally impossible (MLflow, May 2026, vendor; cites Microsoft AGT, unchecked).
- Review each skill or plugin like unreviewed third-party code; sign manifests (MLflow, May 2026, vendor; cites OWASP AST10, unchecked).
- Human confirmation for high-stakes actions; EU AI Act Article 14 for high-risk systems (MLflow, May 2026, vendor).
- Agreement with Anthropic: the structural fixes (secrets unreachable, container) are stronger than prompt-level rules.

## 11. User-facing boundaries (UX side)
- Plain-word limits the user can see, delegation levels and approval gates: ux-patterns.md, sections 1 and 2.

## 12. Containment for agents that read untrusted text (added 2026-11-16)
Sources dated 2026-10-17 to 2026-11-16. Injection design rules, test suites and spend caps: `security-and-abuse.md`.
- Enforce isolation outside the model, in this order of strength: kernel isolation (gVisor, Firecracker, QEMU/KVM microVMs) where the threat model calls for more than a plain container; syscall limits (seccomp, AppArmor, SELinux); egress filtering with a host allowlist; read-only volumes and temporary storage (OWASP agentic guide v2, Nov 2026, standards body).
- Why a container can fall short: it shares the host kernel. In CVE-2024-21626 runc leaked a host file descriptor and a crafted working directory gave host file access. Assume the workload is hostile and has root in the sandbox (Antonau, Nov 2026, practitioner).
- Isolation does nothing for a token inside the sandbox: one injected command can post the environment to an outside host. One tested design gives the guest no network card at all; its only way out is a host proxy that holds the credentials (Antonau, Nov 2026, practitioner).
- If the sandbox must hold a credential, make it a poor one to steal: a signed job token that names one workspace and one job, expires, and is refused once the job ends. The gateway reads the workspace from the token only, never from the request (Doozy, Oct 2026, vendor).
- Block the cloud metadata endpoint and private address ranges from inside the sandbox, and scope cloud roles per VM (Doozy, Oct 2026, vendor; OWASP agentic guide v2, Nov 2026, standards body).
- One door for secrets that must go in: the agent asks by name with a reason, and the request is logged. The vendor's own caveat: the log shows what was asked, not what happened to the value after (Doozy, Oct 2026, vendor).
- A file sandbox does not stop damage inside the allowed folder. `git checkout .` and `git reset --hard` wipe uncommitted work there (HN thread 50192875, Oct 2026, practitioner). Block force push, hard reset and DROP TABLE, protect branches (OWASP agentic guide v2, Nov 2026, standards body).
- Give the agent a copy, keep versioned backups. A professor's syllabus and a year of notes were deleted during a page-renumbering task and were later recovered via Dropbox (Tom's Hardware, Nov 2026, news). Work on a snapshot or clone in a disposable VM; back up with `git bundle` before risky git commands (HN thread 50192875, Oct 2026, practitioner).
- Treat repo-level config as untrusted input: `CLAUDE.md`, `.cursorrules`, `.github/copilot-instructions.md`, `mcp.json`, `.cursorignore`. Trust user-level config, and require a user approval before repo-provided instructions or config take effect (OWASP agentic guide v2, Nov 2026, standards body).
- Browser and computer use: a dedicated browser profile, not the user's signed-in sessions; redact screenshots (OWASP agentic guide v2, Nov 2026, standards body).
- An agent that adds its own tools or edits its own config should trip a breaker, and the run should be treated as rogue, not just blocked (OWASP agentic guide v2, Nov 2026, standards body).
- Run security and red-team evals in a sandbox with no internet, watched live, with a stop control (Anthropic safety evals, Nov 2026).
- Fit with section 3: in-project file edits may skip the classifier, but git and shell commands inside the project still need a check. No conflict.

## 13. MCP servers and skills are a supply chain (added 2026-11-16)
- Keep an internal vetted list of approved tools and MCP servers. Block direct pulls from public registries in production (OWASP agentic guide v2, Nov 2026, standards body).
- Before a server goes on the list: scan its code, list its dependencies, run it in a sandbox to confirm it only does what it says, and verify the publisher (OWASP agentic guide v2, Nov 2026, standards body).
- Pin each tool's description and schema by hash at first registration. Re-hash at every session start and catalog refresh. A mismatch blocks the tool until an operator re-approves it and sees the diff (OWASP agentic guide v2, Nov 2026, standards body).
- Re-approval triggers: a changed tool name, schema or description; a new TLS certificate; the hostname resolving to a new address; a changed tool list. Approvals expire: no "approve once, trust forever" (OWASP agentic guide v2, Nov 2026, standards body).
- Scan every tool name, description and schema for hidden instructions before it enters context. Show the operator the full description, not only the name. A description must not mention or steer other tools (OWASP agentic guide v2, Nov 2026, standards body).
- Send all tool calls through a gateway or MCP proxy; no direct agent-to-server links in production. The allowlist lives at the proxy, "not the system prompt". The proxy also does schema checks and per-tool and per-session rate limits (OWASP agentic guide v2, Nov 2026, standards body).
- MCP servers and tools get short-lived scoped credentials only, read only their own config, and never write config or read identity keys (OWASP agentic guide v2, Nov 2026, standards body).
- Treat a package or server name chosen by the agent as untrusted input. Coding agents were seen installing archived MCP reference servers recalled from training data; in sessions where that happened the agent supplied the name itself in 98% of cases (CSA MCPhantom, Nov 2026, industry body; figure is from the vendor Glow, total sessions not disclosed, not replicated).
- Why reputation checks miss it: the packages are real, in a trusted namespace, with about 17.35 million npm downloads across 12 archived servers, and no CVE. A server started with `npx` is in no manifest or lockfile, so dependency scanners do not see it (CSA MCPhantom, Nov 2026, industry body).
- Find them: search developer machines and repos for MCP config (`~/.claude.json`, `~/.cursor/mcp.json`, project `.mcp.json`) and run `npm view <package> deprecated` on each entry. Move to the service owner's maintained server, or switch the capability off (CSA MCPhantom, Nov 2026, industry body).
- Fix it in policy, not in the model: approve one server per service, add deprecation status to the approval rules, and use a pre-execution hook to stop commands and config writes that name an unapproved or deprecated server (CSA MCPhantom, Nov 2026, industry body).
- A registry listing says who published an entry, not that it is safe. In a census of the official MCP Registry (59,944 active entries), 62% of answering hosts (16,470 of 26,548) listed their tools with no sign-in, and 9,691 of those lists held a tool not marked read-only (Spellwarden census, Nov 2026, vendor research).
- Per server, check the sign-in, the tools and the descriptions. Prefer OAuth with one credential per agent over a shared long-lived key in a config file. Re-check on change: a remote server can change tools and descriptions with no new release (Spellwarden census, Nov 2026, vendor research).
- Skills: no framework exposes a hook on skill load yet. Pin a digest when a skill is registered and verify it when the skill loads (OWASP agentic guide v2, Nov 2026, standards body).

## 14. MCP servers and clients: protocol-level security (added 2026-11-30)
Added 2026-11-30. The source is older than the 30-day window; it is used because SKILL.md, "Known gaps", had no in-window source for this topic.
Source is the MCP draft specification page. Session handling differs in protocol version 2025-11-25 and earlier; check the version you ship. §13 covers which servers to trust. This section covers how to build or connect one safely.
- Proxy servers that front a third-party API with one static client ID must ask the user for consent per client, before the third-party flow starts. Keep a per-user list of approved client IDs and check it first (MCP security best practices, read 2026-11-30, official doc).
- The consent page names the requesting client, shows the scopes and the registered redirect URI, has CSRF protection, and cannot be put in an iframe (`frame-ancestors` or `X-Frame-Options: DENY`) (MCP security best practices, read 2026-11-30, official doc).
- Consent cookies: `__Host-` prefix, `Secure`, `HttpOnly`, `SameSite=Lax`, signed or kept in a server session, and bound to one client ID, not "this user agreed" (MCP security best practices, read 2026-11-30, official doc).
- Match `redirect_uri` by exact string with the registered value. No patterns or wildcards. Use a random, single-use OAuth `state` with a short life (the page's example is 10 minutes), and set the state cookie only after the user approves consent (MCP security best practices, read 2026-11-30, official doc).
- A server must not accept any token that was not issued for that server. Check the audience claim. Never pass a client's token on to a downstream API ("token passthrough"): it breaks rate limits and audit trails and lets a stolen token use the server as a proxy (MCP security best practices, read 2026-11-30, official doc).
- A state handle (cart ID, workflow ID) passed as a tool argument is not proof of identity. Make handles random, let them expire, and key stored state by the user ID taken from the verified token, not from the request. Reject a handle shown by another user (MCP security best practices, read 2026-11-30, official doc).
- Clients that fetch OAuth URLs from a server (SSRF): require HTTPS, block private, loopback and link-local ranges (`169.254.0.0/16` holds cloud metadata), check every redirect hop, pin DNS between check and use, and send server-side fetches through an egress proxy. Do not write your own IP parser; octal, hex and IPv4-mapped forms get past hand-made checks (MCP security best practices, read 2026-11-30, official doc).
- Allow only `http` and `https` in authorization URLs. Reject `javascript:`, `data:`, `file:` and similar. Never open a URL through a shell command (MCP security best practices, read 2026-11-30, official doc).
- Local servers: before a one-click install, show the full command, say it runs code with the client's privileges, and require a yes. Run it in a sandbox with minimal file and network access. A server meant for local use should use `stdio`, or an HTTP transport that needs a token or a restricted socket (MCP security best practices, read 2026-11-30, official doc).
- Scopes: start with a small read-only set. Raise it with a targeted `WWW-Authenticate` scope challenge when a risky tool is first used. No wildcard or all-access scopes. Do not treat a scope claimed in a token as enough: check authorization in server code. Log each elevation with a correlation ID (MCP security best practices, read 2026-11-30, official doc).

## 15. Computer-use and browser agents (added 2026-11-30)
Added 2026-11-30. The source is older than the 30-day window; it is used because SKILL.md, "Known gaps", had no in-window source for this topic.
Source is Anthropic's computer use tool doc. It has no date; the toolset name `computer_toolset_20260801` is the in-product proof that it is current. Other rules for these agents: §12 (OWASP) and `security-and-abuse.md` §2.
- Run it in a dedicated virtual machine or container with minimal privileges (Claude computer use docs, read 2026-11-30, official doc).
- Give it no account logins or other sensitive data. Allow only a list of domains on the network (Claude computer use docs, read 2026-11-30, official doc).
- A person confirms any action with real-world effect and any step that needs consent: cookie banners, payments, terms of service. For batched actions, ask before each block, because one turn can finish a multi-step action (Claude computer use docs, read 2026-11-30, official doc).
- The model may follow instructions it reads on a page or in an image, even against yours. Anthropic trains against this and adds classifiers on returned screenshots, but the doc says the other controls still matter, most of all with no human in the loop (Claude computer use docs, read 2026-11-30, official doc).
- Tell end users the risks and get their consent before you turn computer use on in your product (Claude computer use docs, read 2026-11-30, official doc).
- Conflict: the doc lets a task that must log in pass credentials to the model in tagged text, while §8 keeps secrets out of reach of the agent. Follow §8: no credentials by default. If a login cannot be avoided, use a throwaway low-privilege account (this skill's own advice, not source-backed).

## Do / Don't
- DO layer an input probe and an action classifier.
- DO drop blanket allow rules in autonomous mode.
- DO measure FPR and FNR on real traffic and real incidents, and say the number.
- DO cap denials and escalate to a human.
- DO keep credentials where generated code cannot read them.
- DON'T show the action reviewer the agent's prose or tool outputs.
- DON'T treat vague approval as consent for a destructive specific.
- DON'T run skip-permissions outside a container.
- DO give the agent a copy of the files and keep versioned backups (section 12).
- DO pin MCP tool descriptions by hash and re-check them every session (section 13).
- DO route every tool call through a proxy that holds the allowlist (section 13).
- DON'T leave a usable token or cloud metadata access inside the sandbox (section 12).
- DON'T let the agent pick which MCP server or package to install from memory (section 13).
- DON'T read a registry listing as a security review (section 13).
- DO check token audience and per-client consent in any MCP server you build (section 14).
- DO run computer-use agents in a VM with a domain allowlist and a person confirming real-world actions (section 15).
- DON'T pass a client's token through to a downstream API (section 14).

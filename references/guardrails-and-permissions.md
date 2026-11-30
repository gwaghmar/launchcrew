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

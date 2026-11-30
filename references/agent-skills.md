# Agent Skills: packaging and checking a skill

Use when you write, review or ship a skill (a folder with a SKILL.md). Added 2026-11-30. The source is older than the 30-day window; it is used because SKILL.md, "Known gaps", had no in-window source for this topic. Trust and supply-chain rules for third-party skills: `guardrails-and-permissions.md` §13. Choosing tools vs skills vs knowledge base: `tools.md` §9.

## 1. Folder and frontmatter
- A skill is a directory with a `SKILL.md` file at minimum. `scripts/`, `references/` and `assets/` are optional and by convention (Agent Skills spec, read 2026-11-30, official doc).
- The file starts with YAML frontmatter. Required: `name` and `description`. Optional: `license`, `compatibility`, `metadata`, `allowed-tools` (Agent Skills spec, read 2026-11-30, official doc).
- `name`: 1 to 64 characters, lowercase letters, digits and hyphens, no leading, trailing or double hyphen, and equal to the parent directory name (Agent Skills spec, read 2026-11-30, official doc).
- `description`: 1 to 1024 characters. Say what the skill does and when to use it, with the keywords a user would say. "Helps with PDFs." is the spec's own poor example (Agent Skills spec, read 2026-11-30, official doc).
- `compatibility` (max 500 characters) only when the skill has environment needs. `metadata` is a string-to-string map; make key names unique. `allowed-tools` is a space-separated list of pre-approved tools and is experimental, so support varies (Agent Skills spec, read 2026-11-30, official doc).

## 2. Progressive disclosure
- Three levels: name and description for every skill at startup (about 100 tokens each); the SKILL.md body when the skill is used (under 5,000 tokens recommended); other files only when needed (Agent Skills spec, read 2026-11-30, official doc; Anthropic skills, Oct 2025).
- Keep SKILL.md under 500 lines. Move detail to separate files, keep each one focused, and link them from SKILL.md one level deep, with relative paths. Avoid chains of files that point to files (Agent Skills spec, read 2026-11-30, official doc).
- Keep paths that are never used together in separate files, so a task loads only its own path (Anthropic skills, Oct 2025).
- A script is cheaper and more repeatable than the model writing the same result as tokens. Say in SKILL.md whether Claude should run a script or read it. Scripts are self-contained or list their dependencies, give helpful errors and handle edge cases (Anthropic skills, Oct 2025; Agent Skills spec, read 2026-11-30, official doc).

## 3. Write and improve
- Start from an eval: run the agent on real tasks, find where it fails, and write the skill to close that gap (Anthropic skills, Oct 2025).
- Watch real runs for odd paths or over-use of one piece of context. The `name` and `description` decide whether the skill triggers, so work on them most (Anthropic skills, Oct 2025). Trigger test for this skill: `evals/trigger-queries.json`.
- Ask Claude to write its good approaches and common mistakes into the skill, and to reflect when a run goes wrong (Anthropic skills, Oct 2025).
- Check the format with the reference validator: `skills-ref validate ./my-skill` (Agent Skills spec, read 2026-11-30, official doc).

## 4. Security
- Install skills only from sources you trust. For others, read every bundled file first: scripts, dependencies, images and other resources. Look hard at any instruction or code that makes Claude call an outside network source. A bad skill can add vulnerabilities, leak data or cause actions you did not intend (Anthropic skills, Oct 2025).
- Conflict: `allowed-tools` pre-approves tools, while `guardrails-and-permissions.md` §3 and E2 say no blanket shell rules in auto paths. Follow E2: put only read-only tools or exact commands in `allowed-tools`, never a shell wildcard.

## 5. Check on this skill itself
- Description is 956 characters (limit 1024). SKILL.md is under 500 lines. When you add trigger phrases, count the characters first.

## Do / Don't
- DO keep SKILL.md short and push detail into one-level-deep files (§2).
- DO write the description as "what it does and when to use it" (§1).
- DO validate with `skills-ref validate` (§3).
- DON'T put a shell wildcard in `allowed-tools` (§4).
- DON'T install a skill without reading its scripts and dependencies (§4).

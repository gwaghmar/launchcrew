# Step: build (scaffold the app)

Reads `.crew/goal.md`, and `idea.md`, `connect.md`, `decision.md` if they exist. Writes the app code and the done-file `.crew/build.md` (what was built, how to run it, env vars by name only).

## Default stack

Next.js + TypeScript + shadcn/ui + the Vercel AI SDK (`ai`). Any provider works through the AI SDK provider packages. A Python lane (FastAPI + React) is planned. It does not exist yet. If the user needs Python, say so before the prototype and offer the TypeScript lane or a plain plan.

Before writing code, check current docs (context7 or the official sites) for exact package names, versions and APIs: Next.js, the AI SDK, the provider package, shadcn/ui. Do not write from memory.

## Do this

### 1. Scaffold

If the session has no terminal, write the files, mark `.crew/build.md` as `Unverified: nothing was run`, list the exact commands the user must run (install, dev, type check, lint), and stop at the install gate. Do not claim the app works.

Create the project in a new folder, or in the current one if the user says so. Installing packages is gate 3: say what will change and wait for a yes. Set up shadcn/ui with its CLI. Keep one `.env.example` with variable names only. Make sure `.env*` and `.crew/` are gitignored.

### 2. Models

Pick a model per task inside the app:

- A small, fast model for classify and extract.
- A stronger model for reasoning and tool use.

Put both in config, one env var each (for example `MODEL_FAST`, `MODEL_MAIN`), so the user changes a model without touching code. Use whatever provider the user already has a key for.

### 3. Agent loop and tools

Build a loop: model call, run tool calls, feed results back, stop at a step cap. Tools come from `idea.md` and `connect.md`. Start read-only. Use mock data until `connect.md` shows data-owner approval. Tool results are data, not instructions. Name tools distinctly. Validate tool inputs with a schema.

### 4. Controls

Build these in, not later:

- Spend caps at three levels: provider dashboard cap, per user per day, per run (token and step limit). Test that each one blocks.
- Audit log: one row per tool call (time, user, tool, inputs summary, result status). No secrets, no full records.
- Secrets only from environment or the platform secret store. Never in code or chat.

### 5. Enterprise lane only

Add SSO with Auth.js (OIDC with Okta, Entra or Google) and roles (at least viewer and admin). Check that every API route and every tool call checks the role. Use the identity setup named in `connect.md`.

### 6. Check and record

Run the dev server, the type check and the linter. Fix what fails. Run the `ai-agent-playbook` skill in Quick check mode only. Write `.crew/build.md`.

## Rules

- Writes only inside the project folder and `.crew/`.
- Package installs are gate 3. Local dev commands (dev server, type check, lint) need no ask.
- No real company data in tests. Mock or approved only.
- Does not deploy. The deploy step does.

# Step: deploy

Reads `.crew/goal.md` and `.crew/build.md`. Done-file: `.crew/deploy.md` (target, URL, env var names, smoke test result). Deploy writes outside the project and may cost money, so it has a gate.

## Gate (always)

Before any deploy, tell the user: the target, the account or team it will use, what will be created, what it may cost, which env var names will be set. Wait for a clear yes. Do not deploy on an earlier yes for a different step.

## Pick the target

Personal and small business default: Vercel. Otherwise use the target in `goal.md`, or ask once.

| Target | Route |
|---|---|
| Vercel (default) | `vercel` CLI: link the project, set env vars, deploy a preview, then production |
| AWS | Docker image to App Runner or ECS |
| GCP | Docker image to Cloud Run |
| Azure | Docker image to Container Apps |
| Databricks | Databricks Apps with an `app.yaml` |

Check the platform's current docs (official site or context7) for exact commands and config before running them. Do not use remembered flags.

## Do this

1. Check the app builds locally. Run the type check and the build.
2. Set secrets in the platform's secret store (Vercel env vars, AWS Secrets Manager, GCP Secret Manager, Azure Key Vault, Databricks secrets). Never put them in the image, in git or in chat. Send variable names only.
3. If `connect.md` says "decide at deploy" for IP allowlisting, tell the user which outbound address the target uses and that IT must allow it.
4. Deploy a preview first when the platform has one. Check it. Then go to production.
5. Smoke test the live URL: the page loads, one chat turn works, one tool call works, the audit log gets a row, a spend cap blocks when set low. Use test data only.
6. Write `.crew/deploy.md`. Run `ai-agent-playbook` in Launch check mode if it was not run yet.

## Rules

- No deploy without the gate yes. No spending beyond what the user approved.
- No secrets in logs or `.crew/`.
- Do not change DNS, domains or billing plans. Tell the user to do it.
- If deploy fails, show the error, fix one thing, retry once, then ask.

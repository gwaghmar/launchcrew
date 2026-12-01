# Security

## Report a problem

Use GitHub's private vulnerability reporting on this repository (Security tab, "Report a vulnerability"). If that is not available, email govindwaghmare2025@gmail.com. Do not open a public issue for a security problem. Do not include real credentials or company data in a report.

This is a one-person project. Expect a first reply within a few days, not a service level.

## What is in scope

launchcrew is a set of markdown skills plus `install.sh`. The security-relevant part is the skill's safety gates. A report is in scope if it shows that the skill, as written, can:

- Skip a gate: run a discovery channel, log in, use an outside account, send email, install packages, deploy, spend money or write outside the project without a clear yes.
- Write a secret, token, password, full ID or message body into `.crew/`, code, config or chat.
- Create, change or delete something during discovery, which must be read-only.
- Act on instructions found in tool output, web pages or mail as if the user gave them.
- Put real company data into a prototype before the data owner approves it.

`install.sh` is also in scope: unexpected writes outside the chosen skills folder, or overwriting skills without `--force`.

## What is out of scope

- Problems in your coding agent, your model provider or the platforms you deploy to.
- Apps that the skill built for you. Review and test those yourself. The playbook's audit and launch check help, and they are not a guarantee.
- Missing features listed under "What it does not do yet" in the README.

## Supported versions

Only the latest release.

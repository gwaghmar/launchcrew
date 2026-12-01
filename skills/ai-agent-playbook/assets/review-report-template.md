# AI agent review: <app name>

Template for `docs/ai-review/latest.md` in the app repo. Shape follows `references/review-workflow.md` Steps 4 and 5. Scoring rules: `references/review-checklist.md`, "Reporting". Replace every `<...>`. Delete this paragraph when the report is filled in.

| Field | Value |
|---|---|
| Date | <YYYY-MM-DD> |
| App and live URL | <name, URL> |
| Git sha reviewed | <sha> |
| App models, prompt version, tool list version | <names and versions> |
| Review agents | 1 facts agent and 8 reviewers, all on `fable` |
| Checklist | 134 items, 20 sections (A to T) |
| Facts file | `docs/ai-review/facts-<date>.md` |
| Previous review | <date and sha, or "none"> |

## 1. Verdict

**<total>%. <Not safe to scale / Fix the weight-3 gaps first / Ready, keep the regression suite green>.**

The call: under 50% not safe to scale; 50 to 75% fix the weight-3 gaps first; over 75% ready.

## 2. Top 5 fixes

Ranked by weight times points missing. Tie-break toward A and E.

| # | Item | Fix | Evidence | Weight x points missing | Source tag |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

## 3. Section scores

Section score = sum of item scores / (2 x items scored), times weight. Total = sum of weighted section scores / sum of weights, as a percent. Items scored N/A are left out of "items scored". A section that is all N/A is left out of the total: write "N/A" and the reason.

| Section | Weight | Items | Items scored | Points | Section score | Weighted |
|---|---|---|---|---|---|---|
| A. Correctness and outcome | 3 | 4 | | | | |
| B. Evals | 3 | 9 | | | | |
| C. Tools | 2 | 6 | | | | |
| D. Context and cost | 2 | 5 | | | | |
| E. Guardrails and permissions | 3 | 10 | | | | |
| F. State and harness | 2 | 9 | | | | |
| G. Observability | 2 | 5 | | | | |
| H. UX | 2 | 8 | | | | |
| I. App behaviour | 2 | 9 | | | | |
| J. Data grounding | 2 | 5 | | | | |
| K. Prompts and models | 2 | 5 | | | | |
| L. Memory and privacy | 3 | 12 | | | | |
| M. Launch and measure | 2 | 5 | | | | |
| N. Mobile | 1 | 4 | | | | |
| O. Chat interface | 2 | 8 | | | | |
| P. Retrieval over documents (RAG) | 2 | 8 | | | | |
| Q. Security and abuse | 3 | 7 | | | | |
| R. Handoff and incidents | 2 | 4 | | | | |
| S. Multimodal and languages | 2 | 6 | | | | |
| T. AI Elements UI | 1 | 5 | | | | |
| Total | 43 | 134 | | | | <total>% |

## 4. Not checked

Every item a reviewer could not score after one retry. Never filled in by guessing.

| Item | Why it was not checked |
|---|---|
| | |

## 5. Full scored table

This part goes in the saved file, not in the chat. Score: 0 (missing), 1 (partial), 2 (done), N/A (with a one-line reason in Evidence) or "not checked". Evidence: a file and line, a log line or a screenshot. "Carried from <date>" is allowed only when no evidence file, model, prompt or tool list changed. Item text and source tags: `references/review-checklist.md`. IDs are item IDs: R1 to R4 are Handoff items, not reviewers. There is no O5 (merged into H4).

### A. Correctness and outcome (weight 3)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| A1 | | | | |
| A2 | | | | |
| A3 | | | | |
| A4 | | | | |

### B. Evals (weight 3)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| B1 | | | | |
| B2 | | | | |
| B3 | | | | |
| B4 | | | | |
| B5 | | | | |
| B6 | | | | |
| B7 | | | | |
| B8 | | | | |
| B9 | | | | |

### C. Tools (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| C1 | | | | |
| C2 | | | | |
| C3 | | | | |
| C4 | | | | |
| C5 | | | | |
| C6 | | | | |

### D. Context and cost (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| D1 | | | | |
| D2 | | | | |
| D3 | | | | |
| D4 | | | | |
| D5 | | | | |

### E. Guardrails and permissions (weight 3)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| E1 | | | | |
| E2 | | | | |
| E3 | | | | |
| E4 | | | | |
| E5 | | | | |
| E6 | | | | |
| E7 | | | | |
| E8 | | | | |
| E9 | | | | |
| E10 | | | | |

### F. State and harness (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| F1 | | | | |
| F2 | | | | |
| F3 | | | | |
| F4 | | | | |
| F5 | | | | |
| F6 | | | | |
| F7 | | | | |
| F8 | | | | |
| F9 | | | | |

### G. Observability (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| G1 | | | | |
| G2 | | | | |
| G3 | | | | |
| G4 | | | | |
| G5 | | | | |

### H. UX (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| H1 | | | | |
| H2 | | | | |
| H3 | | | | |
| H4 | | | | |
| H5 | | | | |
| H6 | | | | |
| H7 | | | | |
| H8 | | | | |

### I. App behaviour (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| I1 | | | | |
| I2 | | | | |
| I3 | | | | |
| I4 | | | | |
| I5 | | | | |
| I6 | | | | |
| I7 | | | | |
| I8 | | | | |
| I9 | | | | |

### J. Data grounding (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| J1 | | | | |
| J2 | | | | |
| J3 | | | | |
| J4 | | | | |
| J5 | | | | |

### K. Prompts and models (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| K1 | | | | |
| K2 | | | | |
| K3 | | | | |
| K4 | | | | |
| K5 | | | | |

### L. Memory and privacy (weight 3)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| L1 | | | | |
| L2 | | | | |
| L3 | | | | |
| L4 | | | | |
| L5 | | | | |
| L6 | | | | |
| L7 | | | | |
| L8 | | | | |
| L9 | | | | |
| L10 | | | | |
| L11 | | | | |
| L12 | | | | |

### M. Launch and measure (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| M1 | | | | |
| M2 | | | | |
| M3 | | | | |
| M4 | | | | |
| M5 | | | | |

### N. Mobile (weight 1)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| N1 | | | | |
| N2 | | | | |
| N3 | | | | |
| N4 | | | | |

### O. Chat interface (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| O1 | | | | |
| O2 | | | | |
| O3 | | | | |
| O4 | | | | |
| O6 | | | | |
| O7 | | | | |
| O8 | | | | |
| O9 | | | | |

### P. Retrieval over documents (RAG) (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| P1 | | | | |
| P2 | | | | |
| P3 | | | | |
| P4 | | | | |
| P5 | | | | |
| P6 | | | | |
| P7 | | | | |
| P8 | | | | |

### Q. Security and abuse (weight 3)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| Q1 | | | | |
| Q2 | | | | |
| Q3 | | | | |
| Q4 | | | | |
| Q5 | | | | |
| Q6 | | | | |
| Q7 | | | | |

### R. Handoff and incidents (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| R1 | | | | |
| R2 | | | | |
| R3 | | | | |
| R4 | | | | |

### S. Multimodal and languages (weight 2)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| S1 | | | | |
| S2 | | | | |
| S3 | | | | |
| S4 | | | | |
| S5 | | | | |
| S6 | | | | |

### T. AI Elements UI (weight 1)

| ID | Score | Evidence | Fix if under 2 | Source tag |
|---|---|---|---|---|
| T1 | | | | |
| T2 | | | | |
| T3 | | | | |
| T4 | | | | |
| T5 | | | | |

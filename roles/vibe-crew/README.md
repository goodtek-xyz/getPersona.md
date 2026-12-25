# Vibe Crew 3.1

Use ordinary project instructions first. A short edit may need no additional roles.
See the [installation, upgrade and recovery guide](../../tools/README.md).
For the previous version use the [3.0 release](https://github.com/goodtek-xyz/getPersona.md/tree/10850e03fc06a978a693a742d6dfc5f967cbbe13/roles/vibe-crew).

## First task

> Inspect this project for a problem a user could reproduce. Do not edit files. Show how to verify any finding and tell me what remains unchecked.

## Choose only useful roles

Planner clarifies an outcome. Developer implements. DBA checks data safety.
UX tests flows and UI designer inspects the rendered interface. SCM protects revision scope.
Deployer verifies release and recovery. Reviewer checks the result. Orchestrator coordinates dependencies.

## Design documents

Keep project rules in `AGENTS.md` and `docs/design/`. Role files are compared with the release, so local edits to them block upgrades.

- **DESIGN.md** — start here: character, color, type and wording. It follows the open [DESIGN.md format](https://github.com/google-labs-code/design.md), which is still alpha. Its linter is optional.
- **LAYOUT.md** — how a screen is arranged: structure, spacing, alignment and screen sizes.
- **UI.md** — what it is made of: parts, size, placement and states.
- **UX.md** — how it behaves: tasks, feedback, motion, waiting, failure, return and access.
- **GAPS.md** — where the code differs today. Add it when the first gap is found.

Name these documents in `AGENTS.md`, since agents reliably see only what is loaded at the start. Keep them short, link to code instead of copying component or token lists, and move any rule a linter or test can check into that check.

Start from the [templates](templates/) or keep the documents you already have and name them in `AGENTS.md`.

## Review evidence

A label or another thread cannot establish isolation. Inspect host capabilities, inherited messages,
auto memory, project notes, tool grants and the exact revision. Pass only the requirement,
constraints, snapshot and test instructions. Withhold the author's conclusion and private history.
Verify the reviewer has read-only access to the original work. Run tests in a disposable copy.
Keep findings separate until the reviewer has recorded an initial verdict.
Record self-check, inherited, unknown or fresh verified context. Report human approval separately.
A changed revision invalidates the verdict. If isolation is unavailable, use a new manual conversation
with a sanitized brief or label the check accurately. Do not bypass required sign-off.

## Resource use

Read each relevant contract once per valid context. Recheck after edits, lost context or a new session.
Keep evidence references instead of copying logs. Count retries, child calls and failed work once.
Stop on cancellation. Check the actual effect before resuming. The project and host enforce hard limits.
See [the public comparison](https://getpersona.md/en/personas/apply/vibe-crew).

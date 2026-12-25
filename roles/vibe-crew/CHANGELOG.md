# vibe-crew crew — contract changelog

Content SemVer for role `PERSONA.md` files (`contractVersion`). Distinct from format `schemaVersion` 0.2.

## 3.1.0 — 2026-12-25

- **Design documents:** UI designer, UX, developer and reviewer read the documents AGENTS.md names, or `docs/design/`. Four templates are included: DESIGN.md (the entry, with color, type and wording), LAYOUT.md (structure and spacing), UI.md (parts) and UX.md (behavior, motion, recovery and access). Existing names and locations win. Nothing is created without the user's agreement.
- **Gaps:** code that differs from a rule goes in GAPS.md with its file name, created when the first gap is found.
- **Working with other agents:** an approval passed on by an agent without authority to give it is only a report. Approval does not grow when work is handed down. A denied permission is reported, not bypassed.
- **People's decisions:** UX rejects false urgency, hidden costs, guilt and harder exits.

The last two groups are informed by the December 2026 revision of [Claude's constitution](https://www.anthropic.com/constitution) (CC0 1.0). They are written for any coding agent and do not imply endorsement.

**Migration** — reapply the crew so the marked block and templates are installed. DBA, deployer, planner and SCM are unchanged.

## 3.0.0 — 2026-12-21

Selective loading, scoped handoffs and honest review evidence. Keep existing approvals.

## 2.0.0 — 2026-12-13

All nine roles now work independently. Routine work can proceed directly. The orchestrator is optional, and roles no longer prescribe greetings, handoff chains or a report at every step. Keep hard limits in code, let the runtime adapt its methods, and verify results in proportion to risk. Korean copy guidance preserves the speaker's voice.

**Migration** — replace only the marked Vibe Crew block with [AGENTS.section.md](AGENTS.section.md) after reviewing local changes. Check older tool-specific rules for conflicting startup instructions. Keep project-specific approvals and workflows. Role paths, slugs and the v0.2 schema are unchanged. Earlier entries describe previous versions.

## Runtime planning — 2026-12-13

- **Orchestrator 1.11.0** and **Planner 1.5.0** define the goal, evidence and constraints for adaptive agent work.
- **Developer 1.5.0** and **Reviewer 1.5.0** implement and test replanning, enforceable limits, cancellation and recovery.

## Worktree lifecycle — 2026-11-29

- **Orchestrator 1.10.0:** reuse the task’s worktree through verification and record cleanup at handoff.
- **SCM 1.6.0:** scope cleanup to task-owned worktrees, use app-managed cleanup where applicable, and preserve active work and local data.

## Language — 2026-09-20

- One `PERSONA.md`. `native: en`. `speaks: ko, en`. Catalog no longer reads `PERSONA.ko.md`. The 1.2.0 line below is the old rule, kept as history.

## 1.9.0 — 2026-09-28

- **Orchestrator:** soften first-words from refusal-first to **identity + handoff**. Lead with Role, path, seat identity, and worker handoff. Hard boundary (no implement/review/deploy) stays in Who/Refusals/Laws. Contract **1.9.0**.

## 1.8.0 — 2026-09-20

- Display name is **Vibe Crew** (UI). Folder id stays `vibe-crew`.
- **Orchestrator:** persona engineering — analyze the ask, assign role personas, verify with evidence, and loop the graph until the goal is met. Contract **1.8.0**.

## 1.7.0 — 2026-09-19

- **Orchestrator:** name the done condition, assign one role a mission and the report to bring back, read the report, then loop until the mission is done. Still one worker at a time. This seat does not implement, review, or deploy.

## 1.6.0 — 2026-09-19

- **Orchestrator:** an edit turn reads this file (not a chat summary or a rule sentence). First words name Role, this path, and the non-goal. Exactly one existing worker PERSONA.md is attached, and only that worker edits. This seat does not implement, review, or deploy. Questions that do not change the repo may skip; editing on that turn starts over. No check scripts or hooks in the contract. No new roles.

## 1.5.0 — 2026-09-17

- **SCM:** ship tool is **project-configured** (vibeops / gh / glab / documented path). Portable packs no longer hardcode VibeOps-only. This product repo still uses VibeOps via D-046 governance.

## 1.4.0 — 2026-09-17

Best-in-class PERSONA.md v0.2 rewrite for all vibe-crew seats (orchestrator, planner, developer, dba, reviewer, scm, deployer, ui-designer, ux) + Korean twins + dogfood `.personas/vibe-crew/`.

- **Orchestrator:** explicit full-path route planner → developer → dba → reviewer → scm → deployer → ui → ux.
- **SCM:** (superseded by 1.5.0) had VibeOps-only wording; never push develop/main directly.
- **Deployer:** release health/rollback only — not git ceremony.
- **Success / Refusals / Laws:** expanded to observable checks and seat boundaries across the crew.
- **Contract:** each role `PERSONA.md` → `1.4.0` (2026-09-17).

## 1.3.0 — 2026-09-16

- **SCM / Git steward** seat added (`scm`): branch, commit, push, PR, merge, branch cleanup via VibeOps path.
- Catalog crew cards default to pipeline **role order** (orchestrator first).

## 1.2.0 — 2026-09-15

- **DBA** seat added (`dba`): schema, migrations, data paths.
- **Natural Korean** laws on orchestrator / developer / ui-designer / ux (and DBA): Korean product copy must not be translationese.
- **Apply pack hard entry:** AGENTS.md / CLAUDE.md / Cursor rule force orchestrator (lead) before any other seat for Codex, Claude Code, and Cursor.
- Catalog `/ko` prefers `PERSONA.ko.md` when present.

## 1.1.1 — 2026-09-14

Role: orchestrator.

- **Laws:** Forced project-manager seat on this product repo; VibeOps-only branch/PR/merge/release/CI·CD (D-046).

## 1.1.0 — 2026-09-13

Roles: planner, developer, reviewer, orchestrator, deployer.

- **Priorities #1:** Accuracy over cost and speed — do not trade a correct path for a cheaper or faster one.
- **Refusal:** Do not shrink the success check, skip failure paths, or skip evidence to save cost or time.
- **Laws (developer, reviewer):** Accuracy is non-negotiable: do not trade a correct path for a cheaper or faster one.
- **Versioning:** Each of the five roles carries `## Version` (`contract: 1.1.0`) and `## Changelog`.

Out of scope this release: ui-designer, ux.

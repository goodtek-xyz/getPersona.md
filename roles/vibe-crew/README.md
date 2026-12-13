# Vibe Crew

[한국어 시작 안내](https://github.com/goodtek-xyz/getPersona.md/blob/main/README.ko.md) · [Catalog](https://getpersona.md/en/personas/catalog) · [Changes](CHANGELOG.md)

Use your project's instructions and tools. Handle routine requests directly. Read a specialist's file when it can improve a decision. A role supplies guidance and grants no access, publishing or deployment rights.

| Task | Role |
| --- | --- |
| Define the outcome and acceptance criteria | [planner](planner/PERSONA.md) |
| Implement and test | [developer](developer/PERSONA.md) |
| Protect data during changes | [dba](dba/PERSONA.md) |
| Check a change independently | [reviewer](reviewer/PERSONA.md) |
| Manage revisions | [scm](scm/PERSONA.md) |
| Verify rollout and recovery | [deployer](deployer/PERSONA.md) |
| Check layout and visual hierarchy | [ui-designer](ui-designer/PERSONA.md) |
| Test flows and recovery | [ux](ux/PERSONA.md) |
| Coordinate dependencies or independent work | [orchestrator](orchestrator/PERSONA.md) |

## Choose the scope

- **One conversation** — open [a role](https://getpersona.md/en/personas/catalog/vc-developer) or a public persona and choose **Copy Apply**. The chat needs access to the linked file. If unavailable, attach the reviewed `PERSONA.md` yourself. Ask the agent to read the file and explain one priority it would apply. This requires no project edits.
- **Project** — install Vibe Crew 2.0 manually below. The [web installer](https://getpersona.md/en/personas/apply/vibe-crew) may still generate older instructions. Inspect the prompt and file preview before using it. Require nine role files matching the reviewed 2.0 revision and one matching instruction block. Check that routine work can start directly and publishing requires separate authorization. Skip any prompt that forces an orchestrator at startup, creates a PR automatically or lacks verifiable files.

## Install manually

Run these commands in the project root in the same shell. You only need Git, standard shell tools and public HTTPS access. No catalog sign-in, GitHub token or private installer is required. Save a clean project baseline or back up the affected files before editing. Use the project's normal change process.

### 1. Review and pin

```sh
work=$(mktemp -d) &&
repo=https://github.com/goodtek-xyz/getPersona.md &&
git clone --no-checkout "${repo}.git" "$work/catalog" &&
pin=$(git -C "$work/catalog" rev-parse HEAD) &&
printf 'Candidate commit %s\n' "$pin" &&
git -C "$work/catalog" ls-tree -r "${pin}:roles/vibe-crew"
```

Compare the full commit ID with the [public history](https://github.com/goodtek-xyz/getPersona.md/commits/main/). To reproduce an approved revision, set `pin` to its full commit ID from a trusted record. The next step reads that exact Git tree even if the branch moves. Check that all entries are ordinary files and review the instructions in the temporary directory.

```sh
git -C "$work/catalog" archive --output="$work/crew.tar" "${pin}:roles/vibe-crew" &&
mkdir "$work/vibe-crew" &&
tar -xf "$work/crew.tar" -C "$work/vibe-crew" &&
printf 'catalog: %s\npath: roles/vibe-crew\ncommit: %s\nlicense: CC-BY-4.0 (see each PERSONA.md)\n' "$repo" "$pin" > "$work/vibe-crew/SOURCE" &&
cat "$work/vibe-crew/AGENTS.section.md" "$work/vibe-crew/developer/PERSONA.md"
```

### 2. Add files once

Run this first-install check before editing any project files. It stops on an existing crew directory, symbolic links at the target paths, non-regular instruction files and existing Vibe Crew markers. If it fails, stop and follow the recovery notes below. For managed instructions, update their source through the project's own process.

```sh
check_vibe_crew_block() {
  awk '
    NR == FNR { expected[FNR] = $0; size = FNR; next }
    tolower($0) ~ /getpersona[[:space:]]*:[[:space:]]*vibe-crew/ {
      if ($0 == "<!-- getpersona:vibe-crew -->" && !seen) {
        seen = active = 1
      } else if ($0 == "<!-- /getpersona:vibe-crew -->" && active) {
        closed = 1
      } else { bad = 1 }
    }
    active {
      line++
      if ($0 != expected[line]) bad = 1
      if (closed) active = 0
    }
    END { exit !(seen && closed && !bad && line == size) }
  ' "$work/vibe-crew/AGENTS.section.md" "$1"
}

check_vibe_crew_block "$work/vibe-crew/AGENTS.section.md" &&
test ! -L AGENTS.md &&
{ test ! -e AGENTS.md || { test -f AGENTS.md &&
  awk 'tolower($0) ~ /getpersona[[:space:]]*:[[:space:]]*vibe-crew/ {exit 1}' AGENTS.md; }; } &&
test ! -L .personas &&
mkdir -p .personas &&
mkdir .personas/vibe-crew &&
cp -R "$work/vibe-crew/." .personas/vibe-crew/
```

After a successful copy, add [the entire marked block](AGENTS.section.md) from `.personas/vibe-crew/AGENTS.section.md` once to the root `AGENTS.md`. Create the file if absent. Keep existing text, other crews and local rules. Run the read-only check before changing tool settings. It requires exactly one opening marker, one closing marker in order and identical contents, line by line.

```sh
check_vibe_crew_block AGENTS.md && printf 'Verified Vibe Crew block\n'
```

**Recovery** — if a check fails, make no automatic changes. Compare the backup, the installed template and the project's instructions. For missing, duplicated, reversed, malformed or locally edited blocks, identify the owned lines by hand. Restore the backed-up instructions or merge a single reviewed copy, preserving unrelated text and local controls. Check again before proceeding. For an existing installation use the update procedure.

### 3. Confirm your tool reads it

- [Codex](https://developers.openai.com/codex/guides/agents-md/) — start a new session at the project root. Check whether an `AGENTS.override.md` takes precedence in that directory. Keep the block in the effective instructions only once.
- [Claude Code](https://code.claude.com/docs/en/memory) — from v2.1.277, default settings read `AGENTS.md` when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` is present in the working directory or its ancestors. For older versions or existing Claude instructions, add a line containing `@AGENTS.md` once to the project root `CLAUDE.md` if needed. Keep other instructions and check loaded files with `/memory`. Respect managed settings.
- **Other tools** — check their project instruction support or explicitly ask them to read `AGENTS.md` and the relevant role file.

In a new session ask “Without changing any files, read the developer role for this project and cite its path, contract version and a recovery check.” Compare the answer with the local file. Confirm the installed copy and recorded pin in the same shell.

```sh
diff -ru "$work/vibe-crew" .personas/vibe-crew &&
grep -Fx "commit: $pin" .personas/vibe-crew/SOURCE &&
check_vibe_crew_block AGENTS.md
```

Inspect the final diff, including new or ignored files. Preserve the contract attribution and license when sharing. Once verified, remove only the temporary directory printed by `printf '%s\n' "$work"`.

## Update, roll back or remove

- **Update** — keep the existing `SOURCE` and a backup. Repeat step 1 in a fresh temporary directory. Load just the function definition from step 2, skipping the first-install commands. Compare `diff -ru .personas/vibe-crew "$work/vibe-crew"` (exit 1 means differences). Review additions, removals and local edits, then merge only approved files and record the matching new pin. Document any local changes separately. Replace only the text between the matching Vibe Crew markers, preserving both markers. For older unclosed blocks or custom startup rules, identify the exact owned lines by hand. Keep project-specific controls. Recheck step 3 and review intentional differences.
- **Roll back** — restore the previous files, pin and affected instruction block from the backup, or repeat the update with the previous full commit ID. Recheck in a new session.
- **Remove** — delete only this installation's marked block and owned files under `.personas/vibe-crew/`. Remove any tool-specific rule or import this install added only if nothing else depends on it. Preserve unrelated instructions and local work. Reopen the project and check that the old guidance is gone.

## Designing agent features

Give the runtime a goal, an observable success check, permitted tools and accurate resource signals. Let it choose the next action from evidence. When results repeat, change course or surface the remaining uncertainty. Keep deterministic checks, authorizations, privacy, safety, cancellation and release gates in code. Tie limits to user requirements, contracts or measurements. For long jobs, persist validated checkpoints and deduplicate effects on resume. Add guidance for observed failures and revisit it as the tools improve.

Further reading · [Anthropic on agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/) · [OpenAI on harness engineering](https://openai.com/index/harness-engineering/)

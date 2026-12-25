# Project installation and review

Use Node 22 or later and Git. In a temporary directory clone https://github.com/goodtek-xyz/getPersona.md.git and check out the exact release SHA shown on the apply page. Inspect this script and the rules before running anything. Keep your project root as your working directory. Set CATALOG to the absolute checkout path and PIN to the reviewed 40-character commit. Use blog-author or vibe-crew as CREW.

```sh
node "$CATALOG/tools/crew.mjs" "$CREW" "$PIN" preview
# After inspecting the changed paths, hashes and actual instructions
node "$CATALOG/tools/crew.mjs" "$CREW" "$PIN" apply
```

Preview is the default. Check files at roles/$CREW against your existing project before applying. The tool reads the pinned Git tree, leaves unrelated instructions intact and writes only local role files, the four Vibe Crew document templates, SOURCE and the marked block in AGENTS.md. No credentials or network are needed after checkout. Review the diff before continuing. Never publish the backup. Copy it to a private durable location before temporary storage is cleaned. Run from a trusted checkout with other writers stopped.

- **Codex** — check AGENTS.md in a fresh conversation. Keep nested rules and project approvals.
- **Claude Code** — verify the instructions loaded. If needed add a single standalone @AGENTS.md import to CLAUDE.md after checking existing imports.
- **Cursor** — verify AGENTS.md is active in your version. If needed use a manually scoped rule. Remove obsolete forced startup behavior only after review.
- **Upgrade** — the stock 2.0 and 3.0 Vibe Crew releases are recognized. For older custom rules or an old Blog Author hard entry, review and archive the old managed files, block and forced Cursor rule before installing. Never discard user edits.
- **Windows** — files are compared byte for byte, so converted line endings look like local edits. Before the first commit add `.personas/** text eol=lf` and `AGENTS.md text eol=lf` to `.gitattributes`. If the files are already committed, commit that change first, check that `git status` shows no edits to them (if they show as edited only because of line endings, run `git add --renormalize .personas AGENTS.md` and commit), then run `git rm -r --cached -q -- .personas AGENTS.md` and `git checkout HEAD -- .personas AGENTS.md`. The second command overwrites uncommitted edits in those paths.
- **Restore** — use the same command with `undo /absolute/path/to/undo.json` instead of apply, using only the trusted backup it printed. Undo changes in reverse order. Conflicts require review. For removal, use `remove` with the matching release. Empty directories may remain. Review any manually added imports.
- **Try once** — read just the requested role from the pinned checkout. Use read-only tools and do not edit project configuration.

## Independent review

To build a local brief, put only publishable text in goal, constraints and checks. Include base and revision as full immutable IDs. Run `node tools/review.mjs packet input.json` from the catalog. Inspect the result before transferring it. Verify access and automatic memory separately. Use a fresh session when permitted. Never pass the author's reasoning to the reviewer before the first verdict.

The classify command accepts a trusted host observation record. See review.test.mjs for the fields. This is a checklist, not attestation. Leave unsupported fields absent. Never rely on the model to certify itself. A separate-context result does not grant approval. The totals command accepts local per-call records and skips aggregate rows. Include retry and child calls exactly once. No records are sent anywhere.

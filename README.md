[한국어](README.ko.md) | [English](README.md)

# getPersona.md

One model, one question. Only one chat got [a PERSONA.md file](public/musk-x/PERSONA.md).

> We’re about to buy a robot just to peel the protective film off every part we get. What would you want to see before signing the order?

**Plain AI**　A live run on our ugliest real parts—not a polished demo—showing it removes the film cleanly without scratching or slowing production.

**With PERSONA.md**　First I’d ask why the film has to come off at all. Can the supplier stop applying it, or can it stay on through assembly?

One answer tests the robot. The other asks whether the step belongs in the factory. [Open the file](public/musk-x/PERSONA.md#public-context) to see the decision behind that question.

These are excerpts from generated dialogue. They are fictional. [Try the blind comparison](https://getpersona.md/en/compare/film) · [Read the format](PERSONA.md)

## Try one voice or role

1. Open the [public catalog](https://getpersona.md/en/personas/catalog) and pick a voice or [a developer role](https://getpersona.md/en/personas/catalog/vc-developer).
2. Open the instructions and paste them into a new chat. For a public voice the prompt includes the entire file. For a project role it asks the agent to read the file on GitHub. If links are unavailable, attach the reviewed [role file](roles/vibe-crew/developer/PERSONA.md) yourself.
3. Try a question from your own life. For example, “My kid drew a dragon on our new tablet before I could even explain how it works. How would you open the launch?” Ask a follow-up. Repeat the same questions in a fresh chat with the same model and no file.

## See what a relationship changes

A short beat became a concert. Who picked up the beat? [Compare five pairs of answers](examples/public-context.md) with and without the relationship lines. [Inspect the source file](public/yoo-variety/PERSONA.md#public-context) and [run the offline check](examples/check-context.mjs). The proposed [Public context extension](PERSONA.md#55-public-context-optional-extension-to-v02) is optional.

## Write a voice people can recognize

Start from a [complete example](public/jobs-keynote/PERSONA.md). Use a public name and a role in the heading, for example `# Robin · Neighborhood bookseller`. In `Who`, say who Robin is. In `Intent`, say what Robin notices first. In `Speech`, show how Robin talks. If someone asks for a bestseller, Robin might ask, “What was the last book that kept you up past midnight?” Keep examples fictional and distinguish the AI persona from any real person.

One conversation leaves the project untouched. For published personal personas, use the file under `user/<slug>/PERSONA.md`. Keep private drafts out of public repositories.

## Install Vibe Crew 3.1 or Blog Author 2.0

Use the [manual installation guide](tools/README.md) to pin a reviewed version, preserve existing instructions and verify one exact [AGENTS.md block](roles/vibe-crew/AGENTS.section.md). It also covers Codex, Claude Code, updates, rollback and removal.

Before using [the web installer](https://getpersona.md/en/personas/apply/vibe-crew), inspect the generated instructions and files. Use them only if the nine roles and four document templates match the reviewed 3.1 revision and its marked block, routine work can proceed directly and publishing remains a separate decision. If the tool requires an orchestrator at startup, asks to open a pull request automatically or cannot show the files, use the manual steps.

## Add a personal persona

1. Open [Submit](https://getpersona.md/en/personas/submit).
2. Prefer **Open issue**, or create a file / pull request if you know GitHub.
3. After review or merge, it appears in the catalog.

Do not put legal names, contacts, or private facts in the file.

## What’s in this repository

```
user/      personal personas
public/    public figures
roles/     role / group personas
```

Listed crews: [vibe-crew](./roles/vibe-crew/) · [blog-author](./roles/blog-author/)

> ⭐ **If this helps your agents, please star the repo** — it helps others find it.
> [Star on GitHub](https://github.com/goodtek-xyz/getPersona.md)

## Made by goodtek.

Same family of products and community:

- [goodtek](https://goodtek.xyz) — company hub
- [llms](https://llms.goodtek.xyz) — multi-LLM routing
- [vibePulse](https://vibepulse.goodtek.xyz) — uptime monitoring
- [VibeCrew](https://vibecrew.kr) — Korean vibe-crew builder community

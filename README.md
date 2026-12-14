# Oholiab

**A project architecture skill for AI coding agents.** Oholiab sets up a disciplined way of working on any project: a software product, a systems tool, a research study or an event. Documents are organized by role, the work is split between three roles, nothing is built without a validated plan, and every "done" comes with proof.

> **Status:** Oholiab **sigma** (the complete edition) is under construction. Lighter editions, **beta** and **alpha**, will follow.

## Why

AI agents build fast, often faster than anyone can check. Oholiab slows down the parts that matter (understanding, deciding, checking) so the fast part goes in the right direction. The method comes from a real project that went through an audit and a full remediation. It keeps that project's way of working and leaves its technical choices behind.

## What it does

Oholiab walks the agent through seven steps. Each step ends with something the user validates:

1. **Understand**: the project's nature, its stakes, and what would count as failure even if it "works". The agent asks deep questions one at a time and researches the subject.
2. **Frame**: hosting suited to the project and to the people who will work on it (a personal git repository for software, a shared folder for a non-technical team, with the alternatives laid out), a document skeleton suited to the project's nature, and tools for each role.
3. **Design**: compare approaches, let the user choose, write the design, and have it read by a fresh agent as if it had to build it.
4. **Plan**: tasks, each with its expected check.
5. **Build**: carry out the validated plan, with the right AI model tier for each task.
6. **Check**: proof in the real world, review, comparison against the plan.
7. **Learn**: a retrospective, then lessons proposed to the user, validated and kept.

Oholiab sizes the work first. A small fix skips Frame and Design and gets a one- or two-line plan you approve, but it never skips Check.

### Three roles

- **Architect**: understands, decides and plans. Does not produce the final deliverable.
- **Builder**: carries out the validated plan and raises any architecture question instead of deciding it alone.
- **Controller**: gathers proof and reviews, then sends the work back to the Builder or the Architect.

Three rules never change: **no work without a plan the user has validated**, **proof before saying "done"**, and **explicit consent for every irreversible operation**.

### Any kind of project

The framework stays the same; its content adapts. A research project gets experiment plans and a lab notebook. An event gets action plans and post-event reviews. When the subject is unfamiliar, the agent builds a domain profile first: vocabulary, actors, pitfalls and reliable sources.

### Existing projects

Oholiab can take over a project in progress. It starts with an inventory read from the real thing, then a dated audit with numbered findings and their proof. Critical rules are drawn from those findings, followed by a remediation roadmap. The skeleton is added without breaking what exists.

### Model tiers

Models are picked by **how costly a mistake would be**, not by project phase:

- the most capable tier for understanding, designing, deciding, and anything involving security, money or personal data;
- a mid tier for building from a clear plan and reviewing a task;
- a fast tier for searching, extracting and formatting.

## Install

Oholiab is a [Claude Code](https://docs.claude.com/en/docs/claude-code) skill. Clone the repository and link the `sigma` folder into your skills folder.

**macOS / Linux**

```bash
git clone https://github.com/VictoireNdala/oholiab.git
mkdir -p ~/.claude/skills
ln -s "$PWD/oholiab/sigma" ~/.claude/skills/oholiab-sigma
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/VictoireNdala/oholiab.git
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null
New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\oholiab-sigma" -Target "$PWD\oholiab\sigma"
```

To update, run `git pull` in the cloned folder.

## Use

Ask your agent to start or take over a project: "Use Oholiab to set up this project" or "Use Oholiab to audit this existing repository". The skill is written in French, but the agent answers in your language and writes your project's documents, and names its folders, in your language.

### Recommended companion skills

Oholiab works on its own. These skills make it faster when installed, and the agent tells you which ones are missing:

- **superpowers** (brainstorming, writing-plans, subagent-driven-development, test-driven-development, verification-before-completion);
- **research** (primary-source investigations saved as files in your project);
- **deep-research** (broad comparisons across many sources).

Install them from the plugin marketplaces that provide them (`/plugin`).

## Memory and privacy

Oholiab keeps two separate memories:

- **Your personal memory** stays on your machine in `~/.oholiab/memoire/` (`%USERPROFILE%\.oholiab\memoire\` on Windows), with its own local git history. It is never pushed anywhere.
- **Common knowledge** lives in this repository under `sigma/connaissances/`. It grows only through lessons that users choose to share and that the maintainers accept.

**Oholiab publishes nothing without your explicit "yes" for that exact text.** Only generic web searches, containing no name, data or text from your project, go out without asking. Oholiab does not even check whether the GitHub CLI (`gh`) is signed in until you have said yes to sharing a lesson. Your agent's own connection to its AI provider is outside Oholiab's control: as with any agent, what it reads of your project goes to the provider of the model it runs on.

When a lesson could help others, the agent rewrites it in general terms, removing project, client and personal names and any data. It shows you the full text and asks. If you agree and `gh` is signed in, it opens an issue on this repository. Otherwise, the lesson waits locally and is offered again later. You can withdraw a lesson that is still waiting on your machine at any time. Once sent, it is public: you cannot delete the issue yourself, only ask the maintainers to close or hide it.

## Contributing

Lessons, corrections and new domain profiles are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to share a lesson, either through your agent or by hand with an issue form. It is written in French, the maintainers' language; a lesson is shared in French, with your original text attached if you wrote in another language.

## The name

Oholiab is the craftsman who built the tabernacle alongside Bezalel (Exodus 31:6): someone who knows how to build, with method, what another has designed.

## License

[MIT](LICENSE) © 2026 Victoire Ndala

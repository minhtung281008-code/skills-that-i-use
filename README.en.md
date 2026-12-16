![Skills That I Use](assets/banner.svg)

[![Verify Repository](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml/badge.svg)](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml)
[![Live Web Hub](https://img.shields.io/badge/Live_Web_Hub-GitHub_Pages-059669.svg)](https://minhtung281008-code.github.io/skills-that-i-use/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB.svg)](LICENSE)

**Language:** [Tiếng Việt](README.md) | **English**

# Skills That I Use

> A practical handbook, interactive web hub, and installable AI Meta-Router covering **15 AI Agent Skill ecosystems + the `system_prompts_leaks` research foundation (352 real `SKILL.md` files across 17+ AI labs)**, **5 copy-paste engineering playbooks**, and a **zero-dependency Skill Conflict Auditor**.

---

## 30-Second Intro: What Is an AI Agent Skill?

A **Skill** is a focused instruction bundle (`SKILL.md`, often paired with deterministic scripts) loaded on demand only when a matching task occurs — giving coding agents (Antigravity, Claude Code, Cursor, Codex, Gemini CLI) repeatable senior engineering discipline.

| Your Request | Plain AI Chat | AI With the Right Skill |
| :--- | :--- | :--- |
| *"Add PDF report export"* | Writes 300 lines immediately, skips tests and edge cases | Clarifies scope → writes Design Doc for approval → writes failing test before code (**Superpowers**) |
| *"Explain this 300-file repo"* | Greps blindly, burns tens of thousands of tokens | Builds a free AST graph, surfaces God Nodes & call paths in tens of tokens (**Graphify**) |
| *"Build a date picker"* | Installs a heavy library or hand-rolls 335 lines | Reuses the repo's `Input` + native browser date picker in 10 lines (**Ponytail**) |

---

## Start in 3 Minutes (Pick 1 Path)

> [!TIP]
> **Do not install all 15 packs at once.** Loading 40+ overlapping skills dilutes triggers and creates duplicate workflows. Pick one starting path below.

### Path 1 — New User Starter Pack (3 high-impact packs)
```bash
npx skills add obra/superpowers          # 1. Design gates, TDD Iron Law, root-cause debugging
npx skills add addyosmani/agent-skills   # 2. Senior craft (CONSTRAINTS.md, security, WCAG)
npx skills add blader/humanizer          # 3. Strip 26 AI-writing tells from docs & READMEs
```

<details>
<summary><strong>Expand for a ready-to-paste starter prompt (try it right now)</strong></summary>

```text
I want to build [describe feature in 1-2 sentences].
1. Ask me one clarifying question at a time with your hypothesis until scope is clear (include Out of Scope).
2. Inspect the codebase, propose 2-3 architectural options with tradeoffs, and write a Design Doc.
3. Do not write production code until I approve the design.
```
→ More end-to-end workflows in **[5 Playbooks](playbooks/README.md)**.
</details>

### Path 2 — Let Your AI Run This Repo Directly
```bash
# Install the Meta-Router skill (auto-routes tasks to the right playbook without trigger conflicts)
npx skills add minhtung281008-code/skills-that-i-use

# Audit your local machine for duplicate skill names, role overlaps & oversized SKILL.md files
node packs/skill-conflict-auditor/scripts/audit-skills.mjs
```

### Path 3 — Browse Visually in the Interactive Web Hub
Open [`docs/index.html`](docs/index.html) locally or enable GitHub Pages (`Settings → Pages → main / docs`):
- Instant search (`/` or `Ctrl+K`) across all 15 skill guides with 1-click install commands.
- **Interactive Skill Advisor** recommending conflict-free combos by task.
- **Stack & Config Generator (`#generator`):** Tick skills + language stack → live conflict detection → 1-click download of `AGENTS.md`, `CONSTRAINTS.md`, and `install.ps1`/`install.sh`.

---

## Learn by Example: How `docs/` Was Built With `Prompt + Skill + Agent`

See how all three layers work together on a real deliverable — the interactive web hub [`docs/index.html`](docs/index.html) inside this repo:

| Stage | Prompt (Human) | Skill Activated | Agent Execution & Verified Output |
| :---: | :--- | :--- | :--- |
| **0** | *"Build a real web app using these skills"* | `interview-me` + `brainstorming` | Paused to clarify scope & stack (2 quick questions) before writing code |
| **1** | Need clean Light/Dark UI & search | `ui-ux-pro-max` (BM25) | Ran `search.py --design-system --tokens css` → 3-layer [`docs/tokens.css`](docs/tokens.css) |
| **2–3** | Keep it lightweight & keyboard-friendly | `design-taste` + `a11y` + `ponytail` | 0 hardcoded hex, inline SVGs only, native `<dialog>`, 0 external JS dependencies |
| **4** | Verify everything before pushing | `humanizer` + `verification` | Automated Node check caught **2 stray em-dashes in `data.js`** (`FAIL`) → fixed → `PASS (exit 0)` |
| **5** | Lock quality for future changes | `constraints` + `ci-cd` | Added `#generator`, [`scripts/verify.mjs`](scripts/verify.mjs) (18/18 checks) & GitHub Actions CI |

👉 **[Read the full 3-layer walkthrough (`examples/web-build-walkthrough.md`)](examples/web-build-walkthrough.md)** to replicate the exact 5-step recipe on your own web project.

---

## Repository Map (No Folder Hunting Required)

| Path | Audience | Open This When You Want To... |
| :--- | :---: | :--- |
| **[`playbooks/`](playbooks/README.md)** | Humans | **Copy-paste end-to-end prompts** for 5 real workflows (new project, unfamiliar repo, BA+UI, debugging/review, docs/diagrams). |
| **[`skills/`](README.md#toàn-bộ-16-trang-riêng-biệt-skills)** | Humans | Read **how each of the 15 skill ecosystems + [`system-prompts-leaks.md`](skills/system-prompts-leaks.md) (foundation corpus of 352 `SKILL.md` files & 17+ labs)** actually work. |
| **[`guides/`](guides/combining-skills.md)** | Humans | Get the [1-page install cheatsheet](guides/installation-cheatsheet.md), [conflict-free combining guide](guides/combining-skills.md), [`SKILL.md` patterns from 352 files](guides/designing-skills.md), [4 coding agents compared](guides/coding-agents-architecture.md), and [prompt patterns](guides/prompt-engineering-patterns.md). |
| **[`examples/`](examples/web-build-walkthrough.md)** | Humans | Inspect **real evidence**: [building `docs/` with 6 skills](examples/web-build-walkthrough.md) and [live conflict audit benchmarks](examples/skill-audit-benchmark.md). |
| **[`templates/`](templates/AGENTS.template.md)** | Humans | Copy drop-in starters: `AGENTS.template.md`, `CONSTRAINTS.template.md`, `SKILL.template.md`, `SYSTEM_PROMPT.template.md`. |
| **[`docs/`](docs/index.html)** | Web UI | Launch the zero-dependency Interactive Skills Hub & Stack Generator. |
| [`SKILL.md`](SKILL.md) · [`AGENTS.md`](AGENTS.md) · [`llms.txt`](llms.txt) | **AI Agents** | Progressive-disclosure router, repo contract, and machine-readable index. |
| [`packs/`](packs/skill-conflict-auditor/SKILL.md) · [`scripts/`](scripts/verify.mjs) | **AI & CI** | Bundled `skill-conflict-auditor` skill and zero-dependency CI suite (`node scripts/verify.mjs`). |

---

## Quick FAQ

<details>
<summary><strong>1. Does this work with Cursor, Claude Code, Codex, and Antigravity?</strong></summary>

Yes. Standard `SKILL.md` files work across major coding agents (Antigravity, Claude Code, Cursor, Codex, Gemini CLI, Copilot). Only `swarm`, `run-workflow`, and `antigravity-builtin` are Antigravity built-ins.
</details>

<details>
<summary><strong>2. How do I avoid skill trigger conflicts?</strong></summary>

Run `node packs/skill-conflict-auditor/scripts/audit-skills.mjs` to detect exact name collisions and role overlaps, then generate a tailored `AGENTS.md` using the `#generator` tool in `docs/index.html` or copy [`templates/AGENTS.template.md`](templates/AGENTS.template.md).
</details>

<details>
<summary><strong>3. How do I verify changes before opening a PR?</strong></summary>

Run `node scripts/verify.mjs` (zero dependencies; runs all 15 automated checks mirrored in GitHub Actions CI). See [CONTRIBUTING.md](CONTRIBUTING.md) and [LICENSE](LICENSE) (MIT).
</details>

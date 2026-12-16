![Skills That I Use](assets/banner.svg)

[![Verify Repository](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml/badge.svg)](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB.svg)](LICENSE)

**Language:** [Tiếng Việt](README.md) | **English**

# Skills That I Use

> A practical handbook, interactive web hub, and installable AI Meta-Router covering **15 AI Agent Skill ecosystems**, **5 copy-paste engineering playbooks**, and a **zero-dependency Skill Conflict Auditor**.

---

## Install Directly for Your AI Coding Agent

Works with Antigravity, Claude Code, Cursor, Codex, and Gemini CLI:

```bash
# Install the Meta-Router skill (routes tasks to the right playbook without trigger conflicts)
npx skills add minhtung281008-code/skills-that-i-use
```

Run the included zero-dependency conflict auditor locally to find duplicate skill names, overlapping workflow triggers, and oversized `SKILL.md` files (>500 lines):

```bash
node packs/skill-conflict-auditor/scripts/audit-skills.mjs
```

---

## Interactive Web Hub & Stack Generator (`docs/`)

Open [`docs/index.html`](docs/index.html) locally or enable GitHub Pages (`Settings -> Pages -> main / docs`) for:
- Instant search (`/` or `Ctrl+K`) and filter across all 15 skill guides with 1-click install commands.
- **Interactive Skill Advisor** recommending conflict-free skill combos by task.
- **Stack & Config Generator (`#generator`)** that detects live overlaps and exports custom `AGENTS.md`, `CONSTRAINTS.md`, and `install.ps1`/`install.sh` files.
- **5 Interactive Playbooks** with browser-saved step checklists and a 5-way multi-agent comparison matrix.

---

## Repository Structure

| Path | What Is Inside |
| :--- | :--- |
| [`SKILL.md`](SKILL.md) · [`AGENTS.md`](AGENTS.md) · [`llms.txt`](llms.txt) | AI entrypoints: Progressive-Disclosure Meta-Router, operating contract, and machine-readable index. |
| [`packs/skill-conflict-auditor/`](packs/skill-conflict-auditor/SKILL.md) | Custom installable skill + zero-dependency Node script (`audit-skills.mjs`) detecting skill collisions, role overlaps, and bloat. |
| [`skills/`](README.md#toàn-bộ-15-skill-riêng-biệt-skills) | 15 standalone deep-dive pages (`superpowers`, `agent-skills`, `ponytail`, `swarm`, `run-workflow`, `paperclip`, `open-sdlc`, `graphify`, `ui-ux-pro-max`, `diagram-design`, `humanizer`, `cua`, `smart-ojt-fpt`, `ds-socratic-tutor`, `antigravity-builtin`). |
| [`playbooks/`](playbooks/README.md) | 5 step-by-step copy-paste workflows: greenfield project, unfamiliar codebase, BA/SRS-to-UI, debugging & PR review, and publication-grade docs/diagrams. |
| [`guides/`](guides/combining-skills.md) | 5 cross-cutting references: 1-page install cheatsheet, conflict-free combining, `SKILL.md` patterns from 352 real files, 4 coding agents compared, and production prompt engineering patterns. |
| [`examples/`](examples/web-build-walkthrough.md) | Two real-world walkthroughs with measured data: building `docs/` with 6 skills (`web-build-walkthrough.md`) and live conflict audit benchmarks (`skill-audit-benchmark.md`). |
| [`templates/`](templates/AGENTS.template.md) | Drop-in starters: `SKILL.template.md`, `SYSTEM_PROMPT.template.md`, `AGENTS.template.md`, `CONSTRAINTS.template.md`. |
| [`scripts/verify.mjs`](scripts/verify.mjs) | Automated zero-dependency verification suite enforced by GitHub Actions CI. |

---

## Local Verification & Contributing

```bash
node scripts/verify.mjs
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for quality gates and [LICENSE](LICENSE) (MIT).

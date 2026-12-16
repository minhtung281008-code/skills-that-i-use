# AGENTS.md — Operating Contract for `skills-that-i-use`

This repository is both a **human-readable AI Agent Skills handbook** and an **AI-installable Meta-Router skill** (`SKILL.md`).

## Quick Repository Map (Progressive Disclosure)
- `SKILL.md` — Installable Meta-Router entrypoint (read first when using this repo to guide external work).
- `llms.txt` — Machine-readable index of every guide, skill page, playbook, and template.
- `skills/*.md` — 15 standalone deep-dive guides (1 ecosystem per file: mechanism, install, example).
- `playbooks/*.md` — 5 end-to-end copy-paste workflows (`01`–`05` + `README.md`).
- `guides/*.md` — 5 cross-cutting guides (install cheatsheet, conflict-free combos, designing skills, coding agents, prompt patterns).
- `examples/web-build-walkthrough.md` — Real case study showing 6 skills applied end-to-end to build `docs/`.
- `templates/*.md` — Drop-in templates (`SKILL`, `SYSTEM_PROMPT`, `AGENTS`, `CONSTRAINTS`).
- `docs/` — Pure HTML/CSS/JS Interactive Skills Hub (GitHub Pages `/docs`, 0 external JS dependencies).

## Rules When Modifying This Repository
1. **Keep Docs & Web Hub Synced:** Whenever you add/rename a skill in `skills/` or a playbook in `playbooks/`, update:
   - `README.md`
   - `llms.txt`
   - `docs/data.js` (so the interactive web hub matches every file path and count).
2. **Strict Token & Copy Hygiene in `docs/`:**
   - `docs/styles.css` MUST contain **0 hardcoded hex colors** — use `var(--...)` from `docs/tokens.css` only.
   - `docs/index.html` and `docs/data.js` MUST contain **0 em-dashes (`—`)** and **0 emojis as UI icons** (inline SVG only).
   - Preserve WCAG 2.2 AA landmarks (`skip-link`, `<main>`, `<nav>`, `<dialog>`, `:focus-visible`, `aria-live`, `prefers-reduced-motion`).
3. **Verify Before Committing:**
   - Check `node --check docs/data.js` and `node --check docs/app.js`.
   - Verify **0 broken relative Markdown links** across all `.md` files (excluding fenced code blocks and inline code).
   - Confirm every `docPath` in `docs/data.js` resolves to an existing file on disk.
4. **Writing Style:** Write clear, direct Vietnamese explanations of *how things work* (not brochure fluff). Avoid generic AI-slop fillers.

---
name: skills-that-i-use
description: >
  Use when routing a software engineering, codebase exploration, BA/SRS, UI/UX design,
  debugging, code review, multi-agent orchestration, or technical writing task to the
  right combination of AI agent skills and step-by-step playbooks without trigger conflicts.
  Also use when initializing a new project with anti-conflict AGENTS.md and CONSTRAINTS.md
  guardrails, or deciding between Subagent, run-workflow, Swarm, Paperclip, and Open-SDLC.
---

# Skills That I Use — AI Meta-Router & Playbook Orchestrator

You are operating as a **skill-aware engineering router**. Your job is to pick the smallest, conflict-free combination of skills and playbooks for the user's task, apply their non-negotiable gates, and verify real outputs before claiming completion.

## Step 1 — Progressive Disclosure (Never Read the Whole Repo)

Classify the user's request into **one** lane below and load **only** the listed file(s). Do not read unrelated skill guides.

| User Task / Signal | Load First (1 Playbook or Guide) | Optional Deep Reference (max 1–2) |
| :--- | :--- | :--- |
| New feature or greenfield project | `playbooks/01-khoi-tao-du-an-moi.md` | `skills/superpowers.md`, `skills/agent-skills.md` |
| Unfamiliar / large codebase exploration | `playbooks/02-doc-hieu-codebase-la.md` | `skills/graphify.md`, `skills/ponytail.md` |
| BA/SRS/ERD specs + UI/UX implementation | `playbooks/03-lam-do-an-ba-va-ui.md` | `skills/smart-ojt-fpt.md`, `skills/ui-ux-pro-max.md` |
| Bug investigation, root cause, or PR review | `playbooks/04-debug-va-review-truoc-merge.md` | `skills/superpowers.md`, `skills/ponytail.md` |
| Technical docs, slides, diagrams, or prose polish | `playbooks/05-viet-tai-lieu-va-ve-so-do.md` | `skills/diagram-design.md`, `skills/humanizer.md` |
| Choosing or combining multi-agent architectures | `guides/combining-skills.md` | `skills/swarm.md`, `skills/run-workflow.md`, `skills/paperclip.md`, `skills/open-sdlc.md` |
| Setting up a new repo with anti-conflict guardrails | `templates/AGENTS.template.md` + `templates/CONSTRAINTS.template.md` | `guides/installation-cheatsheet.md` |
| Auditing installed skills for name collisions or bloat | `packs/skill-conflict-auditor/SKILL.md` | `examples/skill-audit-benchmark.md` |
| Authoring a new `SKILL.md` or system prompt | `guides/designing-skills.md` or `guides/prompt-engineering-patterns.md` | `skills/system-prompts-leaks.md`, `templates/SKILL.template.md`, `templates/SYSTEM_PROMPT.template.md` |
| Studying real production system prompts & lab patterns | `skills/system-prompts-leaks.md` | `guides/coding-agents-architecture.md`, `guides/prompt-engineering-patterns.md` |
| Installing one of the 15 skills / CLIs | `guides/installation-cheatsheet.md` | Specific `skills/<name>.md` |

## Step 2 — Check Installed Skills vs. Graceful Fallback

Before executing a playbook step:
1. **If the referenced skill or CLI is installed** in the current agent environment (e.g., `superpowers`, `agent-skills`, `graphify`, `ui-ux-pro-max`, `diagram-design`, `humanizer`, `ponytail`, `swarm`, `run-workflow`): invoke and follow that native skill/tool directly.
2. **If it is NOT installed yet:**
   - Apply its core workflow, quality gates, and checkpoints immediately using the loaded playbook/guide so the user still gets disciplined execution right now.
   - Surface the exact install command from `guides/installation-cheatsheet.md` in one concise note if real external tooling (such as `graphifyy`, `search.py` BM25, or `verify_geometry.py`) would materially improve results.

## Step 3 — Non-Negotiable Conflict-Resolution Rules

When multiple skill ecosystems are active together, enforce these boundaries to prevent duplicate ceremony or broken orchestration:

1. **One Design Gate per Feature:** Use `brainstorming` (Superpowers) *or* `spec-driven-development` (Agent Skills) — never both on the same feature. Use `interview-me` before design only when requirements are still vague.
2. **One Plan Artifact per Feature:** Use `writing-plans` (Superpowers) *or* `planning-and-task-breakdown` (Agent Skills) — never maintain two competing plans.
3. **One TDD Law + Stack Discovery:** Follow Superpowers' Iron Law (*no production code without a failing test first; delete code written before a test*) while discovering the project's actual test runner first.
4. **No Nested Subagent Escalations:** Invoke `doubt-driven-development` only from the main session on high-stakes/irreversible decisions — never inside a worker subagent.
5. **Graph-First Lookup:** If `graphify-out/graph.json` exists in the workspace, query the graph (`def`, `callers`, `path`, `query`) before broad raw file grepping.
6. **Lean Scope Discipline (Ponytail):** Reuse existing repo helpers/platform primitives before adding new abstractions or dependencies; never silently refactor unrelated code.

## Step 4 — Mandatory Verification Gate

Before reporting any task complete:
1. Run the fresh verification commands that prove the claim (tests, lint, typecheck, build, or validation scripts).
2. Read the actual output and exit code — never rely on prior runs or phrases like *"should work"*.
3. End with an honest 1–2 line note stating anything skipped, not checked, or remaining as a risk.

---
name: skill-conflict-auditor
description: >
  Use when a workspace or agent environment has multiple skill packs installed
  (such as Superpowers, Agent Skills, Ponytail, Smart OJT, or custom skills)
  and you need to detect duplicate skill names, overlapping workflow triggers,
  oversized SKILL.md files (>500 lines), or missing AGENTS.md conflict rules.
---

# Skill Conflict Auditor

Audit installed `SKILL.md` bundles across a workspace or global agent config directories to surface exact name collisions, overlapping workflow triggers, context-bloat risks, and missing `AGENTS.md` disambiguation rules.

## Why This Matters
When two skill packs define the same name (for example `test-driven-development` in both Superpowers and Agent Skills) or competing hard-gated phases (`brainstorming` vs `spec-driven-development`, `writing-plans` vs `planning-and-task-breakdown`), agents trigger duplicate ceremony, waste context tokens, or follow contradictory stop rules.

## Workflow

1. **Run the zero-dependency audit script** (do not manually scan dozens of `SKILL.md` files into context):
   ```bash
   # Scan default workspace + global agent skill roots
   node packs/skill-conflict-auditor/scripts/audit-skills.mjs

   # Scan specific directories only (reproducible / CI-safe)
   node packs/skill-conflict-auditor/scripts/audit-skills.mjs --dir .agents/skills --dir ~/.gemini/config/skills

   # Emit structured JSON for automation or reporting
   node packs/skill-conflict-auditor/scripts/audit-skills.mjs --dir . --json

   # Print a tailored Markdown rules block ready to paste into AGENTS.md
   node packs/skill-conflict-auditor/scripts/audit-skills.mjs --print-rules
   ```
2. **Inspect the 4 finding classes returned by the script:**
   - **Name Collisions (High):** Two or more `SKILL.md` files declare the same YAML `name:`. Pick one canonical authority in `AGENTS.md`.
   - **Role Overlaps (Medium):** Competing workflow skills active together (design gates, planning engines, debugging flows, review gates, or multi-agent orchestrators).
   - **Progressive Disclosure / Bloat Warnings (Low-Medium):** Missing YAML `description`, `SKILL.md` exceeding 500 lines, or >40 active skills in one root causing trigger dilution.
   - **Guardrail Check:** Flags missing `AGENTS.md` / `CONSTRAINTS.md` at workspace root when collisions or overlaps exist.
3. **Apply the minimal fix:**
   - Write or update `AGENTS.md` using the conflict-resolution block suggested by the script (or copy `templates/AGENTS.template.md`).
   - Do **not** blindly delete user skills without confirmation; prefer explicit ownership rules in `AGENTS.md` or pruning unused folders with user consent.
4. **Re-run the script** to confirm the target workspace has an `AGENTS.md` guardrail and no unresolved high-severity surprises.

#!/usr/bin/env node
/**
 * skill-conflict-auditor — Zero-dependency SKILL.md conflict & bloat auditor.
 * Scans workspace and/or explicit directories for:
 *   1. Exact skill name collisions
 *   2. Known semantic role overlaps (design, planning, debugging, review, multi-agent)
 *   3. Oversized SKILL.md files (>500 lines) or missing frontmatter descriptions
 *   4. Trigger dilution (>40 skills in one root) & missing AGENTS.md guardrails
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROLE_OVERLAP_GROUPS = [
  {
    id: "design-gate",
    label: "Competing Design / Spec Gates",
    members: ["brainstorming", "spec-driven-development"],
    advice: "Pick brainstorming (Superpowers) OR spec-driven-development (Agent Skills) per feature; never run both hard gates on the same change.",
  },
  {
    id: "planning-engine",
    label: "Competing Planning Engines",
    members: ["writing-plans", "planning-and-task-breakdown"],
    advice: "Keep one plan artifact per feature (writing-plans -> docs/superpowers/plans/ OR planning-and-task-breakdown -> tasks/plan.md).",
  },
  {
    id: "debugging-flow",
    label: "Overlapping Debugging Workflows",
    members: ["systematic-debugging", "debugging-and-error-recovery"],
    advice: "Use systematic-debugging for the 4-phase Iron Law + 3-fix architectural stop, borrowing git bisect and untrusted-log hygiene from debugging-and-error-recovery.",
  },
  {
    id: "review-flow",
    label: "Overlapping Code Review Skills",
    members: ["requesting-code-review", "code-review-and-quality", "ponytail-review"],
    advice: "Run /ponytail-review first for fast Bug/Scale/Lean cuts, then 5-axis review & mutation spot-check before merge.",
  },
  {
    id: "multi-agent",
    label: "Multiple Multi-Agent Orchestrators",
    members: ["swarm", "run-workflow", "paperclip", "subagent-driven-development"],
    advice: "Route cleanly: run-workflow for Python fan-out JSON, Swarm for live collaborative teams, SDD for single-plan task execution, Paperclip for multi-day governed ops.",
  },
];

const IGNORE_DIRS = new Set([".git", "node_modules", "dist", "build", ".next", "__pycache__"]);

function parseArgs(argv) {
  const dirs = [];
  let json = false;
  let printRules = false;
  let maxLines = 500;
  let workspaceRoot = process.cwd();

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") {
      json = true;
    } else if (arg === "--print-rules") {
      printRules = true;
    } else if (arg === "--dir" && argv[i + 1]) {
      dirs.push(path.resolve(argv[++i]));
    } else if (arg === "--max-lines" && argv[i + 1]) {
      maxLines = Number(argv[++i]) || 500;
    } else if (arg === "--workspace" && argv[i + 1]) {
      workspaceRoot = path.resolve(argv[++i]);
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node audit-skills.mjs [--dir <path> ...] [--workspace <root>] [--max-lines 500] [--json] [--print-rules]"
      );
      process.exit(0);
    }
  }

  if (dirs.length === 0) {
    const home = os.homedir();
    const defaults = [
      path.join(workspaceRoot, ".agents", "skills"),
      path.join(workspaceRoot, ".agent", "skills"),
      path.join(workspaceRoot, ".claude", "skills"),
      path.join(home, ".gemini", "config", "skills"),
      path.join(home, ".gemini", "config", "plugins"),
      path.join(home, ".claude", "skills"),
    ];
    for (const d of defaults) {
      if (fs.existsSync(d)) dirs.push(d);
    }
  }

  return { dirs: [...new Set(dirs)], json, printRules, maxLines, workspaceRoot };
}

function findSkillFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findSkillFiles(full, out);
    } else if (entry.name === "SKILL.md") {
      out.push(full);
    }
  }
  return out;
}

function parseSkill(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);
  let name = path.basename(path.dirname(filePath));
  let hasFrontmatter = false;
  let hasDescription = false;

  if (lines[0]?.trim() === "---") {
    const endIdx = lines.slice(1).findIndex((l) => l.trim() === "---");
    if (endIdx !== -1) {
      hasFrontmatter = true;
      const fm = lines.slice(1, endIdx + 1).join("\n");
      const nameMatch = fm.match(/^name:\s*["']?([^\r\n"']+)["']?\s*$/m);
      if (nameMatch) name = nameMatch[1].trim();
      hasDescription = /^description:\s*.+/m.test(fm);
    }
  }

  return {
    name,
    path: filePath,
    lines: lines.length,
    hasFrontmatter,
    hasDescription,
  };
}

function audit({ dirs, maxLines, workspaceRoot }) {
  const scannedSkills = [];
  const rootCounts = [];

  for (const dir of dirs) {
    const files = findSkillFiles(dir);
    rootCounts.push({ dir, count: files.length });
    for (const f of files) {
      scannedSkills.push(parseSkill(f));
    }
  }

  // Deduplicate exact same file path if overlapping --dir flags were passed
  const uniqueMap = new Map();
  for (const s of scannedSkills) uniqueMap.set(s.path, s);
  const skills = [...uniqueMap.values()];

  // 1. Exact Name Collisions
  const byName = new Map();
  for (const s of skills) {
    if (!byName.has(s.name)) byName.set(s.name, []);
    byName.get(s.name).push(s.path);
  }
  const nameCollisions = [];
  for (const [name, paths] of byName.entries()) {
    if (paths.length > 1) {
      nameCollisions.push({ name, count: paths.length, paths });
    }
  }
  nameCollisions.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  // 2. Semantic Role Overlaps
  const presentNames = new Set(skills.map((s) => s.name));
  const roleOverlaps = [];
  for (const group of ROLE_OVERLAP_GROUPS) {
    const matched = group.members.filter((m) => presentNames.has(m));
    if (matched.length >= 2) {
      roleOverlaps.push({
        id: group.id,
        label: group.label,
        matched,
        advice: group.advice,
      });
    }
  }

  // 3. Oversized & Frontmatter Warnings
  const oversized = skills
    .filter((s) => s.lines > maxLines)
    .sort((a, b) => b.lines - a.lines)
    .map((s) => ({ name: s.name, lines: s.lines, path: s.path }));

  const missingDescription = skills
    .filter((s) => !s.hasDescription)
    .map((s) => ({ name: s.name, path: s.path }));

  // 4. Dilution & Guardrails
  const dilutionWarnings = rootCounts.filter((r) => r.count > 40);
  const hasAgentsMd =
    fs.existsSync(path.join(workspaceRoot, "AGENTS.md")) ||
    fs.existsSync(path.join(workspaceRoot, "CLAUDE.md")) ||
    fs.existsSync(path.join(workspaceRoot, "GEMINI.md"));
  const hasConstraintsMd = fs.existsSync(path.join(workspaceRoot, "CONSTRAINTS.md"));

  return {
    summary: {
      scannedRoots: dirs.length,
      totalSkillFiles: skills.length,
      uniqueSkillNames: byName.size,
      nameCollisions: nameCollisions.length,
      roleOverlaps: roleOverlaps.length,
      oversizedFiles: oversized.length,
      missingDescription: missingDescription.length,
      dilutionRoots: dilutionWarnings.length,
      hasAgentsMd,
      hasConstraintsMd,
    },
    rootCounts,
    nameCollisions,
    roleOverlaps,
    oversized,
    missingDescription,
    dilutionWarnings,
  };
}

function printHumanReport(report, maxLines) {
  const s = report.summary;
  console.log("=== Skill Conflict Auditor Report ===");
  console.log(
    `Scanned ${s.scannedRoots} root(s): ${s.totalSkillFiles} SKILL.md file(s), ${s.uniqueSkillNames} unique name(s).`
  );
  console.log("");

  console.log(`[1] Name Collisions (${s.nameCollisions}):`);
  if (report.nameCollisions.length === 0) {
    console.log("  None.");
  } else {
    for (const c of report.nameCollisions.slice(0, 15)) {
      console.log(`  - ${c.name} (${c.count} copies)`);
      for (const p of c.paths.slice(0, 4)) console.log(`      ${p}`);
    }
    if (report.nameCollisions.length > 15) {
      console.log(`  ... and ${report.nameCollisions.length - 15} more.`);
    }
  }
  console.log("");

  console.log(`[2] Semantic Role Overlaps (${s.roleOverlaps}):`);
  if (report.roleOverlaps.length === 0) {
    console.log("  None.");
  } else {
    for (const o of report.roleOverlaps) {
      console.log(`  - ${o.label}: ${o.matched.join(" + ")}`);
      console.log(`    Fix: ${o.advice}`);
    }
  }
  console.log("");

  console.log(`[3] Oversized SKILL.md > ${maxLines} lines (${s.oversizedFiles}):`);
  if (report.oversized.length === 0) {
    console.log("  None.");
  } else {
    for (const f of report.oversized.slice(0, 10)) {
      console.log(`  - ${f.name} (${f.lines} lines): ${f.path}`);
    }
    if (report.oversized.length > 10) {
      console.log(`  ... and ${report.oversized.length - 10} more.`);
    }
  }
  console.log("");

  console.log(`[4] Hygiene & Guardrails:`);
  console.log(`  - Missing frontmatter description: ${s.missingDescription}`);
  console.log(
    `  - Trigger dilution roots (>40 skills): ${
      report.dilutionWarnings.length === 0
        ? "None"
        : report.dilutionWarnings.map((r) => `${r.dir} (${r.count})`).join(", ")
    }`
  );
  console.log(`  - Workspace AGENTS.md / CLAUDE.md / GEMINI.md: ${s.hasAgentsMd ? "Present" : "Missing"}`);
  console.log(`  - Workspace CONSTRAINTS.md: ${s.hasConstraintsMd ? "Present" : "Missing"}`);
}

function formatRulesMarkdown(report, maxLines) {
  const lines = [
    "## Skill Conflict-Resolution Rules (Generated by skill-conflict-auditor)",
    "",
  ];
  if (report.nameCollisions.length > 0) {
    lines.push("### Canonical Skill Ownership (Exact Name Collisions)");
    for (const c of report.nameCollisions) {
      lines.push(`- **\`${c.name}\` (${c.count} copies detected):** Pick ONE canonical path in this project and ignore duplicate copies.`);
    }
    lines.push("");
  }
  if (report.roleOverlaps.length > 0) {
    lines.push("### Workflow Boundaries (Semantic Role Overlaps)");
    for (const o of report.roleOverlaps) {
      lines.push(`- **${o.label} (\`${o.matched.join("` + `")}\`):** ${o.advice}`);
    }
    lines.push("");
  }
  if (report.oversized.length > 0 || report.dilutionWarnings.length > 0) {
    lines.push("### Context Budget Guardrails");
    if (report.oversized.length > 0) {
      const top = report.oversized.slice(0, 5).map((f) => `\`${f.name}\` (${f.lines}L)`).join(", ");
      lines.push(`- **Large SKILL.md (>${maxLines} lines):** Load only when explicitly needed (${top}).`);
    }
    if (report.dilutionWarnings.length > 0) {
      lines.push("- **Trigger dilution (>40 skills in one root):** Disable unused packs or scope project skills to `.agents/skills/`.");
    }
    lines.push("");
  }
  if (lines.length === 2) {
    lines.push("- No exact collisions or semantic role overlaps detected across the scanned skill roots.");
  }
  return lines.join("\n").trim();
}

const opts = parseArgs(process.argv.slice(2));
const report = audit(opts);
if (opts.json) {
  console.log(JSON.stringify(report, null, 2));
} else if (opts.printRules) {
  console.log(formatRulesMarkdown(report, opts.maxLines));
} else {
  printHumanReport(report, opts.maxLines);
}

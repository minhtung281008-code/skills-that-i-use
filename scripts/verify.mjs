#!/usr/bin/env node
/**
 * Automated Repository Verification Suite for `skills-that-i-use`
 * Zero external dependencies. Runs locally and in GitHub Actions CI.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const errors = [];
const checks = [];

function record(name, ok, detail = "") {
  checks.push({ name, ok, detail });
  if (!ok) errors.push(`${name}${detail ? `: ${detail}` : ""}`);
}

function readUtf8(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function walkFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, result);
    else result.push(full);
  }
  return result;
}

// 1. Validate SKILL.md frontmatter & line budget
const skillText = readUtf8("SKILL.md");
const skillLines = skillText.split(/\r?\n/).length;
const skillFmOk =
  /^---\r?\nname:\s*skills-that-i-use\r?\n/.test(skillText) &&
  /description:\s*/.test(skillText.slice(0, 600));
record("SKILL.md frontmatter", skillFmOk, skillFmOk ? "valid YAML" : "missing name/description");
record("SKILL.md line budget (<=150)", skillLines <= 150, `${skillLines} lines`);

// 2. Validate AGENTS.md line budget
const agentsLines = readUtf8("AGENTS.md").split(/\r?\n/).length;
record("AGENTS.md line budget (<=150)", agentsLines <= 150, `${agentsLines} lines`);

// 3. Validate all relative links in *.md and llms.txt
const allFiles = walkFiles(ROOT);
const docFiles = allFiles.filter(
  (f) => f.endsWith(".md") || path.basename(f) === "llms.txt"
);
const brokenLinks = [];
const linkRe = /\]\(([^)#]+)\)/g;
for (const filePath of docFiles) {
  let content = fs.readFileSync(filePath, "utf8");
  content = content.replace(/```[\s\S]*?```/g, "");
  content = content.replace(/`[^`]+`/g, "");
  for (const match of content.matchAll(linkRe)) {
    const target = match[1].trim();
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(filePath), target);
    if (!fs.existsSync(resolved)) {
      brokenLinks.push(`${path.relative(ROOT, filePath)} -> ${target}`);
    }
  }
}
record(
  "Internal Markdown & llms.txt links",
  brokenLinks.length === 0,
  brokenLinks.length === 0 ? `${docFiles.length} files clean` : brokenLinks.join("; ")
);

// 4. Validate JS syntax in docs/ and packs/
for (const jsRel of [
  "docs/data.js",
  "docs/app.js",
  "packs/skill-conflict-auditor/scripts/audit-skills.mjs",
  "scripts/build-llms-full.mjs",
]) {
  try {
    execFileSync(process.execPath, ["--check", path.join(ROOT, jsRel)], { stdio: "pipe" });
    record(`JS syntax (${jsRel})`, true, "OK");
  } catch (err) {
    record(`JS syntax (${jsRel})`, false, err.stderr?.toString().trim() || err.message);
  }
}

// 4b. Validate bundled custom skill pack & smoke-test audit-skills.mjs
const auditorSkill = readUtf8("packs/skill-conflict-auditor/SKILL.md");
const auditorFmOk =
  /^---\r?\nname:\s*skill-conflict-auditor\r?\n/.test(auditorSkill) &&
  /description:\s*/.test(auditorSkill.slice(0, 600));
record(
  "packs/skill-conflict-auditor/SKILL.md frontmatter",
  auditorFmOk,
  auditorFmOk ? "valid YAML" : "missing name/description"
);

try {
  const out = execFileSync(
    process.execPath,
    [
      path.join(ROOT, "packs/skill-conflict-auditor/scripts/audit-skills.mjs"),
      "--dir",
      ROOT,
      "--workspace",
      ROOT,
      "--json",
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
  );
  const parsed = JSON.parse(out);
  const ok = parsed.summary.totalSkillFiles >= 2 && parsed.summary.nameCollisions === 0;
  record(
    "audit-skills.mjs smoke test on this repo",
    ok,
    `${parsed.summary.totalSkillFiles} skills scanned, ${parsed.summary.nameCollisions} collisions`
  );

  const rulesOut = execFileSync(
    process.execPath,
    [
      path.join(ROOT, "packs/skill-conflict-auditor/scripts/audit-skills.mjs"),
      "--dir",
      ROOT,
      "--workspace",
      ROOT,
      "--print-rules",
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
  );
  const rulesOk = rulesOut.includes("## Skill Conflict-Resolution Rules");
  record("audit-skills.mjs --print-rules output", rulesOk, rulesOk ? "Markdown rules emitted" : "missing heading");
} catch (err) {
  record("audit-skills.mjs smoke test on this repo", false, err.message);
}

// 4c. Verify llms-full.txt freshness
try {
  const out = execFileSync(
    process.execPath,
    [path.join(ROOT, "scripts/build-llms-full.mjs"), "--check"],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
  ).trim();
  record("llms-full.txt freshness", true, out);
} catch (err) {
  record("llms-full.txt freshness", false, err.stderr?.toString().trim() || err.message);
}

// 5. Validate CSS token purity, Humanizer copy rules & WCAG structural markers
const stylesCss = readUtf8("docs/styles.css");
const indexHtml = readUtf8("docs/index.html");
const dataJs = readUtf8("docs/data.js");

const hexInStyles = stylesCss.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
record(
  "CSS token purity (0 hardcoded hex in docs/styles.css)",
  hexInStyles.length === 0,
  hexInStyles.length === 0 ? "0 hex literals" : `found: ${hexInStyles.join(", ")}`
);

const emDashesHtml = (indexHtml.match(/\u2014/g) || []).length;
const emDashesData = (dataJs.match(/\u2014/g) || []).length;
record("Humanizer rule: 0 em-dashes in docs/index.html", emDashesHtml === 0, `${emDashesHtml}`);
record("Humanizer rule: 0 em-dashes in docs/data.js", emDashesData === 0, `${emDashesData}`);

const a11yMap = {
  langVi: indexHtml.includes('lang="vi"'),
  skipLink: indexHtml.includes('class="skip-link"'),
  mainLandmark: indexHtml.includes("<main"),
  navLandmark: indexHtml.includes("<nav"),
  dialogElement: indexHtml.includes("<dialog"),
  ariaLive: indexHtml.includes("aria-live="),
  focusVisible: stylesCss.includes(":focus-visible"),
  reducedMotion: stylesCss.includes("prefers-reduced-motion"),
};
const failedA11y = Object.entries(a11yMap)
  .filter(([, ok]) => !ok)
  .map(([k]) => k);
record(
  "WCAG 2.2 AA structural markers",
  failedA11y.length === 0,
  failedA11y.length === 0 ? "8/8 present" : `missing: ${failedA11y.join(", ")}`
);

// 6. Validate docs/data.js cross-references against disk
const sandbox = { window: {} };
new Function("window", dataJs)(sandbox.window);
const D = sandbox.window.SKILLS_HUB_DATA;

const skillIds = new Set(D.skills.map((s) => s.id));
const missingDocPaths = [];
for (const s of D.skills) {
  if (!fs.existsSync(path.join(ROOT, s.docPath))) missingDocPaths.push(s.docPath);
}
for (const p of D.playbooks) {
  if (!fs.existsSync(path.join(ROOT, p.docPath))) missingDocPaths.push(p.docPath);
}
record(
  "docs/data.js docPath integrity",
  missingDocPaths.length === 0,
  missingDocPaths.length === 0
    ? `${D.skills.length} skills + ${D.playbooks.length} playbooks verified`
    : missingDocPaths.join(", ")
);

const badRefs = [];
for (const w of D.wizardScenarios) {
  for (const id of w.combo) {
    if (!skillIds.has(id)) badRefs.push(`wizard:${id}`);
  }
}
for (const m of D.multiAgentMatrix) {
  if (m.skillId && !skillIds.has(m.skillId)) badRefs.push(`matrix:${m.skillId}`);
}
record(
  "docs/data.js skillId cross-references",
  badRefs.length === 0,
  badRefs.length === 0 ? "all valid" : badRefs.join(", ")
);

// Print clean summary
for (const c of checks) {
  const badge = c.ok ? "[PASS]" : "[FAIL]";
  console.log(`${badge} ${c.name}${c.detail ? ` (${c.detail})` : ""}`);
}

if (errors.length > 0) {
  console.error(`\nVerification failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log(`\nAll ${checks.length} verification checks passed.`);

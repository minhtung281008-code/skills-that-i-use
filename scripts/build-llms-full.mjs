#!/usr/bin/env node
/**
 * Build `llms-full.txt` — single-file full-context bundle for Claude.ai, ChatGPT, and Gemini web.
 * Usage:
 *   node scripts/build-llms-full.mjs          # generate/update llms-full.txt
 *   node scripts/build-llms-full.mjs --check  # exit 1 if llms-full.txt is stale
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "llms-full.txt");

function listSortedMd(relDir) {
  const dir = path.join(ROOT, relDir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .sort()
    .map((f) => `${relDir}/${f}`);
}

const ORDERED_FILES = [
  "SKILL.md",
  "README.md",
  ...listSortedMd("skills"),
  ...listSortedMd("playbooks"),
  ...listSortedMd("guides"),
  "packs/skill-conflict-auditor/SKILL.md",
  ...listSortedMd("examples"),
  ...listSortedMd("templates"),
];

function buildContent() {
  const chunks = [
    "# Skills That I Use — Full Single-File Context (`llms-full.txt`)",
    "",
    `> Auto-generated from ${ORDERED_FILES.length} Markdown files for one-shot upload to Claude.ai, ChatGPT, or Gemini.`,
    "> Repository: https://github.com/minhtung281008-code/skills-that-i-use",
    "",
  ];

  for (const rel of ORDERED_FILES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, "utf8").replace(/\r\n/g, "\n").trim();
    chunks.push(`================================================================================`);
    chunks.push(`FILE: ${rel}`);
    chunks.push(`================================================================================`);
    chunks.push("");
    chunks.push(text);
    chunks.push("");
  }

  return chunks.join("\n") + "\n";
}

const content = buildContent();
const isCheck = process.argv.includes("--check");

if (isCheck) {
  if (!fs.existsSync(OUT_FILE)) {
    console.error("llms-full.txt does not exist. Run: node scripts/build-llms-full.mjs");
    process.exit(1);
  }
  const existing = fs.readFileSync(OUT_FILE, "utf8").replace(/\r\n/g, "\n");
  if (existing !== content) {
    console.error("llms-full.txt is out of sync. Run: node scripts/build-llms-full.mjs");
    process.exit(1);
  }
  const kb = (Buffer.byteLength(content, "utf8") / 1024).toFixed(1);
  console.log(`llms-full.txt is up to date (${ORDERED_FILES.length} files, ${kb} KB).`);
} else {
  fs.writeFileSync(OUT_FILE, content, "utf8");
  const kb = (Buffer.byteLength(content, "utf8") / 1024).toFixed(1);
  console.log(`Generated llms-full.txt (${ORDERED_FILES.length} files, ${kb} KB).`);
}

#!/usr/bin/env node
/**
 * Compare the localized repo against an upstream pstack/ copy.
 *
 * Usage: node scripts/verify-structure.mjs <path-to-upstream-pstack> [--only <path>]
 *
 * For every translatable Markdown file, checks that structure and
 * behavior-critical content survived translation:
 *   - fenced code blocks are byte-identical, in order
 *   - inline code spans are preserved (multiset)
 *   - link targets (path part) are preserved (multiset)
 *   - heading level sequence is identical
 *   - list marker structure and table row counts are identical
 *   - HTML comments are identical
 *   - frontmatter keys and non-description values are identical; `name` unchanged
 *   - no em-dash / 「——」 introduced in prose
 * For non-Markdown files and test fixtures, requires byte-identical copies.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const onlyIndex = args.indexOf("--only");
const only = onlyIndex >= 0 ? args[onlyIndex + 1] : null;
const upstreamArg = args.find((a, index) => !a.startsWith("--") && (onlyIndex < 0 || index !== onlyIndex + 1));
const UPSTREAM = upstreamArg ? path.resolve(upstreamArg) : process.env.UPSTREAM_PSTACK ? path.resolve(process.env.UPSTREAM_PSTACK) : null;

if (!UPSTREAM || !fs.existsSync(UPSTREAM)) {
  console.error("用法: node scripts/verify-structure.mjs <上游 pstack 目录> [--only <相对路径>]");
  console.error("也可以设置环境变量 UPSTREAM_PSTACK。");
  process.exit(2);
}

/** Manifests intentionally localized or added; skip non-md byte comparison for them. */
const NON_MD_EXCEPTIONS = new Set(["plugin.json", ".cursor-plugin/plugin.json", ".gitignore"]);
/** Fixture directories whose Markdown is not translated. */
const FIXTURE_PREFIXES = ["skills/statechart/scripts/test/"];
/**
 * Files whose install commands are localized to this repo, so their fenced
 * code blocks and inline code legitimately differ from upstream.
 */
const INSTALL_LOCALIZED = new Set(["docs/guide/01-setup.md", "skills/poteto-help/SKILL.md"]);
/**
 * The README is the localization landing page (Chinese preamble + translated
 * upstream README with localized install commands), not a line-by-line
 * translation. It is verified by scripts/check-translation.mjs instead.
 */
const SKIP_STRUCTURE_FILES = new Set(["README.md"]);

function walk(dir, base = dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, base));
    else out.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return out;
}

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function stripFences(text) {
  return text.replace(/^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```[ \t]*$/gm, "");
}

function fencedBlocks(text) {
  const blocks = [];
  const re = /^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```[ \t]*$/gm;
  let m;
  while ((m = re.exec(text))) blocks.push(m[0]);
  return blocks;
}

function inlineCode(text) {
  const out = [];
  for (const line of stripFences(text).split("\n")) {
    const re = /(`+)([^`]+?)\1/g;
    let m;
    while ((m = re.exec(line))) out.push(m[2]);
  }
  return out;
}

function linkTargets(text) {
  const stripped = stripFences(text).replace(/(`+)[^`]+?\1/g, " ");
  const out = [];
  const re = /(!?)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = re.exec(stripped))) out.push((m[1] ? "img:" : "link:") + m[2]);
  return out;
}

function headings(text) {
  const out = [];
  for (const line of stripFences(text).split("\n")) {
    const m = line.match(/^(#{1,6})\s+(.*)$/);
    if (m) out.push(m[1].length);
  }
  return out;
}

function listMarkers(text) {
  const out = [];
  for (const line of stripFences(text).split("\n")) {
    const m = line.match(/^([ \t]*)([-*+]|\d+\.)\s+/);
    if (m) out.push(`${m[1].replace(/\t/g, "  ").length}:${/\d/.test(m[2]) ? "1." : "-"}`);
  }
  return out;
}

function tableRows(text) {
  return stripFences(text)
    .split("\n")
    .filter((line) => /^[ \t]*\|/.test(line)).length;
}

function comments(text) {
  return stripFences(text).match(/<!--[\s\S]*?-->/g) || [];
}

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!m) return null;
  const keys = [];
  const values = {};
  const lines = m[1].split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const block = line.match(/^([A-Za-z0-9_-]+):[ \t]*[>|][-+]?[ \t]*(?:#.*)?$/);
    if (block) {
      keys.push(block[1]);
      const parts = [];
      while (i + 1 < lines.length && /^[ \t]+/.test(lines[i + 1])) {
        parts.push(lines[i + 1].trim());
        i++;
      }
      values[block[1]] = parts.join(" ");
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_-]+):(.*)$/);
    if (kv) {
      keys.push(kv[1]);
      values[kv[1]] = kv[2].trim();
    }
  }
  return { keys, values, raw: m[1] };
}

function proseForEmDash(text) {
  return stripFences(text)
    .replace(/(`+)[^`]+?\1/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\]\([^)]*\)/g, "]");
}

function countCjk(text) {
  const m = proseForEmDash(text).match(/[\u3400-\u9fff]/g);
  return m ? m.length : 0;
}

function multisetDiff(sourceList, targetList) {
  const count = new Map();
  for (const item of sourceList) count.set(item, (count.get(item) || 0) + 1);
  for (const item of targetList) count.set(item, (count.get(item) || 0) - 1);
  const missing = [];
  const extra = [];
  for (const [item, n] of count) {
    if (n > 0) missing.push(...Array(n).fill(item));
    if (n < 0) extra.push(...Array(-n).fill(item));
  }
  return { missing, extra };
}

function firstDiff(a, b) {
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) return { index: i, source: a[i], target: b[i] };
  }
  return null;
}

function normalizeList(items) {
  return items.map((x) => x.replace(/\s+/g, " ").trim());
}

const upstreamFiles = walk(UPSTREAM);
const isFixture = (rel) => FIXTURE_PREFIXES.some((p) => rel.startsWith(p));
const isTranslatableMd = (rel) => rel.endsWith(".md") && !isFixture(rel);

let failures = 0;
let checked = 0;
const problems = [];

function fail(rel, message) {
  failures++;
  problems.push(`${rel}: ${message}`);
}

const targets = upstreamFiles.filter((rel) => !only || rel === only || rel.startsWith(only));

for (const rel of targets) {
  const sourcePath = path.join(UPSTREAM, rel);
  const targetPath = path.join(REPO, rel);
  if (!fs.existsSync(targetPath)) {
    fail(rel, "目标仓库缺少该文件");
    continue;
  }
  if (!isTranslatableMd(rel)) {
    if (rel.endsWith(".md") && isFixture(rel)) {
      if (sha256(sourcePath) !== sha256(targetPath)) fail(rel, "测试夹具应保持字节一致");
    } else if (!NON_MD_EXCEPTIONS.has(rel)) {
      if (sha256(sourcePath) !== sha256(targetPath)) fail(rel, "非 Markdown 文件应保持字节一致");
    }
    continue;
  }
  checked++;
  if (SKIP_STRUCTURE_FILES.has(rel)) continue;
  const relaxed = INSTALL_LOCALIZED.has(rel);
  const source = fs.readFileSync(sourcePath, "utf8");
  const target = fs.readFileSync(targetPath, "utf8");

  // fenced code blocks, in order
  const sf = fencedBlocks(source);
  const tf = fencedBlocks(target);
  if (sf.length !== tf.length) {
    fail(rel, `代码块数量不同（上游 ${sf.length}，本地 ${tf.length}）`);
  } else if (!relaxed) {
    const diff = firstDiff(sf, tf);
    if (diff) fail(rel, `第 ${diff.index + 1} 个代码块内容不同`);
  }

  // inline code multiset
  if (!relaxed) {
    const ic = multisetDiff(inlineCode(source), inlineCode(target));
    if (ic.missing.length || ic.extra.length) {
      const parts = [];
      if (ic.missing.length) parts.push(`缺少 ${JSON.stringify([...new Set(ic.missing)].slice(0, 8))}`);
      if (ic.extra.length) parts.push(`多出 ${JSON.stringify([...new Set(ic.extra)].slice(0, 8))}`);
      fail(rel, `inline code 不一致：${parts.join("；")}`);
    }
  }

  // links: compare path part (drop #fragment), multiset
  const stripFrag = (l) => l.replace(/#[^#]*$/, "");
  const lt = multisetDiff(linkTargets(source).map(stripFrag), linkTargets(target).map(stripFrag));
  if (lt.missing.length || lt.extra.length) {
    const parts = [];
    if (lt.missing.length) parts.push(`缺少 ${JSON.stringify([...new Set(lt.missing)].slice(0, 8))}`);
    if (lt.extra.length) parts.push(`多出 ${JSON.stringify([...new Set(lt.extra)].slice(0, 8))}`);
    fail(rel, `链接目标不一致：${parts.join("；")}`);
  }

  // relative link targets must resolve
  for (const raw of linkTargets(target)) {
    const url = raw.replace(/^(img:|link:)/, "");
    if (/^(https?:|mailto:|#)/.test(url)) continue;
    const filePart = decodeURIComponent(url.replace(/#.*$/, "").split("?")[0]);
    if (!filePart) continue;
    const resolved = path.resolve(path.dirname(targetPath), filePart);
    if (!fs.existsSync(resolved)) fail(rel, `相对链接指向不存在的文件：${url}`);
  }

  // headings: level sequence identical
  const hs = headings(source);
  const ht = headings(target);
  if (hs.length !== ht.length) {
    fail(rel, `标题数量不同（上游 ${hs.length}，本地 ${ht.length}）`);
  } else {
    const diff = firstDiff(hs, ht);
    if (diff) fail(rel, `第 ${diff.index + 1} 个标题层级不同（上游 ${diff.source}，本地 ${diff.target}）`);
  }

  // list markers
  const lm = firstDiff(listMarkers(source), listMarkers(target));
  if (lm) fail(rel, `列表结构在第 ${lm.index + 1} 项不同（上游 ${lm.source}，本地 ${lm.target}）`);

  // tables
  if (tableRows(source) !== tableRows(target)) {
    fail(rel, `表格行数不同（上游 ${tableRows(source)}，本地 ${tableRows(target)}）`);
  }

  // comments
  const cm = firstDiff(comments(source), comments(target));
  if (cm) fail(rel, `HTML 注释在第 ${cm.index + 1} 处不同`);

  // frontmatter
  const sfm = frontmatter(source);
  const tfm = frontmatter(target);
  if (sfm || tfm) {
    if (!sfm || !tfm) {
      fail(rel, "frontmatter 缺失或格式损坏");
    } else {
      if (JSON.stringify(sfm.keys) !== JSON.stringify(tfm.keys)) {
        fail(rel, `frontmatter keys 不同（上游 ${sfm.keys.join(",")}，本地 ${tfm.keys.join(",")}）`);
      }
      for (const key of sfm.keys) {
        if (key === "description") continue;
        if (sfm.values[key] !== tfm.values[key]) {
          fail(rel, `frontmatter ${key} 值被改动（上游 ${JSON.stringify(sfm.values[key])}，本地 ${JSON.stringify(tfm.values[key])}）`);
        }
      }
      if (sfm.values.description) {
        if (countCjk(tfm.values.description || "") === 0) fail(rel, "frontmatter description 未翻译");
        const d = tfm.values.description || "";
        if (d.startsWith('"')) {
          const inner = d.slice(1, -1);
          if (!d.endsWith('"') || /(^|[^\\])"/.test(inner)) fail(rel, "frontmatter description 双引号未闭合或未转义");
        }
      }
    }
  }

  // em-dash ban in prose
  const dash = proseForEmDash(target).match(/—|——/g);
  if (dash) fail(rel, `正文出现破折号 ${dash.length} 处（应为逗号、冒号、分号、括号或拆句）`);

  // untranslated detector
  const sourceProse = proseForEmDash(source);
  const sourceCjk = countCjk(source);
  const sourceWords = (sourceProse.match(/[A-Za-z]{3,}/g) || []).length;
  if (sourceCjk === 0 && sourceWords >= 40 && countCjk(target) === 0) {
    fail(rel, "疑似尚未翻译（正文没有任何中文）");
  }
}

// all upstream files must exist in target
for (const rel of upstreamFiles) {
  if (only && !(rel === only || rel.startsWith(only))) continue;
  if (!fs.existsSync(path.join(REPO, rel))) fail(rel, "上游文件在目标仓库中缺失");
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n✗ ${failures} 项检查未通过（共检查 ${checked} 个可翻译 Markdown 文件）`);
  process.exit(1);
}
console.log(`✓ 结构校验通过（${checked} 个可翻译 Markdown 文件，与上游一致）`);

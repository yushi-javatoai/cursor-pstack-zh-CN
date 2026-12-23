import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

function listFiles() {
  try {
    return execSync("git ls-files", { encoding: "utf8" })
      .trim()
      .split("\n")
      .filter((file) => file && fs.existsSync(file));
  } catch {
    return [];
  }
}

const files = listFiles();

const forbiddenPhrases = [
  { text: "子代理", reason: "subagent 保留英文，不译成“子代理”" },
  { text: "技能", reason: "skill 保留英文，不译成“技能”" },
  { text: "剧本", reason: "playbook 保留英文，不译成“剧本”" },
  { text: "这一票", reason: "ticket 类概念应译为“任务”，不译为“票”" },
  { text: "关单", reason: "按语境使用“关闭 issue”或“关闭任务”" },
];

let failed = false;
function fail(file, msg) {
  failed = true;
  console.error(`✗ ${file}: ${msg}`);
}
function read(file) {
  return fs.readFileSync(file, "utf8");
}

function stripCode(text) {
  return text.replace(/```[\s\S]*?```/g, "").replace(/(`+)[^`]+?\1/g, " ");
}

function frontmatterValue(frontmatter, key) {
  const lines = frontmatter.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const block = lines[i].match(new RegExp(`^${key}:[ \\t]*[>|][-+]?[ \\t]*(?:#.*)?$`));
    if (block) {
      const parts = [];
      while (i + 1 < lines.length && /^[ \t]+/.test(lines[i + 1])) {
        parts.push(lines[i + 1].trim());
        i++;
      }
      return parts.join(" ");
    }
    const kv = lines[i].match(new RegExp(`^${key}:[ \\t]*(.*)$`));
    if (kv) return kv[1].trim();
  }
  return undefined;
}

for (const file of files) {
  if (!file.endsWith(".md")) continue;
  if (file.startsWith("skills/statechart/scripts/test/")) continue;
  const text = read(file);
  const fences = text.match(/^[ \t]*```/gm) || [];
  if (fences.length % 2 !== 0) {
    fail(file, "unbalanced fenced code blocks");
  }
  const prose = stripCode(text);
  const lines = prose.split("\n");
  for (let index = 0; index < lines.length; index++) {
    if (file === "TRANSLATION-GLOSSARY.md") continue;
    const phrase = forbiddenPhrases.find(({ text: t }) => lines[index].includes(t));
    if (phrase) {
      fail(file, `line ${index + 1}: ${phrase.reason}（命中“${phrase.text}”）`);
    }
    if (lines[index].includes("—")) {
      fail(file, `line ${index + 1}: 正文不得使用破折号（—— 或 —），改用逗号、冒号、分号、括号或拆句`);
    }
  }
  if (path.basename(file) === "SKILL.md" && !file.startsWith(".skills/translate-skill/") && !file.startsWith("skills/statechart/scripts/test/")) {
    const fm = text.match(/^---\s*\n([\s\S]*?)\n---/);
    if (!fm) {
      fail(file, "missing or malformed YAML frontmatter");
      continue;
    }
    const frontmatter = fm[1];
    const name = frontmatterValue(frontmatter, "name");
    const description = frontmatterValue(frontmatter, "description");
    if (!name) fail(file, "missing frontmatter name");
    if (!description) fail(file, "missing frontmatter description");
    if (name && /[\u3400-\u9fff]/.test(name)) {
      fail(file, "frontmatter name should remain an ASCII slug");
    }
    if (name && name.startsWith("zh-")) {
      fail(file, "frontmatter name must not carry the zh- prefix (only dsh build adds it)");
    }
    if (description && description.length > 1024) {
      fail(file, "description exceeds 1024 characters");
    }
    if (name && /[\u3400-\u9fff]/.test(name)) {
      fail(file, "frontmatter name appears translated");
    }
    if (description && !/[\u3400-\u9fff]/.test(description)) {
      fail(file, "frontmatter description should be translated to Chinese");
    }
  }
}

// Playbook title lines and principle H1 lines are behavior-critical names and stay English.
for (const file of files) {
  if (!file.endsWith(".md")) continue;
  const text = read(file);
  if (file.startsWith("skills/poteto-mode/playbooks/")) {
    const first = text.split("\n").find((line) => line.trim() !== "");
    if (!first || !/^###\s/.test(first)) {
      fail(file, "playbook should open with an ### title line");
    } else if (/[\u3400-\u9fff]/.test(first)) {
      fail(file, "playbook title line must stay in English");
    }
  }
  if (file.startsWith("skills/principle-")) {
    const h1 = text.match(/^#\s+(.+)$/m);
    if (!h1) {
      fail(file, "principle skill is missing its # heading");
    } else if (/[\u3400-\u9fff]/.test(h1[1])) {
      fail(file, "principle name heading must stay in English");
    }
  }
}

const potetoMode = files.includes("skills/poteto-mode/SKILL.md") ? read("skills/poteto-mode/SKILL.md") : null;
if (potetoMode) {
  for (const heading of ["Non-negotiables", "Principles", "Autonomy", "Subagents", "Writing the reply", "Playbooks"]) {
    if (!new RegExp(`^##\\s+${heading}\\s*$`, "m").test(potetoMode)) {
      fail("skills/poteto-mode/SKILL.md", `missing orchestration heading "## ${heading}"`);
    }
  }
}

if (files.includes("README.md")) {
  const readme = read("README.md");
  if (/vinvcn\//.test(readme)) {
    fail("README.md", "README references the stale vinvcn/ repository");
  }
  if (!/yushi-javatoai\/cursor-pstack-zh-CN/.test(readme)) {
    fail("README.md", "README does not reference yushi-javatoai/cursor-pstack-zh-CN");
  }
}

if (!fs.existsSync("LICENSE")) {
  fail("LICENSE", "original MIT license file should remain");
}
if (!fs.existsSync("LICENSE.zh-CN.md")) {
  fail("LICENSE.zh-CN.md", "missing unofficial Chinese license translation");
}
try {
  const licenseDiff = execSync("git diff -- LICENSE", { encoding: "utf8" });
  if (licenseDiff.trim()) {
    fail("LICENSE", "original LICENSE file was modified");
  }
} catch {
  // git unavailable; skip
}

process.exit(failed ? 1 : 0);

import fs from "node:fs";
import { execSync } from "node:child_process";

const files = execSync("git ls-files '*.md'", { encoding: "utf8" })
  .trim()
  .split("\n")
  .filter((file) => file && fs.existsSync(file))
  .filter((file) => file !== "LICENSE.zh-CN.md")
  .filter((file) => !file.startsWith("skills/statechart/scripts/test/"));

const allowed = [
  "pstack",
  "poteto",
  "poteto-mode",
  "poteto-help",
  "poteto-agent",
  "comment-sicko",
  "subagent",
  "subagents",
  "playbook",
  "playbooks",
  "principle",
  "principles",
  "Hillclimb",
  "hillclimb",
  "TDD",
  "PRD",
  "ADR",
  "DDD",
  "API",
  "CLI",
  "CI",
  "CD",
  "GitHub",
  "GitLab",
  "Cursor",
  "Claude",
  "Codex",
  "Copilot",
  "Gemini",
  "Husky",
  "Prettier",
  "Slack",
  "Linear",
  "Tailscale",
  "TypeScript",
  "Mermaid",
  "Lean",
  "TLA+",
  "TLC",
  "TLA",
  "Zod",
  "JSON",
  "YAML",
  "TOML",
  "TSV",
  "HTML",
  "UX",
  "UI",
  "IDE",
  "MCP",
  "DNS",
  "HTTP",
  "HTTPS",
  "URL",
  "npm",
  "npx",
  "node",
  "bash",
  "git",
  "diff",
  "commit",
  "commits",
  "branch",
  "branches",
  "rebase",
  "worktree",
  "worktrees",
  "stack",
  "stacked",
  "land",
  "landing",
  "merged",
  "merge",
  "feature",
  "Feature",
  "flag",
  "flags",
  "hooks",
  "hook",
  "lint",
  "lints",
  "mock",
  "mocks",
  "mocked",
  "mock",
  "refactor",
  "refactor",
  "refactoring",
  "red-green-refactor",
  "README",
  "LICENSE",
  "SKILL",
  "MIT",
  "benchmark",
  "checklist",
  "Benchmark",
  "Checklist",
  "verdict",
  "triage",
  "Triage",
  "babysit",
  "Babysit",
  "shipping",
  "Shipping",
  "autopilot",
  "Autopilot",
  "unslop",
  "Unslop",
  "slop",
  "unslopped",
  "control-ui",
  "control-cli",
  "control skill",
  "control adapter",
  "feature map",
  "statechart",
  "Statechart",
  "worktree",
  "harness",
  "harness",
  "transcript",
  "transcripts",
  "session",
  "sessions",
  "token",
  "tokens",
  "provider",
  "providers",
  "cursor-team-kit",
  "cursor-plugins",
  "cursor/plugins",
  "Bugbot",
  "Automations",
  "automations",
  "Projects",
  "Skills",
  "Lauren Tan",
  "Matt Pocock",
  "DeepSeek",
  "Harness",
  "dsh",
  "npm",
  "plugin",
  "marketplace",
  "checkout",
  "baseline",
  "baselines",
  "artifact",
  "artifacts",
  "budget",
  "budgets",
  "config",
  "configs",
  "default",
  "defaults",
  "prompt",
  "prompts",
  "repo",
  "repos",
  "path",
  "paths",
  "file",
  "files",
  "codebase",
  "debug",
  "release",
  "build",
  "script",
  "scripts",
  "skill",
  "skills",
  "Playbook",
  "Playbooks",
  "Principle",
  "Principles",
];

function stripCode(text) {
  return text.replace(/```[\s\S]*?```/g, "").replace(/(`+)[^`]+?\1/g, " ");
}

let suspicious = false;
for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  const text = stripCode(raw);
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    if (/^---$/.test(trimmed)) return;
    if (/^(name|description|disable-model-invocation|icon|color|paths|is_background|model):/.test(trimmed)) return;
    if (/https?:\/\//.test(trimmed)) return;
    if (/^\|?\s*:?-{3,}/.test(trimmed)) return;
    let scrubbed = trimmed;
    for (const term of allowed) {
      scrubbed = scrubbed.split(term).join("");
    }
    const englishWords = scrubbed.match(/[A-Za-z]{4,}/g) || [];
    if (englishWords.length >= 10) {
      suspicious = true;
      console.log(`${file}:${index + 1}: ${trimmed}`);
    }
  });
}

if (suspicious) {
  console.error("\nPotential English-heavy lines remain. Review manually.");
  process.exit(1);
}

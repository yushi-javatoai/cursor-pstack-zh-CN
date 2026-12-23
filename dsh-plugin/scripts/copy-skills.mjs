/**
 * Build the dsh-plugin skill tree: copy every skill from the source `skills/`
 * directory into a flat `dsh-plugin/skills/` directory, prefix each frontmatter
 * `name:`, and rewrite cross-skill references to their `zh-` prefixed form.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, cpSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { SKILL_NAMES, rewriteReferences, rewriteDshCommands } from './rewrite-references.mjs'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const PLUGIN_DIR = dirname(SCRIPT_DIR)
const REPO_ROOT = dirname(PLUGIN_DIR)

const sourceRoot = resolve(process.env.SKILLS_SRC ?? join(REPO_ROOT, 'skills'))
const outputRoot = resolve(process.env.SKILLS_OUT ?? join(PLUGIN_DIR, 'skills'))
const prefix = process.env.SKILL_PREFIX ?? 'zh-'

console.log(`sourceRoot: ${sourceRoot}`)
console.log(`outputRoot: ${outputRoot}`)

/**
 * Print a guard violation and exit with a non-zero status.
 *
 * @param {string} message - Specific description of the violated guard.
 */
function fail(message) {
  console.error(`copy-skills: ${message}`)
  process.exit(1)
}

if (outputRoot === sourceRoot) {
  fail(`outputRoot must differ from sourceRoot (both are ${sourceRoot})`)
}
if (!outputRoot.split('\\').join('/').includes('/dsh-plugin/')) {
  fail(`outputRoot must be inside a /dsh-plugin/ directory, got ${outputRoot}`)
}
if (!existsSync(sourceRoot) || !statSync(sourceRoot).isDirectory()) {
  fail(`missing source skills directory: ${sourceRoot}`)
}

/** @type {string[]} */
const owners = []
for (const entry of readdirSync(sourceRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  const skillDir = join(sourceRoot, entry.name)
  if (!existsSync(join(skillDir, 'SKILL.md'))) {
    fail(`skill directory has no SKILL.md: ${skillDir}`)
  }
  owners.push(entry.name)
}

const expected = [...SKILL_NAMES].sort()
const discovered = [...owners].sort()
if (JSON.stringify(discovered) !== JSON.stringify(expected)) {
  fail(
    `discovered skills do not match SKILL_NAMES in rewrite-references.mjs\n  missing: ${expected.filter((n) => !discovered.includes(n)).join(', ') || '(none)'}\n  extra: ${discovered.filter((n) => !expected.includes(n)).join(', ') || '(none)'}`
  )
}

rmSync(outputRoot, { recursive: true, force: true })
mkdirSync(outputRoot, { recursive: true })

for (const name of owners) {
  cpSync(join(sourceRoot, name), join(outputRoot, name), { recursive: true })
}

/**
 * Prefix the `name:` value inside the leading frontmatter block.
 *
 * @param {string} text - Markdown file contents.
 * @returns {string} Contents with the frontmatter name prefixed.
 */
function prefixFrontmatterName(text) {
  const match = text.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)/)
  if (!match) return text
  const frontmatter = match[2].replace(
    /^(name:[ \t]*)(.*)$/m,
    (_full, key, value) => `${key}${prefix}${value}`
  )
  if (frontmatter === match[2]) return text
  return match[1] + frontmatter + match[3] + text.slice(match[0].length)
}

/**
 * Yield every regular file under a directory, recursively.
 *
 * @param {string} dir - Directory to walk.
 * @returns {Generator<string>} Absolute file paths.
 */
function* walkFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) yield* walkFiles(full)
    else if (entry.isFile()) yield full
  }
}

for (const file of walkFiles(outputRoot)) {
  if (!file.endsWith('.md')) continue
  const original = readFileSync(file, 'utf8')
  let text = original
  if (file.endsWith('SKILL.md')) text = prefixFrontmatterName(text)
  const rewritten = rewriteDshCommands(rewriteReferences(text, SKILL_NAMES, prefix))
  if (rewritten !== original) writeFileSync(file, rewritten)
}

console.log(`copied ${owners.length} skills to ${outputRoot}`)

import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  rewriteReferences,
  findUnrewrittenReferences,
  rewriteDshCommands,
  findClaudeOnlyCommands
} from '../scripts/rewrite-references.mjs'

test('a) rewrites a backticked /poteto-mode invocation', () => {
  assert.match(rewriteReferences('运行 `/poteto-mode` session'), /\/zh-poteto-mode/)
})

test('b) rewrites /poteto-mode after CJK text', () => {
  assert.equal(rewriteReferences('参见/poteto-mode'), '参见/zh-poteto-mode')
})

test('c) rewrites /poteto-mode at index 0', () => {
  assert.equal(rewriteReferences('/poteto-mode'), '/zh-poteto-mode')
})

test('d) rewrites /statechart after CJK text', () => {
  assert.equal(rewriteReferences('完成 `/statechart`'), '完成 `/zh-statechart`')
})

test('e) leaves src/statechart/handler.ts unchanged', () => {
  assert.equal(rewriteReferences('src/statechart/handler.ts'), 'src/statechart/handler.ts')
})

test('f) leaves skills/poteto-mode/playbooks/bug-fix.md unchanged', () => {
  assert.equal(
    rewriteReferences('skills/poteto-mode/playbooks/bug-fix.md'),
    'skills/poteto-mode/playbooks/bug-fix.md'
  )
})

test('g) leaves /poteto-mode/<name> unchanged', () => {
  const text = '`/poteto-mode/<name>`'
  assert.equal(rewriteReferences(text), text)
  assert.ok(!rewriteReferences(text).includes('/zh-poteto-mode'))
})

test('h) leaves non-skill /clear and /compact unchanged in the skill rewriter', () => {
  assert.equal(rewriteReferences('运行 /clear 和 /compact'), '运行 /clear 和 /compact')
})

test('i) leaves URLs unchanged', () => {
  assert.equal(rewriteReferences('https://example.com/poteto-mode'), 'https://example.com/poteto-mode')
})

test('j) leaves relative markdown links unchanged', () => {
  assert.equal(
    rewriteReferences('[poteto-mode](./poteto-mode/SKILL.md)'),
    '[poteto-mode](./poteto-mode/SKILL.md)'
  )
})

test('k) findUnrewrittenReferences distinguishes prefixed and unprefixed', () => {
  assert.deepEqual(findUnrewrittenReferences('运行 `/zh-tdd` 吧'), [])
  assert.deepEqual(findUnrewrittenReferences('运行 `/tdd` 吧'), ['/tdd'])
})

test('l) rewrites /clear to the dsh new-session action', () => {
  assert.equal(rewriteDshCommands('运行 /clear 和 /compact'), '运行 新建会话 和 /compact')
})

test('m) rewrites every /clear occurrence', () => {
  assert.equal(rewriteDshCommands('先 /clear，再 /clear。'), '先 新建会话，再 新建会话。')
})

test('n) rewrites /clear at index 0 and after CJK text', () => {
  assert.equal(rewriteDshCommands('/clear'), '新建会话')
  assert.equal(rewriteDshCommands('参见/clear'), '参见新建会话')
})

test('o) leaves URLs and paths containing clear unchanged', () => {
  assert.equal(rewriteDshCommands('https://example.com/clear'), 'https://example.com/clear')
  assert.equal(rewriteDshCommands('src/clear/handler.ts'), 'src/clear/handler.ts')
  assert.equal(rewriteDshCommands('/clearwater'), '/clearwater')
  assert.equal(rewriteDshCommands('/clear-foo'), '/clear-foo')
})

test('p) findClaudeOnlyCommands reports /clear occurrences only', () => {
  assert.deepEqual(findClaudeOnlyCommands('运行 `/clear` 吧'), ['/clear'])
  assert.deepEqual(findClaudeOnlyCommands('https://example.com/clear'), [])
  assert.deepEqual(findClaudeOnlyCommands('运行 `/zh-clear` 吧'), [])
})

test('extra) rewrites multiple invocations in one string', () => {
  assert.equal(
    rewriteReferences('使用 /poteto-mode 与 /setup-pstack'),
    '使用 /zh-poteto-mode 与 /zh-setup-pstack'
  )
})

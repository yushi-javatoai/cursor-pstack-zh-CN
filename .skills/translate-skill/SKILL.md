---
name: translate-skill
description: 将 cursor/plugins 的 pstack 内容翻译、刷新或复核到简体中文本地化仓库 yushi-javatoai/cursor-pstack-zh-CN 时使用这个项目级 skill。适用于 skill files、playbooks、agents、README content、docs guide、automations，以及其他需要保留行为关键 identifiers 的上游用户可见内容。
---

# 翻译 skill

使用这个 skill 把上游 `cursor/plugins` 仓库中 `pstack/` 目录的内容翻译成简体中文，用于 `yushi-javatoai/cursor-pstack-zh-CN`。

这个 skill 用于**内容本地化**，不是 Git 同步。

## 操作原则

把用户可见的英文说明性文字翻译成自然的简体中文，同时原样保留所有行为关键内容。

目标仓库是一个独立的简体中文本地化版本。它应接收翻译后的内容，而不是上游的仓库元数据。

## 翻译哪些内容

翻译自然语言文本，包括：

```text
README 说明
skill instructions（SKILL.md 正文）
playbook 正文（playbooks/*.md，标题行除外）
principle 正文（principle-*/SKILL.md 正文，H1 除外）
skill descriptions
用户可见的 frontmatter prompts（如 description）
agent 定义（agents/*.md）
面向 agent 的指引（worker.md、references/*.md 等）
面向维护者的指引
docs guide 与 harness 适配文档（docs/**/*.md）
automations 文档与模板（automations/benny/**/*.md）
以说明性文字写成的示例
Markdown 标题（headings，下列例外除外）
```

不翻译、原样保留的文件：

```text
skills/statechart/scripts/**（含 test/corpus/**/report.md 等测试夹具与期望输出）
skills/poteto-mode/scripts/**
skills/show-me-your-work/scripts/**
所有代码、测试与数据文件（.ts/.mjs/.tla/.lean/.cfg/.mmd/.dot/.json/.yaml/.sh/.tsv 等）
automations/benny/templates/configuration.example.yaml（配置键与取值）
assets/**、docs/guide/images/** 等二进制资源
LICENSE（上游 MIT 原文）
```

### Markdown 标题的翻译规则

标题是说明性文字，翻译成简体中文；标题层级与 Markdown 结构保持不变。标题内嵌的 inline code、identifiers 原样保留。

- skill 文件的 `#` H1 按页面语境意译（如 `# Architect` 译「# 架构设计」，`# Swarm` 译「# Swarm」时保留专名亦可，全仓库保持一致即可）。
- 例外（作为名称保留英文，不译）：
  - **playbook 标题行**：`skills/poteto-mode/playbooks/*.md` 的 `### <Playbook name>` 行保留英文原标题（如 `### Bug fix`、`### Opening a PR`），因为 `poteto-mode` 通过标题推导 `playbooks/<title>.md` 路径。
  - **principle 名称**：`skills/principle-*/SKILL.md` 的 `# <Principle Name>` 行保留英文原标题（如 `# Laziness Protocol`），因为它们是用户可以直接输入的中途纠偏指令，并与 `principle-<title>` skill 名一一对应。
  - **被其他文件按名称引用的编排性章节标题**：`poteto-mode/SKILL.md` 的 `## Non-negotiables`、`## Principles`、`## Autonomy`、`## Subagents`、`## Writing the reply`、`## Playbooks` 保留英文（playbook 与其他 skill 以「per the Subagents section」「the Principles section」「(Non-negotiables)」等方式引用）。`Phase A`/`Phase B` 等阶段标题保留 `Phase <letter>:` 前缀，冒号后的名称意译。`show-me-your-work` 的输出章节名 `Attention`、PR 正文章节名等固定协议名保留英文。
  - 产品名、工具名、skill 名（如 `poteto-mode`、`cursor-team-kit`、`Bugbot`）。
- 其余标题按页面语境意译；同一份文档内的结构标题保持统一（如 `## Start` 译「## 开始」、`## Rules` 译「## 规则」、`**Reply:**` 译「**回复：**」）；正文引用被翻译的章节时，用与译文标题一致的称呼（如「按『规则』一节」）。
- 修改标题时，同步更新同一文件内指向该标题的 anchor links（GitHub 会按标题文本生成 slug，中文标题生成中文 anchor）。

## 原样保留哪些内容

不要翻译或改写：

```text
目录名
skill 名称
playbook 名称与标题
principle 名称
slash commands（/poteto-mode、/setup-pstack、/clear、/loop 等）
CLI 命令
代码块（含代码块内注释与输出）
inline code
文件路径
package 名
tool identifiers
API identifiers
环境变量名
frontmatter keys
JSON/YAML/TOML keys
Markdown 链接 URL
行为关键 labels
模型 slug 与 effort 等级（claude-opus-5-5-xhigh-fast、xhigh 等）
pstack-models 规则中的 role 名称（如 `swarm workers`、`judgment and prose`、`bug-fix`）
固定输出协议字符串与判定值（见下）
```

保持 Markdown 结构、标题层级、列表嵌套、表格、链接目标、相对路径和 code fences 不变。

### 行为关键的字面字符串

以下类别的字面文本即使看起来像散文也必须保持英文原样，不要译成中文：

- PR 正文标题：`## Why`、`## What changed`、`## Scope`、`## Tradeoffs`、`## Blast Radius`、`## Verification`；PR 标题格式 `type(scope): subject`。
- 状态与判定值：`PASS`、`ISSUES`、`BLOCKED`、`INCONCLUSIVE`、`tests green`、`reverted`、`open`、`pixel-diff 0`、`MUST KILL`、`SKIP`。
- 固定输出句式：`Skipped in Claude Code: <step>. <reason>.`、`Read <path>/worker.md before anything else.`、`Yes... Ha ha ha... Yes!`、decision log 的 phase 值 `start`。
- benny 的标记与枚举：`[benny:bug]`、`[benny:performance]`、verdict/triage 的固定取值、routing 文件名。
- 模板占位符（`<path>`、`<name>`、`<step>`、`{owner}` 等）与示例里的字面输入/输出。

拿不准时按 Fail-closed 规则原样保留并打复核标记。

## 仓库路径本地化

翻译用户可见的安装示例时，把上游仓库路径：

```text
cursor/plugins（pstack 目录）
```

替换为本地化仓库路径：

```text
yushi-javatoai/cursor-pstack-zh-CN
```

本地化安装命令示例：

```text
/plugin marketplace add yushi-javatoai/cursor-pstack-zh-CN
/plugin install pstack@pstack-zh
dsh plugin --profile web add @yushi-javatoai/dsh-pstack-zh
```

只有当命令或说明性文字是在告诉用户如何安装或使用本地化仓库时，才做这个替换。指向上游文件内容的历史说明、署名与 issue 链接保持原样。

不要移除对上游项目与作者（Lauren Tan / poteto）的署名。

## Frontmatter 规则

原样保留 frontmatter keys。

按含义而不仅是字段名，对每个 frontmatter 值分类：

- 保持 `name` 值不变（ASCII slug，不加 `zh-` 前缀；`zh-` 前缀只由 `dsh-plugin` 构建期生成）。
- 把用户可见或面向 agent 的自然语言文本翻译成简体中文，主要是 `description` 的值。
- 保持 identifiers、命令、路径、package 名、URL、工具名、布尔值、数字和其他有类型的配置值不变：`disable-model-invocation: true`、`icon: crown`、`color: yellow`、`paths: ["**/*.ts", "**/*.tsx"]`、`is_background: true`、`model: claude-opus-5-5-xhigh-fast`。
- 在可翻译的值内部，原样保留内嵌的 slash commands、inline code、占位符、路径、URL、package 名、工具名和其他行为关键片段。
- 保留原有的引号风格（上游 60 个 skill 中 52 个的 `description` 用双引号包裹）。若译文自身含双引号，改用中文引号「」或转义，避免 YAML 解析失败；`description` 里的英文单引号触发词（如 `'architect this'`）保留原文。
- `description: >-` 折叠块标量（如 `make-bot-ui`）保持 `>-` 与合法缩进；可折行书写。
- 对有歧义的值打复核标记，不要猜测。

示例：

```yaml
---
name: architect
description: "在写代码前先勾画类型、签名与模块结构，并在实现过程中持续把关。用于 /architect、'architect this'、'design this'，或任何直接跳到代码会锁死错误形状的非平凡工作。"
disable-model-invocation: true
---
```

## 翻译风格

使用满足以下要求的简体中文：

```text
自然
对开发者友好
简洁
准确
与本仓库现有语气一致
```

如果某个常见工程术语在开发者中是标准说法，或者翻译它会降低清晰度，就把它保留为英文。

同时遵循以下表达约定：

- 以第一次接触这套流程的中文开发者能否直接理解并采取下一步行动为标准。
- 普通叙述使用完整、自然的中文，不逐字搬运英文句法。保留英文术语时，也要保证整句通顺。
- 专用概念首次出现时可以附上英文，后文沿用术语表中的中文称呼，避免同一概念出现多种叫法。
- 面向用户的提问、任务标题、正文和状态汇报要说明实际行动与结果，不使用仅因逐字直译产生的行话。
- 口语化不得删去状态、条件、责任或操作约束。原文的 MUST / NEVER / ONLY / unless 等强度与条件必须保留。
- 行文不使用破折号（中文破折号与英文 em-dash 都不要用）：改用逗号、冒号、分号、括号或拆句。原文中的 em-dash 也不要在译文中重新引入。
- 上游 pstack 语气直接、短促、命令式（大量短句与祈使句）。译文保持这种直接与紧凑，不扩写成官腔；也不用「请」来软化约束。
- 专有名词与固定叫法按 `TRANSLATION-GLOSSARY.md` 执行：`skill`、`playbook`、`principle` 名称、`subagent`、`triage`、`hillclimb`、`stack` 等保留英文。

## 术语参考

查阅仓库根目录的 `TRANSLATION-GLOSSARY.md`。

对已决定的术语，严格使用记录的译法。

## 术语决定与落地流程

术语的请求与认领流程见 `CONTRIBUTING.md`；译法以 `TRANSLATION-GLOSSARY.md` 为唯一权威。一次完整的落地流程：

1. 批准：维护者把术语登入术语表的「已决定的翻译」区并填「决定于」，请求行保留在请求区。
2. 落地：开分支，按已决定的译法替换仓库中的字面出现位置（大小写不敏感匹配），只改与该术语相关的出现位置；`dsh-plugin/skills/` 是构建产物（gitignored，由 `dsh-plugin/scripts/copy-skills.mjs` 从 `skills/` 生成），不要手改，源头修复后随插件构建自动同步。
3. 更新术语表：把请求行状态改为 `applied`（该状态在应用 PR 合并后生效），保留来源引用与历史行。
4. 提交 PR：按 `CONTRIBUTING.md` 的 PR 检查清单执行（先 `git add` 再运行脚本）；PR 描述链接术语表条目与相关 issue，除非明确要关闭该 issue，不要使用会自动关闭它的关键字。

## 单文件工作流

翻译单个文件时：

1. 确认文件路径和文件类型。
2. 把文件归类为可翻译的自然语言文本、混合内容、config/metadata 或不可翻译。
3. 翻译前先保护行为关键片段。
4. 只翻译自然语言文本。
5. 原样恢复被保护的片段。
6. 检查命令、代码块、路径、URL、identifiers、playbook 名称、principle 名称和 frontmatter keys 保持不变。
7. 检查本地化后的安装命令使用 `yushi-javatoai/cursor-pstack-zh-CN`。
8. 返回翻译后的文件内容或 patch，并附上所有复核标记。

## 仓库刷新工作流

从上游刷新时：

1. 把上游 `cursor/plugins` 的 `pstack/` 目录当作内容来源，而不是 Git 历史。
2. 找出新增、变更和移除的内容文件。
3. 翻译新增和变更的、含说明性文字的文件。
4. 仅当不可翻译的支持文件属于刷新范围时，才复制或保留。
5. 保持本地化仓库的 README 定位和安装路径不变。
6. 按“验证步骤”完成同步后的结构、完整性、索引和行为关键内容检查。
7. 在 `SYNC.md` 的同步记录中追加一条简短条目。
8. 把有歧义的文件、被移除的文件或有风险的转换打上复核标记，交维护者审查。
9. 总结已翻译文件、复制或保留文件、移除文件、跳过文件、验证结果和复核标记。

## 验证步骤

每次上游内容刷新后，必须完成并记录以下检查：

1. 运行 `node scripts/check-translation.mjs`，确认 Markdown 结构、frontmatter、README install path 和 license invariant 没被破坏。
2. 运行 `node scripts/verify-structure.mjs <upstream-pstack-dir>`（有上游副本时），逐文件对比代码块、inline code、链接目标、标题层级、表格行数和 frontmatter `name` 是否与上游一致。
3. 对比上游 `pstack/` 的 in-scope 文件清单，确认没有缺失上游文件，也没有保留已经从上游移除且不属于本地策略的 stale files。
4. 检查行为关键内容：frontmatter keys 和 `name` 值不变，`disable-model-invocation`、`icon`、`color`、`paths` 等值不变，fenced code blocks 平衡且内容一致，路径、命令、URL、identifier 不被误改。
5. 检查 playbook 标题、principle 名称、skill 名与模型 slug 没有被翻译。
6. 运行 `git diff --check` 和 `git diff --cached --check`，确认没有 whitespace 或 patch hygiene 问题。
7. 检查 `SYNC.md` 指向最新上游 revision，并包含本地同步 commit；不能留下“待定”占位。
8. 扫描 stale install path 和旧路径，例如仍指向上游 repo 的安装命令。
9. 运行 `node scripts/audit-english.mjs` 作为人工复核队列。该脚本在本仓库会包含大量合理的英文术语、命令、示例和 identifiers，因此只作为 review flag，不作为硬性失败门槛。

验证结果应同步写入顶层 `README.md`，使用简短 checklist，不要把完整命令输出粘进去。

## SYNC.md 同步记录

每次上游刷新都应在顶层 `SYNC.md` 的同步记录中新增一条简短条目。

条目应包含：

- 刷新日期，使用 `YYYY-MM-DD` 格式
- 上游来源 revision，通常写作 `cursor/plugins@pstack@<short-sha>`
- 本地同步 commit（如果已存在）；否则先写一句简短的待定说明，commit 后再替换
- 一句话描述本次可见的内容变更

保持记录简短。

示例：

```text
- 2026-12-23：初始导入 `cursor/plugins` 的 `pstack/`（`pstack@aa9d1df`，版本 0.15.51），完成全部简体中文翻译，本地 commit `xxxxxxx`。
```

## 复核输出格式

复核一次翻译刷新时，提供：

```text
改动文件：
- ...

已翻译文件：
- ...

复制或保留文件：
- ...

移除或过时文件：
- ...

复核标记：
- ...

SYNC.md 同步记录：
- ...

验证结果:
- ...

不变量检查：
- 安装命令指向 yushi-javatoai/cursor-pstack-zh-CN
- 代码块保持原样
- frontmatter keys 保持原样
- 路径和 identifiers 保持原样
- Markdown 结构保持原样
```

## Fail-closed 规则

拿不准一段文本是否行为关键时，先原样保留并打上复核标记。

不要悄悄改写任何可能影响安装、skill 发现、命令执行、文件引用、API 调用、工具使用或 agent 行为的内容。

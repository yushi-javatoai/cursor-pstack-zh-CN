<p align="center">
  <img src="./assets/logo.png" alt="pstack Logo：poteto 的卡通头像" width="132" />
</p>

<h1 align="center">pstack（简体中文版）</h1>

<p align="center">
  <strong>想走得快，先往深处走。</strong><br />
  <a href="https://x.com/poteto">Lauren Tan（poteto）</a> 的 agent 工程工作流
  <a href="https://github.com/cursor/plugins/tree/main/pstack">pstack</a>（位于 <a href="https://github.com/cursor/plugins">cursor/plugins</a>）的第三方简体中文本地化，非官方仓库。
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/yushi-javatoai/cursor-pstack-zh-CN?style=flat-square" alt="License: MIT" /></a>
  <a href="https://github.com/cursor/plugins/tree/main/pstack"><img src="https://img.shields.io/badge/upstream-pstack%20v0.15.51-2f81f7?style=flat-square" alt="Upstream: cursor/plugins pstack v0.15.51" /></a>
  <a href="./SYNC.md"><img src="https://img.shields.io/badge/auto%20sync-daily%2008%3A00%20UTC%2B8-2ea44f?style=flat-square" alt="Auto sync: daily 08:00 UTC+8" /></a>
  <img src="https://img.shields.io/badge/lang-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-e67e22?style=flat-square" alt="简体中文" />
  <a href="./dsh-plugin/README.md"><img src="https://img.shields.io/badge/dsh-@yushi--javatoai%2Fdsh--pstack--zh-8957e5?style=flat-square" alt="dsh plugin: @yushi-javatoai/dsh-pstack-zh" /></a>
  <a href="https://github.com/yushi-javatoai/cursor-pstack-zh-CN/stargazers"><img src="https://img.shields.io/github/stars/yushi-javatoai/cursor-pstack-zh-CN?style=flat-square&color=FAC94A" alt="GitHub Stars" /></a>
</p>

<p align="center">
  <img src="./docs/guide/images/router.jpg" alt="上游指南插画：一名调度员扳动 /poteto-mode 拉杆，把轨道手摇车上的机器人引向亮着灯的闸口，上方是 /poteto-mode 发车板，写着 BUG FIX、FEATURE 和 INVESTIGATION。" width="860" /><br />
  <sub>上游指南原图：扳动 <code>/poteto-mode</code> 拉杆的调度员，是贯穿 pstack 插画的主角（也是本仓库 Logo 里的同一角色）。</sub>
</p>

本仓库是 **poteto（Lauren Tan）的 pstack** 的简体中文本地化：这些是她在 Cursor 每天用来交付高质量代码的同一套 skill，帮你写得更少、质量更高。全部说明已中译，skill 名、playbook 名、principle 名、命令与代码保持原样。

本仓库**每天 08:00（Asia/Shanghai）自动检查并同步上游**（见 [SYNC.md](./SYNC.md)），并额外支持 DeepSeek Harness（dsh）插件安装，安装后以 `/zh-<name>` 调用任意 skill（上游没有的能力，详见 [`dsh-plugin/README.md`](./dsh-plugin/README.md)）。

## 一眼看懂 pstack

| 看点 | 说明 |
| --- | --- |
| **1 个入口，22 个 playbook** | 用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md) 开头，它把任务匹配到一个 playbook（Bug fix、Feature、Refactoring、Perf issue、Hillclimb、Shipping、Autopilot 等），把步骤复制进 todo 列表，并按步骤路由到其他 skill。 |
| **60 个 skill** | 理解（`/how`、`/why`、`/teach`、`/recall`）、设计（`/architect`、`/arena`、`/swarm`、`/interrogate`）、构建（`/tdd`、`/unslop`、`/no-comments`）、验证（`/create-verification-skill`、`/statechart`、`/benchmark-checklist`）等。 |
| **24 条原则** | `Laziness Protocol`、`Prove It Works`、`Subtract Before You Add`、`Test Behavior, Not Implementation` 等，每条一个 skill；任务中途报出名称就能纠偏。 |
| **多模型并行与对抗评审** | `/arena`、`/swarm`、`/interrogate` 把同一任务派给不同模型（默认面板 Fable 5.2 / Opus 5.5 / Gemini 4 Neon）的 subagent 竞速或互相攻破，只保留被证据证实的结论。 |
| **只认真实证据** | 验证 skill 像用户一样驱动真实应用并留证（`verify: pass`、`evidence: captured`）；形式化验证用 TLA+ / Lean 4；每个测出的数字都要解释得出。 |
| **为你省着写** | 目标不是最大化代码行数，而是写得更少、质量更高：`Laziness Protocol`、Comment Sicko 删注释、`/unslop` 去掉 AI 味。 |
| **简体中文** | 117 个说明性 Markdown 文件全部中译；行为关键内容（skill / playbook / principle 名称、命令、代码块、协议字符串、代码与测试夹具）与上游保持一致。 |
| **每日自动同步上游** | Qoder 自动化任务每天 08:00（Asia/Shanghai）检查 `cursor/plugins` 的 `pstack/`，有新提交就自动翻译、校验并推送到 `main`，记录在 [SYNC.md](./SYNC.md)。 |

> 觉得不错？先点个 Star 收藏，再慢慢往下读；上游有新提交时这里会自动翻译并同步，随时回来核对 ↓

<p align="left">
  <a href="https://github.com/yushi-javatoai/cursor-pstack-zh-CN/stargazers" target="_blank">
    <img src="./assets/star-cta-support.png" alt="觉得有帮助的话，顺手点个 Star 支持一下" width="1100" />
  </a>
</p>

## 这是 poteto 的 pstack

> 我是 [poteto](https://x.com/poteto)。我不是总裁也不是 CEO，但我在 Meta、Netflix 和 Cursor 处理过数百万行代码。我还在 React 核心团队，参与构建和维护 React Compiler。
>
> 想走得快，先往深处走。

- **作者**：Lauren Tan（[@poteto](https://x.com/poteto)），React 核心团队成员，参与构建和维护 React Compiler
- **上游**：[`cursor/plugins`](https://github.com/cursor/plugins) 的 [`pstack/`](https://github.com/cursor/plugins/tree/main/pstack)（MIT，© 2026 Lauren Tan）
- **本仓库**：非官方简体中文本地化，由 [yushi-javatoai](https://github.com/yushi-javatoai) 维护；只翻译说明文字，不改变 pstack 的设计、行为与署名

## 30 秒安装

**Claude Code**（本仓库的简体中文版）：

```bash
/plugin marketplace add yushi-javatoai/cursor-pstack-zh-CN
/plugin install pstack@pstack-zh
```

**DeepSeek Harness（dsh）**（上游没有的安装路线）：

```sh
dsh plugin --profile web add @yushi-javatoai/dsh-pstack-zh
```

安装后以 `/zh-<name>` 调用任意 skill，例如 `/zh-poteto-mode`、`/zh-tdd`。详见 [`dsh-plugin/README.md`](./dsh-plugin/README.md)。

**其他 agent**（手动更新）：

```bash
npx skills@latest add yushi-javatoai/cursor-pstack-zh-CN
```

安装完成后，先运行 [`/setup-pstack`](./skills/setup-pstack/SKILL.md) 选择模型与推理预算，再用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md) 开始工作。

> Cursor 内置市场里的 `/add-plugin pstack` 安装的是上游英文原版。中文版请走上面的 Claude Code marketplace、dsh 或 skills.sh 安装路线。在 Claude Code 里，插件命令带 `pstack:` 前缀，例如 `/poteto-mode` 写作 `/pstack:poteto-mode`，其余名称映射见 [Claude Code 适配文档](./docs/harness/claude-code.md)。

## 插画里的 pstack

pstack 指南里的插画（原图来自上游 [`docs/guide/images/`](https://github.com/cursor/plugins/tree/main/pstack/docs/guide/images)）把工作流画成了工厂里的日常，每张对应指南的一章：

| | |
| :---: | :---: |
| <img src="./docs/guide/images/understanding.jpg" alt="一名侦探拿着放大镜研究机器蓝图，机器人们跑去取案卷；她身后的证据板把 /how 和 /why 下的线索连在一起。" width="420" /><br />**先理解再动手**：`/how`、`/why`、`/teach`、`/recall`<br />[指南第 3 章：理解代码](./docs/guide/03-understand.md) | <img src="./docs/guide/images/design.jpg" alt="三个机器人各自在桌前绘制相互竞争的桥梁模型，上方分别是 /architect、/arena 和 /interrogate 面板，一个拿着写字板的评审机器人抱着怀疑的态度检查。" width="420" /><br />**设计多方案竞争**：`/architect`、`/arena`、`/swarm`、`/interrogate`<br />[指南第 4 章：设计改动](./docs/guide/04-design.md) |
| <img src="./docs/guide/images/verification.jpg" alt="一架原型飞机飞过真实的测试航线，她用秒表计时，机器人负责拍摄并按清单核对整趟运行；终端显示 verify: pass, evidence: captured。" width="420" /><br />**只认真实证据**：验证 skill、形式化验证、`/benchmark-checklist`<br />[指南第 6 章：验证并交付](./docs/guide/06-verify-and-ship.md) | <img src="./docs/guide/images/overnight.jpg" alt="她在门口挥手道晚安，机器人让工厂继续运转，其中一个在 BUILD LOOP ACTIVE 标牌下更新墙上的 DECISION LOG 看板。" width="420" /><br />**你睡觉它跑活**：`/loop`、决策日志、autopilot 与 automations<br />[指南第 7 章：在你睡觉时跑活](./docs/guide/07-overnight.md) |

<p align="center">
  <img src="./docs/guide/images/recipes.jpg" alt="她品尝一道做好的菜，机器人们正照着一本食谱盒做饭，吧台上方钉着写有 /how、/tdd 和 /loop 的卡片。" width="420" /><br />
  <sub><strong>照抄 prompt 与避坑</strong>：<code>/how</code>、<code>/tdd</code>、<code>/loop</code>，见 <a href="./docs/guide/10-recipes-and-pitfalls.md">指南第 10 章</a></sub>
</p>

更多章节见 [pstack 指南](./docs/guide/README.md)（共 10 章，已全部中译）。

## 关于这个中文版

文档和 skill 说明已翻译；目录名、skill 名、playbook 名称与标题、principle 名称、命令、代码块、路径和工具标识保持不变，以免破坏安装和运行行为。

中文版本不只是为了阅读方便。对中文母语用户来说，中文说明能减少概念转换成本；对以中文为主要交互语言或中文语料优化的模型来说，中文 prompt 和 skill instructions 也更容易贴合中文上下文，减少中英混杂带来的歧义。

本仓库按内容刷新方式同步上游，不同步上游 Git 历史或仓库管理状态。翻译规则见 [`.skills/translate-skill/SKILL.md`](./.skills/translate-skill/SKILL.md)。

上游更新由一个 Qoder 自动化任务每天 08:00（Asia/Shanghai）检查：上游 `pstack/` 有新提交时，自动翻译变更、运行校验并提交到 `main`，同步记录写在 [SYNC.md](./SYNC.md)。

翻译策略是 **skill-guided content localization**：把上游 `cursor/plugins` 的 `pstack/` 当作英文内容来源，只翻译自然语言说明，保留目录名、skill name、playbook 名称、principle 名称、frontmatter key、命令、代码块、路径、URL、package/tool/API identifiers、模型 slug 和行为关键 labels。中文以自然、准确、一致、可执行为标准，不逐字直译，也不为了口语化而省略工作流约束。用户可见的安装路径统一保持为 `yushi-javatoai/cursor-pstack-zh-CN`。

遇到生硬直译、中英混杂或难懂的 AI 输出，欢迎直接开 issue 给出原文和使用场景，不需要先提出完整译法。想请求翻译术语或认领翻译 PR，先读[贡献指南](./CONTRIBUTING.md)；已请求与已决定的译法记录在[翻译术语表](./TRANSLATION-GLOSSARY.md)。

## 贡献软件工程 Skills

欢迎分享经过真实工程实践检验的 Skills。无论是新的软件工程 Skill，还是对现有 Skill 的修复与改进，都可以通过 Pull Request 提交。

推荐流程为：先通过 Discussion 或 Issue 明确问题，再提交本仓库 PR；评审合并后继续在真实使用中验证，有上游分享价值时再评估贡献渠道。

Discussion 和 Issue 不构成预先批准；本仓库合并不构成上游收录承诺。

提交要求、验证命令和上游边界详见[贡献指南](./CONTRIBUTING.md)与[收录范围](./SCOPE.md)。

## 本仓库新增 Skills

这些 Skills 由本仓库独立新增，不代表已经收录到上游 [`cursor/plugins`](https://github.com/cursor/plugins) 的 `pstack`。

| Skill | 来源 | 简介 |
| --- | --- | --- |
| 暂无条目 |  | 新 Skill 通过评审并合入后，将在这里列出。 |

## 原版 README 翻译

我是 [poteto](https://x.com/poteto)。我不是总裁也不是 CEO，但我在 Meta、Netflix 和 Cursor 处理过数百万行代码。我还在 React 核心团队，参与构建和维护 React Compiler。

越来越多人觉得 AI 写出的垃圾代码太多。我同意。我不想带领一支二十人的垃圾制造团队去交付。没有质量的吞吐量不是我想追求的目标。想走得快，先往深处走。

**pstack 就是我的答案。** 这些是我在 Cursor 每天用来交付高质量代码的同一套 skill。它把 Cursor 变成一支真正的工程团队。目标不是最大化代码行数，恰恰相反：pstack 帮你写得更少，但质量更高。

**pstack 给你无所畏惧的并行能力。** 当你能让一个 agent 深入下去，并相信它会写出可验证的好代码，你就能放心地真正并行。用 `poteto-mode` 启动多个 agent，相信它们会把严谨的工程原则应用到工作中。

**Cursor 让你兼得所有长处。** 每个前沿模型都有长处和短板。pstack 可以和任何模型搭配。事实上，我的很多 skill 使用多模型工作流，发挥每个模型独特的优势。

fork 它，改进它，让它变成你的。欢迎 PR！

### 安装

在 Cursor 里（安装的是上游英文原版）：

```bash
/add-plugin pstack
```

在 Claude Code 里（安装本仓库的简体中文版）：

```bash
/plugin marketplace add yushi-javatoai/cursor-pstack-zh-CN
/plugin install pstack@pstack-zh
```

Claude Code 对第三方 marketplace 默认关闭自动更新，所以 pstack 会停留在你安装时的版本。要开启自动更新，运行 `/plugin`，打开 **marketplaces** 标签页，选择 `pstack-zh`，再选择 **enable auto-update**。手动更新一次，运行 `claude plugin update pstack@pstack-zh`。

Claude Code 会给插件命令和 agent 加前缀，所以在 Claude Code 里 `/poteto-mode` 是 `/pstack:poteto-mode`。[Claude Code 适配文档](./docs/harness/claude-code.md) 映射了其余所有 Cursor 名称。在 Claude Code 里，`/pstack:setup-pstack` 会把你的模型选择写入 `~/.claude/rules/pstack-models.md`；需要 Cursor 专有功能的步骤，例如 Bugbot 或 automations，会被跳过，并附一行说明。

Claude Code 直接安装本仓库的本地化副本，包含 skill、指南和这份 README。本仓库没有额外的生成步骤，修改内容后提交即可。

### 快速开始

两步：

1. 运行 [`/setup-pstack`](./skills/setup-pstack/SKILL.md)，选一个推理预算，再挑选你想用的模型。
2. 每当你要做需要严谨性的工作，就用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)。

第一次来？[pstack 指南](./docs/guide/README.md) 会带你完成第一个真实任务，从配置、提问到验证和过夜运行。卡住了，或拿不准该用哪个 skill？问 [`/poteto-help`](./skills/poteto-help/SKILL.md)。

就这样。其余 skill 都是按需使用的，mode skill 会在需要时替你调用。开箱即用时，代码类 delegate（feature、refactoring、bug fix、perf、hillclimb）、散文和判断交给 xhigh 推理等级的 Opus 5.5，且任何角色都不超过 xhigh。评审面板之外，Fable 5.2 只在你点名它、或同一份任务简报连续两轮 Opus 5.5 失败之后才运行。默认面板是 Fable 5.2 / Opus 5.5 / Gemini 4 Neon。[`/setup-pstack`](./skills/setup-pstack/SKILL.md) 可以改掉其中任何一项。

### 用法

在任务开始时使用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)。它读取你的请求，从一组 playbook 中挑选，并让其他 skill 在步骤需要时运行。

在输入任务前，先从 `/` 菜单里选 `/poteto-mode`，这样 Cursor 会把 skill 附加到消息上。

#### 直接用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)

这个 skill 是主快捷方式。每当我需要 agent 做严谨的工程工作时就用它。它自带 22 个 playbook：

```text
/poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro
first, then fix and verify.
```

```text
/poteto-mode i'm going to bed. land the stack even if ci flakes. i want everything merged by
morning.
```

<details>
<summary>22 个 playbook</summary>

| playbook | 适用场景 |
|---|---|
| [investigation](./skills/poteto-mode/playbooks/investigation.md) | 只读提问。x 是怎么工作的，y 为什么这样设计，我们确定吗。 |
| [bug fix](./skills/poteto-mode/playbooks/bug-fix.md) | 复现缺陷、定位根因，并用运行时证据修复。 |
| [perf](./skills/poteto-mode/playbooks/perf-issue.md) | 追踪测得的变慢，并对照 baseline 改进。 |
| [hillclimb](./skills/poteto-mode/playbooks/hillclimb.md) | 围绕一个指标持续、科学地改进直到目标：循环提出假设、对比前后测量，每个被接受的收益一个 commit。 |
| [runtime forensics](./skills/poteto-mode/playbooks/runtime-forensics.md) | 通过埋点诊断线上症状（泄漏、空转 CPU、glitch）。 |
| [trace forensics](./skills/poteto-mode/playbooks/trace-forensics.md) | 诊断采集到的性能分析产物（cpuprofile、trace、spindump、heap snapshot）。 |
| [feature](./skills/poteto-mode/playbooks/feature.md) | 新增或改变行为，从具名的数据形状出发构建。 |
| [refactoring](./skills/poteto-mode/playbooks/refactoring.md) | 保持行为的结构或形状改动。 |
| [prototype](./skills/poteto-mode/playbooks/prototype.md) | 便宜的丢弃式草图，用来敲定设计或行为决策，或通过观察裁决经验性分叉。 |
| [visual parity](./skills/poteto-mode/playbooks/visual-parity.md) | 两套实现之间像素级一致的 UI 等价。 |
| [authoring a skill](./skills/poteto-mode/playbooks/authoring-a-skill.md) | 编写或编辑 SKILL.md。 |
| [eval](./skills/poteto-mode/playbooks/eval.md) | 盲评：测试一个 skill 或 prompt 改动如何影响 agent 行为。 |
| [babysit](./skills/poteto-mode/playbooks/babysit.md) | 把 PR 或 stack 推进到可合并：冲突、评审 thread、CI。 |
| [shipping](./skills/poteto-mode/playbooks/shipping.md) | 独立验证一条全绿的 stack，然后自底向上把连续通过的区间合入，默认走 GitHub，可用时走 origin。 |
| [autonomous run](./skills/poteto-mode/playbooks/autonomous-run.md) | 不停顿地把长任务推进到完成。 |
| [autopilot-full](./skills/poteto-mode/playbooks/autopilot-full.md) | 让独立的 PR 各自有主，一路跑到合并。一个 swarm 验证每个代码就绪的 head，此后对补丁的每次改动都要重新检查。 |
| [autopilot-stack](./skills/poteto-mode/playbooks/autopilot-stack.md) | 不带合并的 autopilot-full。构建并验证 PR 供操作者评审和合入；只在它所基于的 PR 上叠放新 PR。 |
| [session pickup](./skills/poteto-mode/playbooks/session-pickup.md) | 恢复或接手先前 agent 正在进行的工作。 |
| [pause safely](./skills/poteto-mode/playbooks/pause-safely.md) | 干净地挂起进行中的工作，以便之后恢复。 |
| [multi-phase plan](./skills/poteto-mode/playbooks/multi-phase-plan.md) | 横跨多个阶段或多个 stack PR 的工作。 |
| [worktree cleanup](./skills/poteto-mode/playbooks/worktree-cleanup.md) | 清理已合并或废弃的 worktree 以及过期的 iOS 模拟器以回收磁盘，带安全检查。 |
| [opening a pr](./skills/poteto-mode/playbooks/opening-a-pr.md) | 用有序的小 commit 开一个就绪的 PR，标题采用 conventional commits 风格，正文是简报风格。每个其他 playbook 结束时都会调用它。 |

</details>

调用时它会：

1. 把你的任务匹配到一个 [playbook](./skills/poteto-mode/playbooks/)，并打开 todo 列表，前几项原样复制该 playbook 的步骤。
2. 在步骤触发时路由到其他 skill。
3. 写出按读者和维护者视角组织、去掉 AI 味的回复。

完整规则与 playbook 见 [`skills/poteto-mode/SKILL.md`](./skills/poteto-mode/SKILL.md)。

要让 [`/poteto-mode`](./skills/poteto-mode/SKILL.md) 跨轮次保持启用，从 `/` 菜单选中它后按 option+enter（mac）或 alt+enter（windows），而不是 enter。这样它会变成一个 [custom mode](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，Cursor 在 agents 窗口和 CLI 中提供这种模式。它会每一轮都留在上下文里，直到你退出该模式。只按 enter 则只附加到当前一条消息。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 与 Cursor 的 `/loop` 命令配合得非常好。你可以让 Cursor 连续工作数小时而不牺牲严谨性。

### skills

当步骤需要时，[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 会替你运行其中大部分 skill（`why`、`architect`、`arena`、`swarm`、`interrogate`、`unslop`、`no-comments`、`technical-writing`、`tdd` 以及各条原则）。下面的表是供你想直接调用某个 skill 时用的：

```text
/how do we cancel runs? do we have an n+1 when we look up every run to cancel?
```

```text
/interrogate review this pr.
```

<details>
<summary>全部 skill</summary>

| skill | 何时使用 |
|---|---|
| [`/poteto-mode`](./skills/poteto-mode/SKILL.md) | 任何非平凡任务的默认入口。 |
| [`/poteto-help`](./skills/poteto-help/SKILL.md) | 你是 pstack 新手，或拿不准该用哪个 skill、playbook 或原则。它会先弄清你想做什么，只回答那部分，并递给你一段可以直接输入的 prompt。只在你输入 `/poteto-help` 时运行。 |
| [`/in-your-own-words`](./skills/in-your-own-words/SKILL.md) | 你想让 agent 在开始前先复述你的目标和问题。只在你输入 `/in-your-own-words` 时运行。 |
| [`/sharpen`](./skills/sharpen/SKILL.md) | 你想在发送前把 prompt 变得更深入，而不是更长：顶级专业人士会做哪些你没要求的事、他们会从哪里取材、用什么方法和工具、以及用什么外部检查确认结果正确。它交回改写后的 prompt，要求 agent 对任何能靠实验裁决的选择先做原型，把产品与偏好选择留给你。它不执行任务。只在你输入 `/sharpen` 时运行。 |
| [`/reframe`](./skills/reframe/SKILL.md) | 你说不清自己在构建什么，也就没法清楚地向 agent 提要求。它从你的文件和你的话出发。如果它们能描述不止一个问题，它会列出可能的两三种问题，给出区分各自的信号，并选出最可能的一种。然后给出 8 到 12 个专业术语，按它们能改变你构建内容的程度排序，每个术语都绑定到你描述里它所指的部分，以及一个它核实过链接的真实项目。它会从两三个邻近领域借用解决过同类问题的术语，说明每个类比在哪里失效，再用新词汇改写你的描述。只在你输入 `/reframe` 时运行。 |
| [`/how`](./skills/how/SKILL.md) | 你想要一个子系统如何工作的讲解。 |
| [`/why`](./skills/why/SKILL.md) | 你想知道某样东西为什么这样设计。它从记录而非代码中回答：引入它的 commit 和 PR 讨论，以及之后的每次改动；线索不足时还会用其他来源。它引用作者写下的原话，标出自己的推断，并说明记录没有回答什么。 |
| [`/recall`](./skills/recall/SKILL.md) | 你正要开始或继续一项工作，想从自己的聊天历史和共享记录里重建关于某个主题的近期上下文，交回一份紧凑的当前状态简报。 |
| [`/ketchup`](./skills/ketchup/SKILL.md) | 你想知道自你上一条消息以来这个聊天里发生了什么，用平实的语言和小幅可视化呈现，并列出每一项在等你处理的事，仅凭这条回复就能决策，即使这样会让回复变长。 |
| [`/ketchup-video`](./skills/ketchup-video/SKILL.md) | 你想把 `/ketchup` 的进展汇报做成一段带字幕的幻灯片短视频，等你的决策以文字形式列在下方。 |
| [`/blast-radius`](./skills/blast-radius/SKILL.md) | 你有一个看起来很小的改动，想知道它还可能弄坏什么，并且那个「安全」所依赖的事实要靠运行代码来证明，而不是口头断言。 |
| [`/architect`](./skills/architect/SKILL.md) | 你正要写跨函数边界的代码，想先把调用方的用法、类型和模块形状定下来。 |
| [`/arena`](./skills/arena/SKILL.md) | 你想对同一件事做 N 个并行尝试，然后取各家的精华。 |
| [`/swarm`](./skills/swarm/SKILL.md) | 你想让 N 个并行 worker 覆盖不同切片或竞速，然后汇总成一份报告。 |
| [`/interrogate`](./skills/interrogate/SKILL.md) | 你有一份 diff，想让不同模型尝试攻破它，只保留被一次运行证明的发现。 |
| [`/automate-me`](./skills/automate-me/SKILL.md) | 你想要自己的 `-mode` skill，从你实际的工作方式里提炼出来。 |
| [`/make-bot-ui`](./skills/make-bot-ui/SKILL.md) | 你想要一个页面或仪表盘，按钮通过 webhook 唤醒 Grok Bot，包括 sender-key 交接和 Tailscale。 |
| [`/setup-pstack`](./skills/setup-pstack/SKILL.md) | 你想挑选 pstack 每个角色使用的模型。它会检测你的模型并写一条配置规则。 |
| [`/reflect`](./skills/reflect/SKILL.md) | 一个长任务落地了，你想把这套做法沉淀成一次 skill 编辑。 |
| [`/correct`](./skills/correct/SKILL.md) | 你一直在为同样的错误纠正 agent。它从历史里挖掘错误类别，在能奏效的最高层级修复每一类（依次是架构、类型、lint 与 CI、测试，文档最后），并维护一张把每条规则与执行它的机制配对起来的表。 |
| [`/no-prose`](./skills/no-prose/SKILL.md) | 你想削减面向 agent 的 Markdown 冗余。清点文档、规则和 skill，把可执行的断言替换成代码、类型、lint 或测试，删除死掉的散文，并对留下的文字做盲评消融，通不过的删掉。 |
| [`/teach`](./skills/teach/SKILL.md) | 你想真正理解一次改动或一个子系统，而不只是得到一份摘要。它运行 how 和 why，并把内容编成一节平实的讲解，用图一张张搭起来。 |
| [`/tdd`](./skills/tdd/SKILL.md) | 你正在修 bug，并且有一条便宜的本地测试路径。先写失败测试，再写修复。 |
| [`/benchmark-checklist`](./skills/benchmark-checklist/SKILL.md) | 你跑了 benchmark，或测到了一个加速或回退。在汇报或据此行动前先审查这个数字（limiter、调优、错误、重复运行、端到端相关性）。 |
| [`/no-comments`](./skills/no-comments/SKILL.md) | 在评审前剥离注释；唤起 Comment Sicko，修复被接受的发现，并为声称的约束提供结构化编码方案。 |
| [`/typescript-best-practices`](./skills/typescript-best-practices/SKILL.md) | 你在阅读或编辑 TypeScript。把 type-system-discipline 原则落到语法层面。 |
| [`/figure-it-out`](./skills/figure-it-out/SKILL.md) | 没有随附的 playbook 合适。为任务设计一个严谨、可审计的 playbook。 |
| [`/show-me-your-work`](./skills/show-me-your-work/SKILL.md) | 你想要一条可评审的决策轨迹。把决策记录到可以提交的 TSV 里。 |
| [`/create-verification-skill`](./skills/create-verification-skill/SKILL.md) | 你的项目没有脚本化的方式来证明应用行为。生成一个项目本地的验证 skill，带 feature map，适用于任何语言或平台。 |
| [`/maintain-verification-skill`](./skills/maintain-verification-skill/SKILL.md) | 你的验证 skill 的 feature map 已经和应用脱节。用源码扫描加一次实时检查，最多提交一个只含已证实修正的 PR。 |
| [`/create-formal-verification-skill`](./skills/create-formal-verification-skill/SKILL.md) | 测试够不到那些会让竞态、重试、状态机、解析器或不安全代码出问题的情形。用合适的工具验证一条性质，并生成一个项目本地的 skill 在每次改动后复查。 |
| [`/maintain-formal-verification-skill`](./skills/maintain-formal-verification-skill/SKILL.md) | 形式化验证覆盖的代码自上次检查后变了。更新模型、harness 或性质以匹配代码，重新运行，并说明每个失败是验证本身的漂移还是代码里的 bug。 |
| [`/statechart`](./skills/statechart/SKILL.md) | 负责行为或证明的人需要看到它，而不是去读一份规格。检查 TLA+ 模型或 Lean 4 证明，用 Mermaid 画出来，标出每处规则破坏或未证明的缺口，并给出到达每一处的最短路径。 |
| [`/unslop`](./skills/unslop/SKILL.md) | 你在清理文字。去掉 AI 腔。 |
| [`/bro`](./skills/bro/SKILL.md) | 你想把最后一条消息用平实的人类语言重说一遍，不用行话。 |
| [`/technical-writing`](./skills/technical-writing/SKILL.md) | 分层文档标准（Diátaxis 加 Google 开发者风格、STE、Global English），适用于文档、RFC、README、PR 描述、commit message。 |

</details>

#### 示例

大多数时候我在任务开始时输入 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)，让它路由到一个 playbook。其他 skill 在步骤需要时触发。有几个我会直接调用。

<details>
<summary>全部示例</summary>

```text
bug fix:           /poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even
                   when idle. repro first, then fix and verify.
perf:              /poteto-mode a big list takes a second or two to load even though we virtualize.
                   run a cpu trace and tell me why.
feature:           /poteto-mode build a small feature behind a feature flag. verify it really works.
prototype:         /poteto-mode build two prototypes of the markdown renderer so we can compare.
                   spawn an agent for each.
multi-phase:       /poteto-mode open source these skills as a plugin. nothing internal leaks, work
                   in a temp dir, show me the dependency graph first.
overnight run:     /poteto-mode i'm going to bed. land the stack even if ci flakes. i want
                   everything merged by morning.
babysit:           /poteto-mode check on pr 123. anything outstanding?
visual parity:     /poteto-mode the row spacing is too tall when this flag is on. the second image
                   is correct. repro and fix until it matches.
figure it out:     /poteto-mode i'm stepping away. migrate every caller from the synchronous store
                   to the new async one, keeping behavior identical. i want to trust it was done
                   right when i'm back.
how:               /how do we cancel runs? do we have an n+1 when we look up every run to cancel?
why:               /why is this feature flag not on yet?
architect:         design this instrumentation to be high signal with no false positives. /architect
                   this first.
arena:             /arena take my prompt to the arena verbatim. i want to compare their proposals
                   with yours.
swarm:             /swarm check every package under packages/ against its check.sh. one worker per
                   package. one report.
interrogate:       /interrogate review this pr.
tdd:               /tdd implement
unslop:            can we unslop and tighten the new changes?
reflect:           /reflect that took too long. capture what we learned so the next run doesn't
                   repeat it.
correct:           /correct
no-prose:          /no-prose
show-me-your-work: /show-me-your-work keep a decision trail i can review when i'm back.
automate-me:       /automate-me
help:              /poteto-help which skill should i use to review this branch?
```

</details>

### `poteto-agent` 与 Comment Sicko 两个 subagent

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 在接收它的那个聊天里运行。那个聊天拥有 playbook、todo 列表以及每一次 subagent 派生。

pstack 还随附 [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md)，作为运行期间派生出的 delegate 的包装。它会在做任何工作之前完整读取 `poteto-mode`，包括其内联的 principles 索引。用 `generalPurpose` 替代会跳过这次阅读并跑偏。不要派生 `poteto-agent` 来运行 playbook 本身。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 和 [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md) 走的是同一个包装。

pstack 还随附 [Comment Sicko](./agents/comment-sicko.md)，一个只读的评论审查者，可用 `subagent_type: "comment-sicko"` 调用。通常通过 [`/no-comments`](./skills/no-comments/SKILL.md) 调用它，而不是直接调用。

### principles

24 个短 skill，每条只讲一条原则。`poteto-mode` 内联索引它们，并在任务开始时读取该索引。独立的文件存在，是为了其他 skill 能按名称引用某条原则，也为了让索引能指向每条规则的完整内容。

<details>
<summary>全部 24 条原则</summary>

| principle | group | 规则 |
|---|---|---|
| [laziness-protocol](./skills/principle-laziness-protocol/SKILL.md) | core | 偏向删除，以及能解决问题的最小改动。 |
| [foundational-thinking](./skills/principle-foundational-thinking/SKILL.md) | core | 在写逻辑之前应用：选择核心类型与数据结构，安排脚手架与功能开发的先后顺序，问清并发参与者共享什么。把数据结构定对，下游代码自然就显然了。 |
| [redesign-from-first-principles](./skills/principle-redesign-from-first-principles/SKILL.md) | core | 把新需求当作从第一天起就存在的基础假设来重新设计，而不是把它硬贴上去。 |
| [attack-the-premise](./skills/principle-attack-the-premise/SKILL.md) | core | 当两个或更多共享同一前提的修复在同一道关卡上失败时应用。把前提写下来，直接检验它，再去写下一个假设它的修复。 |
| [subtract-before-you-add](./skills/principle-subtract-before-you-add/SKILL.md) | core | 先去掉死重量、冗余校验和占位引用，再在更简单的基础上构建。 |
| [minimize-reader-load](./skills/principle-minimize-reader-load/SKILL.md) | core | 数一数从问题到答案之间的层数，以及读者脑子里要装的隐藏状态；折叠只有一个调用方的包装，缩小可变作用域。 |
| [outcome-oriented-execution](./skills/principle-outcome-oriented-execution/SKILL.md) | core | 在带显式阶段边界的计划式重写和迁移中应用。收敛到目标架构，不要用一次性的兼容代码去维持平滑的中间状态。 |
| [experience-first](./skills/principle-experience-first/SKILL.md) | core | 选择用户愉悦而非实现便利；少而精的功能胜过多而糙的功能。 |
| [exhaust-the-design-space](./skills/principle-exhaust-the-design-space/SKILL.md) | core | 在定案之前构建 2 到 3 个相互竞争的原型并排比较。 |
| [build-the-lever](./skills/principle-build-the-lever/SKILL.md) | core | 适用于任何非平凡工作，不仅是批量工作：编辑、迁移、分析、检查。去构建能完成或证明它的工具（codemod、脚本、生成器，或一个 subagent 会照做的 skill），而不是手工硬做。工具是评审者可以重新运行的产物。 |
| [model-the-domain](./skills/principle-model-the-domain/SKILL.md) | architecture | 把领域编码进结构，而不是散落在各处的条件分支。 |
| [boundary-discipline](./skills/principle-boundary-discipline/SKILL.md) | architecture | 把防护集中在系统边界（CLI、配置、网络、外部 API）；信任内部类型，把业务逻辑放在纯函数里。 |
| [type-system-discipline](./skills/principle-type-system-discipline/SKILL.md) | architecture | 让非法状态无法表示，给语义原语打上品牌标记，在边界解析外部数据，穷举变体，从权威 schema 派生。 |
| [make-operations-idempotent](./skills/principle-make-operations-idempotent/SKILL.md) | architecture | 无论先前运行到了哪一步，都收敛到同一个终态。 |
| [migrate-callers-then-delete-legacy-apis](./skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | architecture | 在同一批里迁移调用方并删除旧 API，而不是保留兼容层。 |
| [separate-before-serializing-shared-state](./skills/principle-separate-before-serializing-shared-state/SKILL.md) | architecture | 先消除共享；只有当单一写入者确实是真实不变量时，才做结构化串行化。 |
| [prove-it-works](./skills/principle-prove-it-works/SKILL.md) | verification | 完成任务之后、宣布完成之前应用。对照真实产物验证（运行功能、读取实际值、检查 diff），而不是代理指标、自我汇报或「它能编译」。 |
| [fix-root-causes](./skills/principle-fix-root-causes/SKILL.md) | verification | 把每个症状追溯到系统第一次出错的地方，在那里修。只有当它处理的状态合法时，防护才算是修复。 |
| [sequence-verifiable-units](./skills/principle-sequence-verifiable-units/SKILL.md) | verification | 适用于多步工作（批量扫描、迁移、成串的类似编辑）以及你堆叠 commit 和 PR 的方式。把工作拆成一个个以可验证状态收尾的小单元，逐个检查后再做下一个，并安排交付顺序让序列本身向评审者证明自己。 |
| [test-behavior-not-implementation](./skills/principle-test-behavior-not-implementation/SKILL.md) | verification | 在你编写、修改或保留一个测试时应用。断言代码使用者能观察到的东西，让测试在该行为被破坏时失败，而在只有内部实现变化时继续通过。 |
| [explain-the-number](./skills/principle-explain-the-number/SKILL.md) | verification | 在信任、汇报或据以行动一个测得的数字之前应用：加速比、回退、吞吐、延迟或 eval 结果。找出限制它的是什么，并排除它测到的是别的东西，而不是你以为的那项工作。 |
| [guard-the-context-window](./skills/principle-guard-the-context-window/SKILL.md) | delegation | 把批量工作路由给 subagent；主线程只留摘要，不留原始负载。 |
| [never-block-on-the-human](./skills/principle-never-block-on-the-human/SKILL.md) | delegation | 继续推进，呈现结果，让人在事后纠正方向；只有不可逆操作才请求确认。 |
| [encode-lessons-in-structure](./skills/principle-encode-lessons-in-structure/SKILL.md) | meta | 把规则编码成 lint、元数据标记、运行时检查或脚本，而不是更多文字。 |

</details>

### 这里没有随附的东西

有几样 `poteto-mode` 会引用、但没有随附的东西：

- `/deslop` 和 `deslop` skill 在 `cursor-team-kit` 插件里发布。
- `control-cli`（用于 CLI 和 TUI）和 `control-ui`（用于浏览器、Electron、Web）同样在 `cursor-team-kit` 里发布。
- `/create-skill` 是 Cursor 内置功能。Cursor 还内置了监视 PR 的 `/autopilot`。在 `poteto-mode` 里，PR 状态相关的请求交给 [babysit playbook](./skills/poteto-mode/playbooks/babysit.md)，而不是内置功能。

想要完整一套，就把 `cursor-team-kit` 和 pstack 一起安装。

### 为什么没有 planning skills？

Cursor 已经有很好的 plan mode，与 pstack 配合得很好。但就我个人而言，我不相信规划。最好的规格就是代码。如果你确实想做计划，[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 也会覆盖，但它不是默认路线。

### 让它变成你的

`poteto-mode` 是我的风格。你可能不想要一模一样的。

输入 [`/automate-me`](./skills/automate-me/SKILL.md)。它会挖掘你近期的 transcript，根据你实际的工作方式起草一个 `<your-name>-mode` skill，并在底层通过 pstack 路由。你保留 pstack 作为基础，同时在 `poteto-mode` 旁边得到你自己的路由 skill。

模型也可以配置。输入 [`/setup-pstack`](./skills/setup-pstack/SKILL.md)。它会检测你能访问的模型，并写一条始终生效的小规则，把每个角色（代码、判断、评审面板）映射到一个模型。每个 skill 都会读取它，规则不存在时回退到合理的默认值，所以你只需覆盖你在意的部分。

当默认值改变时，在改变之前写下的规则仍会钉住旧的默认值，直到你再次运行 `/setup-pstack`。那次运行会替换它认识的旧默认值，并保留任何与默认值不同的其他角色。要丢弃它不认识的钉选，先删除那个角色的行，或删除整个文件。

### automations

pstack 还随附一个休眠的 [benny automation 包](./automations/benny/)。benny 对 Slack issue 报告做 triage，然后用真实的 UI 证据复现并修复已确认的 bug。它的文件不会注册为 slash skill。

要配置它，让 Cursor 读取 [`FOR_AGENTS.md`](./automations/benny/FOR_AGENTS.md)。setup 会把整个包复制到目标仓库的 `.cursor/automations/benny/`，在那里启用 pstack 以共享 skill，并把用户配置留在复制包之外。benny 运行在 Cursor automations 上，因此仅限 Cursor。

### 许可

MIT。见 [LICENSE](./LICENSE)（上游原文）与 [LICENSE.zh-CN.md](./LICENSE.zh-CN.md)（非官方中文译本）。上游版权归 Lauren Tan 所有。

---

<p align="center">
  <sub>如果这些中文 skill 帮你写出了更好的代码，<a href="https://github.com/yushi-javatoai/cursor-pstack-zh-CN/stargazers" target="_blank">欢迎点一个 Star</a>。</sub>
</p>

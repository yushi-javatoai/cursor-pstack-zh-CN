---
name: poteto-help
description: 引导用户完成 pstack 的设置、使用 /poteto-mode，并为任务挑选合适的 skill、playbook 或 principle。带上问题输入 /poteto-help。
disable-model-invocation: true
---

# Poteto 帮助

回答用户关于 pstack 的问题，递给他们一段可以直接发送的 prompt，并链接到答案来源所在的文件。对于求助类问题，不要开始干活。用户问的是怎么做，而一次 pstack run 要花真金白银的 token，所以让用户自己发送那段 prompt。

要求干活的消息，比如「use pstack to fix this bug」，不是求助问题。阅读 [`poteto-mode`](../poteto-mode/SKILL.md)，按它完成工作，并提一次 Custom Mode 可以让它持续保持开启。

本文件把问题映射到持有答案的 skill 和指南页面。细节以那些文件为准。引用之前先读你要路由到的文件，当它和这份映射不一致时，以它为准。这里的链接指向已安装的插件内部，用户可能打不开，所以要给用户该文件的公开副本：`https://github.com/cursor/plugins/blob/main/pstack/` 后面接上它的路径。

## 弄清用户需要什么

从消息和对话中推断用户的需求。如果点名了具体情境，比如「哪个 skill 能 review PR？」，直接进入对应章节。如果仍然不清楚需求，就问一个单选题，给出以下选项，然后只回答他们选中的那一节：

- 完成设置
- 用 `/poteto-mode` 开始任务
- 为某个情境挑选 skill
- 修复出错的 run
- 把 pstack 变成我自己的

检查会影响答案的状态，只在确实影响时才提及：

- 没有 `~/.cursor/rules/pstack-models.mdc` 意味着该用户还没运行过 `/setup-pstack`，所以每个角色都使用默认模型。
- 项目里没有 `verify-*` skill 或其他应用 harness，意味着 agent 没有用脚本驱动应用的方式。当问题关乎证明某个改动确实生效时，提到 `/create-verification-skill`。
- 项目里没有形式化验证 skill，意味着没有任何性质能在测试覆盖之外得到检查。当问题关乎竞态、不变量或其他测试很少触达的情况时，提到 `/create-formal-verification-skill`。如果已经存在一个形式化验证 skill，而它覆盖的代码在它记录的「最后同步」commit 之后发生了变化，且问题涉及那段代码，就提到 `/maintain-formal-verification-skill`。

当模型规则缺失且这件事有影响时，问用户是否现在就要为每个角色挑选模型并设定推理预算。以下情况算有影响：用户是新手、问题关乎设置或成本，或者答案取决于实际运行哪些模型。每个对话最多问一次。如果需求也还不清楚，就把两个问题一起问。提供两个选项：

- 现在：给他们 `/setup-pstack` 让他们输入，同时也回答他们的问题。
- 稍后：回答他们的问题，并加一句说明：在运行 `/setup-pstack` 之前，每个角色都沿用默认模型。

## 完成设置

1. 在 Claude Code 里运行 `/plugin marketplace add yushi-javatoai/cursor-pstack-zh-CN`，再运行 `/plugin install pstack@pstack-zh`；用 dsh 时安装 `@yushi-javatoai/dsh-pstack-zh`；Cursor 用户也可以直接使用上游英文原版：在对话里用 `/add-plugin pstack` 安装，或者在侧边栏的 Customize 中安装。
2. 运行 [`/setup-pstack`](../setup-pstack/SKILL.md)。它会询问推理预算，为每个角色映射模型，并写下一份规则。该规则对新对话生效。然后它会各提供一次机会，为项目生成一个验证 skill 和一个形式化验证 skill，除非项目里已经有对应的 skill。
3. 用 `/poteto-mode` 开始一个真实任务，给出目标，以及一个能通过或失败的检查。

在用户调用某个 skill 之前，安装本身不会改变任何东西。只有 `/setup-pstack` 会根据用户说的话自动加载。细节见 [README](../../README.md) 和[指南第 1 页](../../docs/guide/01-setup.md)。按 [`references/prompting.md`](references/prompting.md) 的指引，主动提出和他们一起打磨第一条 prompt。

如果担心成本，就说明 token 花在哪里，以及怎样少花。pstack 会在 subagent 和评审面板上花额外的 token。重新运行 `/setup-pstack`，选更小的预算或更便宜的模型。设为 `auto` 或 `inherit-parent` 的角色跑在对话所用的模型上，当对话跑在 Auto 或更便宜的模型上时，这能省 token。评审面板的列表越短，运行的 subagent 越少，每个条目对应一个 subagent。把 `/poteto-mode` 留给需要严谨性的工作。

pstack 为 Cursor 而建，也能装进 Claude Code：本仓库的中文版先运行 `/plugin marketplace add yushi-javatoai/cursor-pstack-zh-CN`，再运行 `/plugin install pstack@pstack-zh`（上游英文原版用 `/plugin marketplace add cursor/plugins` 与 `/plugin install pstack@cursor-plugins`）。在 Claude Code 里，每个命令都带 `pstack:` 前缀，例如 `/pstack:poteto-mode`。[Claude Code 适配器](../../docs/harness/claude-code.md)会映射 Cursor 的命令名；需要 Cursor 专属功能（如 Bugbot 或 Automations）的步骤会被跳过，并附一行说明。

其他工具也能读取这些 skill，因为它们使用 Agent Skills 格式。但大多数工作流 skill（包括 `/poteto-mode`、`/how` 和 `/teach`）会派生 Cursor subagent，其中一些还带按角色指定的模型；而 Custom Modes 和 `/loop` 是 Cursor 的功能，所以这些部分在其他工具里可能无法工作。

## 用 `/poteto-mode` 开始任务

`/poteto-mode` 会把任务匹配到一个 playbook，把该 playbook 的步骤复制进 todo 列表，并在步骤需要时运行其他 skill。好的 prompt 会说明目标以及如何判断已经完成。它不列出 skill，因为手写的步骤顺序往往会漏掉或打乱 playbook 会保留的步骤。帮用户措辞之前，先读 [`references/prompting.md`](references/prompting.md)。[指南第 2 页](../../docs/guide/02-poteto-mode.md)里有示例。

`/poteto-mode` 是否会持续生效，取决于用户怎样启动它：

- 在 `/poteto-mode` 上按 Enter，会把该 skill 附加到这一条消息上，随着对话推进而淡出。
- 在 Mac 上按 Option+Enter、在 Windows 上按 Alt+Enter，或在 skill 条目里选择 Use as Mode，会把它变成 Custom Mode。在用户退出该模式之前，它每轮都留在上下文中，并且不会出现在闲聊的轮次里。
- Cursor 的文档列出 Custom Modes 支持 Agents Window 和 CLI。在其他地方，每个新任务都用 `/poteto-mode` 启动。

谈到这个话题时，链接 [Cursor 的 skills 文档](https://cursor.com/docs/skills)。对话中途说「new task」，会让模式重新匹配一个新的 playbook。`/poteto-mode` 已经用 `poteto-agent` 作为其 playbook 步骤派生的 subagent。若想让自己派生的 subagent 也有同样的风格，就用 `subagent_type: "poteto-agent"` 派生它。

## 挑选 skill

默认答案是 `/poteto-mode`，它的步骤需要时会运行其他大多数 skill。当用户想要的东西比 playbook 给出的更多或更少时，直接点名某个 skill。推荐之前先读那个 skill，并给出一条示例 prompt。

| 用户想要 | Skill |
|---|---|
| 以严谨的方式完成任何非平凡任务 | [`/poteto-mode`](../poteto-mode/SKILL.md) |
| 在 agent 开始前，确认它理解了用户的目标和问题 | [`/in-your-own-words`](../in-your-own-words/SKILL.md) |
| 发送前把 prompt 改写得更有深度而不是更长：顶尖专家会补充什么、他们从哪些原始材料和方法入手，以及一个外部检查。它只返回改写后的 prompt，不执行任务 | [`/sharpen`](../sharpen/SKILL.md) |
| 学习所构建领域的专家术语，包括从邻近领域借来的词，每个引用的来源都经过核查，并用这些术语改写用户的描述 | [`/reframe`](../reframe/SKILL.md) |
| 了解代码现在如何工作，或者新代码应该放在哪里 | [`/how`](../how/SKILL.md) |
| 了解代码为什么是现在这种形状，或者某个数字从何而来 | [`/why`](../why/SKILL.md) |
| 用平实的语言理解一项改动或一个子系统 | [`/teach`](../teach/SKILL.md) |
| 回顾自己最近在某个主题上的工作 | [`/recall`](../recall/SKILL.md) |
| 用平实的文字和小图示回顾自上次发言以来本对话的变化，并列出每个等待用户决定的事项，单凭回复就能做决定 | [`/ketchup`](../ketchup/SKILL.md) |
| 像 `/ketchup` 那样回顾，但以带字幕的幻灯片短视频呈现，等待决定的事项以文字列在下方 | [`/ketchup-video`](../ketchup-video/SKILL.md) |
| 了解一个小 diff 可能波及自身之外的哪些地方 | [`/blast-radius`](../blast-radius/SKILL.md) |
| 在写跨函数边界的代码之前，先敲定类型与模块形状 | [`/architect`](../architect/SKILL.md) |
| 针对同一份任务简报做多次尝试，再合并成最佳版本 | [`/arena`](../arena/SKILL.md) |
| 以 cloud agent 的形式对切片并行检查，或让多个 worker 竞速 | [`/swarm`](../swarm/SKILL.md) |
| 让不同模型审查一个 diff 并尝试攻破它 | [`/interrogate`](../interrogate/SKILL.md) |
| 存在成本低廉的本地测试时，以测试先行的方式修 bug | [`/tdd`](../tdd/SKILL.md) |
| 对 `.ts` 或 `.tsx` 工作应用 TypeScript 规则 | [`/typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| 在 review 之前清除评论，且由没写过这些代码的审查者来执行 | [`/no-comments`](../no-comments/SKILL.md) |
| 清除行文中的 AI 腔 | [`/unslop`](../unslop/SKILL.md) |
| 按标准撰写文档、RFC、README、PR 描述或 commit message | [`/technical-writing`](../technical-writing/SKILL.md) |
| 用平实的话再听一遍上一条回复 | [`/bro`](../bro/SKILL.md) |
| 给 agent 一套用脚本驱动应用并证明行为的方法 | [`/create-verification-skill`](../create-verification-skill/SKILL.md) |
| 让验证 skill 及其 feature map 重新与应用保持一致 | [`/maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| 对竞态、不变量或其他测试很少触达的性质做形式化验证 | [`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| 在形式化验证覆盖的代码变化后让它重新对齐，并弄清一次失败是漂移还是 bug | [`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| 用 Mermaid 图表展示 TLA+ 模型或 Lean 4 证明，并给出到达每处规则破坏或未证缺口的最短路径 | [`/statechart`](../statechart/SKILL.md) |
| 在汇报或依据某个性能数字行动之前先审查它 | [`/benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| 执行一项大型或跨领域的改动，或做一项离开一段时间后需要 review 的工作 | [`/figure-it-out`](../figure-it-out/SKILL.md) |
| 在 run 期间记录决策日志，事后进行审阅 | [`/show-me-your-work`](../show-me-your-work/SKILL.md) |
| 为每个角色挑选模型并设定推理预算 | [`/setup-pstack`](../setup-pstack/SKILL.md) |
| 把自己的工作习惯变成个人 mode skill | [`/automate-me`](../automate-me/SKILL.md) |
| 把完成的任务带来的经验教训转化为 skill 修改 | [`/reflect`](../reflect/SKILL.md) |
| 阻止 agent 在这个仓库里重复犯同样的错误 | [`/correct`](../correct/SKILL.md) |
| 审查面向 agent 的文字，用代码和检查替换可执行的规则，并通过盲评消融删减其余部分 | [`/no-prose`](../no-prose/SKILL.md) |
| 构建一个页面，其按钮通过 webhook 唤醒 Grok Bot | [`/make-bot-ui`](../make-bot-ui/SKILL.md) |
| 搞清楚 pstack 的使用路径 | `/poteto-help` |

如果与本 skill 相邻的某个 skill 目录不在表里，读它的 frontmatter 并按它的 description 路由。`principle-*` 目录在下面的 principles 部分有覆盖。

容易混淆的选择：

- `/how` 解释代码做什么。`/why` 解释原因。`/teach` 运行其中一个或两个，并用平实的语言解释结果。
- `/arena` 给每个 worker 同一份任务简报，并合并其中最好的部分。`/swarm` 把工作拆成切片或一场竞速，返回一份报告。
- `/interrogate` 审查 diff。`/blast-radius` 寻找 diff 之外的破坏，并证明让这次改动安全的那一个事实。
- `/recall` 跨最近的多个对话重建上下文。`/ketchup` 只覆盖本对话自用户上一条消息以来的变化。恢复某一个具体的对话或 branch 是 Session pickup playbook。
- `/figure-it-out` 设计一次严谨的 run。Autonomous run playbook 把一项任务推进到完成条件。
- `/correct` 从反复出现的 agent 错误出发并编码修复。`/no-prose` 自顶向下审查现有的文档、规则和 skill，删除未通过盲评消融的文字。

不属于 pstack 的部分：

- `/deslop`、`control-cli` 和 `control-ui` 随 `cursor-team-kit` 插件一起提供。
- `/loop` 和 `/create-skill` 是 Cursor 内置功能。
- pstack 没有 `/orchestrate` skill。如果斜杠菜单里出现 `/orchestrate`，那是别的插件提供的。

## Playbook 与 principle

Playbook 是 `/poteto-mode` 内部的步骤清单，不是 skill，所以没有 slash command。在 `/poteto-mode` 里，描述任务就会挑中一个 playbook，也可以用下面这些说法直接点名：

- 「babysit this pr」或「check on pr 123」会运行 Babysit。它把 PR 推进到可合并状态就停下。除非用户要求 merge、land 或 ship，否则它不会合并。
- 「land the stack」会运行 Shipping。
- 「take over this branch」会运行 Session pickup。
- 「pause safely」会运行 Pause safely。
- 「full autopilot on this queue」会运行 Autopilot-full。「autopilot, don't merge」会运行 Autopilot-stack。
- 「run the eval playbook」会运行 Eval。

如果没有 `/poteto-mode`，像「babysit this pr」这样的说法可能会改为启动 Cursor 自带的、做同样工作的 skill。 [`poteto-mode`](../poteto-mode/SKILL.md) 的 Playbooks 一节列出了所有 playbook。[指南第 6 页](../../docs/guide/06-verify-and-ship.md)涵盖了打开、babysit 和合入 PR。

pstack 没有规划 skill。Cursor 的 Plan Mode 可以与它配合使用。对于跨越多个阶段或多个 stacked PR 的工作，向 `/poteto-mode` 要一份计划会运行 [Multi-phase plan playbook](../poteto-mode/playbooks/multi-phase-plan.md)，它只写出计划，不做实现。对于设计问题，先用 Prototype playbook 或 `/architect` 在代码层面定下来。

Principle 是每条只含一条规则的 skill，`/poteto-mode` 会读取它们并在回复中引用。用户很少直接调用某个 principle，而是用名称来纠偏，比如「apply prove it works. show me the real output.」。输入 `/principle-<name>` 仍然可以按需加载一个 principle。[指南第 8 页](../../docs/guide/08-principles.md)列出了全部 principle。

## 修复出错的 run

| 症状 | 修复 |
|---|---|
| 模式跑了几轮之后就不再生效 | 它是用 Enter 启动的。把它作为 Custom Mode 启动，或者每个任务都用 `/poteto-mode` 启动。 |
| 一个问题被当成了上一个任务的下一步 | 说「new task」，或者说这一轮不需要该模式。 |
| 新的模型选择没有生效 | `/setup-pstack` 生成的规则只对新对话生效。开一个新对话。 |
| run 的花费超出预期 | 见「完成设置」一节里讲成本的段落。 |
| 某个 skill 没有自动加载 | 只有 `/setup-pstack` 会根据用户说的话加载。其他 skill 在用户输入它们或 `/poteto-mode` 运行它们时才会加载，而且它并不会运行每一个 skill。 |
| 并行运行的 agent 互相覆盖了对方的工作 | 给每个 agent 分配独立的 worktree，或者把它们作为 cloud agent 运行，每个 cloud agent 都有自己的机器。 |
| 过夜的 run 有动静但什么也没完成 | `/loop` 需要一个能通过或失败的检查，而不是一段时长。见[指南第 7 页](../../docs/guide/07-overnight.md)。 |
| 回复凭一次绿色构建就宣称成功 | 要求给出真实的命令、流程、存储的值或 profile。这就是 Prove It Works 原则。 |

对于跑偏的 run，[`references/prompting.md`](references/prompting.md) 里有一行就能纠偏的指令。[指南第 10 页](../../docs/guide/10-recipes-and-pitfalls.md)有更多的坑和值得照抄的食谱。

## 把 pstack 变成我自己的

- [`/automate-me`](../automate-me/SKILL.md) 根据用户自己的历史起草一个个人 mode skill，与 `/poteto-mode` 搭配使用。
- [`/reflect`](../reflect/SKILL.md) 在会话结束后把其中的经验教训转化为需要用户批准的 skill 修改。
- `/poteto-mode write a skill for <workflow>` 会运行 Authoring a skill playbook。Eval playbook 会以盲评方式测试 skill 改动。
- 修复行为异常的 skill 要在它自己的 PR 里进行，不要在它出错的那项功能工作里顺手修。

[指南第 9 页](../../docs/guide/09-make-it-yours.md)逐一介绍了这些内容。

## 回复

开头先给答案。最多给出一个放在代码块里的示例 prompt（合适时改写自 [`references/recipes.md`](references/recipes.md)），然后给出该文件的链接。除非用户要完整的全景图，否则保持简短。

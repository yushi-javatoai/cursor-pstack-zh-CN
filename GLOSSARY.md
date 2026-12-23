# pstack

Lauren Tan（poteto）的 agent 工程工作流 plugin。Skills 平铺在 `skills/` 下，由 `poteto-mode` 按任务匹配 playbook 并路由到其他 skill；每个仓库通过 `/setup-pstack` 生成模型规则。

## 语言

**Skill**:
`skills/<name>/SKILL.md` 定义的一个可调用指令单元。skill 名、目录名与 slash command 名一致（`/architect` 对应 `architect`）。
_Avoid_: 任何中文译名（见 TRANSLATION-GLOSSARY.md）

**Playbook**:
`poteto-mode` 为一种任务类型定义的有序步骤清单，文件位于 `skills/poteto-mode/playbooks/<name>.md`。`poteto-mode` 用 Title Case 标题（`Bug fix`、`Opening a PR`）匹配 playbook，再打开对应的 kebab-case 文件；标题是行为关键名称，不翻译。
_Avoid_: 任何中文译名（见 TRANSLATION-GLOSSARY.md）

**Principle**:
24 个 `principle-<title>` skill 之一，每条只承载一条规则。`poteto-mode` 内联索引它们，并在任务开始时读取索引；用户用名称（如 "use subtract before you add"）在任务中途纠偏。
_Avoid_: 法则、守则

**Run**:
一次接收 `/poteto-mode` 的 agent 对话，包括它的后续轮次以及它的任何摘要。一次 pickup、换一个 agent 或开一个新对话都会开始新的 run。
_Avoid_: 执行轮、批次

**Operator**:
这次 run 所服务的人（用户），区别于写 kickoff 的 agent。

**Brief**:
交给 subagent 的任务简报：目标、范围、验证方式和需要汇报的内容。每份 brief 独立成立。

**Delegate / subagent**:
`poteto-mode` 运行中派生的下级 agent。`poteto-agent` 是包装它的 `subagent_type`，会先完整读取 `poteto-mode` 的 `SKILL.md`；`comment-sicko` 是只读的评论审查者。
_Avoid_: 任何中文译名（见 TRANSLATION-GLOSSARY.md）

**Verification skill**:
项目本地的 `verify-*` skill，教 agent 像用户一样驱动应用；它包含一份 **feature map**。

**Stack**:
基于另一个 PR 的分支叠放的 PR 序列。`land` 指把 PR 合入。

## 术语间关系

- 一个 **run** 由一个 **operator** 发起，由接收 `/poteto-mode` 的那个对话拥有
- `poteto-mode` 为 **run** 匹配一个 **playbook**，并在需要时路由到其他 **skill**
- `poteto-mode` 派生的下级 agent 是 **subagent**（通常为 `poteto-agent`），各自收到一份 **brief**
- 一个 **principle** 是一条具名规则，用户可以用名称在 **run** 中途纠偏

## 已标记的歧义

- "agent" 在 pstack 里既指 **subagent**，也指 Cursor 的 cloud agent 与普通意义上的 coding agent；按上下文区分，不统一改写。
- "control skill" 指 `cursor-team-kit` 的 `control-ui` / `control-cli`，不在本仓库随附；写具体名字，不泛指。
- "panel" 在 `interrogate`、`arena` 等语境指 **review panel**（评审面板），由多个模型席位（seat）组成；不与 Slack 的 channel 混用。

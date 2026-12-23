---
name: setup-pstack
description: 配置 pstack 每个角色使用哪个模型以及推理预算。检测你可用的模型，并写一条始终生效的规则，覆盖 skill 默认值。用于 /setup-pstack、"configure pstack models"、"pstack budget"，或更改 pstack 的模型选择。
---

# 配置 pstack

写入 `~/.cursor/rules/pstack-models.mdc`，这是一条始终生效的规则，按角色设置 pstack 使用的模型。

## 步骤

### 1. 检测可用模型

枚举本次会话中你可以传给 `Task` subagent 的模型 slug。这是可靠的来源。如果 Cursor 还暴露了能列出用户有权使用的模型的 models API 或 CLI，为了完整性优先使用它。如果检测不到任何模型，让用户粘贴他们有权使用的 slug。绝不写入没有确认可用的真实 slug。别名 `inherit-parent` 和 `auto` 始终有效，即使它们不是检测到的 slug。

### 2. 加载当前状态

默认的角色到模型映射就是下面第 5 步展示的规则形状。如果 `~/.cursor/rules/pstack-models.mdc` 已经存在，读取它，把它的 `# budget` 行和各角色值当作当前选择。否则从这些默认值开始。角色不在第 5 步中的行，例如 `hardest tasks`、`architect runners`、`reflect tooling` 或 `why investigators`，来自已退役的角色。删掉它。

旧版默认值在面板席位中先放了另一个 Gemini 模型，后来又放了 `gemini-4-neon-high`。所以在任何规则中，面板角色（`arena runners`、`arena cross-judge pool`、`interrogate reviewers`）里的 `gemini-4-neon-high` 条目，或 `gemini-4-*` 中除 `gemini-4-neon-*` 以外的条目，都是旧默认值。每一条都改成 `gemini-4-neon-xhigh`。Gemini 4 Neon 条目如果处于其他任何等级，那是用户的选择，保留不动。告诉用户你替换了哪些条目。

没有 `# defaults: 3` 行的规则来自旧版 setup。那种 setup 为每个角色都写了一行，所以其中一些值是旧默认值，而不是用户的选择。在第 3 步之前，替换这些值：

- `arena cross-judge pool` 列表如果恰好包含一个 `claude-fable-*` 条目、一个 `claude-opus-*` 条目和一个 `gemini-*` 条目（顺序不限），就采用该角色在第 5 步的列表。Fable 和 Opus 是同一个厂商，所以 Fable 条目只能在 Opus 条目也能评审的地方评审。
- `# budget: unlimited` 行改成 `large`，因为没有任何角色在 `xhigh` 以上运行。
- 如果规则也没有 `# defaults: 2` 行，那么匹配 `grok-*` 的 slug 就是旧 slug。`feature, refactoring`、`bug-fix`、`perf-issue`、`hillclimb` 或 `swarm workers` 中的旧 slug 采用该角色在第 5 步的默认值。在面板角色（`arena runners`、`arena cross-judge pool`、`interrogate reviewers`）中，恰好包含一个 `claude-opus-*` 条目和一个旧 slug 的列表（顺序不限）采用该角色在第 5 步的列表。在其他任何列表中，每个旧 slug 都改成 `claude-opus-5-5-high-fast`。

其他每个值都是用户的选择，保留不动，包括其他任何角色里的旧 slug，以及每一个 `inherit-parent` 或 `auto` 值。告诉用户你替换了哪些值。

### 3. 预算、映射与确认

**(a) 询问预算。** 优先用 AskQuestion，而不是自由文本。用这三个精确的标签提供三个选项；如果规则记录了当前预算，就说出当前预算。没有规则时，说明 `large` 与 skill 默认值一致。

- `large — xhigh reasoning`
- `medium — high reasoning`
- `small — medium reasoning`

**(b) 应用预算。** 从 skill 默认值构建工作表；重跑时，保留任何按家族、列表或别名（`inherit-parent`、`auto`）改动过的角色。家族就是 **arena** skill 的 Phase A 所定义的那些，所以 Fable 自成一个家族。每个角色都有一个目标 effort，即其默认值的 effort 按预算移动后的结果。在阶梯 `xhigh` > `high` > `medium` > `low` 上，`large` 保持不变，`medium` 下调一步，`small` 下调两步。任何角色都不会在 `xhigh` 以上运行，处在阶梯底部的目标就停在底部。大多数默认值在 `xhigh`，每个预算标签都点明了这些默认值会落到哪一级。把该角色中每个真实 slug 的 effort token（包括面板条目）设为该角色的目标。effort token 是最后一个 token；如果末尾是 `fast`，则是它前面的那个 token。如果结果不是检测到的 slug，就用同家族中检测到的、effort 最高且不高于目标的 slug，否则把该角色标记为需要选择。`inherit-parent` 和 `auto` 不变。因此 `medium` 会把 `claude-opus-5-5-xhigh-fast` 变成 `claude-opus-5-5-high-fast`，把 `claude-opus-5-5-high-fast` 变成 `claude-opus-5-5-medium-fast`；`small` 则把它们变成 `claude-opus-5-5-medium-fast` 和 `claude-opus-5-5-low-fast`。Opus 5.5 始终运行带 `-fast` 的 slug，所以每个 Opus 5.5 值都以 `-fast` 结尾。Fable 5.2 和 Gemini 没有 fast slug，所以绝不写 fast slug。Gemini 4 Neon 的 slug 从 `low` 到 `xhigh`，没有 `max` 或 `fast` slug，所以它的席位运行在 `gemini-4-neon-xhigh`，也就是它最高的 slug。面板角色中的 Gemini 4 Neon 条目采用它自己的目标，即 `xhigh` 按预算移动后的等级，所以 `large` 保留 `gemini-4-neon-xhigh`，`medium` 写入 `gemini-4-neon-high`，`small` 写入 `gemini-4-neon-medium`。

**(c) 展示角色并确认。** 展示每个角色及其模型，把不在检测集合中的真实 slug 标记为需要选择。同时列出第 2 步删掉的每一行。询问是按原样接受还是更改特定角色，选项为检测到的 `xhigh` 及以下模型，加上 `inherit-parent` 和 `auto`（两者都表示：该角色在父聊天模型上运行，Auto 用户就是这样留在 Auto 上的）。优先用 AskQuestion，而不是自由文本。对于面板角色（arena runners、interrogate reviewers），值是一个列表，每个条目运行一个 subagent，别名条目也计入，所以列表长度决定数量。`arena cross-judge pool` 也是列表，但 Arena 只运行一名评委。它只按列表顺序尝试与父模型厂商不同的值，所以按偏好排序。Fable 和其他 Claude 模型属于同一个厂商。`inherit-parent` 或 `auto` 值永远不当评委。`swarm workers` 是每个 worker 的默认模型，除非竞速或对比给某个参赛分支（arm）分配了另一个模型。

### 4. 校验

写入的每个真实 slug 都必须在检测集合中，且为 `xhigh` 或更低。`inherit-parent` 和 `auto` 始终通过。如果选中的真实 slug 不可用，停下来重新询问。

### 5. 写入规则

写入 `~/.cursor/rules/pstack-models.mdc`，其中包含 `alwaysApply: true`、`# defaults: 3` 行、一条带有所选标签及该标签对应 effort 的 `# budget` 行，以及每个角色一行，并使用 poteto-mode 所用的相同标签。覆盖整个文件，让重跑保持幂等。格式如下：

```
---
description: pstack per-role model choices (overrides skill defaults)
alwaysApply: true
---
# pstack model configuration. One line per role. Delete a line to fall back to the skill default.
# `inherit-parent` or `auto` as a value: the role runs on the parent chat model (omit Task `model` and spawn `generalPurpose`). Alias entries in a panel list still count toward its fan-out.
# defaults: 3
# budget: large (xhigh)
feature, refactoring: claude-opus-5-5-xhigh-fast
bug-fix: claude-opus-5-5-xhigh-fast
perf-issue: claude-opus-5-5-xhigh-fast
hillclimb: claude-opus-5-5-xhigh-fast
judgment and prose: claude-opus-5-5-xhigh-fast
arena runners: claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh
arena cross-judge pool: claude-opus-5-5-high-fast, gemini-4-neon-xhigh
swarm workers: claude-opus-5-5-high-fast
interrogate reviewers: claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh
```

### 6. 确认

告诉用户规则已写入，并且对新会话生效。重新运行这个 skill 会更新它。

### 7. 提供验证 skill（可选）

检查项目是否有驱动真实应用以取得证据的方式（`verify-*` skill，或现有的 harness）。如果没有，只提议一次：「想要一个项目本地的验证 skill，让 agent 能像用户那样驱动应用并证明改动生效吗？我可以用 /create-verification-skill 生成一个。」同意就调用 `/create-verification-skill`（无论 pstack 安装在 workspace、user 还是 plugin，都能解析）。不同意就继续，不要推销。

### 8. 提供形式化验证 skill（可选）

检查项目是否已有形式化验证 skill（一种针对代码运行模型检查器、证明或其他验证器的项目级 skill）。如果没有，只提议一次：「想要一个形式化验证 skill，让 agent 能证明你代码的某个关键性质在范围内所有情况下都成立，而不仅是测试能触达的情况吗？我可以用 /create-formal-verification-skill 生成一个。」同意就调用 `/create-formal-verification-skill`（无论 pstack 安装在 workspace、user 还是 plugin，都能解析）。不同意就继续，不要推销。

---
name: automate-me
description: "用于 \"automate me\"、\"create/update/refresh my -mode skill\"、\"turn/capture my preferences or working style into a skill\"，或希望 agent 遵循用户工作方式的时候。通过 create-skill + unslop 起草或修订个人 -mode skill，可选地从最近的 transcript 中拉取新鲜证据。"
disable-model-invocation: true
---

# Automate me

把用户的工作约定整理成一个 agent 会遵循的 skill 的引导式流程。产出是一个为用户量身定制的 `-mode` skill（例如 `jay-mode`、`priya-mode`）。

这个 skill 编排另外三个：一次内联的挖掘（见第 1 步）、Cursor 内置的 `create-skill`（编写）、以及 **unslop** skill（行文纪律）。它负责排序。它不取代它们。

## 流程

### 0. 检查是否已有 skill

递归查找匹配用户 handle 的 `.cursor/skills/**/*-mode/SKILL.md` 和 `~/.cursor/skills/*-mode/SKILL.md`。mode skill 可以放在个人分类目录（`.cursor/skills/<handle>/`）里，不只在顶层。如果已经存在，用 `AskQuestion` 确认意图（除非用户已经说了「update my skill」之类的话）：

- 更新已有的 skill（重复运行时的默认选项）
- 从头新建（很少见，动手前先问清原因）

更新模式会改变后续流程：
- 第 1 步只挖掘该 skill 上次编辑之后的历史（`git log -1 --format=%cI <path>`）。
- 第 2 步问的是有哪些变化或缺失，而不是要从零捕获什么。
- 第 4 步原地编辑已有文件。保留用户没有反驳过的章节。用新证据修订章节。只针对真正新的规则添加新章节。

### 1. 挖掘用户的历史记录

在扇出之前，先定位当前工作区的 transcript。系统 prompt 会给出该工作区的 `agent-transcripts/` 目录。只用这个路径。不要跨 `~/.cursor/projects/*/` 做 glob。那会越过工作区边界，读到无关项目的私密对话。

在这个范围内浏览最近的 agent 对话，寻找反复出现的模式。按历史片段并行运行多个 subagent（例如最近 2-4 周，切成 3 个片段，每个片段都有足够素材）。按 **poteto-mode** skill 的 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。每个负责片段挖掘的 subagent 读取父级提供的工作区范围路径下的 transcript，寻找下面的信号，并返回一份简短的结构化列表，列出它看到的模式及其证据出处。默认值得寻找的信号：

- 回复偏好（长度、语气、格式、「讲得简单点」式的纠正）
- 委派习惯（subagent、模型、专门化工作流、并行度）
- 验证姿态（「完成」意味着什么、单元测试还是实机复现、评审者）
- 代码与行文纪律（风格、引用的 principle、lint/format 工具）
- 流程约定（worktree、commit、PR、评审/合并工具）
- 元偏好（任务中途修改 skill、提议新 skill）

在把一个信号提升为规则之前，先跨片段交叉核对。在 2 个及以上片段里出现的模式置信度高。孤立的信号很弱，通常会被丢弃。

### 2. 直接问用户

挖掘会漏掉还没出现过的意图。使用 `AskQuestion` 工具（结构化多选），而不是让用户从零开始打字。

形态：一到两个问题，每个 4-6 个选项；分类问题用 `allow_multiple: true`。先问宽泛的（「哪些方面最重要？」），再针对选中的方面用具体选项追问。结构化回合之后，用一个自由格式的对话问题兜住选项没覆盖到的内容。

不要一口气甩出 20 个问题。

### 3. 归类发现

把合并后的信号分组到各个章节。常见的章节如下（只取适用的）：

- **回复风格**：长度、语气、格式。
- **自主性**：不问就做多少、MCP 工具的使用。
- **先理解**：界定或调查一项改动时该动用哪些 skill。
- **Subagents**：默认行为、并行度、模型与任务的匹配、专门化工作流。
- **行文 / 代码纪律**：principle、lint 工具、风格指南。
- **评审与验证**：复现姿态、验证 skill、实机测试工具。
- **流程**：git worktree、commit、PR、评审/合并工具。
- **Skill**：编写 skill 的习惯、先修 skill、提议新 skill。

**poteto-mode** skill 展示了大致形态。读它来把握粒度。不要照抄它的内容。用户的规则和 poteto-mode 的并不相同。

### 4. 起草 skill

使用 Cursor 内置的 `create-skill` skill 来编写这个 skill。放置位置：

- 路径：沿用已有 mode skill 的分类。新建 mode 时，如果仓库已经为这个 handle 建立了个人分类，就用 `.cursor/skills/<handle>/<handle>-mode/SKILL.md`。否则默认用项目里的 `.cursor/skills/<handle>-mode/SKILL.md`（如果用户更想要个人 skill，则用 `~/.cursor/skills/<handle>-mode/`）。
- Handle：用户的名字或自选的标识符。
- Frontmatter `description`：以用户的名字 + `/<handle>-mode` +「按用户风格工作」为触发条件，而不是「写代码」「评审 PR」这类泛化关键词。
- Frontmatter 格式：遵循 `create-skill` 的 YAML 规则。让 `description` 保持为一个 YAML 标量。当标点或折行需要时，用引号包住它，或用带缩进续行的 `description: >-`。
- Frontmatter 默认写 `disable-model-invocation: true`。只有当用户明确希望自己的 mode 在每一轮都生效时才退出这一默认。

### 5. 打磨行文

对每一行应用 **unslop** skill 和 `create-skill` 的写作指引。

把草稿给用户看并收集反馈。预期要反复迭代。该砍就狠砍。mode skill 不是手册。

### 6. 合入

在基于 main 的 worktree 里工作。提交并开 PR。不要直接推到 main。

## 护栏

- **不要过拟合到单次对话。** 说过一次、另一次又自相矛盾的偏好是噪声。要有多个实例才把它固化成规则。
- **不要耍聪明。** 重述其他 skill 的内容、发明比喻，或者为 agent 读者写「诗意」的文字，都是只有成本没有收益。保持可操作。
- **用引用，不要内联。** 用户依赖的其他 skill 应以路径引用的形式出现，而不是粘贴摘录。用户在别处维护的 principle 文档也一样。
- **章节保持精简。** 只有当用户在某方面有具体且非默认的规则时，才添加那个章节。「沟通要清晰」不算一个章节。「段落要短。比较选项时用表格。只有条目真正并列时才用列表。」才算。
- **称呼约定保持通用。** 在祈使句里用「the user」或「the human」，不要用作者的名字。
- **不要强求对称。** 如果用户没有值得写下来的流程规则，就整个跳过 Process 章节。

## 评估

`-mode` skill 是主观产物。`create-skill` 式的测试/迭代 benchmark 循环在这里没用。和用户做一个直觉核对：读起来像不像本人？有没有漏掉什么？然后就交付。

只有当这个 skill 的触发准确度在实践中真的成为问题时，才跑描述优化循环。

## 何时不要使用

- 用户想要针对具体任务的 skill（不是工作约定）：只用 `create-skill`，不需要挖掘。
- 用户想捕获一个很窄的工作流（例如「我怎么写 commit message」）。那是普通 skill，不是 mode skill。

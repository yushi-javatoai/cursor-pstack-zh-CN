# 让它变成你的

poteto-mode 是一个人的风格。它底层的 playbook、路由与模型角色，换成你自己的风格同样适用。本页涵盖：生成属于你个人的 mode、沉淀一次会话的教训、修好仓库让 agent 不再重复犯错、精简面向 agent 的说明文字、编写一个聚焦的 skill，以及在信任一次 skill 改动之前先测试它。

起步要比你以为的更小。第一天不需要很多 skill，甚至不需要整个插件。把 prompt 写得直白些，观察 agent 在哪里出错，等同一个错误出现两次时，再补一个 skill 或一道检查。

## 用 `/automate-me` 生成你自己的 mode

```text
/automate-me
```

你不需要描述自己的风格，[`/automate-me`](../../skills/automate-me/SKILL.md) 会从你的历史记录里读出来。它挖掘你在当前工作区近期的 transcript，找出你在回复方式、委派、验证、代码、文字和流程上反复出现的偏好，然后问你哪些模式才真正是你自己。它通过 Cursor 内置的 `create-skill` 流程起草 `.cursor/skills/<your-name>-mode/SKILL.md`，用 [`/unslop`](../../skills/unslop/SKILL.md) 处理草稿，并在 worktree 里开一个 PR，让你像评审其他任何改动一样评审它。

每当你的习惯发生变化，就再运行一次：

```text
/automate-me update my mode skill with everything since its last edit
```

Update 模式下，它只挖掘该 skill 上次改动之后的历史。它保留你尚未否定的规则，修订有新证据的规则，只为新模式新增章节。

## 用 `/reflect` 沉淀一次会话的教训

在一次让你有所收获的任务刚结束后，运行：

```text
/reflect that took way too long. capture what we learned so the next run doesn't repeat it.
```

[`/reflect`](../../skills/reflect/SKILL.md) 读取 transcript，只保留那些会改变未来 agent 工作的教训，并把提议分成 `Accepted`、`Rejected` 和 `Backlog` 三类。任何 skill 改动之前，它都会等你批准。只有能改变未来决策的提议才值得批准。一次奇怪的会话只是一则轶事，不是规则。

## 用 `/correct` 修好环境

当你一次又一次为同一个错误纠正 agent 时，修复应该落在仓库里，而不是写进你的下一条 prompt。按稳固程度给各个选项排序：

1. 用架构或更好的数据结构让这个错误不可能发生。
2. 用类型挡住它，或用一条 lint 或 CI 检查挡住它，且报错信息直接点名修复方式。
3. 用测试抓住它。
4. 把它写成文档或 agent 规则。agent 跳过一条规则时不会有任何东西失败，所以这一项排在最后。

人工评审不在这份清单里。必须靠评审者在每个 PR 上抓出同一个错误，正是这套机制要解决的问题。[`/correct`](../../skills/correct/SKILL.md) 负责做这件事：

```text
/correct agents keep calling the database client directly instead of going through the repository layer
```

它读取最近的 commit、revert、review 评论，以及解释临时绕法的注释，然后把错误归类。一个类别出现两次才算数。它按出现频率从高到低修复各个类别，每类一个 commit，采用能奏效的最高层级，并证明每道新检查都会在一个真实的历史错误上失败。它还会在 agent 指令文件里维护一张表，把每条规则与执行它的机制配对，这样没有任何机制执行的规则就会以「重复出现」的形式暴露出来。回复会列出每个类别及其证据、所选层级，以及更高层级为什么行不通。

不带参数运行它，它会自己从历史里找出各个类别。`/reflect` 和 `/correct` 分工不同：`/reflect` 从一次会话里改进 skill；`/correct` 改动仓库，让某一类错误无法卷土重来。如果修复的是一条新边界，搭配 `/architect` 一起用。[并行运行多个项目](./07-overnight.md#run-many-projects-in-parallel) 里有一段 prompt，能在一个仓库范围内同时做这两件事。

## 用 `/no-prose` 精简面向 agent 的说明文字

```text
/no-prose
```

[`/no-prose`](../../skills/no-prose/SKILL.md) 审计范围内非结构化的面向 agent 的 Markdown（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、`.cursor/skills/**` 以及架构文档），把可以机械执行的断言编码成代码、类型、lint 或测试，并删除代码或现有检查已经在强制执行的断言。如果审计后仍有文字留下，它会按照 [Eval playbook](../../skills/poteto-mode/playbooks/eval.md) 运行一次 3 臂盲评消融，删掉任何未通过预先登记裁剪门槛的文字。

`/correct` 和 `/no-prose` 分工不同：`/correct` 从反复出现的 agent 错误出发，把修复编码下来；`/no-prose` 自上而下审计现有的文档、规则和 skill，删除通不过盲评消融的文字。

## 编写一个聚焦的 skill

当你已经清楚想沉淀的工作流时：

```text
/poteto-mode write a skill for verifying database migrations in this repo
```

编写 skill 会匹配 [Authoring or modifying a skill playbook](../../skills/poteto-mode/playbooks/authoring-a-skill.md)，它经由 Cursor 内置的 `create-skill` 路由，校验 frontmatter 和链接，并通过 Opening a PR playbook 交付结果。面向 agent 的文字门槛比面向人的文字更高，因为一句没有帮助的话会变成未来某个 agent 会照做的指令。让 playbook 来守住这道门槛，不要随手硬写一个 `SKILL.md`。

有两种特殊情况各有自己的生成器。必须驱动你的应用并证明行为的 skill 是验证 skill，所以改用 [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 和 [`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md)。用模型检查器、证明或其他验证器来检查代码性质的 skill 是形式化验证 skill，所以改用 [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 和 [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md)。[验证并交付](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) 同时涵盖这两类。

## 用 `/technical-writing` 按标准写文档

skill 不是你唯一要交付的文字。写文档、RFC、README、PR 描述和 commit message 时：

```text
/technical-writing review the readme changes
```

[`/technical-writing`](../../skills/technical-writing/SKILL.md) 采用一套分层的标准，目标是写出疲惫的工程师读第一遍就能懂的文字。它先确定文档的模式（教程、操作指南、参考或解释），再逐句打磨：谁做什么、一句只讲一个想法、没有任何句子能被读出两种含义。用它评审你或 agent 刚写好的内容，或者在提出文档需求时就点名它。

## 盲测一次 skill 改动

一次 skill 编辑会影响之后的每一次会话，所以要把它当作一次实验来测试。采用别人的 skill 也一样：先确认它在你的工作上让 agent 变得更好，再决定留下它。

```text
/poteto-mode run the eval playbook on this skill change. same task for both variants, candidates stay blind.
```

当一个 skill 反复没做到位，而你知道它应该怎么做时，在同一个任务里改动并测试它：

```text
/poteto-mode update the review skill so it flags missing migrations, and eval the change.
```

一开始就要求做 eval，能让这次编辑保持诚实。根据一次糟糕会话写出的修复容易对那次会话过拟合，改动多了 skill 就会漂移。eval 能在漂移交付之前抓住它。

[Eval playbook](../../skills/poteto-mode/playbooks/eval.md) 围绕一种失效模式设计，即观察者效应。知道自己正在被评估的 agent 行为会不一样。所以候选 agent 会在清理过的目录里收到一个看起来自然的任务，任务里绝不出现 "eval" 或 "candidate" 这些词，也绝不知道彼此的存在。一名裁判在中立标签下给所有输出打分；链式跟随行为按每个候选实际读过哪些文件来评分，而不是按它自己声称的内容。

在接受判定之前，亲自读完每一份输出。如果你不同意裁判，先怀疑评分标准，再怀疑自己的判断。

## 用 `/make-bot-ui` 构建 bot UI

有一个场景化 skill 面向 Grok Bot 用户。[`/make-bot-ui`](../../skills/make-bot-ui/SKILL.md) 构建一个小页面，页面上的按钮通过 webhook routine 唤醒 bot。例如，你可以滑动浏览一个评审队列，每次滑动都让 bot 对那一项执行操作。你机器上的一个服务器持有 webhook 的 sender key，所以这个 key 永远不会到达浏览器或聊天。这个 skill 还涵盖如何通过 Tailscale 暴露该页面。

**坑：** 不要因为某个 skill 表现不佳就在任务中途去改它。在它自己的 PR 里修好，让当前任务继续推进。和功能工作缠在一起交付的 skill 改动，评审看不见，也无法评估。

下一页：[食谱与坑](./10-recipes-and-pitfalls.md)。

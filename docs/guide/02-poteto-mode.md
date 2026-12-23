# 让工作走 `/poteto-mode`

`/poteto-mode` 是正门。你给它一个目标，它从 22 个 playbook 里匹配一个，把该 playbook 的步骤复制进 todo 列表，并在步骤需要时调用其他 skill。本页教你一个好的 prompt 长什么样，以及它其实可以有多短。

![一名调度员扳动开关拉杆，把轨道手摇车上的机器人引向亮着灯的闸口，上方是 /poteto-mode 发车板，写着 BUG FIX、FEATURE 和 INVESTIGATION。](./images/router.jpg)

## 你的 prompt 会经历什么

```mermaid
flowchart TD
    A[Your prompt] --> B[poteto-mode]
    B --> C[Read the Principles section]
    C --> D{Match the task}
    D -->|Read-only question| E[Investigation]
    D -->|Defect| F[Bug fix]
    D -->|New behavior| G[Feature]
    D -->|Structure only| H[Refactoring]
    D -->|Measured slowness| I[Perf issue]
    D -->|Large work or no match| J[figure-it-out]
    E --> K[Verify and report]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
```

这张图展示的是常见路线。此外还有这些 playbook：围绕某个指标做 hillclimb、诊断运行时症状与已采集的 trace、原型、visual parity、编写和评估 skill、自主运行、开 PR、把 PR 或 stack 推进到可合并（babysit）、交付已验证的 stack、在 autopilot 下运行 PR 队列或 stack、session pickup、安全暂停、多阶段计划和 worktree 清理。[playbook 目录](../../skills/poteto-mode/playbooks/) 里有完整集合。

## 说目标，别讲仪式

你不需要写规格文档。说出哪里不对或你想要什么，再加上你已经知道、能帮 agent 省时间的信息：

```text
/poteto-mode users get two notifications after a retry. repro first, then fix and verify.
```

这是一个 Bug fix prompt。「repro first」是一个真实的约束，不是客套，playbook 会遵守它。看着 todo 列表被 Bug fix 的步骤填满。

## 一个 prompt 里放什么

一个有用的 prompt 最多包含五样东西，每样一句话就能说完：

- **目标。** 说出哪里不对，或你想要什么。
- **完成标准。** 它必须能通过或失败。「写得更好一点」和「在这上面干一个小时」都不是可检验的标准。
- **你想看到的证据。** 索要真实的命令输出、流程录像、存储下来的值，或改动前后的数字。
- **你已经知道的信息。** 一个症状、一个复现步骤、一行日志或一个链接，都能省掉 agent 的一次搜索。
- **真实的约束。**「repro first」「don't change any code yet」「zero behavior change」「let me review before proceeding」每一条都会改变 agent 的行为。

下面这段 prompt 包含了全部五样：

```text
/poteto-mode the csv export drops its last row since yesterday's deploy. failing job id is 4812. repro first, then fix. done means the 60k-row fixture exports every row. show me the row counts before and after.
```

有两样东西值得省掉：

- **怎么做。** 说清楚要达成什么，给 agent 留出空间，去找比你选的更好的路径。列一串 skill 也一样，下面的坑会讲到。
- **一开始先别说你对原因的理论。** 说出猜测会把搜索范围缩小到你指的地方。先让 agent 复述问题，再分享你的直觉。

面对信息嘈杂的报告，比如很长的 thread 或含糊的 bug，把复述作为第一步：

```text
/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.
```

误读会在复述里暴露出来，而且是在任何代码出现之前。在那里纠正，代价只是一条消息，而不是一次错误的修复。如果只要复述、不要 playbook，运行 [`/in-your-own-words`](../../skills/in-your-own-words/SKILL.md)。它会复述 agent 认为你的目标是什么、你想解决什么问题。

拿不准一段 prompt 是否瞄准了正确方向时，发送前先对它运行 [`/sharpen`](../../skills/sharpen/SKILL.md)：

```text
/sharpen write a migration guide for the v2 config format.
```

agent 会说明：一个顶级专业人士会做哪些你没要求的事，他们会从什么最原始的材料入手，会用什么方法和工具，以及除了你或 agent 之外，还有什么能证明结果是对的。然后它改写你的 prompt，把这些问题原样提给 agent，更深，但不更长。改写后的 prompt 要求 agent 对任何能靠实验裁决的选择先做原型，并根据自己观察到的结果推荐一个选项，把产品与偏好选择留给你。它不执行任务。读一遍改写，然后把它发出去，例如用 `/poteto-mode`。

当你说不清自己想要什么时，先对你的描述和文件运行 [`/reframe`](../../skills/reframe/SKILL.md)：

```text
/reframe the settings page saves some fields right away and others only on submit, and people lose edits.
```

agent 会给出 8 到 12 个专业术语，按每个术语能多大程度改变你要构建的东西排序。每个术语都附带你所描述内容中它命名的部分、一个使用它的真实项目（链接已核实），以及它能让你向 agent 提出什么要求。它还会从 2 到 3 个邻近领域借用解决过同类问题的术语，并说明每个类比在哪里失效。然后用新词汇改写你的描述。把改写发出去，或对它运行 `/sharpen`。

## 简短地追问

当对话里已经带着上下文时，prompt 可以缩到几乎什么都不剩。下面这些都足够：

```text
/poteto-mode do it
```

```text
continue
```

```text
keep going until done
```

简短之所以有效，是因为 playbook 掌握着结构，而 Custom Mode 让 `/poteto-mode` 每一轮都留在上下文里。[配置 pstack](./01-setup.md#run-your-first-task) 展示了如何开启 Custom Mode。你的话承载意图，skill 承载严谨。

## 用「new task」切换任务

长对话会积累上一个任务的上下文。当你换话题时，说出来：

```text
/poteto-mode new task. figure out why the cache entry survives logout. don't change any code yet.
```

「new task」告诉 `/poteto-mode` 重新匹配，而不是继续上一个 playbook。「don't change any code yet」把这次任务钉在 Investigation 上。没有这两个短语时，一个正处在 Feature 中途的 mode 往往会把你的问题当成下一个 feature 步骤。

## 给并行工作各自独立的机器

如果你在同一台电脑上对同一个仓库运行多个 agent，它们会争抢工作树、端口和构建输出。最干净的隔离方式是 [cloud subagent](https://cursor.com/docs/subagents#cloud-subagents)。每个 cloud subagent 都有自己的 VM 和 branch，可以安装依赖、运行你的应用并录制结果视频，而不碰你的机器。在任务前输入 `/in-cloud`，或者让父对话把工作交给 cloud subagent。

当工作必须留在本地时，提前要求一个 worktree：

```text
/poteto-mode new task. branch off <base> in a fresh worktree, then port the parser change there.
```

每个任务都在自己的 branch 和 worktree 里，意味着没有 agent 会踩到另一个 agent 的文件。worktree 占用磁盘和机器资源，所以一台笔记本电脑一次只能跑少数几个。[Opening a PR playbook](../../skills/poteto-mode/playbooks/opening-a-pr.md) 做代码改动时本来就在 worktree 里工作，所以大多数时候，只有特定的 base 或位置很重要时你才需要提这一点。

worktree 会越积越多。磁盘紧张时，可以这样问：

```text
/poteto-mode what's eating my disk? prune the worktrees that are safe to prune.
```

[Worktree cleanup playbook](../../skills/poteto-mode/playbooks/worktree-cleanup.md) 按合并状态、未提交的工作以及还有哪些对话在碰它，对每个 worktree 分类。它只删除这些证据允许删除的 worktree，对任何持有未提交工作的 worktree 会停下来等你决定。

## 让它继续跑

当你离开时，说清楚怎样算完成，然后走人：

```text
/poteto-mode im stepping away. keep going until the migration check reports zero old callers. log your decisions.
```

你之后要审查的工作会路由到 [`/figure-it-out`](../../skills/figure-it-out/SKILL.md)，它设计这次运行的各个阶段，并维护一份 [`/show-me-your-work`](../../skills/show-me-your-work/SKILL.md) 决策日志。[在你睡觉时跑活](./07-overnight.md) 覆盖了完整的过夜契约。

**坑：** 不要在 prompt 里罗列 skill（「use /architect, then /arena, then /interrogate...」）。playbook 已经排好了它们的顺序，手写的顺序通常会重排或漏掉 playbook 原本会保留的步骤。只有你想覆盖某个具体选择时，才点名 skill。

完整路由规则读 [`poteto-mode`](../../skills/poteto-mode/SKILL.md) 本身。

下一页：[理解代码](./03-understand.md)。

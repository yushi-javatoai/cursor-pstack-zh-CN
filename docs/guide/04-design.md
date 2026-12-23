# 先设计，再写代码

对困难设计只做一次尝试，会把模型想到的第一个形状锁死。`/architect` 在实现之前敲定类型和边界。`/arena` 对同一份任务简报运行多次尝试并合并最好的部分。`/interrogate` 让其他模型尝试攻破结果。当任务是覆盖面而不是设计综合时，`/swarm` 扇出切片或竞速，并汇总它们的结果。

最常见的两个设计错误是：直接采用 agent 的第一个设计，以及打磨一份没有代码验证过的计划。本页同时修正这两点。你通过代码来做计划。原型回答悬而未决的问题，README 或教程设定目标，书面计划放在最后。

![三个机器人各自在桌前绘制相互竞争的桥梁模型，上方分别是 /architect、/arena 和 /interrogate 面板，一个拿着写字板的评审机器人抱着怀疑的态度检查。](./images/design.jpg)

## 用 `/architect` 敲定形状

```text
/architect design the import pipeline before writing any code. i care most about how callers use it.
```

[`/architect`](../../skills/architect/SKILL.md) 先追踪这次改动触碰的每一个系统。然后勾画两种不同的形状，各自带有类型、签名和模块边界，并选出满足以下条件的那一种：每份状态只有一个所有者，每项任务只有一种做法，调用方需要知道的最少。对于大型或有争议的设计，它会运行 `/arena`，而不是独自勾画。如果你想在任何代码之前先看到设计，就在 prompt 里说明。

代码开始后，设计并非神圣不可改。如果同一个 workaround 反复出现，`/architect` 会重新设计，而不是绕着它打补丁。

## 用 `/arena` 扇出多次尝试

```text
/arena take my prompt to the arena verbatim. i want to compare their proposals with yours.
```

[`/arena`](../../skills/arena/SKILL.md) 是底下更通用的工具。N 个 subagent 并行尝试同一份设计或代码任务简报，各自写入自己的 worktree 或目录。一个来自其他模型厂商的只读评判者按评分标准为每个候选打分。当其他厂商的模型都无法运行时，协调者跳过评判者，自己挑选基底。协调者从头到尾读完每个候选，选出一个基底，把落选者最好的想法嫁接进来，并验证结果。

```mermaid
flowchart LR
    A[One task] --> B[Configured panel]
    B --> C[Candidate 1]
    B --> D[Candidate 2]
    B --> E[Candidate N]
    C --> F[Cross-judge]
    D --> F
    E --> F
    F --> G[Pick a base]
    G --> H[Graft the best parts]
    H --> I[Verify]
```

面板来自你的 [`/setup-pstack`](../../skills/setup-pstack/SKILL.md) 配置，你可以按任务调整。决定重要时多要几个候选，不重要时少要几个：

```text
/arena this, 5 candidates. the cache key format is expensive to change later.
```

## 用 `/swarm` 覆盖切片与竞速

```text
/swarm check every package under packages/ against its check.sh. one worker per package. one report.
```

[`/swarm`](../../skills/swarm/SKILL.md) 把 N 个 worker 扇出到相互独立的切片、覆盖矩阵、gauntlet 赛道、探索分区，或已声明的竞速参赛分支上。每个 worker 拿到自己的范围和检查，然后报告 `PASS`、`ISSUES` 或 `BLOCKED`。父级等待这些 worker，返回一份紧凑的报告，其中包含任何缺口或掉队情况。

当并行能换来覆盖面，或能让独立检查竞速时，就用它。`/arena` 给每个 worker 同一份设计或代码任务简报，然后挑选基底并嫁接最好的部分。`/swarm` 覆盖切片，或按事先声明的选择规则运行竞速。它不搞挑选基底和嫁接那一套仪式。

## 用 `/interrogate` 攻破它

```text
/interrogate the whole branch, but skeptically. no nitpicks unless it's an actual bug or regression.
```

[`/interrogate`](../../skills/interrogate/SKILL.md) 把改动及其意图交给配置模型上的对手们，每个对手都尝试用针对真实代码的一次运行来攻破它。不同的对手会发现不同的失败。一个发现只有在重跑其命令、确实展示出破坏意图的失败时才能存活。报告列出每个经核实的发现以及找出它的对手，然后列出每个对手丢弃了什么以及为什么，并且不做任何应用。

也要读 Dropped 列表。你可以推翻判定。

## 用原型代替争论

绝不要直接采用第一个设计。多要几个，并根据看得到的证据来挑：

```text
/poteto-mode prototype a few options for the new dropdown menu. take screenshots or videos for me to compare.
```

[Prototype playbook](../../skills/poteto-mode/playbooks/prototype.md) 在临时目录里搭出用完即弃的草图，把各个变体放进同一个切换器后面，逐个驱动，并截取截图或计时。它对行为和算法同样有效，不只是 UI。原型就是用代码做计划。它让 agent 靠运行东西来自行回答悬而未决的问题，而不是来问你，也给一个你原本想不到的选项留出空间。

同样的思路可以放大到真实设计。把 `/architect` 和原型配对，并保留一道评审关卡：

```text
/poteto-mode we need rate limiting for external webhooks. /architect it first, and answer open questions with prototypes. let me review before proceeding.
```

不要把对手浪费在抽象计划上。`/interrogate` 会丢弃运行没有证明的每个发现，所以一个背后没有代码的计划没什么可让它们攻破的。让原型来敲定问题，然后评审实际构建出来的东西。

## 共享代码先写 README

对于其他代码会使用的 package 或 API，从用户会读的文档开始：

```text
/poteto-mode write a tutorial for how i would use the new config package first. then /teach me why it beats the current one.
```

先写教程会强迫你站在调用方视角。你向假想的用户描述 API，再反推实现。这份文档还成为 agent 对照检查自己工作的具体目标。当文档本身很重要时，点名 [`/technical-writing`](../../skills/technical-writing/SKILL.md)，让教程保持是教程，而不是同时漂移成 reference 和 explanation。

## 设计敲定后再做计划

pstack 故意没有 planning skill。当你确实想要一份书面计划时，在设计敲定之后再要：

```text
/poteto-mode turn this design into a plan. small verifiable PRs, each with its own verification steps.
```

[Multi-phase plan playbook](../../skills/poteto-mode/playbooks/multi-phase-plan.md) 用原型敲定任何剩余的悬而未决问题，然后为每个 PR 写一节，每节都以改动能正常工作的证据收尾。仅有一套通过的测试不算这样的证据。计划本身就是交付物。playbook 不实现计划，只有你说开始时才动手执行。

做迁移时，在 prompt 里写明标准：

```text
/poteto-mode plan the migration of our ui library to the new styling system. small verifiable PRs, each with visual regression checks. the result must match the original exactly, bugs included.
```

「bugs included」能防止迁移途中悄悄顺手修东西，否则新旧输出就无法对比。对于跨越很多天的项目，你可以暂时把计划提交到仓库里，让其他 agent 看到正在进行的工作。工作合入后把它删掉。

## 一项任务值得做多少设计工作？

你可能想知道是不是每次改动都需要这些。不需要。大多数改动一样都不需要。一个粗略的梯子：

- 一个已经完成、但你不放心的小改动，只需要 `/interrogate`。
- 一个跨函数边界或改变所有权归属的改动，配得上 `/architect`；当设计很大或有争议时，它会带上 `/arena`。
- 一个独立决策，独立尝试会有帮助，比如命名、格式或算法，直接用 `/arena`。
- 覆盖矩阵、一组并行检查，或带声明参赛分支的竞速，用 `/swarm`。
- 一个你能靠运行点东西来回答的悬而未决问题，比如布局、时序或做法，用原型，而不是争论。
- 一个有争议、回头代价很高的设计，用 `/architect`，交付前再用 `/interrogate`。
- 跨越多个 PR 的工作，要一份计划，在设计敲定之后写。

`/poteto-mode` 已经会应用这个梯子。跨边界的工作会自动触发 `/architect`，所以你主要是在想要比默认更多或更少的审视时，才直接伸手去用这些 skill。

下一页：[构建并清理改动](./05-build-and-clean.md)。

---
name: figure-it-out
description: "在没有更窄的 playbook 适用时，设计一个可审计的 playbook：大规模迁移、雄心勃勃的多部分改动，或者人离开后要回来审查的工作。按任务规模调节严谨程度，运行假设循环，并记录决策。用于 /figure-it-out 或 'figure it out'。"
disable-model-invocation: true
---

# 自行设计 playbook

当任务匹配不上任何 playbook 时，就自己设计一个。写任何代码之前，交付物就是工作流本身：一组按任务调节严谨程度的阶段，它运行科学方法，并留下人离开后可以审计的决策轨迹。

## 开始

打开一份 todo 列表，第一项是阅读 **poteto-mode** skill 的 Principles 一节。然后把下面的阶段加为 todo。

## Phase A: 界定

先摸清事实，再投入。在能说出以下内容之前，不要开始运行：

- 写成可证伪谓词的完成定义（**prove-it-works** 原则 skill）。
- 量化后的范围：大致的单元数和工作量，加上摸底时暴露出来的阻塞项。
- 严谨等级，且宁可偏高。单向门和高 blast radius 的改动多给严谨，可逆的低风险步骤少给。严谨是关卡和产物，不是「try harder」。

在投入长时间运行之前，先呈现界定结果与取舍。可逆的工作直接推进（**never-block-on-the-human** 原则 skill），但数小时的运行值得设置一个检查点。

## Phase B: 设计工作流

拆解成原子的、可独立合入的单元。按未知风险最高者优先排序。脚手架和验证先于功能（**foundational-thinking** 原则 skill）。

- 在动手之前先搭好验证 harness，基线从改动前的状态采集，这样检查读起来就是「old value vs new value」。
- 对于单向门式的设计决策，运行 **architect** skill（它会运行 **arena**）。形状已经明确的机械性工作跳过这一步。在设计已经敲定后再跑一轮 arena 属于过度设计（**laziness-protocol** 原则 skill）。
- 决定哪些部分要扇出并行。只在 seam 之间并行，并给每个 worker 自己的 worktree 或 branch（**separate-before-serializing-shared-state** 原则 skill）。不要过度扇出。按 **poteto-mode** skill 的 Subagents 一节，为每项工作挑选 subagent 的推理等级。
- 把设计好的阶段清单写下来。人审查的就是这份清单。

然后执行这个设计。把它的步骤作为具体条目加进 todo 列表，放在 Phase C 和 Phase D 条目之间。按 Phase C 的循环纪律运行每一步，并把 Phase D 的日志穿插其中：每一步落地就记一行，而不是把整条轨迹留到最后再补。

## Phase C: 运行循环

每个单元都是一个实验。陈述假设，做最小的改动，在真实产物上按谓词测量，有推进就保留，没有就回滚。应用 **sequence-verifiable-units** 原则 skill：在开始下一个单元之前先验证当前单元，而不是把检查攒到最后。

- 通过检查产物来验证，绝不信任自述。某件事通过得太轻易时，先怀疑观察方法，再怀疑系统。
- 委托出去的工作要配一个裁判。如果 worker 钻了关卡的空子，就重置并加固约定。如果关卡本身就是错的，就在单独的改动里修好关卡，而不是绕开它。
- 判定只有三种：VERIFIED、NOT VERIFIED 或 INCONCLUSIVE。INCONCLUSIVE 不算通过。不要隐藏负结果。

## Phase D: 保留审计轨迹

通过 **show-me-your-work** skill 记录整次运行。figure-it-out 的工作通常足够大，值得把轨迹 commit 进去，让审查者能在 PR 里读到。轨迹加上 diff，才让人回来时能信任这项工作。

## Phase E: 验证并交回

在真实产品上按 Phase A 的谓词检查整体，而不仅仅看 harness。把任何反复出现的纠正编码成关卡、lint 规则、检查或脚本（**encode-lessons-in-structure** 原则 skill）。

**回复：** 你设计的 playbook、严谨等级及其理由、决策轨迹的路径、对照谓词已验证的内容，以及仍未解决的事项。

# 先理解代码，再改代码

修改你不理解的代码，是隐蔽回归上线的途径，这对 agent 和你一样成立。agent 失败通常有两种方式：要么误读了你想要什么，要么没有把工作做对的上下文。[一个 prompt 里放什么](./02-poteto-mode.md#what-goes-in-a-prompt) 解决第一种。本页解决第二种。

pstack 给你四种切入方式。`/how` 解释代码现在做什么。`/why` 挖掘代码为什么长成现在这样。`/teach` 把两者融合成一段讲解。`/recall` 重建你自己在某主题上的近期上下文。这四者也都要求 agent 用你能检查的话解释自己。这就是你监督一个可能比你更懂代码的 agent 的方式。

![一名侦探拿着放大镜研究机器蓝图，机器人们跑去取案卷；她身后的证据板把 /how 和 /why 下的线索连在一起。](./images/understanding.jpg)

## 从只读调查开始

原因不清楚时，要的是发现，不是修复：

```text
/poteto-mode investigate why background jobs time out every few hours. give me what we know, what data you used, and your best hypotheses. don't change any code yet.
```

「don't change any code yet」会把它路由到 [Investigation playbook](../../skills/poteto-mode/playbooks/investigation.md)。它追踪代码，对涉及动机的问题加上 `/why`，并返回带引用的解释。如果是在几个选项之间做选择，它会返回一份带权衡对照表的建议。要求说出「what data you used」会让 agent 把证据和猜测分开。当发现指向某个修复时，把修复作为新任务开始。

## 用 `/how` 追踪行为

```text
/how do we dedupe notifications? is there an n+1 when we look up subscribers?
```

问出你真正有的问题。[`/how`](../../skills/how/SKILL.md) 会阅读代码，以资深工程师带你熟悉这个子系统的水平来回答：运行时流程、关键类型，以及不明显的部分。它会启动一个只读 subagent 来探索代码并写出解释。

## 用 `/why` 挖掘历史

```text
/why was the retry limit set to five? does the reason still hold?
```

[`/why`](../../skills/why/SKILL.md) 从记录而不是代码中回答。它读取引入这段代码的 commit 和 PR 讨论，以及之后的每次改动；当线索稀薄时，还会查看其他来源。答案引用作者写下的原话，把 agent 自己的推断明确标为推断，并说明记录没有回答什么，因为「没有人写下原因」本身也是一种答案。

两者可以自然组合。当你怀疑历史能解释这团乱麻时，`do why first then how` 是一个好用的 prompt。

## 用 `/teach` 真正理解它

```text
/teach me how this PR changes retries. convince me it fixes the cause and not the symptom.
```

[`/teach`](../../skills/teach/SKILL.md) 适用于摘要不够用的时候。它会运行 `/how` 和 `/why`，改动小时也许只跑其中一个，并把发现编织成一段平实的讲解，一张图接一张图地搭建起来。值得反复借用「convince me」这种说法。它把讲解变成你可以检验的论证，而不是一次走马观花。

它对 agent 自己的选择也适用：

```text
/teach me why you implemented it this way and not with a queue. what did you trade off, and why?
```

教你也帮了 agent，收益和你一样大。一个必须解释自己工作的 agent，必须阅读代码并用证据支撑每个论断，而不是自信地陈述完就继续往下走。

## 用 `/recall` 重建你自己的上下文

```text
/recall catch me up on the export work from last week
```

[`/recall`](../../skills/recall/SKILL.md) 挖掘你自己的近期聊天，加上共享记录（issue、先前的修复、仍在触发的错误），返回一份关于现状和下一步的简报。你的旧对话保存着新 agent 缺乏的上下文，所以重新开始一个旧主题时，先加载它，再交出新的输入：

```text
/recall my work on the virtualized list from yesterday, then read this bug report.
```

如果你想恢复某一个特定的对话，那是下面的 Session pickup playbook，而不是 `/recall`。

## 用 Session pickup 接手先前的工作

当另一个 agent（或者上周的你）把一个 branch 留在了半途中：

```text
/poteto-mode take over this branch. read the decision log, figure out what's done, and continue from there. don't redo finished work.
```

[Session pickup playbook](../../skills/poteto-mode/playbooks/session-pickup.md) 把先前的轨迹当作权威。它重建 branch 状态和决策，指出恢复点，并对照原始目标验证继承来的说法，而不是从头重新推导一切。

**坑：** 不要因为「反正 agent 会读代码」就跳过本页的 skill。没有追踪出模型就开始编辑的 agent，往往会在第一个看起来合理的地方修复症状。先跑 `/how`，比再来一个 bug 便宜。

下一页：[设计改动](./04-design.md)。

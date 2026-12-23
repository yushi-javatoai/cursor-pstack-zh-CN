# 在你睡觉时跑活

这是前面所有内容的回报。一个你能信任它会验证自己工作的 agent，才是一个你能放心留它独自面对硬任务的 agent。让这件事安全的不是希望，而是一个可检查的完成条件、一个隔离的 worktree 或云端 agent，以及一份你早上会审计的决策日志。

![她在门口挥手道晚安，机器人让工厂继续运转，其中一个在 BUILD LOOP ACTIVE 标牌下更新墙上的 DECISION LOG 看板。](./images/overnight.jpg)

## 在跑循环之前先赢得信任

一个你不信任的循环，只会更快地产出未经检查的工作，而且每迭代一次，烂摊子就复利一次。在你放手让它跑之前，先确认它已经配得上这份信任：

- 你亲手做过一次这个任务，或者看过 agent 做过一次，所以你知道好的结果长什么样。
- agent 拥有你自己会用到的工具和信号：验证 skill、profiler、日志。
- 每个阶段都会证明自己的工作，并在工作不达标时停线。
- 你读过几份 transcript，并把重复出现的失败变成了工具、skill 或检查。

只有这四条全部成立之后，才让循环自主运行。在那之前，盯着它跑。

## 过夜契约

一份好的交接包含目标、完成条件、权限和一条逃生通道。它不需要很长：

```text
/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off <base>.
done means zero old callers, all parser fixtures pass, old api deleted.
keep a decision log. don't ask me before committing.
/loop until done. if you're truly stuck after a few hours, stop and write up why.
```

逐行看每句话给你买来了什么：

- 「im going to bed」是一次会话覆盖指令。agent 停止发问，继续干活。
- 「done means...」把目标变成每次迭代都能运行的检查。
- 「fresh worktree off `<base>`」让这次运行不会和你打开的其他任何东西撞车。
- 「don't ask me before committing」预先回答了 agent 否则会卡住等你的那个权限问题。
- `/loop` 是 Cursor 内置的唤醒机制，不是 pstack 的 skill。[Autonomous run playbook](../../skills/poteto-mode/playbooks/autonomous-run.md) 用它来在事件或心跳时重新检查完成条件。
- 逃生通道让它能在真正走进死胡同时停下并写下原因，这比八小时的创造性目标重释要好。

因为你会在离开之后评审这些工作，`/poteto-mode` 会把它路由到 [`/figure-it-out`](../../skills/figure-it-out/SKILL.md)，由它在写任何代码之前设计好这次运行的阶段，并把决策日志接进来。

要有意停止一次运行，就告诉 agent 暂停，或者说你即将下线或重启 Cursor。[Pause safely playbook](../../skills/poteto-mode/playbooks/pause-safely.md) 会完成当前步骤或从中退出，提交一个进行中的检查点，并写一份恢复说明。新的聊天窗口通过 Session pickup playbook 从这份说明接手工作。说「keep going」永远不会触发暂停。

## 循环整晚都在做什么

```mermaid
flowchart TD
    A[Check the finish condition] --> B[Make the smallest justified change]
    B --> C[Verify against the real artifact]
    C --> D{Progress?}
    D -->|Yes| E[Commit]
    D -->|No| F[Discard]
    E --> G[Log one decision row]
    F --> G
    G --> A
```

每次迭代：一个改动、一次检查、一行日志。没帮上忙的改动会被丢弃，而不是留着搭便车。进入平台期意味着换方向，而不是停下；完成条件也永远不会悄悄放宽来宣布胜利。

## 早晨审计

[`/show-me-your-work`](../../skills/show-me-your-work/SKILL.md) 是让这次运行可评审的关键。每一行记录时间、phase、决策、原因、证据指针和结果，写在一个 TSV 里，位于 `decisions.tsv`（当多次运行共享同一目录时，位于 `.audit/<task-slug>.tsv`）。它默认留在本地。当工作足够宏大、评审者需要这条轨迹才能信任结果时，把它提交进仓库。

你回来后，以评审的形式要这次运行的汇报：

```text
/show-me-your-work catch me up on what you did last night
```

在 skill 交出摘要之前，它会派生一个不同模型家族的评审者去读轨迹和 transcript，回复以 Attention 一节收尾，列出值得你细看的内容。先读这一节，再读它指向的日志行。你审计的是决策，不是把整晚重读一遍。

想要快速状态而不是审计，就在跑这项工作的那个聊天里运行 [`/ketchup`](../../skills/ketchup/SKILL.md)。它只读，用平实的话告诉你自你上一条消息以来发生了什么变化，并附上工作产生的截图和小图。然后它列出每个等你拍板的决定，比如一次合并、一次批准或在多个选项之间做选择，附上它的推荐、证据和风险，让你只凭这条回复就能决定。

## 当夜晚装着一个队列，而不是一个任务

上面的契约驱动一个任务走向一个完成条件。有些夜晚装着更多东西：一队列独立的改动，或一整套工程。两个 playbook 和一个 skill 把这同一份信任扩展到更大规模。

[Autopilot-full](../../skills/poteto-mode/playbooks/autopilot-full.md) 让一队列独立的 PR 一路跑到合并。每个 PR 配一个 owner agent，从构建一路带到合并，而且任何 owner 都不能只凭自己的判定就合并。一个由全新验证者组成的 swarm 检查 owner 代码就绪的 head。之后的 rebase 或小修复配一个全新验证者，只有新行为或很大的新 diff 才会再次调用整个 swarm。只有对即将合并的那份补丁给出干净判定，才授权合并：

```text
/poteto-mode full autopilot on this queue. each item is independent. i want them merged by morning.
```

[Autopilot-stack](../../skills/poteto-mode/playbooks/autopilot-stack.md) 是不带合并的 Autopilot-full。你醒来时看到的是已验证的 PR，每个都带着自己的判定，由你自己评审并合入。PR 只叠放在它所基于的 PR 上。如果你想在任何东西合并之前亲眼过一遍，就选它而不是 Autopilot-full：

```text
/poteto-mode autopilot these five changes, but don't merge. i'll land them in the morning.
```

一整套工程，比如跨多个 package 的迁移，没有自己的 playbook。`/poteto-mode` 把大型或跨领域的工作路由到 [`/figure-it-out`](../../skills/figure-it-out/SKILL.md)，由它为这项工作设计一次严谨的运行：

```text
/poteto-mode migrate every package to the new store. own it until each one is converted and merged. i'll check in twice a day.
```

## 并行运行多个项目

一个 [Cursor Project](https://cursor.com/blog/projects) 给一个协调者 agent 一条常驻 thread。协调者不写代码。它指挥 subagent，这些 subagent 默认在云里运行，所以你的笔记本电脑合上时工作也会继续。给协调者的 prompt 用 `/poteto-mode` 开头，它派生的 subagent 就会遵循 playbook。它启动的每个 agent 都会先读 [`worker.md`](../../skills/poteto-mode/worker.md)，所以 worker 会坚守 kickoff 设定的标准，对可逆的事自行拍板而不是问你，并开出可供评审的 PR。

几个有用的习惯：

- 给每一块工作一个自己的 Project，比如一个功能、一次迁移、一轮性能攻关或一次技术债清理。多个 Project 可以并排运行。
- 把相关的聊天拖进这个 Project，包括已经结束的。它们会成为其中每个 agent 的上下文。
- 在每个 PR 合并前给它一个验证 swarm，并让 Autopilot-stack 或 Autopilot-full 带着队列走。
- 向协调者要一份有数据支撑的计划，并让它在问你之前先用原型回答悬而未决的问题。

一条 prompt 可以承载整个 Project，从调研一直到执行：

```text
/poteto-mode refactor this repo so its architecture is more agent friendly. use /correct and /architect on past commits and review comments to find the mistakes agents make most here. use /recall for context from past chats. answer open questions with prototypes instead of asking me. come back with a plan backed by real data. once i approve it, run it with autopilot-stack or autopilot-full, and ask me which.
```

## 让循环自己启动

上面每个循环都还在等你来启动。一个定时或事件驱动的 automation 去掉了这一步。软件维护可以拆成很适合这样做的几个阶段：triage 一份报告、复现它、修复它、验证修复。两条规则让这样一条流水线值得信任：

- 每个阶段都能停线。triage 可以判定报告描述的是预期行为，复现环节可能复现不出来，修复者可以判断改动风险太高。这些结果每一个都有用，因为它阻止坏工作流到下一阶段，到了那里再撤销代价更大。
- 每个阶段都交接证据。复现环节附上故障状态的截图和视频，修复环节附上前后对比证明。这样人类在读到第一行代码之前，就能检查 agent 修的是不是对的东西。

pstack 把它作为一套休眠的 [automation 包](../../automations/benny/README.md) 随附，面向 Slack issue 报告。一个 automation 对每份报告做 triage。另一个复现已确认的 bug，并可能准备一份小的修复草稿。指一个 agent 去读它的 [`FOR_AGENTS.md`](../../automations/benny/FOR_AGENTS.md)，并点名目标仓库，就能把它配置起来。

**坑：**时长不是完成条件。「work on this for 4 hours」没有给 agent 任何可检查的东西，你醒来时得到的会是四小时的动作，而不是一个结果。给 `/loop` 一个能通过或失败的谓词。

下一页：[用原则名称纠偏](./08-principles.md)。

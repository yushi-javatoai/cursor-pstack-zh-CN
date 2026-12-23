---
name: interrogate
description: "用于 \"interrogate\"、\"adversarial review\"、\"multi-model review\"、\"challenge this\"、\"stress test this code\"、\"find blind spots\" 或 \"tear this apart\"。对抗者试图攻破一项改动或一个设计，只有被一次运行证明的发现才能存活。"
disable-model-invocation: true
---

# 对抗审查

对抗者试图攻破一项改动或一个设计。只有被一次运行证明的发现才能存活。汇报这些发现。不要动手修复。

## 界定

范围就是用户点名的内容。否则就是从该 branch 与 base branch 的 merge base 起、一直到工作区为止的 branch diff。用 **in-your-own-words** skill，根据用户的消息、commit 和 PR 描述，陈述意图。意图不清楚时问用户。

## 扇出

运行 **arena** skill 的 Phase A 第 3、4 步和 Phase B，但做四处改动。读取 `interrogate reviewers` 那一行，而不是 `arena runners`。把范围内未提交的改动复制到每个 worktree。以 `generalPurpose` 派生每个对抗者。用范围、意图和下面这份任务简报，替代 arena 的任务与理由说明：

> 攻破这项改动。用一次针对真实代码的运行来证明每个发现，比如失败的测试、复现脚本，或显示出错误行为的命令输出。如果是设计或计划，就运行原型或探测当前代码树。把复现留在你自己的 worktree 里。汇报每个发现时，给出标题、确切的命令、它打印的输出，以及意图所要求的输出。凡是没运行过的东西都不要写。风格、命名、结构，以及需要未来改动才能产生影响的风险，都属于不写的内容。没有任何发现也是有效的结果。

## 验证

按 arena 的 Phase F，通过重新运行命令来验证每个发现。当输出显示出失败、且该失败破坏了意图时，保留这个发现。其余的都丢弃。合并根因相同的发现。

跳过 arena 的 Phase C、D、E。不同的对抗者会发现不同的失败，所以最终保留所有已验证的发现，而不是某一个对抗者的清单。

## 输出

- **Intent**：复述的结果。
- **Findings**：对每个已验证的发现，给出命令、输出、它如何破坏意图，以及发现它的对抗者。没有发现存活时，说 "no verified findings"。
- **Dropped**：对每个对抗者，给出被丢弃发现的数量和原因。

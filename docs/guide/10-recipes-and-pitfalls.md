# 食谱与坑

值得照抄的 prompt，加上每个人都会犯一次的错误。把路径和完成条件换成你自己的。这些食谱故意写得随意，因为实际输入时就是这么打的，而 skill 能很好地读懂意图。

![她品尝一道做好的菜，机器人们正照着一本食谱盒做饭，吧台上方钉着写有 /how、/tdd 和 /loop 的卡片。](./images/recipes.jpg)

## 理解一个陌生的子系统

```text
use /how first to understand how this initialization works. then use /why to figure out why it broke recently.
```

先讲机制，再讲历史。每份 skill 的报告都会告诉你它搜索了哪些来源，让你知道答案的依据是什么。

## 在碰代码之前先复述一份嘈杂的报告

```text
/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.
```

误读会在复述里暴露出来，这时纠正它只需一条消息。在 agent 说出它自己的理解之前，先藏好你的推测。`/in-your-own-words` 只要求复述，不运行 playbook。

## 发送之前先磨深 prompt

```text
/sharpen write the onboarding doc for the new billing service.
```

agent 会说出专家会做但你没要求的事：他们会从哪里取材、用什么方法和工具，以及用什么外部检查确认结果正确。它交回一段改写后的 prompt 来要求这些内容，但不执行任务。读起来顺了，再发送改写后的版本。

## 先做原型再挑选

```text
/poteto-mode prototype a few options for the settings layout. put them behind a switcher and send me screenshots of each.
```

你从能运行的东西里挑选，而不是从描述里挑。agent 会在过程中自己回答布局和时机上的问题。

## 把定下来的设计变成计划

```text
/poteto-mode turn this design into a plan. small verifiable PRs, each with its own proof.
```

等设计定下来之后再提这个要求。计划就是交付物，而且它会点名由哪个 playbook 来执行。

## 为设计征求第二意见

```text
ask /arena for a second opinion on this thread and our approach
```

你当前的设计会成为几个候选之一，综合结果会告诉你评审面板是找到了更好的方案，还是确认了你已有的方案。和推翻代价高昂的设计相比，这点成本微不足道。

## 并行检查相互独立的切片

```text
/swarm check every package under packages/ against its check.sh. one worker per package. one report.
```

每个 worker 负责一个 package。父 agent 等待每个切片完成，返回一份 `PASS`、`ISSUES` 或 `BLOCKED` 报告，而不是原始 worker 输出的堆砌。

## 带着怀疑审查一个 branch

```text
/interrogate the whole branch, but skeptically. don't change anything yet. no nitpicks unless it's an actual bug or regression in behavior.
```

这些限定语确实在起作用。"don't change anything yet" 让它保持只读，挑剔规则则预先过滤噪声，让经过证实的发现值得你花时间。

## 通过一个失败的测试来修 bug

```text
/poteto-mode repro the duplicate write first. if there's a cheap test path, /tdd it. then fix and rerun.
```

"if there's a cheap test path" 这句很关键。硬用脆弱的 mock 凑出一个测试，证明力不如运行真实命令，playbook 也允许这么说。

## 带证据地复现并修复一份报告

```text
/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.
```

"if it repros on main" 让这次运行在 bug 已经消失时提前停止。录像让你在读 diff 之前就能检查修复效果。

## 证明一条测试很少触及的性质

```text
/create-formal-verification-skill the retry queue. a message must never be delivered twice.
```

你会得到：一条在声明范围内对每种情况都检查过的性质；如果代码已经违反它，还会得到一个用你代码的语言表述的反例；以及一个项目本地的 skill，下一个 agent 在这段代码有任何改动时都会运行它。

## 发布数字之前先审查它

```text
/benchmark-checklist vet this 40% speedup before it goes in the pr description
```

你会得到更快、更慢、无可测差异或结论不明这几种结果之一，并附上运行次数、数值范围，以及是什么限制了这个数字。

## 不再反复纠正同一个错误

```text
/correct agents keep adding new config flags without registering them in the schema
```

修复会以架构、类型、lint 或测试的形式落到仓库里，下一个 agent 就无法再犯这个错误。

## 只问怎么做，不启动工作

```text
/poteto-help how do i get poteto-mode to stay on every turn?
```

你会得到一个答案、一段可以直接发送的 prompt，以及答案出处的链接。在你发送那段 prompt 之前，什么都不会运行。

## 离开时让一次运行保持诚实

```text
im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning.
```

完整契约见[过夜运行页面](./07-overnight.md)。当任务和完成条件已经在对话里时，简短版本就能生效。

## 把跑偏的运行拉回正轨

纠偏的 prompt 只需一行：

```text
i said the goal is to repro. i did not ask for a fix yet.
```

```text
apply prove it works. show me the real output, not the build log.
```

```text
/unslop that, no emdashes
```

你很少需要更多话。你需要的是正确的名字，而[原则页面](./08-principles.md) 就是这份词汇表。

## 用平实的话拿到回复

```text
/bro
```

这就是完整的 prompt。[`/bro`](../../skills/bro/SKILL.md) 像一个人对另一个人说话那样重述最后一条消息，不用行话，而且更短。当一条回复技术上很详尽，你却依然不知道它在说什么时用它。

## 跟进一个你放着不管的聊天

```text
/ketchup
```

[`/ketchup`](../../skills/ketchup/SKILL.md) 用平实的话告诉你自你上一条消息以来发生了什么变化，然后列出每一项在等你做的决定，附带它推荐的选择、证据和风险。它在汇报期间不做任何改动。

如果想改成看视频版的进展汇报，运行 [`/ketchup-video`](../../skills/ketchup-video/SKILL.md)。它用一段带字幕的幻灯片短视频展示发生了什么，并在视频下方以文字列出在等你做的决定。

## 常见的坑

- **在 prompt 里逐个点名 skill。** "use /architect then /arena then /interrogate" 会重排 playbook 已经排好的步骤顺序。说出目标和约束即可。只有想覆盖默认行为时，才点名 skill。
- **模糊的完成条件。** "make it better" 让 `/loop` 无从检查。给出一条能通过或失败的命令或产物。
- **先抛出你对原因的猜测。** 你指向哪里，agent 就到哪里搜索。先让它复述问题，再分享你的直觉。
- **拿到第一个设计就采用。** 一次尝试就会锁定模型想到的第一个形状。要求做原型或走 `/architect`，再根据证据来挑。
- **打磨一份抽象的计划。** 对没有代码支撑的计划做对抗性评审，只会凭空造出永远不会发生的风险。先用原型敲定悬而未决的问题，再去评审真正建出来的东西。
- **让并行 agent 共用同一个 worktree。** 它们会互相覆盖，而且没人分得清哪个 agent 改了什么。把它们作为 cloud agents 运行，或者直接说 "own worktree per attempt"。
- **在信任循环之前就开始循环。** 一个无法验证自己工作的循环，只会让未经检查的工作跑得更快。先让验证 skill 正常工作起来。
- **相信一个未经审查的数字。** 预热的缓存或跳过的代码路径都能伪造出加速效果。在这个数字被用到任何地方之前，先运行 `/benchmark-checklist`。
- **靠手工纠正同一个错误。** 聊天里的一次纠正只帮了一次运行。`/correct` 会修好仓库，让之后的运行不再重复它。
- **拿 `/arena` 来做覆盖。** `/arena` 重复执行同一份设计或代码任务简报，然后挑一个基础版本，嫁接入最好的部分。`/swarm` 则对切片或明确声明的参赛分支进行划分，再汇总成一份报告。
- **接受每一条 review 评论。** 机器人和人类都会把真正的发现和噪声放进同一张清单里。`/interrogate` 只保留经重跑证实的发现，并列出丢弃了什么以及原因，无论接受还是丢弃，你都可以推翻它的决定。
- **把 `auto` 当成模型 slug。** `auto` 和 `inherit-parent` 的意思是 "omit the model field so the subagent inherits the parent chat model"。[配置](./01-setup.md) 一节介绍了各个角色。
- **根据一次全绿的构建就汇报成功。** 构建只能证明它能编译。要求看到真实的命令、流程、存储值或 profile，并期待回复里给出证据。
- **随手写一个 `SKILL.md`。** 让它走 [Authoring or modifying a skill playbook](../../skills/poteto-mode/playbooks/authoring-a-skill.md)，这样校验和评审才会发生。

这份指南就到这里。如果你是跳着读的，回到 [配置](./01-setup.md) 运行一个真实任务。习惯靠用出来，不靠读出来。

返回[指南索引](./README.md)。

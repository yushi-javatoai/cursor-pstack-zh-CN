# 验证结果并开 PR

「它能编译」不是证据。[Prove It Works 原则](../../skills/principle-prove-it-works/SKILL.md) 让 agent 在汇报成功之前先检查真实产物，而你的工作是让「真实产物」变得可检查。本页涵盖：说明完成条件、审查测得的数字、为你的应用生成验证 skill、对测试很少触及的性质做形式化验证、开 PR，并一路推进到合并。

在大多数 agent 工作里，验证是最慢的一步，因为它通常是那个要等人的步骤。让 agent 有能力自己做验证，你就不再是瓶颈。跳过它，多跑几个 agent 只会让你多出一堆未经检查、等你评审的工作。

![一架原型飞机飞过真实的测试航线，她用秒表计时，机器人负责拍摄并按清单核对整趟运行；终端显示 verify: pass, evidence: captured。](./images/verification.jpg)

## 一开始就说明完成条件

在第一条 prompt 里写清什么算完成，用什么措辞都行：

```text
/poteto-mode add json output to this command. text output stays byte-identical, the json parses, both run against the sample project. show me the evidence.
```

现在 agent 有了三项可以运行的检查，而不是一种要去满足的心情。回复回来时，应该带着确切的命令和输出。如果某项检查跑不了，好的回复会说「inconclusive」。没有证据却自信满满的回复，是一个危险信号。

让检查匹配改动：

- CLI 改动：运行真实命令。
- UI 改动：在运行中的应用里走一遍被改动的流程。当必须与参考逐像素一致时，[Visual parity playbook](../../skills/poteto-mode/playbooks/visual-parity.md) 会把截图与冻结的基线做 diff，而不是凭肉眼判断。
- 解析器或迁移：重放一份保存的输入。
- 性能改动：对比改动前后的 profile。
- 存储改动：读回写入的值。

把证据作为你自己能检查的产物要过来：先失败后通过的测试、前后对比视频、trace、截图。如果修复已经合入，就在 main 上再要一遍同样的检查。产物胜过听起来合理的解释，因为你可以直接质疑它，不必重放整次运行。

对于你不太放心的小 diff，[`/blast-radius`](../../skills/blast-radius/SKILL.md) 会找出它可能在别处破坏什么。它会找出让这个改动安全的那一个事实，并通过运行代码来证明它，而不是靠论证。

## 用 `/benchmark-checklist` 审查测得的数字

前后对比的数字是最容易被无意弄错的证据。一边是热缓存、一边是 debug 构建，或者工作根本没在计时区间内发生，任何一样都能造出一个很有说服力的加速比。在汇报一个数字或据它行动之前，先输入：

```text
/benchmark-checklist vet the export speedup before it goes in the pr
```

[`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) 会问七个问题，并要求每个问题都有来自一次运行的证据：

1. 限制这个数字的是什么，为什么不是它的两倍？
2. 每一侧运行时都按生产环境的方式调优了吗？
3. 结果有没有突破物理限制，比如磁盘带宽或核数？
4. 有没有哪里报错或返回了错误的输出？
5. 交替运行能复现吗，有没有中位数和范围？
6. 它端到端有影响吗，在用户等待的那条路径上？
7. 这项工作真的发生在计时区间内吗？

它返回的判定是 faster、slower、no measurable difference 或 inconclusive，并附上运行次数、范围和限制因素。如果它说不出限制因素，或者某一侧没调优，它就会说 inconclusive。`/poteto-mode` 在 Perf issue 和 Hillclimb playbook 内部已经会运行这份清单，所以只有当你测了它们之外的东西，或别人的数字好得不真实时，才需要自己输入。它是 [Explain the Number 原则](../../skills/principle-explain-the-number/SKILL.md) 的可操作形式。

## 创建项目级验证 skill

上面 UI 那一条里藏着一个真实需求：agent 需要一种脚本化的方式来驱动你的应用。如果你的项目已经有了，很好。如果没有，运行：

```text
/create-verification-skill
```

[`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 采访的是仓库，不是你。它会弄清楚用户会碰到什么、应用在本地如何启动、能用什么来驱动它（优先用现成的 harness，否则用浏览器加 CDP、PTY 或纯 HTTP）、什么证据能证明行为，以及两个实例能否并排运行。它只问你代码回答不了的问题。

它会写出 `.cursor/skills/verify-<app>/`，里面是面向 agent 的说明，包含确切的 Launch、Doctor、Drive、Evidence 和 Cleanup 章节，以及为它随附的任何脚本准备的 Helpers 章节；还会在 `features/` 下写一份 feature map，索引应用有哪些功能、什么结果能证明每个功能可用。这个 skill 随附一个[完整的 feature-map 示例](../../skills/create-verification-skill/references/feature-map-example/)，包含一份 README 索引，以及每个功能一个文件、使用四个规定的 H2 标题。在交付之前，生成器会端到端地证明这个 skill 一次：启动、doctor 检查、驱动一个功能、采集证据、清理，然后确认证据在清理后仍然保留。如果这次证明失败，不要使用它的输出。

从这以后，「在应用里验证」就是任何 agent 在这个仓库里都能执行的步骤，不需要再有一场准备对话。想要特定形式的证据时，就在 prompt 里点名它：

```text
/poteto-mode build the bulk-archive action. use /verify-<app> to verify your changes and show me a video and screenshots as proof.
```

```text
/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.
```

验证 skill 可用之后，一次 [`/swarm`](../../skills/swarm/SKILL.md) 可以按 feature-map 条目拆分一整轮验证并汇总结果。一群验证者还能在足够大的样本上确认一次性能收益，或者在 PR 交付之前对应用做 fuzz，找回归。

把验证 skill 当作基础设施，而不是一次性的东西。把它提交进仓库，这样团队里的每个人、每个 agent 都用同样的方式驱动应用。然后 [build the lever](../../skills/principle-build-the-lever/SKILL.md)。当 agent 不断写一次性脚本来点击应用时，改为要一个小巧的 control CLI，让 skill 去调用它。agent 花的 token 更少，每次运行也都变得可重复。agent 用得顺手的 CLI 有这些特点：

- 少量可组合的命令，每条都干实事，而不是一堆薄命令。
- 任何破坏性操作都有 `--dry-run` 选项。
- 子命令逐步展开功能，而不是一次全摊开。
- 错误信息会说明该怎么做。
- 丰富的 `--help` 文本。
- 机器可读的输出，比如 JSON。

顺手把开发环境搭建也变成可重复的：种子数据、测试用户，以及一条每次都把环境以同样方式拉起来的命令。

## 让验证 skill 保持诚实

应用会变，feature map 会过时。至少每天运行一次，最好交给一个定时 automation，这样没人需要记着这件事：

```text
/maintain-verification-skill
```

[`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md) 审计生成出来的 skill：并行地给每个功能配一个只读的源码阅读者，然后做一次实时走查，驱动每个已映射的功能。它只以三种结果之一收尾。`clean` 表示覆盖完整，没有需要交付的东西。`changed` 表示提交一个只含已证实修正的 PR，范围限于验证 skill 自己的目录。`blocked` 会说出阻塞项。它从不编辑产品代码。如果实时走查发现了产品回归，它会报告这个回归，而不是用一次文档编辑把它藏起来。

## 用形式化验证 skill 证明一条性质

验证 skill 证明的是你驱动到的路径。有些 bug 住在没人驱动的路径上：两次重叠的重试、在写入中途过期的锁、乱序到达的状态变更。测试很少触及这些情况。对于这类 bug 代价很高的代码，运行：

```text
/create-formal-verification-skill
```

[`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 从代码里挑目标：一个代码许下的承诺，打破它会伤害用户，而且测试很少触及能打破它的情况。它挑最强的目标，不是最容易验证的目标。也可以点名一个区域或一个 bug，从那里开始：

```text
/create-formal-verification-skill the job lease and retry logic. a job must never run twice at once.
```

问题决定工具。事件会不会以糟糕的顺序发生，这类问题适合在设计的小模型上跑模型检查器，TLA+ 在任何语言里都是这类问题的默认选择。代码是否对每个输入都行为正确，适合能直接在代码上运行的验证器。如果你的语言没有可用的验证器，agent 会说明这一点，并用生成的输入去测试真实代码，而不是为这个函数手写一个模型。必须在任意规模下都成立的性质，可能需要一个证明。agent 会告诉你它选了哪个工具以及为什么。

它验证一条性质，并展示这条性质在代码的坏变体上确实会失败，因为一个你从没见过失败的检查证明不了任何东西。如果当前代码已经打破了这条性质，你会得到反例：用你代码的术语写出的一串简短步骤。性质保持原样陈述，所以发现仍然是发现。除非你要求，产品代码不会改动。

它会写一个项目本地的 skill，告诉下一个 agent 一次改动是否触及已验证的代码、如何用一条命令运行检查、以及如何区分真 bug 和建模错误。在交付之前，生成器会在一个打破这条性质的临时改动上按该 skill 走一遍，检查必须抓到它。交接时会说明验证了什么、用的是哪个工具和哪些边界、检查发现了什么，以及它不覆盖什么。一次通过覆盖的是模型或边界，不是整个系统。

这个 skill 还会记录每项检查覆盖哪些代码，以及该检查最后一次与之匹配的 commit。跳过这个 skill 的合并和重构，可能让检查在一个早已不存在的代码描述上继续通过。做完这些之后运行 [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md)。它会根据代码更新验证、重新运行、展示每项更新后的检查仍然可以失败，并告诉你每个失败是验证本身的漂移还是代码里的 bug。

## 用状态图展示行为

用模型术语写成的反例能说服你。负责这项行为的 PM 或设计师，需要用他们的术语看到它。运行：

```text
/statechart what the user sees when they edit a note offline
```

[`/statechart`](../../skills/statechart/SKILL.md) 用 Mermaid 画出用户所见的状态图，它由 TLA+ 模型生成，所以图和被检查的模型不会彼此漂移。读者定下的规则（「离线时你永远看不到 Synced」）会变成不变量。图上标出每个破坏规则的状态，报告则用读者的语言给出到达它的最短路径。在交付之前，agent 会在真实代码里复现每条 bug 路径，这样建模错误就不会作为 bug 到达读者手里。它还会把 Lean 4 证明编译成引理依赖流程图和证明树，标出未证明的缺口、失败的步骤、原生代码和自定义公理。

## 开 PR

```text
/poteto-mode open the pr. small ordered commits, evidence in the description.
```

[Opening a PR playbook](../../skills/poteto-mode/playbooks/opening-a-pr.md) 从 worktree 出发，把工作 rebase 成一个个小的可合入 commit，清理 diff，写一份一分钟简报作为正文，并开出 ready 的 PR。叠放的后续 PR 胜过一条不断膨胀的 branch。

## 用 Babysit 把 PR 推进到可合并

PR 一开出来就会立刻开始收集阻塞项。检查失败、评审者评论、主干前进。把这些变动交给 [Babysit playbook](../../skills/poteto-mode/playbooks/babysit.md)：

```text
/poteto-mode babysit this pr. get it green.
```

Babysit 监视着这个 PR，在 GitHub 上用内置的 watcher，有 Origin CLI 时用它，并按顺序处理阻塞项：先是冲突，再是评审 thread，最后是 CI。它从不 rebase，也从不 force-push。遇到冲突或过期的 base，它会连同需要 rebase 的 branch 一起交还给你。评论的 triage 是怀疑式的，因为人和 bot 会把真实的发现和噪音提交到同一个列表里。真实的发现会得到修复，噪音会被驳回，并把反驳贴到 thread 上。当你只想要状态时，问小一点，Babysit 会直接回答，而不启动循环：

```text
/poteto-mode check on pr 123. anything outstanding?
```

Babysit 停在可合并那一步。它从不合并，即使一切全绿，因为合并是另一个决策。

## 用 Shipping 合入 stack

全绿不等于安全。准备好合入时，就直说：

```text
/poteto-mode land the stack.
```

[Shipping playbook](../../skills/poteto-mode/playbooks/shipping.md) 在启用任何东西之前，先独立验证每个 PR。每个 PR 配一个全新的 agent 实时证明行为，而且评判一个改动的 agent 永远不是写它的那个。然后 Shipping 只合入从底部开始连续通过验证的那一段，一次一个 PR，默认走 GitHub，有 Origin CLI 时走 Origin，并报告第一个打破链条的 PR。坐在未验证 PR 上方的已验证 PR 要等待，因为合并它会把下面的缺口一起带进来。

下一页：[在你睡觉时跑活](./07-overnight.md)。

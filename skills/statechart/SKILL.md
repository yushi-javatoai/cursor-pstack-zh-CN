---
name: statechart
description: "用 TLC 检查 TLA+ 模型，或检查 Lean 4 证明，并把它画成 Mermaid 图。为 TLA+ 报告最短 bug 路径；为 Lean 4 报告平实的引理图、证明树、缺口、失败步骤、native 代码和自定义公理。用于 /statechart。"
disable-model-invocation: true
---

# 状态图

用操作者的说法，画出 TLA+ 系统如何在各状态之间流转，或一个 Lean 4 证明如何展开。

## 运行

`scripts/statechart` 会用 Node 22.18 至 22.x、Node 23.6 或更高版本、Bun 1.1.5 或更高版本，或 Deno 2.0 或更高版本运行 `scripts/statechart.ts`。在原生 Windows 上，用 Node 22.18 至 22.x，或 Node 23.6 或更高版本运行 `node --disable-warning=ExperimentalWarning <skill dir>/scripts/statechart.ts`。第一个位置参数选择 TLA+ 或 Lean 4 模式。在两种模式下，`--out DIR` 都必须是新的或空的。

### TLA+ 模型

在仓库之外的临时文件夹里工作，编写 TLA+ 规格及其配置文件，然后运行：

```sh
<skill dir>/scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]
```

第一次运行 TLA+ 时会用 mise 安装 TLC 和 Java，需要网络访问。`--tactics` 只适用于 `.lean` 文件，遇到 `.tla` 输入时以退出码 2 退出。

### Lean 4 证明

对固定使用 Lean `v4.34.1` 的 `.lean` 文件运行，或对没有 `lean-toolchain` 的独立 `.lean` 文件运行：

```sh
<skill dir>/scripts/statechart FILE.lean THEOREM [--view FILE] [--tactics] [--out DIR]
```

- `THEOREM` 接受完整的声明名，或 `FILE.lean` 中唯一的点分后缀。不安全的声明和非定理定义会以退出码 2 退出。
- 把 `--out` 指向仓库之外的临时文件夹，让图表不留在你的 checkout 里。不指定 `--out` 时，输出写到 `FILE.lean` 旁边的 `<short-theorem>-proof`。
- `--view FILE` 把平实语言的视图模块应用到 `lemmas.mmd` 和 `proof.mmd`。
- `--tactics` 在 `proof.mmd` 的框内显示原始 Lean tactic 行。
- `--config` 只适用于 TLA+ 规格，遇到 `.lean` 输入时以退出码 2 退出。
- 工具链查找依次检查 `LEAN_SYSROOT`，然后从 package 根目录检查 `PATH` 上的 `lean` 和 `lake`，最后检查用 `mise` 为 `v4.34.1` 固定的 `http:lean` 安装。每个解析到的二进制文件都必须报告 `v4.34.1`。任何其他 pin 或版本都会以退出码 2 退出。
- 在 Lake package 上运行时会就地调用 `lake setup-file`。`lake setup-file` 会写入被 git 忽略的 `.lake/` 文件夹，并在 package 没有 `lake-manifest.json` 时可能创建它。先把 Lake package 复制到临时文件夹，让 `.lake/` 不留在你的 checkout 里。

## TLA+ 工作流

### 编写规格

- 把操作者认可的每条规则写成一个 `INVARIANT`。一条规则可以检查一个界面、一个结果、一个存储值或一条消息。规则需要什么变量就添加什么变量，绝不要为了让规则成立而弱化它。
- 把 `Next` 写成动作的析取，例如 `YouPressPlay \/ YouPressStop`。否则 TLC 会把每一步都命名为 `Next`。
- 没有出边的状态会破坏 `NoDeadlock`，即使它是一个合法的终态。如果某个 `INVARIANT` 或 `PROPERTY` 已经使用了 `NoDeadlock`，规则名就是 `CHECK_DEADLOCK`。向 `Next` 添加一个空的终态动作，例如 `Done == phase \in {"paid", "failed"} /\ UNCHANGED vars`，并在 `step()` 中为它加上标签。

### 选择 TLA+ 图表

把操作者使用的状态标签、箭头标签、阶段、颜色和标题放进 `--view FILE` 模块。它的 `state(vars)` 导出决定图表的形态：

- 字符串画出扁平图表：`export const state = (v) => (v.paid ? "Paid" : "Paying");`
- 数组画出父状态：`export const state = (v) => v.main.split(".");`
- 对象为每个键画一个并行区域：`export const state = (v) => ({ Playback: v.playback, Volume: v.volume });`

用操作者看得到或关心的内容给状态打标签，例如「Paying」或「已持有租约，写入待处理」，不要用变量名。在 `vars` 中，TLA+ 序列是以 1 为起始键的对象，所以 `v.pc[1]` 就是 `pc[1]`。集合是数组。

导出 `step(action, from, to)`，根据 TLC 动作名以及变化前后的 `vars` 给箭头打标签。写操作者看到发生了什么，例如「你按下播放」或「连接失败」，不要写代码或 TLA+ 动作名。当两个动作产生相同的图表迁移时，给它们相同的标签，让它们共用一条箭头。

当某个步骤需要条件时，用操作者的语言把它写在方括号里追加到后面，例如 `you press play [while the file loads]`。在区域图表中，省略其他区域的方括号条件。命令会自动添加其他区域的条件，例如 `[when Offline]`，而自定义的方括号会覆盖它们。当某个没有标签的值决定目标状态时，在标签里写明结果，例如「名单读取失败」。

视图还可以导出三个可选属性：

- `group(vars)` 返回阶段名称。当一个图表状态背后的模型状态属于不同分组时，该图表状态不会得到颜色。
- `colors` 把每个分组名映射到 `blue`、`orange`、`purple`、`yellow`、`teal`、`tan` 或 `pink`。
- `title` 设置图表标题。

让 `state()`、`group()` 和 `step()` 只依赖它们的参数。命令对每个模型状态最多调用一次 `state()` 和 `group()`，对每个步骤最多调用一次 `step()`，并把结果同时复用于图表和 `report.md`。

图表会省略停留在同一个状态标签内部的步骤。当操作者必须看到这类步骤时，拆分该标签。

目标控制在 20 条箭头以内。先粗化 `state()` 标签。合并行为相似的值，并去掉操作者不需要的细节，例如返回后什么也不会改变的进行中调用。保留每个 bug 路径上的状态和每个标记。绝不要把 `breaks` 状态变成 `mayBreak`，也不要合并破坏不同规则的状态。如果图表还是太拥挤，就在 `step()` 里对不需要的步骤返回 `null`，例如全局重置或重复的箭头。隐藏步骤时遵循四条规则：

- 让每个图表状态都能通过箭头从某个起始状态到达。
- 每个在模型中能迈出步骤的图表状态，至少保留一条出边箭头。
- 要么隐藏一条箭头背后的所有步骤，要么一个都不隐藏，以免缩小它的条件范围。
- 在交接中列出隐藏的步骤。

### 阅读 TLA+ 报告

- 当一个状态背后的每个模型状态都破坏规则时，它得到 `breaks`；只有部分模型状态破坏规则时，得到 `mayBreak`。Legend 按标记列出被破坏的规则，并把多条规则合并到一个标记上，所以要在交接中说明哪个状态破坏了哪条规则。在区域图表中，当包含某个状态的每一种区域状态组合都能破坏规则时，该状态得到一个标记。当一种组合能破坏规则、而组合里没有任何状态带标记时，该组合中的每个状态都会得到标记。
- TLC 会继续探索已破坏状态之后的状态，所以图表会包含 bug 之后的状态，而且无界模型可能永远运行下去。让常量保持较小，或添加一个 `CONSTRAINT`。
- 使用 `VIEW` 或 `SYMMETRY` 时，TLC 会把等价状态折叠成一个代表状态。箭头可能指向该代表状态，而不是该步骤到达的状态，出现这种情况时 `report.md` 会注明。
- TLC 会检查越过 `CONSTRAINT` 或 `ACTION_CONSTRAINT` 之后的状态上的规则，但不会探索这些状态，也不会检查它们是否死锁。只有当一条最短 bug 路径终止于越界状态时，图表才画出该状态，`report.md` 会给出这条路径。对于被 `ACTION_CONSTRAINT` 排除的步骤，即使另一条路径能到达下一个状态，TLC 仍会在这些步骤之后检查规则。只有当一条最短 bug 路径以被排除的步骤结尾时，图表才画出该步骤。
- 命令按原样配置用一个 worker 运行 TLC。当某条规则被破坏时，它会移除该规则并重新运行 TLC，直到没有规则被破坏。第一次发现破坏后的重跑会在 100,000 个不同状态处停止。如果重跑达到该上限或因错误而停止，`report.md` 会在「Rules not checked」下列出被跳过的规则，图表也不会给它们打上标记。这些规则可能成立，也可能被破坏。从配置中移除已破坏的规则，或缩小模型来检查它们。由于上限模块会改变 TLC 的变量顺序，`PROPERTY` 重跑可能返回不同的反例。
- `tlc.out` 保存按原样配置运行 TLC 的输出。当图表省略了某条被破坏规则的 bug 路径时，`tlc-RULE.out` 保存发现该路径的那次运行的输出。当 Java 以 `-XX:+UseParallelGC` 运行且 TLC 重复输出其第一条警告时，`tlc.out` 只记录该警告一次，因为 TLC 会在 `-tool` 输出中省略重复项。

## Lean 4 工作流

一次运行对 `FILE.lean` 做一次 elaborate，并最多向 `--out` 写入四个文件：

- `lemmas.mmd` 画出定理依赖图 `flowchart TD`，最多 60 个节点。每个引理先显示 docstring 摘要（在单词或子句边界处截断），位于短名称上方，图例注明 `Arrows mean uses`。实线边只跨越编译器辅助项。虚线 `via def` 边跨越用户定义、opaque 或 inductive。粗边追踪最短的未证明路径。
- `proof.mmd` 在定理包含 tactic 步骤时画出证明树 `flowchart TD`，最多 40 个块。框会省略类型和绑定器前导部分，并去掉嵌套分支中重复的父级前缀，例如 `mp.`。它们会把标准的 Lean case 标签 `mp`、`mpr`、`inl`、`inr`、`zero`、`succ`、`nil`、`cons`、`true` 和 `false` 翻译成平实语言。不使用 `--tactics` 时，框会省略原始 tactic 脚本，显示断言、新的局部假设、调用的引理以及结果：`Proven`、`Unproven gap (sorry)`、`Failing step`、`Open goal` 或 `Depends on unproven gap`。
- `report.md` 列出审计判定、最短的未证明路径、完整公理列表、未截断的假设、每个块的目标与 tactic 脚本、引理陈述，以及限定在目标定理范围内的 Lean 诊断信息。
- `facts.json` 保存来自 `scripts/lean/Extract.lean` 的 `format: 1` JSON。

### 编写 Lean 4 视图

把平实语言的标题、断言摘要、分组名和分支描述放在 `--view FILE` 模块里：

- `title` 是一个字符串，或 `{ lemmas?: string, proof?: string }`。
- `lemma(info)` 返回一个平实语言的字符串、`{ label, group?, hide? }`、用于隐藏无问题的支持引理的 `null`，或 `undefined`。
- `group(info)` 返回一个平实语言的子图标题来替换原始模块名，或返回 `null`、`undefined`。
- `branch(info)` 为证明树节点返回一个平实语言的字符串或 `{ label, detail? }`。`info` 携带稳定的 `id` 值，如 `"root"` 和 `"root.0"`，以及 `goal`、`newHyps`、`tactics`、`lemmas`、`status`、`caseTag`、`rawCaseTag`、`depth`、`isRoot`、`isLeaf` 和 `times`。当 `times > 1` 折叠了目标不同的分支时，`info.goal` 是 `""`，`info.newHyps` 为空。
- `caseLabel(tag, info)` 为拆分出来的分支返回平实语言的边标签，或返回 `undefined`。

编译器强制执行三条健全性规则：

- 视图绝不能隐藏目标定理、任何带有 `sorry` 或失败步骤的节点、任何自定义公理、任何 native 计算节点，以及任何依赖未证明缺口或公理的引理。如果视图试图隐藏其中之一，命令以退出码 2 退出。
- 视图绝不能更改信任类别，也不能把未证明的分支变成绿色。状态类别、红色或琥珀色形状、粗边和信任徽章始终来自 Lean 事实。
- 当视图隐藏一个无问题的支持引理时，编译器会跨过它桥接传递依赖边，保留所有公理使 `checkAxioms` 仍与 `Lean.collectAxioms` 一致，并把隐藏的数量记录在图表图例和 `report.md` 中。

### 退出码与信任边界

- 退出码 `0` 表示一个闭合的证明，它最多只使用 `propext`、`Classical.choice` 和 `Quot.sound`。
- 退出码 `1` 表示审计发现：`sorry`、目标定理中的失败步骤、未完成的目标、未经检查的 native 代码（如 `native_decide` 或 `Lean.ofReduceBool`），或自定义公理。
- 退出码 `2` 表示无效参数、错误的 `--view` 导出或健全性违规、不受支持的 Lean pin、带 `module` 头的文件、定理缺失或有歧义，或 `checkAxioms` 或 `checkTree` 不变量检查失败。
- 退出码 `130` 或 `143` 表示 `SIGINT` 或 `SIGTERM` 终止了运行，杀掉了 worker 进程组，没有写入任何内容。

tactic 提取会对 package 代码做 elaborate，因此 Lean 图表用于解释证明，不能替代独立的构建或公理验证关卡。

## 展示图表

TLA+ 展示 `chart.mmd`；Lean 4 先展示 `lemmas.mmd`，并把 `proof.mmd` 作为可选的深入查看，都以 `mermaid` 代码块呈现。

对 TLA+，图表预算是 TLC 按原样配置统计出的 500 个状态。超过 500 个状态时，命令只画 bug 路径，并且在没有规则被破坏时不写出 `chart.mmd`。它仍会检查每条规则，`report.md` 会给出状态数量和每条 bug 路径。缩小模型才能画出整张图。

当操作者要求图片，或图表太大不适合以文本阅读时，按 `references/render.md` 用 Pele 渲染图表。除非操作者要求，否则不要使用其他渲染器。

## 交接

把每张图表、其 Mermaid 文本，以及把文件重新生成到新的 `--out` 文件夹的命令交给操作者。

- 对 TLA+，每个 bug 加一行，写明被破坏的规则、操作者对这条规则的表述，以及 `report.md` 中带编号的路径。说明模型遗漏了什么，以及被 `--view` 隐藏的步骤。
- 对 Lean 4，先给出平实语言的引理图 `lemmas.mmd`，并把 `proof.mmd` 作为可选的深入查看附上。列出每条未证明路径和 `report.md` 中的退出判定，并注明被 `--view` 隐藏的支持引理。

当 TLA+ 模型描述的是代码时，把每条 bug 路径当作测试或实时复现，对照真实代码逐步回放，每个动作一步。如果 bug 没有出现，先认为模型有错，直到你证明并非如此。

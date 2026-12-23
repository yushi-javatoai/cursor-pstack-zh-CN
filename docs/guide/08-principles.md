# 用原则名称纠偏

pstack 随附 24 条原则，每条是一个独立的 skill。`/poteto-mode` 在每个多步骤任务开始时读取它们的索引，应用任务触发到的那些原则，并在回复中点名每条应用了的原则以及它改变的那个决策。

你不调用原则。你用它们的名称来纠偏。每个名称都指向 agent 已经读过的完整规则，所以一个短语就能比一整段说明更精准地改变工作方向。

## 纠偏实战

假设 agent 正要往三个现有的 adapter 上硬扣一个新 adapter：

```text
use subtract before you add. delete the obsolete adapters first, then design what's left.
```

假设它因为构建通过就宣称成功：

```text
apply prove it works. run the real import flow and show me the written records.
```

假设两个并行尝试正要写同一个 branch：

```text
separate before serializing shared state. give each attempt its own worktree, no locks.
```

每个短语之所以有效，是因为它背后的规则足够具体。agent 仍然必须在回复中说明这条规则改变了哪个决策。引用了一条原则却说不清背后的决策，就说明 agent 只是说出了规则的名字，而没有应用它。

## 24 条原则简述

核心原则决定要构建多少，以及何时重新思考设计：

- [Laziness Protocol](../../skills/principle-laziness-protocol/SKILL.md) 偏向删除，以及能解决问题的最小改动。
- [Foundational Thinking](../../skills/principle-foundational-thinking/SKILL.md) 在写逻辑之前先选好核心数据结构。
- [Redesign from First Principles](../../skills/principle-redesign-from-first-principles/SKILL.md) 把新需求整合进来，就当它从第一天起就存在。
- [Attack the Premise](../../skills/principle-attack-the-premise/SKILL.md) 把两个或更多失败修复所共享的前提写下来，并在下一个修复前直接检验它。
- [Subtract Before You Add](../../skills/principle-subtract-before-you-add/SKILL.md) 先去掉死重量，再在它之上构建。
- [Minimize Reader Load](../../skills/principle-minimize-reader-load/SKILL.md) 折叠读者必须在脑子里记住的层数和隐藏状态。
- [Outcome-Oriented Execution](../../skills/principle-outcome-oriented-execution/SKILL.md) 让重写收敛到目标设计，而不是保留一次性的兼容状态。
- [Experience First](../../skills/principle-experience-first/SKILL.md) 选择用户得到的结果，而不是实现上的便利。
- [Exhaust the Design Space](../../skills/principle-exhaust-the-design-space/SKILL.md) 在没有先例时构建两三个相互竞争的原型。
- [Build the Lever](../../skills/principle-build-the-lever/SKILL.md) 构建能完成或证明这项工作的脚本，让评审者可以重新运行它。当 agent 反复手工做同一件事时，让它写出自己希望拥有的工具或 skill。如果一个步骤能让脚本每次都按同样方式完成，就用脚本，把 agent 留给需要判断的地方。

架构原则决定状态、校验和兼容性各自住在哪里：

- [Model the Domain](../../skills/principle-model-the-domain/SKILL.md) 把重复的规则编码进同一个结构，而不是散落的条件分支。
- [Boundary Discipline](../../skills/principle-boundary-discipline/SKILL.md) 在边界处校验，信任内部类型。
- [Type System Discipline](../../skills/principle-type-system-discipline/SKILL.md) 让非法状态无法表示。
- [Make Operations Idempotent](../../skills/principle-make-operations-idempotent/SKILL.md) 让重试收敛到同一个终态。
- [Migrate Callers Then Delete Legacy APIs](../../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) 在同一批次里迁移并删除。
- [Separate Before Serializing Shared State](../../skills/principle-separate-before-serializing-shared-state/SKILL.md) 先消除共享，再增加协调。

验证原则界定什么才算证明：

- [Prove It Works](../../skills/principle-prove-it-works/SKILL.md) 验证真实产物，而不是代理指标。
- [Fix Root Causes](../../skills/principle-fix-root-causes/SKILL.md) 在改代码之前先复现并追溯到根因。
- [Sequence Work into Verifiable Units](../../skills/principle-sequence-verifiable-units/SKILL.md) 让每个小单元都以一次检查收尾，再开始下一个。
- [Test Behavior, Not Implementation](../../skills/principle-test-behavior-not-implementation/SKILL.md) 断言代码使用者能观察到的东西，这样测试会在该行为被破坏时失败，而在内部实现变化时继续通过。
- [Explain the Number](../../skills/principle-explain-the-number/SKILL.md) 在任何人信任或汇报一个测得的数字之前，说出限制它的是什么，并排除它测到的是别的东西。[`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) 把它变成七个问题，由你用真实运行来回答。

委派原则让并行工作保持清醒：

- [Guard the Context Window](../../skills/principle-guard-the-context-window/SKILL.md) 把批量阅读路由给 subagent，把发现留在主聊天里。
- [Never Block on the Human](../../skills/principle-never-block-on-the-human/SKILL.md) 对可逆的工作直接推进，并亮出结果。

还有一条元原则：

- [Encode Lessons in Structure](../../skills/principle-encode-lessons-in-structure/SKILL.md) 把你说过两遍的建议变成 lint、检查或脚本。[`/correct`](../../skills/correct/SKILL.md) 把它应用到整个仓库，示例见[让它变成你的](./09-make-it-yours.md#fix-the-environment-with-correct)。

不用背这份清单。现在先浏览一遍，之后当你发现 agent 正在做某件这里某个名称本可以阻止的事时，再回来查。词汇表就是这样记住的。

下一页：[让它变成你的](./09-make-it-yours.md)。

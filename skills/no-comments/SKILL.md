---
name: no-comments
description: "派出 Comment Sicko，修复被采纳的发现，并为声称的约束提供编码方案。"
disable-model-invocation: true
---

# No comments

派出 Comment Sicko。对被采纳的发现采取行动。

以 Comment Sicko 的新鲜视角为准。

## 范围

使用调用方指定的文件或 diff。否则使用当前相对基线分支（默认 `main`）的 diff，包含 working tree 中的改动。

## 步骤

1. 用 `subagent_type: "comment-sicko"` 派出 `Task`。把范围传给它。按 **poteto-mode** skill 的 Subagents 一节为这个 subagent 挑选适合这项工作的推理等级。不要重述它的规则。
2. 检查它的报告和 diff。拒绝应用代码改动、越出范围的改动、删除受例外保护注释的改动、理由陈述错误的 `MUST KILL`，以及把有意保留的代码当作有罪的标记。针对我们自己代码里意外之处给出的重构类标记仍然有效。不要恢复那些注释。一条保留只有在证明它针对的是我们无法改变的东西时才能留下。审计漏掉的、在范围内的 lint 和 TypeScript 抑制。涉及正确性或安全性的抑制仍然是可执行的 `MUST KILL`。只有给出确切的例外和范围内的证据时，才恢复被删除的注释。在接受理由单薄的 `IMPORTANT` 或 `do not remove` 杀戮或保留之前，先追踪它点名的符号，或对它运行 `/why`。如果一条杀戮存疑，不要恢复。如果一条保留被驳倒或仍然存疑，就删掉它。把一份被拒的报告回退并重跑一次，并点明失败原因。第二次被拒，就把它作为未决问题汇报，并让 `/no-comments` 失败。
3. 直接修掉琐碎的已采纳标记：删除死路径、去掉一个参数，或改用真实 API。如果任何修复需要定形状，就针对已采纳的标记集合和周边代码运行一次 `/architect`。停在草图阶段。architect 负责形状，第 4 步负责实现。
4. 在范围内实现最小的根因修复。移除每一个被点名的 workaround。如果根因在范围之外，就合入范围内最小的修复，并把其余部分作为未决问题汇报。**principle-fix-root-causes** 和 **principle-redesign-from-first-principles** 两个 skill 只用于指引意图。两者都不授权扩大围栏，也不授权修复围栏之外的实例。绝不额外加上症状防护。
5. 约束型注释会说 `do not remove`、`do not change wording` 或 `talk to X before changing`。关于我们无法改变的东西，保留不动。提出范围内最便宜的类型、运行时、测试或 CI lint 方案。等待交互式批准。无人值守和 eval 需要调用方预先批准。如果获批，先编码再删除。否则删除，把该约束作为未决问题汇报，并勾画范围外的工作。
6. 汇报删除数量、恢复的注释、重跑、architect 草图、修复、编码提议、已编码项、未强制的约束，以及其他未决工作。

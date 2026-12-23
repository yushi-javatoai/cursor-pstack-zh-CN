# pstack 指南

当你不去事无巨细地微观管理 agent 时，pstack 才发挥得最好。你描述自己想要什么，以及怎样才算完成。`/poteto-mode` 会挑选 playbook，在步骤需要时运行其他 skill，并把证据摆给你看。这份指南用贴近真实的 prompt 教你养成这个习惯。

你会学到：

1. [配置 pstack](./01-setup.md)。安装插件并挑选模型。
2. [让工作走 `/poteto-mode`](./02-poteto-mode.md)。给出目标，看它挑一个 playbook。
3. [理解代码](./03-understand.md)。只读调查，然后在动手改之前用 `/how`、`/why`、`/teach` 和 `/recall`。
4. [设计改动](./04-design.md)。在代码锁定形状之前，用 `/architect`、`/arena`、`/swarm`、`/interrogate`、原型和计划。
5. [构建并清理改动](./05-build-and-clean.md)。构建类 playbook、`/tdd`、`/unslop` 和 `/no-comments`。
6. [验证并交付](./06-verify-and-ship.md)。在真实应用上证明行为，对测试很少触及的部分做形式化验证，用 `/benchmark-checklist` 审查数字，然后开一个聚焦的 PR 并推到合并。
7. [在你睡觉时跑活](./07-overnight.md)。循环之前的信任、过夜契约、可审计的决策日志，以及能扩展到单个 agent 之外的 Projects 和 automations。
8. [用原则名称纠偏](./08-principles.md)。24 个能在任务中途给 agent 纠偏的名称。
9. [让它变成你的](./09-make-it-yours.md)。你自己的 mode、用 `/correct` 对付重复错误，以及如何测试 skill 改动。
10. [食谱与坑](./10-recipes-and-pitfalls.md)。可以照抄的 prompt 和可以避开的错误。

第一次请按顺序阅读。之后每页都可以单独看。

卡住了，或者拿不准该用哪个 skill 时，直接输入 [`/poteto-help`](../../skills/poteto-help/SKILL.md) 并附上你的问题：

```text
/poteto-help which skill should i use to review this branch?
```

它会回答，递给你一段可以直接发送的 prompt，并给出答案出处对应的 skill 或指南页面链接。它不会替你开始干活：一次 pstack 运行要花真金白银的 token，所以由你在准备好时发送那段 prompt。它只在你主动输入时运行。

## 如果只能记住一件事

用你自己的话给 agent 一个目标，以及验证目标是否达成的方法：

```text
/poteto-mode the export writes duplicate rows when a retry lands mid-run. repro first, then fix and verify.
```

你不需要点名 playbook，也不需要列出 skill。「repro first」加一个可检查的结果，就是 `/poteto-mode` 需要的全部路由信号。它会匹配到 Bug fix playbook，把步骤复制进 todo 列表，并在每一步触发时调用正确的 skill。

下一页：[配置 pstack](./01-setup.md)。

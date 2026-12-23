---
name: arena
description: "并行派出 N 个候选者做同一件任务，选出一个基础版本，把落选者最强的部分嫁接到它上面。用于 /arena、'arena this'、'throw it in the arena'，或当只尝试一次非平凡产物就会锁死错误形状时。"
disable-model-invocation: true
---

# Arena

启动任何东西之前，先打开一份 todolist，每个阶段一条（框定、扇出、交叉评审、挑选基础版本、嫁接、验证）。

## Phase A: 框定

每个候选者拿到同一份 prompt，所以 prompt 就是契约。

1. 说明每个候选者要产出的产物。
2. 推导评分标准：针对*这次*任务的成功标准，给出 3-6 条具体、可评分的标准。它是 Phase D 里挑选者的工具。候选者只看得到任务本身。
3. 从 `~/.cursor/rules/pstack-models.mdc` 的 `arena runners` 行挑选执行者，默认是 `claude-fable-5-2-high`、`claude-opus-5-5-high-fast` 和 `gemini-4-neon-xhigh`。`auto` 或 `inherit-parent` 条目代表父级模型，所以省略 `model` 并派出 `generalPurpose`。如果 Task 工具拒绝某个 slug，就用同一家族里最接近的有效 slug，或去掉该席位，至少保留两个执行者，并说明这一点。家族按前缀判定，最长匹配优先，在去掉开头的 `cursor-` 之后比较：`claude-fable-*`、`claude-*` 和 `gemini-*`。其他任何 slug 的家族，是它第一个连字符之前的文本。要多个设计方向就多派一些；当工作受生成能力限制而对判断不敏感时，重复使用同一个模型。按 **poteto-mode** skill 的 Subagents 一节为每个 subagent 挑选推理等级。
4. 按 **separate-before-serializing-shared-state** principle skill，给每个候选者分配自己的输出位置（尽可能用 git worktree，否则用 `/tmp/arena-<slug>/candidate-<n>/`）。

## Phase B: 扇出

在一条消息里用 `run_in_background: true` 派出全部 N 个 subagent，每个都带上任务、共享背景材料的路径、自己的输出路径，以及这样的要求：产出产物，并附一段简短的理由说明，点出它考虑过的替代方案和被它否决的方案。

如果某个候选者没有产出任何输出，就用 N-1 继续，并记下这次掉队。

## Phase C: 交叉评审

在 Phase B 的所有候选者完成后，从 `~/.cursor/rules/pstack-models.mdc` 的 `arena cross-judge pool` 行派出一个只读评委，默认是 `claude-opus-5-5-high-fast`、`gemini-4-neon-xhigh`。评委绝不能来自父级模型的厂商；在这项检查里 Fable 也算作 Claude，所以用第一个来自其他厂商的条目。`auto` 或 `inherit-parent` 条目就是父级模型。如果你不知道父级模型是什么，就用第一个真实 slug，并说明厂商检查没有执行。如果 Task 工具拒绝某个 slug，就用同一家族里最接近的有效 slug，再不行就用下一个同类条目，或者跳过评委，并说明这一点。在你进行 Phase D 的阅读期间，评委会按路径标签，对照每一条评分标准给每个候选者打分，并推荐一个基础版本。

## Phase D: 挑选基础版本

挑选之前，把每个候选者从头到尾读完。逐条对照评分标准给每个候选者打分，不要凭整体感觉，并在 Phase C 跑了评委时与评委的结果比较。对基础版本意见一致，就确认了这个选择。意见不一致，说明你们中有一方有偏差，或者评分标准有歧义。做决定前把双方的理由都读完。

挑选那个未来维护者最容易扩展、又不会破坏不变量的基础版本。两个难分高下时，按 Laziness Protocol，选边界更干净或 API 更小的那个。

## Phase E: 嫁接

把每个落选的候选者再走一遍，找出值得移植进基础版本的东西，通常每个候选者一两处，而不是大部分。按 **redesign-from-first-principles** principle skill，把每一处嫁接手工折进去，让结果在同一个心智模型下保持连贯。不要机械地粘贴。

如果候选者收敛到同一种形状，那是强烈的一致意见。记下它，直接交付这个共识形状。不需要嫁接。如果它们分歧极大，说明 Phase A 规定得不够具体。重新框定并重跑，而不是把分歧取平均。

## Phase F: 验证

按 **prove-it-works** principle skill，像验证任何其他输出一样验证合成后的产物。如果验证发现了 arena 漏掉的问题，要么是 Phase A 错了（重新框定并重跑），要么是某个候选者抓到了它而你在嫁接时漏掉了（回到 Phase E）。不要掩盖它。

## 输出

一份合成后的产物，旁边附一份简短的合成说明，写明选了哪个基础版本以及为什么、评委的判定或 Phase C 跳过了评委、每处嫁接及其来源候选者、被否决了什么以及为什么、任何收敛或掉队情况，以及验证结果。

---
name: show-me-your-work
description: "为长时间运行或无人值守的工作保留一条可供审查的决策轨迹：一个 TSV 日志，每个决定一行（内容、原因、证据、结果）。默认保存在本地；当评审者需要这条轨迹才能信任结果时，再把它 commit。用于 /show-me-your-work、自主运行或多阶段运行，或人类离开后回来审查的工作。"
disable-model-invocation: true
---

# 展示你的工作

只保留一份规范日志。

## 格式

单个 TSV 文件，每个决定一行。单元格保持单行。证据是一个指针，不是一段散文。

复制 `references/decision-log-template.tsv`（表头行）来开始一份干净的日志。各列如下：

- **ts.** ISO8601 时间戳。
- **phase.** 阶段或工作流。
- **decision.** 选择了什么或做了什么，一行。
- **why.** 用平实的话写原因。如果是某个 principle 驱动的，就直白地说出来，而不是贴一个行话标签。
- **evidence.** 能证明它的链接或路径：commit SHA、PR 编号、`file:line`，或产物、trace、截图的路径。绝不写成一整段。
- **result.** 结果或谓词状态：`tests green`、`reverted`、`pixel-diff 0`、`INCONCLUSIVE`、`open`。

一个示例，用直白的说法写，评审者扫一眼就能看懂。

```
ts	phase	decision	why	evidence	result
2026-05-24T09:02:00Z	frame	counted the work first, about 100 components and roughly 75 hours	wanted to know the size before starting a long run	commit 3a9f1c2	found 5 things to sort out before starting
2026-05-24T09:40:00Z	harness	took screenshots of the old version before changing anything	so we can compare old against new and catch any visual change	scripts/snapshot.sh, baseline/	saved 120 reference screenshots
2026-05-24T11:15:00Z	widget	moved the widget styles over without changing how it looks	keep the change small and the result identical	commit 7c21e0a, pixel-diff 0	looks identical, tests pass
2026-05-24T12:30:00Z	widget	threw out a helper's work because its screenshots were blank	checked the real files instead of trusting its summary	worktree reset	reverted, tightened the instructions for next time
```

## 记录一行

每一条都按你告诉队友自己做了什么的方式来写。用平实的话，写具体的动作，不用 AI 腔，也不用抽象行话（**unslop** skill 同样适用于日志文本）。

使用辅助脚本 `scripts/log.sh <logfile> <phase> <decision> <why> <evidence> <result>`。它会打上 `ts`，在首次使用时写出表头，去掉多余的制表符和换行，并给任何以 `=`、`+`、`-` 或 `@` 开头的单元格加上一个单引号前缀。直接用一个裸的 `printf` 追加一行也可以，但如果单元格来自生成或用户提供的文本，同样要留意这些字节。

记录决策点和检查点，而不是每个动作：选定的分叉、完成并带有验证结果的工作单元、带有触发原因的转向或回退、浮出的阻塞、修好的关卡。循环运行时，每次迭代一行。跳过琐碎和显而易见的内容。

一次 run 是一个 agent 对话，包括它后续的轮次以及它的任何摘要。一次 pickup、一个替换的 agent 或一段新对话，都会开始一次新的 run。当一次 run 向已有行的日志追加时，它的第一行 phase 为 `start`；在另一个 run 的 `start` 行之后，它的第一行同样如此。所以，一次 run 如果稍后在某个轮次回到某份日志，先读日志的最后几行，看那之后是否有其他 run 写入过。`start` 行要写明它之前、不是本次 run 写入的那些行的 `ts` 范围，其 evidence 要写明本次 run，例如它的 agent id。phase `start` 不得用于其他任何用途。

## 存放位置

默认情况下，日志是工作产物，不 commit。把它放在工作目录的 `decisions.tsv`，当有多项工作同时运行时放在 `.audit/<task-slug>.tsv`，并把它排除在 git 之外。

只有当工作足够大，评审者需要这条轨迹才能信任结果时，才 commit 它。

## 规则

- 只追加。错误的决定用一条新行来取代它。绝不编辑或删除历史。
- 优先使用已提交的脚本产出的证据，而不是手工的一次性做法（**encode-lessons-in-structure** principle skill）。

## 对照 transcript 审计日志

在 run 结束时、交回之前，检查日志说的是不是实话。读取当前活动工作区 `agent-transcripts/` 目录下本次 run 的 transcript（系统 prompt 会写明路径）。不要对 `~/.cursor/projects/*/` 做通配扫描，那会读到无关的私密聊天。把本次 run 的各行与实际发生的事逐条对照。这些行中的每一段都从本次 run 的某个 `start` 行开始（如果本次 run 创建了这份日志，则从第一行开始），到下一个其他 run 的 `start` 行为止：

- 检查每一行都对应一个真实的决定或动作。
- 检查每一行的 evidence 都能解析，并显示出该行声称的内容。
- 影响了工作却没被记录的分叉、转向或被放弃的方案，就是缺口。把它补上。

更正日志，而不是故事。审计绝不编辑或删除任何一行，即使是编造出来的行。当某行既没有记录真实的决定也没有记录真实的动作，或者它的声明或证据是错的，就加一行来取代它，写明实际发生了什么，并给出一个能解析的指针。本次审计不检查本次 run 各段之外的行。如果本次 run 自己的工作表明其中某行是错的，就像对待任何错误的决定一样用新行取代它。

## 对轨迹的跨模型评审

在交回之前，用与完成该项工作的模型不同厂商的模型派生一个 subagent。自我评审不能替代。该 subagent 读取审计轨迹和本次 run 的 transcript，然后标出用户应当注意的内容。不是重做工作，而是扫描不够优或有风险的地方。按 **poteto-mode** skill 的 Subagents 一节，为每个 subagent 挑选适合这项工作的推理等级。

- 以薄弱或缺失的证据记录的决策。
- 跳过验证步骤，或在 transcript 中没有证据就声称验证通过。
- 事后看来有风险的选择（为时过早、蔓延范围、掩盖症状）。
- 用户随意扫一眼本来会漏掉的缺口。

每次产生了轨迹的 run，其每条回复都以一个「Attention」章节结尾。开头单独一行写评审者所用的模型（`reviewed by <model>`），然后列出每条标记，并指向具体的行或时刻。"No flags" 是有效取值。模型名不是。

## 审查轨迹

从上到下阅读，顺着证据指针追查，做抽查。GitHub 会把已提交的 TSV 渲染成表格。`column -s$'\t' -t decisions.tsv` 可以在终端里渲染它。

## 与本 skill 组合

其他 skill 把它们的审计轨迹路由到这里，而不是另造一套。按名称引用它，并让格式由它统一负责。不要重复描述各列。

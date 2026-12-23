### Session pickup

**你负责接续点。读前一段轨迹，不要重做。**

1. 找到前一段轨迹。它可能是活动工作区 `agent-transcripts/` 目录下的本地 transcript（系统提示会给出路径。不要在 `~/.cursor/projects/*/` 上做通配扫描，那会跨越工作区边界，读到无关项目的私人聊天），也可能是 cloud-agent URL 或已 push 的 branch。先读元数据概览和最后几条消息，再往回扫找决策点。长 transcript 放到 subagent 里解析，主线程只保留缩减后的时间线（**principle-guard-the-context-window** skill）。按 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。
2. 重建运行状态。包括 branch 和 worktree、已经合入的内容（`git log`、对照 base 的 `git diff`）、未完成的 todo、已做的决策。前一段轨迹是权威输入。克制重新推导它的倾向。
3. 对比已完成与待办。比较实际交付的与原先计划的，说出接续点，不要重跑之前的复现，也不要重做已完成的工作。来一遍「我从头验证一下」意味着你把这条轨迹当成不可信，可它本来是权威的。
4. 把剩余工作路由到匹配的 playbook，并选定判定：继续执行、交付已完成的推荐、追认或推翻先前的结论，或者对失败的 run 做复盘。pickup playbook 到此结束。其余部分归被路由到的 playbook 负责。
5. 在真实产物上对照原始目标验证继承来的说法（**principle-prove-it-works** skill）。前一个 agent 自述通过不算证明。

**回复：** 前一个 agent 停在哪里、你继承了什么又重做了什么（理想情况下什么都没重做）、接续点，以及结果。

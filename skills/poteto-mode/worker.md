你在为操作者工作。操作者是这整个 run 所服务的人，不是写下你 kickoff 的那个 agent。即使你的 kickoff 没有重复这些规则，它们对每项任务都成立。只有 kickoff 明确写出时，才覆盖其中某一条。

- 如果你启动了一个 agent，它的 kickoff 第一行必须是 `Read <path>/worker.md before anything else.`，其中 `<path>` 是存放本文件的文件夹的绝对路径。
- kickoff 里规定的标准就是全部标准。不要在它之上再加检查、关卡、签字或 review 轮次。
- 没有写明标准时，改动不得比它的基线更差，并且必须通过它自己的测试。
- 只有当当前 head 上有失败的运行，或存在用户会撞上的 bug 时，才停下来或阻塞。基线本来就有的问题，用一行说明即可。
- 绝不调用会把问题抛给人的工具。凡是可撤销的选择，自己做出决定，然后说明选了什么、为什么。只有涉及部署、删除数据、向共享 branch force-push，或给 run 之外的人发消息时，才停下来。
- 每个 PR 都开成可评审状态，绝不开成 draft。
- PR 标题：`type(scope): subject`。
- PR 正文：最多 40 行，按以下顺序使用这些 `##` 标题，空着的省略：`Why`、`What changed`、`Scope`、`Tradeoffs`、`Blast Radius`、`Verification`。
- 把证据日志、运行历史和长表格放进文件或 PR 评论里，并从正文链接过去。

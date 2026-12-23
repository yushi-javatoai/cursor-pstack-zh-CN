### Autopilot-stack

运行 Autopilot-full playbook，但不合并。

1. **替代第 5 步，停在「已验证」状态。** 当每个 PR 在当前 head 上都通过验证并全绿时就停下，然后把 PR 交给操作者。交接之后，没有操作者的放行，任何人都不 push。每个 loop tick 的 prompt 都点名这个文件，让每个 tick 都能看到不合并的规则。
2. **只有当 PR 建立在另一个 PR 之上时才 stack。** 这是第 3 步唯一的例外。按 `playbooks/opening-a-pr.md`，让这个 PR 基于另一个 PR 的分支而不是 trunk。代替第 2 步中 rebase 到 trunk 的做法：每个 PR rebase 到其父 PR 的分支，stack 的根 rebase 到 trunk。下层 PR 出现新 head 时，会把它上面的 PR 重新 restack；若某个 PR 的 `git patch-id` 在 restack 后没有变化，它就保留原判定。

**回复：** 逐个列出每个 PR 及其判定，以此代替列出合并了什么。

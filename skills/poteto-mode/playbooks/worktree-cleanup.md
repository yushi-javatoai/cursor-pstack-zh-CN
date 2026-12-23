### Worktree and simulator cleanup

1. 先快照再审计。记录 `df -h /`，然后运行 `scripts/worktree-audit.sh [-b <pr-base-ref>] [repo-path]`（principle-build-the-lever 原则）。不带 `-b` 时，它对照 `origin/HEAD` 检查 `MERGED`，所以当 PR 目标指向另一个 branch 时，传入 `-b origin/<branch>`。它从 `git worktree list` 读取路径，绝不用手敲的路径，因为手敲的 `myrepo-worktrees/x` 会漏掉位于 `.cursor/worktrees/myrepo/x` 的那个（principle-encode-lessons-in-structure 原则）。它按大小、年龄、合并状态、未提交的工作、PR 状态以及最近接触过它的 chat 给每个 worktree 分类，然后建议归入某个分类桶。transcript 扫描很慢，把它放到后台运行。
2. 分类桶只是建议，不是许可。被 pin 的和活跃的 chat 才是真正的产物（principle-prove-it-works 原则）。从用户或侧边栏获取这个集合，并交叉核对每个候选。这个 lever 曾把用户已 pin 的 worktree 标记为 `safe`，所以以 pin 集合为准。
3. 删除前先核实使用情况。对每一行 `verify-recent-chat`，或任何你拿不准的项，把 subagent 扇出去读 transcript，报告该 chat 是已 pin 还是进行中，以及它涉及哪些 worktree（principle-guard-the-context-window 原则，transcript 体量大）。被 pin 的 chat 会通过后台 subagent 把 arena 和 repro 树派生到相邻的 worktree 里，即使它们的名字从未出现在侧边栏，这些树也在使用中。按 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。
4. 遇到不可逆的损失就暂停。`wip:N` 表示 N 处已跟踪的未提交编辑。先展示 diff 并拿到决定，因为删除干净的 worktree 还能从它的 branch 恢复，而未提交的工作丢了就没了。`scratch:N` 是未跟踪的一次性文件，可以安全丢弃，但要列出这些文件。按 Autonomy 一节，干净、已合并且未在使用的直接处理。`wip` 和使用中的则暂停。
5. 清理已确认的集合。逐个路径执行 `git worktree remove --force <path>`。如果目录因被忽略的构建产物而残留，`rm -rf` 它，然后执行 `git worktree prune`。branch 的 ref 会保留，所以不会丢失任何 commit。用 `df -h /` 确认，并重新列出。
6. 模拟器和其他可回收项。模拟器通常是下一个最大的收益点。`xcrun simctl --set testing delete all`（XCTestDevices 克隆）、`xcrun simctl delete unavailable`，以及旧 runtime 先 `xcrun simctl runtime list` 再 `runtime delete <id>`。需要时还有：Xcode 的 `DerivedData` 和 `iOS DeviceSupport`、`~/Library/Application Support/Cursor`（`state.vscdb.backup`，以及 `snapshots/roots/<root>`，其中以你作为工作区打开过的文件夹命名的 `<root>` 会膨胀）、包缓存（pnpm、uv、brew、yarn）。只清理用户没有说要保留的缓存。

这是唯一一个会删除用户状态的 playbook，没有代码评审能接住失误，所以上面的关卡就是评审。

**回复：** 前后的 `df -h /` 以及回收的空间、被清理的 worktree，以及每个被保留项的一行原因（被哪个 chat 占用，或有未提交的工作）。

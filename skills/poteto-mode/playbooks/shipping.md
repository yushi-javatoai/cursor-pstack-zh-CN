### Shipping

**你负责最终合入的结果。独立验证每个 PR，只合入从根部起连续通过验证的那一段，然后不要碰这条 stack。**

1. **先确定 forge，再在合入前逐个独立验证每个 PR。** 默认用 GitHub CLI（`gh`）。如果 `command -v origin` 成功且 Origin 能解析仓库，所有 PR 操作都用 `origin pr`。否则留在 `gh` 上，并记录这次回退。绝不要求使用 Graphite（`gt`）。每个 PR 一个验证者，都是 Cursor cloud agent，用匹配的 control skill（例如 `cursor-team-kit` 的 `control-ui` 或 `control-cli`）像用户那样运行这次改动，对比 parent 与 head，并在该 PR 上发布 `PASS`、`PASS+NOTES` 或 `FAIL`。只有没写过这份代码的 agent 给出的判定才算数，因为作者检查的是自己原本想构建的东西。CI 全绿和评审 bot 通过都不是判定，因为两者都不会像用户那样运行这次改动。
2. **只合入从最底部开始、连续通过验证的那一段。** 从最低的未合入 PR 往上走，遇到第一个没有 `PASS` 或 `PASS+NOTES` 的 PR 就停。它下面的 PR 构成这一段，最上面那个是上限。位于未验证 PR 之上的已验证 PR 要等待，因为没有下面的代码它就无法合入。如果某个 PR 的 branch 既不包含也不需要那段代码，它可以移到 trunk 上单独合入。但它需要先拿到新的判定，因为旧判定是在那段代码垫在下面的情况下跑出来的，而 trunk 上没有那段代码。
3. **重新检查判定是否仍然描述当前代码。** 一个判定覆盖的是一个 patch，而链条 rebase 会把其上方的每个 PR 移到新的 SHA，且不会让任何检查失败。在信任旧判定之前，把判定所在 SHA 的 `git patch-id` 与当前 head 做比较。当两个 patch 只在测试、文档或 lint 配置上有差异时，只要一条验证通道运行的内容在两个 SHA 上构建结果相同（忽略噪声），它的结果就依然成立。噪声是指同样会出现在判定 SHA 的两次构建之间的差异，或者内嵌的 commit SHA。汇报每类噪声及其涉及的文件，方便读者核查这个判断。改动本身仍然要做新的检查和评审，因为旧判定从没见过它。没有构建产物的验证通道（例如 dev server）无法证明这一点，所以要重跑它，并重新验证其他任何漂移的内容。
4. **自底向上合入，一次一个 PR。** 永远合并这一段里最低的未合入 PR，用 `origin pr merge <pr>` 或 `gh pr merge <pr> --squash`。在 Origin 上，不带附加参数的命令还会合并你点名的 PR 下面的所有 PR；在 GitHub 上，base 仍是父 PR 的 branch 的 PR 会合入那个 branch，而不是 trunk。回读 PR 确认结果（`origin pr view <pr>` 或 `gh pr view <pr> --json state,mergedAt,baseRefName`），因为合并队列只是把 PR 排进队列时，合并命令也可能报告成功，而请求了 auto-merge 并不等于已经合并。已合入的 PR 回读时显示为 merged，base 是 trunk，而不是父 PR 的 branch。只在判定覆盖其当前 head 的 PR 上启用 `--auto`（Origin 的 merge-when-ready 或 GitHub auto-merge），因为它会合入任何已就绪的 head。一次合并完成后，把 base 原为被合并 branch 的 PR 重新指向 trunk（`origin pr edit <pr> --base <trunk>` 或 `gh pr edit <pr> --base <trunk>`），把它的 patch 移到合并结果上，再用 `--force-with-lease` push。判定覆盖的是 patch，不是它的 commit，所以由第 3 步的 patch-id 规则决定判定是否继续有效。等它的检查通过且判定仍然有效后，再合并它。
5. **合入期间不要动这条 stack。** 第 4 步移动下一个 PR 是对 branch 或 base 的唯一改动，因为合并会合入那一刻 branch 和 base 上的任何内容，不管有没有判定。在 GitHub 上，在 `/loop` 下用 `scripts/watch-pr/watch-pr --queued-stack` 监视这一段，直到它在上限处报告 `COMPLETE`。用 `--stack-prs` 按自底向上的顺序传入这一段的 PR 编号，每次重启 watcher 都传入同一份列表。在 Origin 上，每次 `origin pr checks <pr> --watch` 返回时，用 `origin pr view <pr> --checks` 重读当前 PR，直到上限那个 PR 显示为 merged。父 PR 合并后 base 移到 trunk 是预期行为，不是需要修复的损坏。如果合并卡住了，先查明原因再改任何东西。
6. **在上限处停下。** 延长这一段需要新的判定，所以这是重新走一遍第 1 步。

**回复：** 通过验证的那一段及其上限、每个 PR 的判定及给出者、合入了什么以及你如何确认，以及下一个缺口需要什么。

### Opening a PR

在其他每个 playbook 结束时调用。

从基于 trunk 的 git worktree 里工作，不要把无关工作混进来。rebase 成一个个小而可合入的 commit。commit 前对 diff 运行 `cursor-team-kit` 的 `/deslop`。

标题：`type(scope): subject`，如果某个真实符号承载了这次改动，就用它来命名。正文：一份一分钟能读完的简报，不超过 40 行，按顺序使用这些 `##` 标题，空标题省略：`## Why`、`## What changed`、`## Scope`、`## Tradeoffs`（只写评审者否则会追问的被否决备选方案）、`## Blast Radius`、`## Verification`。

后续 PR 按 base branch 堆叠。PR 直接以 ready 状态打开，通过本次 run 的 PR 工具并使用 `draft: false`。没有该工具时，用不带 `--draft` 的 `gh pr create`；如果 Origin 的 CLI 能解析仓库，就用 `origin pr create --status open`。打开 PR 不会启动 babysit。

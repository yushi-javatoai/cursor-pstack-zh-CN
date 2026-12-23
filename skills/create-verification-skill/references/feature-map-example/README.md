# Notes 验证地图

这个目录是验证 Notes 面向用户行为的持续维护来源。驱动应用之前先读索引，然后以对应的功能文件作为配方。

## 基线前置条件

- 用一次性数据目录在 `http://127.0.0.1:4173` 启动 Notes。
- 设置 `NOTES_DATA_DIR=/tmp/notes-verify-$RUN_ID`，让并发 run 不共享状态。
- 预置标题为 `Quarterly plan` 和 `Grocery list` 的笔记。
- 把 `control-notes` 和 `notes` CLI 放进 `PATH`。
- 运行 `control-notes doctor`，要求 URL、数据目录和构建 revision 都符合预期。
- 绝不驱动不是本次验证 run 启动的实例。

## 驱动约定

- 除非前置条件另有说明，每条配方都从基线状态开始。
- 优先使用 ARIA role 和可访问名称，而不是 CSS 选择器或 DOM 位置。
- 每条命令都按字面执行。带引号的名称和 flag 保持原样。
- 浏览器操作通过 `control-notes browser` 执行。
- 终端操作通过 `control-notes cli -- <command>` 执行。
- 每次变更后恢复种子数据。清理时不要删除证明产物。

## 证明与跳过报告

- 采集用户动作和动作产生的状态，而不只是最终画面。
- UI 证明包含 ARIA 快照，以及一张能看到应用标识的截图。
- CLI 证明包含命令、stdout、stderr 和退出码。
- 变更证明包含对存储值的只读二次查看。
- 每个产物都记录所用的 feature ID 和入口。
- 报告不可达的路径时，附上尝试过的命令和未满足的前置条件。
- 不要把跳过的入口报告成已通过另一条路径验证过。

## 功能条目契约

每个功能文件以一个 H1 标题和一段描述用户可见行为的文字开头。随后按顺序使用恰好四个 H2 章节。

1. `Sub-features` 列出简短的 ID，每个行为一行。
2. `How to get to it (user POV)` 列出用户的每一个入口。
3. `Driving it with <harness>` 以 `Preconditions:` 开头，使用带标签的条目，把每个用户动作与精确的命令和可观察的结果配成对。
4. `Gotchas` 列出可能浪费或让一次验证 run 失效的陷阱。

不要把实现细节写进 feature map。只写用户路径、稳定句柄、所需状态、命令和可观察的证明。

## 功能

- [创建笔记](./create-note.md) 覆盖浏览器和 CLI 的创建、取消、持久化与清理。
- [搜索笔记](./search.md) 覆盖工具栏、键盘和 CLI 搜索，以及匹配、空结果和清除状态。

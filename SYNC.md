## 最新同步

`cursor/plugins@pstack@aa9d1df`（pstack 0.15.51）于 2026-12-23

提醒：每次同步上游导致 `.claude-plugin/plugin.json` 版本变化时，要同步 bump
`dsh-plugin/package.json` 并按同名 tag 打 GitHub Release，`publish-dsh-plugin.yml`
workflow 会自动把 dsh 插件发布到 npm。

## 同步记录

- 2026-12-23：初始导入 `cursor/plugins` 的 `pstack/`（`pstack@aa9d1df`，版本 0.15.51）：翻译全部 117 个说明性 Markdown 文件（README、docs/guide、docs/harness、60 个 skill 的 SKILL.md 及 playbook、principle、references、agents、automations/benny），代码、测试夹具与二进制资源原样保留；新增本仓库本地化脚手架（术语表、翻译 skill、贡献与范围文档、校验脚本、Claude Code marketplace、dsh-plugin）。采用 skill-guided content localization。维护 commit 为 `e765f62`。

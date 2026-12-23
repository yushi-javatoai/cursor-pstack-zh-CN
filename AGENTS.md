# 仓库指南

本仓库是上游 [`cursor/plugins`](https://github.com/cursor/plugins) 中 [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) 目录的第三方简体中文本地化版本，当前同步基准为 `pstack@aa9d1df`（pstack 版本 `0.15.51`）。上游作者为 Lauren Tan（poteto）。

内容保持上游目录布局：

- `skills/` - 60 个 skill，平铺为 `skills/<name>/SKILL.md`；目录名与 frontmatter 的 `name` 一致，也等于 slash command 名（`/architect` → `architect`）。
- `skills/poteto-mode/` - 默认入口 skill：`SKILL.md`、`playbooks/*.md`（22 个 playbook）、`references/`、`scripts/`、`worker.md`。
- `skills/principle-*/` - 24 个单规则 principle skill。
- `agents/` - subagent 定义：`poteto-agent.md` 与 `comment-sicko.md`。
- `docs/guide/` - pstack 入门指南（11 篇）；`docs/harness/claude-code.md` 是 Claude Code 适配文档。
- `automations/benny/` - 休眠的 Cursor Automations 自动化包（不属于 slash skills）。
- `scripts/` - 本仓库的翻译校验脚本与本地辅助脚本（上游没有）。
- `dsh-plugin/` - DeepSeek Harness（dsh）插件包，构建期由 `skills/` 生成 `dsh-plugin/skills/`（gitignored，不手改）。
- `.skills/translate-skill/` - 本仓库的翻译 skill（项目级，不随 plugin 发布）。

## 内容规则

- `skills/<name>/` 的目录名、`SKILL.md` 的 frontmatter `name` 与 slash command 名保持不变，不译、不加前缀。
- **playbook 标题是行为关键名称**：`skills/poteto-mode/playbooks/<title>.md` 使用 kebab-case 文件名，`poteto-mode/SKILL.md` 与 README 用 Title Case 标题（如 `Bug fix` → `playbooks/bug-fix.md`）引用它们。标题行保留英文，不翻译。
- **principle 名称是行为关键名称**：`principle-<title>` skill 名与 `# <Principle Name>` 标题保留英文；用户用这些名称（如 "use subtract before you add"）在任务中途纠偏。
- `poteto-mode/SKILL.md` 内联的 Principles 索引保留英文名称与分组，解释文字用中文。
- invocation 约定：60 个 skill 中 59 个设置 `disable-model-invocation: true`（user-invoked），只有 `setup-pstack` 省略该字段（model-invoked）；修改 skill 时保持原有设定。完整定义见 [docs/invocation.md](./docs/invocation.md)。
- 顶层 `README.md` 保留上游的 skill、playbook、principle 总表；上游增删 skill、playbook 或 principle 时同步更新对应表格与链接。
- 三个 plugin manifest 的 `version` 保持一致：`.cursor-plugin/plugin.json`、`plugin.json`、`.claude-plugin/plugin.json`；`.claude-plugin/marketplace.json` 列出唯一的 `pstack` plugin。修改 manifest 后运行 `claude plugin validate . --strict`。
- `skills/statechart/scripts/**` 与 `skills/poteto-mode/scripts/**` 等代码、测试与测试夹具（包括 `test/corpus/**/report.md`）原样保留，不翻译。

## 贡献规则

新增或修改内容的贡献遵循 [收录范围](./SCOPE.md) 和 [贡献指南](./CONTRIBUTING.md)。推荐流程为 Discussion / Issue → 本仓库 PR → 评审与合并 → 真实使用验证；涉及上游 pstack 的改动，通过上游允许的渠道（`cursor/plugins` 的 issue 或 PR）反馈。本仓库原创且上游尚不存在的 Skill，合入时同步加入顶层 README 的「本仓库新增 Skills」区域；从上游翻译或同步得到的 Skills 不进入该区域。

## 翻译刷新

从 `cursor/plugins` 的 `pstack/` 刷新上游内容时，改文件前先使用 `.skills/translate-skill/SKILL.md`。本仓库采用 skill-guided content localization，不做 Git fork-sync：保留简体中文本地化身份，安装命令保持指向 `yushi-javatoai/cursor-pstack-zh-CN`，不要导入上游 repository-management state。翻译术语以 [翻译术语表](./TRANSLATION-GLOSSARY.md) 为准：刷新与本地化时优先采用已决定的译法；未决定的术语先按 [贡献指南](./CONTRIBUTING.md) 的流程提出请求，决定后再落地。

行文不使用破折号（中文破折号与英文 em-dash 都不要用）：改用逗号、冒号、分号、括号或拆句，不要在后续翻译中重新引入。

中文本地化以自然、准确、一致、可执行为标准。面向用户的提问、任务和状态汇报使用自然中文；专用概念遵循 `TRANSLATION-GLOSSARY.md`，命令、代码标识符、playbook 名称、principle 名称、模型 slug 与配置值保持原样。不要因口语化而省略工作流的状态、条件和操作约束。固定输出协议字符串（PR 正文标题、判定值、decision log 字段等）保持英文原样。

每个派发 subagent 的 skill 都必须明确要求使用全新的 context window 启动它。有些 harness（例如 Codex）默认 fork 父对话，而 fork 会继承父对话的 context，这违背了 subagent 本应隔离 context 的目的。

## 同步记录

每次上游内容刷新后，在 `SYNC.md` 中记录同步记录。仅改进本仓库的中文表达、术语或贡献流程时，不新增上游同步条目。

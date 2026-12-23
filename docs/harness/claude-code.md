# 在 Claude Code 中使用 pstack

pstack skill 使用 Cursor 的名称。在 Claude Code 里，每个会话读一次本文件，然后用下面的表把 skill 里的每个 Cursor 名称映射过来。`<pstack>` 指包含 `skills/` 和 `docs/` 的文件夹。如果某个 Cursor 字段在表里没有对应行，就丢弃它并明确说明。绝不传入工具 schema 会拒绝的字段或值。

## 工具

| Cursor | Claude Code |
| --- | --- |
| `Task` | `Agent` |
| `AskQuestion` | `AskUserQuestion`。在 `-p` 模式下它不存在，所以用纯文本提问。 |
| 打开 todo 列表，或把步骤复制进 todolist 工具 | 如果会话提供 `TodoWrite` 就用它。否则把清单留在你的回复里，并在每个阶段更新它。 |
| 运行另一个 pstack skill（`/name` 或 "the **name** skill"） | `Read` `<pstack>/skills/<name>/SKILL.md` 并照它执行。`Skill` 工具会拒绝大多数 pstack skill。当你告诉用户要输入它时，写 `/pstack:<name>`。 |
| `Grep`、`Glob` | 当会话没有 `Grep` 或 `Glob` 时，用 `Bash` 配合 `rg`。 |

## Subagent 字段

| Cursor | Claude Code |
| --- | --- |
| `subagent_type: generalPurpose` | `subagent_type: "general-purpose"` |
| `poteto-agent`, `comment-sicko` | `pstack:poteto-agent`, `pstack:comment-sicko` |
| `poteto-agent` 文件里的 `model:` 行 | 那里写的是 Cursor 的 slug。在每次派生 `pstack:poteto-agent` 的 `Agent` 调用上传入 `model` 和 `effort`，并按「模型」表映射，让那个 slug 永远不会到达 API。 |
| `readonly: true` | `subagent_type: "Explore"`。它保留 `Bash`，所以任务简报里还要写 "do not edit files"，之后你检查 `git status`。 |
| `readonly: false` | `general-purpose`。它保留会话的 MCP servers。 |
| `environment: "cloud"` | `isolation: "worktree"`。写明 worker 要 check out 的 branch 或 commit。 |
| `environment: "local"` | 省略。 |
| `cloud_base_branch: <b>` | 告诉 worker 先 check out `<b>`。 |
| `run_in_background: true` | 省略。subagent 默认在后台运行，完成后会通知你。 |
| `resume` | 派生一个新 agent，把之前的结果粘贴进它的任务简报。 |
| `file_attachments` | 在任务简报里列出这些路径。 |

## 模型

| Cursor | Claude Code |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`，例如 `claude-opus-5-5-xhigh` | `model: "opus"` 和 `effort: "xhigh"`。`model` 只接受 `opus`、`sonnet`、`haiku`、`fable`。丢掉 `-fast`。 |
| `gemini-*` 或其他非 Claude 的 slug | 省略 `model`，让 agent 使用会话模型运行，并明确说明这一点。 |
| `auto` 或 `inherit-parent` | 省略 `model`。 |
| `pstack-models.mdc` 规则，位于 `~/.cursor/rules/pstack-models.mdc` | `~/.claude/rules/pstack-models.md`。Claude Code 会在每个新会话里加载它，所以它的角色行已经在上下文里。如果没有，就读取该文件。如果文件或该角色的行缺失，使用 skill 的默认 slug。 |
| 角色取值 `<model> <effort>`，例如 `opus high` | `model: "opus"` 和 `effort: "high"`。 |

## setup-pstack

Claude Code 会把 `~/.claude/rules/` 里的每个 `.md` 文件加载到每个新会话中，所以 `setup-pstack` 把规则写在那里。按它的步骤执行，并做这些改动：

- Detect。检测到的模型是 `Agent` 工具 schema 列出的 `model` 取值，每个模型再从它的 `effort` 取值里选一个 effort。真实模型写成 `<model> <effort>`，例如 `opus xhigh`。effort 是最后一个 token，所以预算那一步按原样即可工作。
- Defaults。用上面的行映射每个默认 slug：`claude-opus-5-5-xhigh-fast` 是 `opus xhigh`，`claude-opus-5-5-high-fast` 是 `opus high`，`claude-fable-5-2-high` 是 `fable high`，`gemini-4-neon-xhigh` 是 `inherit-parent`。
- Write。写 `~/.claude/rules/pstack-models.md`，不带 frontmatter，然后写注释行、`# budget` 行，以及来自步骤 5 的每个角色一行。覆盖整个文件。绝不要把角色行放进 `CLAUDE.md` 或 `AGENTS.md`。

## 路径

| Cursor | Claude Code |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.claude/skills/`, `~/.claude/skills/` |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.claude/plugins/`, `.claude-plugin/plugin.json` |
| `.cursor/rules/*.mdc`，始终生效的规则 | `CLAUDE.md`，没有 `CLAUDE.md` 时用 `AGENTS.md`。Claude Code 从不读取 `.mdc` 文件。模型规则是例外。见「模型」一节。 |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | 该文件存在时用 `<pstack>/<path>`。插件随附 skill、`docs/guide/` 和 `README.md`。读取本地副本，绝不要去抓取远程版本。用户需要链接时，把 URL 给他们。 |
| 位于 `~/.cursor/projects/<slug>/agent-transcripts/` 的 transcript | `~/.claude/projects/<slug>/<session>.jsonl`。slug 是工作区路径，把每个 `/` 和 `.` 替换为 `-`，所以 `/Users/you/proj` 就是 `-Users-you-proj`。该文件夹下直接存放的最新 `.jsonl` 就是当前会话。它的 `<session>/subagents/` 文件夹存放 subagent 的 transcript。只读取当前工作区的文件夹。 |

## 仅 Cursor 支持的功能

Claude Code 没有 Cursor Automations、Bugbot、Cursor cloud agents，也没有内置的 PR 工具。当某个步骤需要其中一样时，在回复里写一行 `Skipped in Claude Code: <step>. <reason>.`，然后继续下一步。不要停下、不要询问、不要重试。当后续步骤需要被跳过步骤产出的东西时，例如 URL 或 key，留一个占位符，并在那一行里点名它。

| Cursor | Claude Code |
| --- | --- |
| Cursor Automations：routines、`update_state` routine 调用、`api2.cursor.sh/automations` webhooks、routine 唤醒，以及 `SendToUser` secret 请求 | 用那一行跳过。 |
| Bugbot | GitHub PR 上的 Bugbot 评论就是普通的 review thread，用该步骤给出的 forge 命令对它们做 triage。当 PR 没有 Bugbot 检查或评论时，跳过启动、等待或配置 Bugbot 的步骤。 |
| Cursor cloud agents | `environment: "cloud"` 映射为一个 worktree，见「Subagent 字段」一节。跳过需要 cloud agent 本身的步骤，例如它的 dashboard 状态或它自己的机器。 |
| 内置的 PR 工具 | 使用该步骤给出的 forge 命令，例如 `gh pr create`。这不算跳过，所以不要写那一行。 |

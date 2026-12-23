# benny 自动化意图

## 我想自动化什么

我想要两个 Cursor Automations 自动化，在同一个 Slack issue 频道里协同工作。

### automation 1：triage issue 报告

- 触发：当有人在我配置的源 Slack 频道里发布新的顶层报告时，我希望这个自动化从这份报告启动，并保留它原有的 thread 坐标。
- 行为：我希望它读取 thread 和附件，把报告归类为 bug 或性能问题、功能请求、问题或反馈，或重新路由，并在路由之前追踪可能负责的层级。
- tracker：我希望它在配置的 tracker 中搜索重复项，更新有把握的重复项，只为明确的全新 bug 创建 ticket。
- 工具：我需要 Slack thread 的读取和回复权限、配置的 tracker 集成，以及可选的 routing map。
- 结果：我希望源 thread 中恰好有一条回复，包含简短的判定和 `[benny:bug]`、`[benny:performance]` 或 `[benny:other]`。bug 或 performance 标记可以带上 tracker url。
- 边界：我绝不希望这个自动化在源频道发布根消息。

### automation 2：复现并修复已确认的 bug

- 触发：我希望这个自动化从同一个新的顶层报告启动，或从 setup 期间选定的其他受支持的触发方式启动，然后等待原始 thread 中可信的 triage 标记。
- 门禁：当有人明确负责这项修复时，我希望它停止。如果现有的 pull request 或已合并的 commit 可能修复这份报告，我希望做验证，而不是提交一份相竞争的改动。
- 行为：我希望它使用我配置的控制适配器和 feature map，通过真实 UI 把确切症状复现两次，并采集截图、视频，以及一次只读的状态交叉核对。
- 修复：我希望它在不覆盖现有作者的前提下验证现有 pull request。在确认复现之后，它可以尝试一次有边界的根因修复，测试成本低时使用 tdd，对 blast radius 做冒烟检查，并且只有在前后对比证据通过时才开 draft pull request。
- 工具：我需要 Slack thread 的读取和回复权限、仓库与历史访问权限、创建 draft pull request 的能力、配置的 tracker，以及我的控制适配器。
- 结果：我希望在源 thread 或可选的 operations thread 中得到证据和经过验证的结果，外加一个可选的 draft pull request。更新应当简洁。
- 边界：我绝不希望这个自动化在源频道发布根消息。

### 共享规则

- 我希望源频道和根 thread 坐标在整个运行期间保持不变。
- 我把 utility bot 和 debug bot 当作证据来源，而不是委派对象或修复责任方。
- 我允许 subagent 提供帮助，但它们不能向 Slack 发帖，也不能接收 Slack 凭据。
- 我希望整个 pack 提交在目标仓库的 `.cursor/automations/benny/`。它的 `SKILL.md` 文件是直接的自动化指令，不是已注册的 plugin skill。
- 我希望只通过目标仓库中已提交的 `.cursor/settings.json` 启用 pstack，并且仅用于 `why`、`tdd`、`unslop` 和所需的 principle skill 等共享依赖。
- 我希望每个 live automation prompt 直接读取它已提交的操作文件。我不希望使用 plugin 缓存路径、复制的摘录或 slash skill 发现机制。
- 我把用户自有的配置、feature map、routing map 和密钥放在 `.cursor/automations/benny/` 之外，这样 pack 刷新就无法覆盖它们。
- 当频道坐标、tracker 访问、控制适配器或 feature map 缺失或不确定时，我希望两个自动化都 fail closed。
- 我只想要 draft pull request。不要 merge 或 deploy。

### 我的配置

- 源 Slack 频道：`<channel>`
- 可选的 operations 频道：`<channel or none>`
- 仓库与默认分支：`<repo>`、`<branch>`
- tracker：`<type, team, project, labels, intake status>`
- routing map：`<path or none>`
- triage 身份：`<slack identity>`
- control skill：`<configured skill or adapter>`
- feature map：`<committed same-repo path outside the copied pack, or behavior to paraphrase>`
- 模型：`<triage, reproduce, code, media review>`
- 状态 emoji 字符串：`<seen, reproducing, reproduced, blocked, fixing, failed, pull request opened>`
- 预算：`<polling, verdict wait, follow-up, repro, rejection, fix>`
- 可选的 bot token 能力：`<none, file download, or editable operations status>`

从 [`configuration.example.yaml`](./templates/configuration.example.yaml) 和 [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md) 开始。把它们复制并填写到本 pack 之外，例如放在 `.cursor/benny/` 下。密钥值保存在 secret manager 或环境变量中。

## 给 agent 的说明

用户通过让 Cursor 指向本文件进入 setup。不要查找或调用被发现的 benny slash skill。

1. 询问哪个仓库将运行这些自动化。
2. 把包含本 `FOR_AGENTS.md` 的目录视为源 pack。
3. 把整个源 pack 合并到 `<target-repository>/.cursor/automations/benny/`。
4. 保留所有仅存在于目标位置的文件。绝不删除无关文件，也不覆盖用户自有的配置、feature map 或 routing map。
5. 当某个由源管理的路径上已存在不同的目标文件时，审查 diff 并在不丢弃本地编辑的前提下合并。如果归属不明确，先停下来询问再替换。
6. 验证复制后的 `FOR_AGENTS.md` 和 `skills/setup-benny/SKILL.md` 存在于目标仓库中。
7. 直接从目标仓库读取并遵循 `.cursor/automations/benny/skills/setup-benny/SKILL.md`。

我希望你把下面这个条目合并进目标仓库的 `.cursor/settings.json`：

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

保留所有无关的设置和 plugin。当现有文件使用 jsonc 时，保留注释和合法的 jsonc 语法。

我希望由一个以目标仓库为根目录的全新 agent 来验证。确认 pstack 的 `why`、`tdd`、`unslop` 以及 benny 使用的 principle skill 能在项目作用域中解析。不要把当前会话加载的 skill 或用户作用域的安装算进去。

如果项目作用域的 plugin 不可用，或者任何共享依赖无法解析，就停下来并解释失败原因。不要把 `.cursor/automations/benny/skills/` 加入 plugin manifest，也不要指望它的文件出现在 slash skill 列表中。

告诉我，在启用任一自动化之前，必须提交 `.cursor/settings.json`、`.cursor/automations/benny/` 以及任何被引用的不含密钥的配置。在我明确要求之前，不要创建或更新自动化。

首次创建时，内置的 `/automate` 要用两次：一次用于 triage，一次用于 repro and fix。在开始第二个自动化之前，先完成第一个自动化的 draft 审查、批准、就绪检查和 Automations editor 交接。

把这个意图和最终配置转述进每份 draft。triage prompt 必须读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。repro prompt 必须读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。只有在 `/automate` 确认这些仓库相对路径已提交到自动化将要运行的仓库之后，才使用它们。

对于已有的自动化，不要用 `/automate` 检查或更新它们。验证配置，然后使用复制过来的 setup 文件中的简明字段检查清单，让我可以直接在各自的编辑器中编辑每个自动化。不要创建重复项。

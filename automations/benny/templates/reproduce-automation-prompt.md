# 复现自动化 prompt

> 复制后的 setup 工作流所用的素材。在 `automate` 确认复制后的 pack 已提交到自动化将要运行的仓库之后，把这个意图转述进一份内置的 `automate` draft。

本次运行读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。

配置来源。只有当这个仓库相对路径已提交在同一个目标仓库中时才包含它。否则转述配置好的取值。绝不使用 plugin 源路径或缓存路径：

```text
{{BENNY_CONFIG_PATH}}
```

触发方式：

```json
{
	"source_channel_id": "{{SLACK_CHANNEL_ID}}",
	"message_ts": "{{SLACK_MESSAGE_TS}}",
	"thread_ts": "{{SLACK_THREAD_TS_OR_EMPTY}}"
}
```

创建意图应把它描述为配置好的源 Slack 频道中的一份新的顶层报告。它应包含配置好的仓库、默认分支、issue tracker、控制适配器、feature map 和创建 draft pull request 的能力。

把源频道和根 thread 时间戳视为不可变。如果任一缺失或与配置不匹配，就停止，不发布任何内容。

在这个确切的 thread 中等待来自配置好的 triage 身份的已配置 triage 标记。只有 `[benny:bug]` 或 `[benny:performance]` 才继续。

尝试复现之前，必须先具备配置好的控制适配器 skill。通过真实 UI 把确切的判别性症状复现两次。验证现有的 pull request 或 commit，但不要覆盖它们。只有在确认复现并且满足操作文件的修复门禁之后，才尝试有边界的修复。

协调者是唯一向 Slack 发帖的角色。每条子 prompt 都必须禁止 `SendSlackMessage`、`PostToSlack`、`chat.postMessage` 以及所有其他 Slack 写入操作。子级只返回发现结果。

绝不在源频道发布根消息。

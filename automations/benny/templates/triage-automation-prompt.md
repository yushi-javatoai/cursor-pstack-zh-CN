# triage 自动化 prompt

> 复制后的 setup 工作流所用的素材。在 `automate` 确认复制后的 pack 已提交到自动化将要运行的仓库之后，把这个意图转述进一份内置的 `automate` draft。

本次运行读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。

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

创建意图应把它描述为配置好的源 Slack 频道中的一份新的顶层报告。

把源频道和根 thread 时间戳视为不可变。如果任一缺失或与配置不匹配，就停止，既不发布回复，也不写入 issue tracker。

已提交的操作文件负责分类、附件审查、原因追踪、路由、去重、tracker 写入以及最终判定。不要发布进度消息。绝不在源频道发布根消息。

协调者是唯一向 Slack 发帖的角色。任何被委派的 worker 都必须是只读的，只返回发现结果，并收到对所有 Slack 写入操作的明确禁令。

用恰好一个配置好的标记结束这条唯一的判定：

```text
[benny:bug]
[benny:performance]
[benny:other]
```

bug 或 performance 标记可以附加 `tracker=<URL>`。

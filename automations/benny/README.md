# benny

benny 为你提供两个用于 Slack issue 报告的 Cursor Automations 自动化。一个对每份报告做 triage。另一个复现已确认的 bug，并可能准备一个小的 draft 修复。

本目录中的文件是休眠的 setup 与自动化源文件。它们不会作为 slash skill 出现。

## 开始设置

1. 让 Cursor 指向 [`FOR_AGENTS.md`](./FOR_AGENTS.md)，并说明目标仓库。
2. 让 setup 把整个目录合并到目标的 `.cursor/automations/benny/`。它必须保留仅存在于目标位置的文件，并审查冲突，而不是覆盖本地编辑。
3. 让 setup 在目标仓库的 `.cursor/settings.json` 中为共享依赖启用 pstack：

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

4. 把用户自有的配置放在复制后的 pack 之外，例如放在 `.cursor/benny/`。参照 [`configuration.example.yaml`](./templates/configuration.example.yaml) 和 [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md) 改写你的配置。
5. 在启用任一自动化之前，提交 `.cursor/settings.json`、`.cursor/automations/benny/` 以及任何不含密钥的配置。
6. 在各自的编辑器中审查每个新自动化的 draft，或更新已有自动化。然后发送一份无害的测试报告，并验证所有源频道发帖都留在原始 thread 中。

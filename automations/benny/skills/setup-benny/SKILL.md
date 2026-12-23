---
name: setup-benny
description: "配置 Benny 并准备它的 triage 与复现自动化。在安装 Benny 或更改其 Slack、tracker、仓库、路由、控制、模型或预算设置时使用。"
disable-model-invocation: true
---

# 设置 Benny

Benny 作为休眠的 automation pack 随 pstack 一起提供。plugin manifest 只暴露 pstack 常规的 skill 根目录；本文件和两个操作文件都不是 slash skill。

用户通过让 Cursor 指向 pack 中的 `FOR_AGENTS.md` 进入 setup。引导流程会把整个 pack 复制到目标仓库，然后直接读取位于 `.cursor/automations/benny/skills/setup-benny/SKILL.md` 的本文件。

Benny 需要外部配置和两个 live 的 Cursor Automations 自动化。

在用户明确要求之前，不要创建或更新自动化。绝不把密钥值放进 plugin 文件、prompt 或已提交的配置中。

## 1. 复制 pack 并启用共享的 pstack skill

在询问 Benny 配置之前、调用内置的 `/automate` skill 之前，先完成这一步。

询问哪个仓库将运行这些自动化。源 pack 是包含 `FOR_AGENTS.md` 的目录。目标是 `<target-repository>/.cursor/automations/benny/`。

把整个源 pack 合并到目标位置：

1. 目标位置不存在时创建它。
2. 把每个源文件复制到相同的相对路径。
3. 保留仅存在于目标位置的文件。在安装或刷新期间绝不删除无关文件。
4. 把用户自有的配置、feature map 和 routing map 放在目标位置之外。绝不覆盖它们。
5. 当某个由源管理的已有文件存在差异时，检查 diff 并在不丢弃本地编辑的前提下合并。如果归属不明确，先停下来询问再替换。
6. 验证目标位置包含 `FOR_AGENTS.md`、本 setup 文件、两个操作文件、它们的 references 以及 templates。

如果本文件已经是从目标位置读取的，就把复制视为已完成，并在继续之前运行同样的验证。

把 pstack 加入目标仓库的 `.cursor/settings.json`。如果该文件或 `.cursor` 目录不存在，就创建它。

把这个条目合并进现有的 JSON 或 JSONC：

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

保留每个无关的顶层设置和其他每个 plugin 条目。如果 `plugins.pstack` 已存在，只修改它的 `enabled` 值。当文件使用 JSONC 时，保留注释和合法的 JSONC 语法。编辑后验证该文件。

重新加载目标项目，或在那里启动一个全新的 agent。验证以下共享 pstack skill 能从项目作用域解析：

- `why`
- `tdd`
- `unslop`
- `principle-separate-before-serializing-shared-state`
- `principle-minimize-reader-load`
- `principle-guard-the-context-window`
- `principle-sequence-verifiable-units`
- `principle-fix-root-causes`
- `principle-prove-it-works`

不要把从当前会话加载的 skill 或用户作用域的 plugin 算进去。检查必须表明：目标仓库中的全新 agent 通过项目设置获得 pstack。

如果项目作用域的 plugin 安装不可用，或者任何共享依赖无法解析，就停下来并解释失败原因。

Benny 的文件直接从 `.cursor/automations/benny/` 读取。不要把该目录加入 plugin manifest，也不要指望它的 `SKILL.md` 文件出现在 slash skill 列表中。

告诉用户，在启用任一自动化之前，必须提交 `.cursor/settings.json`、`.cursor/automations/benny/` 以及任何被引用的不含密钥的配置。除非用户要求，否则不要提交它们。

这项检查通过后，live automation prompt 可以通过稳定的仓库相对路径读取已提交的操作文件。它们不得嵌入 plugin 缓存路径，也不得复制文件内容。

## 2. 调整配置

打开这些复制过来的示例：

- `../../templates/configuration.example.yaml`
- `../reproduce-and-fix-issues/references/feature-map.example.md`

在 `.cursor/automations/benny/` 之外创建用户自有的副本。这些是配置文件，不是 pack 文件。示例位置：

- 项目配置，例如 `.cursor/benny/configuration.yaml`
- 项目 feature map，例如 `.cursor/benny/feature-map.md`
- 项目 routing map，例如 `.cursor/benny/routing.md`
- 用户配置，例如 `~/.config/benny/configuration.yaml`
- 用户 feature map，例如 `~/.config/benny/feature-map.md`

为自动化可能复现的每个面向用户的功能填写一个 feature map 小节。保持在用户视角。不要把实现细节或当前代码路径固化进 map。

不要编辑复制过来的示例。pack 刷新在冲突审查之后可能更新源管理的文件，但绝不能触碰用户自有的副本。

当全新的自动化 checkout 需要读取配置时，优先使用目标仓库中已提交且不含密钥的文件。否则把所需的取值转述进 live prompt。只有在内置的 `/automate` skill 确认文件已提交到自动化运行的仓库之后，才引用仓库文件。

对已提交的 pack 和配置文件使用稳定的仓库相对路径。绝不在 live automation 中引用 plugin 源目录或 plugin 缓存路径。

## 3. 填写必需的选项

询问或确认：

- 源 Slack 频道 ID
- 可选的 operations 或状态频道 ID
- 仓库 URL 与默认分支
- triage 身份或 Slack 用户 ID
- issue tracker 类型、team、project、labels 和 intake 状态
- tracker 适配器 skill 或 MCP action
- 可选的 routing map 路径
- 必需的 control skill 名称
- 必需的面向用户的 feature map 路径
- 状态 emoji 字符串
- pull request URL 格式
- 轮询与工作量预算
- 用于 triage、复现、代码工作和媒体评审的模型 slug

只使用用户 Cursor 模型选择器或受支持的模型列表中显示为可用的模型 slug。不要猜测 slug，也不要沿用私有默认值。

源频道、triage 身份、仓库、tracker 适配器、control skill 和 feature map 必须明确。如果任何必需的值仍然含糊，就判定 setup 失败。

保存之前，对最终的自动化名称、描述和 prompt shims 使用 pstack 的 `unslop` skill。

## 4. 检查集成能力

triage 自动化需要：

- 对配置的源 Slack 频道及其 thread 的读取权限
- 在该频道中的 thread 回复权限
- 报告包含媒体时的附件元数据与文件下载权限
- 通过配置的 issue tracker 适配器进行搜索、读取、创建和更新的权限

复现自动化需要：

- 对源 thread 的读取权限
- 在源频道中的 thread 回复权限
- 在配置的 operations 频道中可选的发布和编辑权限
- 仓库读取与历史访问权限
- 能创建 draft pull request 的 pull request action
- 配置好的控制适配器 skill

读取和发帖优先使用配置好的 Cursor Slack action。可选的 `BENNY_SLACK_BOT_TOKEN` 可以填补一处窄缺口，例如编辑一条 operations 状态消息或下载一个附件。把该值存放在 secret manager 或环境变量中，而不是 YAML。

不要使用未文档化的集成端点。

## 5. 准备 routing map

如果用户需要重新路由或负责人 ping：

1. 把 `../triage-issue-reports/references/routing.example.md` 复制到 `.cursor/automations/benny/` 之外。
2. 把每个占位符替换为公开或组织内部的值。
3. 默认保持负责人 ping 关闭。
4. 只对配置的功能负责人或已确认的疑似回归作者允许 ping。

如果没有配置 routing map，triage 可以给报告分类，但不得猜测目标或负责人。

## 6. 验证控制适配器

读取 `../reproduce-and-fix-issues/references/control-adapter.md` 和用户填写完成的 feature map。

确认指定的 skill 能够：

- 启动目标应用
- 通过真实 UI 导航到每个已映射的功能
- 通过声明的适配器 action 演练已映射的状态
- 在不强制结果的前提下检查状态
- 捕获截图
- 开始和停止录制
- 清理其进程和临时数据

如果缺少任何一项能力，就让复现自动化保持禁用。它必须 fail closed，而不是声称完成了一次并未执行的复现。

## 7. 准备 live 自动化

询问这是首次创建，还是配置已有的自动化。

无论走哪条路径，都从复制后的 pack 中读取 `../../FOR_AGENTS.md`，作为用户意图的主要来源。用它来理解两种触发方式、工具、指令、结果和共享规则。

### 首次创建

一次只创建一个自动化。

对每个自动化：

1. 读取对应的复制来的 prompt 模板，作为次要的内部素材。
2. 把 `FOR_AGENTS.md`、最终完成的 Benny 配置和模板意图整理成一段完整的自然语言请求。
3. 让 live prompt 读取并遵循其位于 `.cursor/automations/benny/` 下的那个确切的已提交操作文件。
4. 使用稳定的仓库相对路径，而不是 plugin 源路径或缓存路径。不要把操作文件的内容复制进 live prompt。
5. 读取并遵循内置的 `automate` skill。
6. 让 `automate` 发现 Slack 频道、仓库和已连接的集成。
7. 让 `automate` 确认复制后的 pack 和任何被引用的配置文件已提交到自动化将要运行的同一个仓库中。
8. 让 `automate` 展示它的 draft 表格、获得批准、询问是否就绪，并打开 Automations editor。
9. 在开始下一个自动化之前，先完成这个自动化的 editor 交接。

把下面这份依据配置填写的完整 triage 意图交给 `automate`：

- 名称为 `benny-triage`。
- 每次运行都读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。
- 在配置的源 Slack 频道中，每当出现新的顶层报告时触发。
- 读取触发这次运行的 thread，并且只在该 thread 内回复。
- 使用配置的 issue tracker 集成。
- 分类、检查证据、追踪原因、去重，并且只为明确的新 bug 创建 tracker issue。
- 用配置的 `[benny:bug]`、`[benny:performance]` 或 `[benny:other]` 标记和可选的 tracker URL 结束一条只发在 thread 里的判定。
- 绝不在源频道发布根消息。

triage 的 editor 交接完成后，把下面这份完整的复现与修复意图交给 `automate`：

- 名称为 `benny-reproduce`。
- 每次运行都读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。
- 在配置的源 Slack 频道中，对同样的新顶层报告触发。
- 使用配置的仓库和默认分支。
- 读取源 thread，并且只在该 thread 内回复。
- 包含创建 pull request 的能力，以及配置的 tracker、控制适配器和 feature map 要求。除非 `automate` 确认同一个仓库中存在符合条件的已提交文件，否则转述已映射的用户路径和状态。
- 行动之前等待可信的 triage 标记。
- 通过已映射的真实 UI 把确切症状复现两次，并采集证据。
- 验证现有的修复，但不覆盖它。
- 只有在确认复现之后才尝试可选的有边界修复，然后在证据和检查都通过时创建 draft pull request。
- 绝不在源频道发布根消息。

不要重复 `automate` 在 Slack、仓库、集成、完整性、认证、draft 审查、批准、就绪检查或 editor 交接方面的工作。

### 已有的自动化

内置的 `automate` skill 只用于创建。不要用它搜索、检查或更新已有的自动化。

完成配置、routing、控制适配器和 feature map 的验证。然后把这个简明的 editor 检查清单交给用户。

对于已有的 triage 自动化，更新：

- 名称和描述
- 直接读取 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md` 的指令
- 新的顶层 Slack 报告触发条件和源频道
- Slack thread 读取和回复能力
- issue tracker 集成
- 转述后的 triage 指令、只发在 thread 里的规则以及 Benny 判定标记

对于已有的复现自动化，更新：

- 名称和描述
- 直接读取 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md` 的指令
- 匹配的 Slack 触发条件和源频道
- 仓库和默认分支
- Slack thread 读取和回复能力
- pull request action
- tracker、控制适配器和 feature map 要求
- 转述后的标记等待、证据、验证和有边界修复指令

让用户在各自的 Automations editor 中直接更新每个已有自动化。不要创建替代品或重复项。

### 创建边界

绝不调用直接的 automation 后端服务或后端 automation 工具。绝不使用携带 draft 字段的浏览器 URL。绝不构造或打开 Cursor 协议 deep link。对于新自动化，唯一的完成路径是内置 `automate` skill 经过审查的 Automations editor 交接。

在 editor 保存之后、thread 安全测试通过之前，不要启用任一自动化。

## 8. 测试 thread 安全性

使用测试频道或一份无害的测试报告。

测试之前，确认目标仓库的 `.cursor/settings.json`、`.cursor/automations/benny/` 以及每个被引用的不含密钥的配置文件都已提交到自动化 checkout 使用的分支上。确认两个 live prompt 都指向各自确切的已提交操作文件。如果任何检查失败，就停止。告诉用户该自动化目前还不能启用。

验证：

1. triage 保存根 `thread_ts`，并恰好发布一条判定作为回复。
2. 判定中包含一个配置的标记。
3. 复现只接受来自配置的 triage 身份的标记。
4. 复现保持相同的不可变源坐标。
5. 不出现源频道根消息。
6. 被委派的 worker 无法使用任何 Slack 写入操作。
7. 坐标缺失、父消息被删除或预检失败时，不产生任何发帖，也不产生任何 tracker issue。

只有在全部七项检查通过之后，才启用正常流量。

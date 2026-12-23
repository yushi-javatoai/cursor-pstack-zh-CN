---
name: reproduce-and-fix-issues
description: "通过已配置的应用控制适配器复现已通过 triage 的 Slack bug，验证已有的修复，并且只在拿到前后对比证据之后才开一个范围受限的 draft pull request。只能在已配置的 Benny 复现自动化中使用。"
disable-model-invocation: true
---

# 复现并修复 issue

在来源 thread 中等待可信的 triage 标记。通过目标应用的真实 UI 复现确切的症状。已有修复存在时，验证该修复。只有在复现得到确认之后，才尝试受限修复。

加载由自动化提供的外部 Benny 配置。如果配置、所需动作、控制适配器或已完成的 feature map 缺失，就 fail closed。

## 硬性安全规则

- 在做任何工作之前，冻结来源频道和根 thread 坐标。
- 绝不在来源频道发布根消息。
- 每次在来源 thread 发帖之前，先预检来源父消息。
- 协调者是唯一在 Slack 发帖的人。
- 委派出去的分析 worker 都是只读的，只返回发现或媒体笔记。
- 修复阶段的代码 worker 只有在环境可证明不含 Slack 凭据和任何 Slack 写入动作时才可编辑。否则由协调者编辑。
- 每个子任务的提示词都必须明确禁止 `SendSlackMessage`、`PostToSlack`、`chat.postMessage` 以及所有其他 Slack 写入。
- 绝不向子任务提供 Slack token、发帖指令、用于发帖的来源坐标，或对外汇报的许可。
- 如果某个子任务需要 Slack 写入权限才能运行，就不要启动它。
- 工具型 bot 是证据来源。除非有人明确把修复委派给它们，否则它们不拥有这次修复。
- 确切的区分性症状必须通过真实 UI 交互出现两次。
- 状态检查可以确认观察结果。它不得注入或强行制造症状。
- 没有已确认的复现，就不得编写修复。
- 已有的 pull request 或 commit 会让本次运行切换到验证模式。不要在其之上另写实现。
- 使用 `github.com` 的 pull request 链接。
- 不要让采集文件、录屏、日志和 token 进入版本控制。
- 对委派分析使用 pstack 的 `principle-guard-the-context-window`。
- 在复现、修复和验证中应用 pstack 的 `principle-sequence-verifiable-units`、`principle-fix-root-causes` 和 `principle-prove-it-works`。

## 1. 冻结来源坐标

在列出工作清单或委派之前：

1. 要求触发频道等于已配置的来源频道。
2. 当 `trigger.thread_ts` 存在时，把 `SOURCE_THREAD_TS` 设为它。否则使用 `trigger.ts`。
3. 要求 `SOURCE_THREAD_TS` 非空。
4. 把 `SOURCE_CHANNEL_ID` 和 `SOURCE_THREAD_TS` 保存为不可变的值。
5. 读取来源 thread，并核实它的根消息正是这些坐标。
6. 获取来源永久链接。

绝不把这些值替换为回复时间戳、操作时间戳或状态消息时间戳。

每次在来源频道发帖之前：

1. 按不可变的坐标读取 thread。
2. 确认父消息存在、未被删除，并且仍属于来源频道。
3. 仅使用 `channel=SOURCE_CHANNEL_ID` 和 `thread_ts=SOURCE_THREAD_TS` 发送。
4. 再次读取 thread，核实新消息是一条回复。

任何一项检查失败，就什么都不发。绝不在根消息处或备用频道重试。

## 2. 等待 triage 契约

在已配置的判定预算内关注来源 thread。等待期间保持沉默。

只有满足以下条件时，才接受一条判定：

- 它的作者与 `slack.triage_identity_user_id` 匹配。
- 它是 `SOURCE_THREAD_TS` 下的一条回复。
- 它恰好包含一个已配置的标记。

公开的标记形式：

```text
[benny:bug]
[benny:bug] tracker=https://tracker.example/issue/123
[benny:performance]
[benny:performance] tracker=https://tracker.example/issue/123
[benny:other]
```

只有 `bug` 或 `performance` 才继续。记录可选的 tracker URL。遇到 `other`、缺少判定、作者不可信、标记冲突或超时，就静默停止。

这个标记取代了私有 bot 身份和自由形式的判定匹配。

## 3. 执行归属与修复产物关卡

在开始工作前立即重新读取 thread。

### 有人明确表示正在修复

当有人明确认领修复、给出具体的实现计划，或要求另一个 agent 去实现、打补丁、修复或开 pull request 时，停止。

以下情况不算拥有这次修复：

- 某个 bot 汇总了证据。
- 某个工具查询了日志或工单。
- 有人让某个 bot 去诊断、解释、检查或复现。
- 某个 bot 发布了原因假设，但没有同意去实现。

判断的是被请求的动作，而不是有没有 bot。

### 修复产物已经存在

如果某个开着的 pull request 或已合并的 commit 看起来能修复这份报告，就切换到 `references/verify-existing-fix.md`。

产物可能来自 thread、tracker issue、仓库历史或 pull request 搜索。没有 commit 或 pull request 的说法不算修复产物。

如果有人拥有这项工作但还没有产出产物，就停止。不要与其抢跑。

## 4. 创建可选的操作 thread

如果配置了 `slack.operations_channel_id`，协调者可以在那里创建一条根状态消息。这是复现工作流中唯一允许的根消息发帖。

把它的坐标保存为 `OPERATIONS_CHANNEL_ID` 和 `OPERATIONS_THREAD_TS`。绝不把它们与来源坐标混淆。

使用已配置的纯 Unicode 状态字符串。状态文字保持简短：

- Reproducing
- Could not reproduce
- Blocked
- Reproduced
- Verifying existing fix
- Attempting bounded fix
- Draft pull request opened
- Fix did not land

优先使用已配置的 Cursor Slack 动作。只有当用户为某个狭窄的缺失能力（例如编辑这一条状态消息）配置了 `BENNY_SLACK_BOT_TOKEN` 时，才使用它。绝不向 worker 暴露该 token。

如果没有配置操作频道，就把详细状态保留在自动化运行输出中。不要用来源频道的根消息来替代。

## 5. 加载并检查控制适配器

阅读 `references/control-adapter.md` 以及 `control.feature_map_path` 处已完成的 map，然后调用 `control.skill_name` 指定的 skill。

找到与所报告的用户路径匹配的 feature map 章节。在驱动应用之前阅读它。如果没有章节覆盖该功能，就把本次运行标记为 blocked，而不要编造路径或选择器。

要求具备全部七项能力：

1. 启动已配置的目标应用和测试环境。
2. 导航到已映射的功能，并操作其文档中记录的状态。
3. 用点击、输入、按键、滚动、拖拽、调整大小或导航来驱动真实 UI。
4. 检查状态而不改变它。
5. 截取截图。
6. 开始和停止录屏。
7. 清理进程、会话、配置文件和临时数据。

如果适配器缺失或任何必需能力缺失，就把操作状态标记为 blocked 并停止。不要把截图、单元测试、状态变更或读源码冒充成 UI 复现。

## 6. 研读报告

阅读完整的来源 thread，以及在存在时阅读 tracker issue。

收集：

- 确切的行动路径
- 预期行为
- 观察到的行为
- 两者出现分歧处的区分性状态
- 频率
- 版本、环境和平台
- 附件和错误签名
- 候选代码区域

检查截图和视频。在有帮助时，使用只读的并行 worker 处理代码历史、测试思路、blast radius 映射和媒体审阅。每个 worker 只拿到一个范围很窄的问题，以及 Slack 写入禁令。

在仓库中追踪这个动作。对回归历史和防御性代码，使用 pstack 的 `why` skill。提出相互竞争的原因假设，并找出能区分它们的证据。

## 7. 复现

通过控制适配器启动目标应用。

在行动之前确认正确的应用、工作区、账号、数据集和功能状态。使用稳定的应用标记。不要只依赖窗口顺序或熟悉的标题。

通过真实 UI 动作驱动所报告的路径。

在称之为已复现之前：

1. 说出正确的最终状态。
2. 说出损坏的最终状态。
3. 到达两者出现分歧的位置。
4. 观察损坏状态。
5. 重置足够多的状态，让第二次尝试保持独立。
6. 重复同一路径，再次观察同样的损坏状态。
7. 尽可能交叉核验一个真实状态值。

预期的对话框、加载状态或设置步骤不是 bug。采集能区分正确行为与损坏行为的最终状态。

使用已配置的复现预算。如果症状在预算内没有复现，就明确报告 `Could not reproduce` 结果。如果环境无法提供某项必需能力，就报告 `Blocked` 并说明缺少了什么。

## 8. 采集并审阅证据

对于一次成功的复现：

- 记录贯穿症状的完整路径。
- 截取损坏最终状态的截图。
- 保存一份简短笔记，写明确切的步骤和观察到的状态。
- 把产物保存在已配置的临时产物目录中。

让只读的媒体审阅者回答一个问题：证据是否可见地展示了区分性的损坏状态？

如果答案是否定或不确定，这次复现就没有得到确认。采集更好的证据，或使用 `Could not reproduce`。

只有在配置了操作 thread 时，才在其中发布详细证据。来源更新保持简洁。

## 9. 汇报复现结果

先更新操作状态。

对于 `Could not reproduce` 或 `Blocked`，不要在来源 thread 发布任何内容。结果由操作 thread 或运行输出承载。

对于已确认的复现，执行来源预检，并最多发布一条未经提示的来源回复：

- 说明该 issue 已复现。
- 存在操作证据 thread 时，给出它的链接。
- 最多包含三条简短发现。
- 存在 tracker issue 时，给出它的链接。
- 默认不要 ping 负责人。

只有当已配置的 Slack 动作能把证据留在同一个来源 thread 内，且组织的保留策略允许时，才附加证据。

等待已配置的驳回窗口。如果有人证明环境设置或解读有误，就纠正复现一次。在窗口关闭且没有有效驳回之前，不要开始修复阶段。

## 10. 验证已有修复

当存在修复产物时，按 `references/verify-existing-fix.md` 执行。

验证必须显示症状出现在基线上，并且在修补后的构建上不存在。两条路径都要用真实 UI 各执行两次。

不要编辑已有修复、添加竞争性的补丁，或开一个替代的 pull request。

## 11. 评估受限修复的准入资格

只有当以下条件全部成立时，才尝试修复：

- 结果是明确的已确认复现。
- 媒体审阅确认了损坏的最终状态。
- 没有出现已有的修复产物。
- 驳回窗口内没有人认领修复。
- 运行时证据指出了根因。
- 可能的改动符合已配置的修复预算和仓库范围。
- 控制适配器能够运行基线构建和修补后的构建。

如果任一条件不满足，就保留复现报告并停止，不开 pull request。

当关卡通过时，把操作状态更新为 `Attempting bounded fix`。

## 12. 定位根因并实现

协调者负责每一次 Slack 发帖、最终 diff 审阅、commit 和 pull request。

只读 worker 可以：

- 追踪代码与历史
- 提出测试建议
- 梳理 blast radius
- 审阅 diff
- 审阅媒体

它们不编辑、不执行外部写入、不发布状态，也不拥有这次修复。

只有工具隔离能从该 worker 移除 Slack 凭据和所有 Slack 写入动作时，本阶段才可委派范围严格受限的代码编辑。其提示词仍必须带有明确的 Slack 写入禁令。协调者审阅该编辑，并运行或验证所需的测试。如果工具隔离不确定，就把编辑留在协调者这里。

用运行时证据确认机制。编辑之前排除相互竞争的假设。

用有依据的最小改动修复根因。

- 存在成本低廉的本地测试目标时，调用 pstack 的 `tdd` skill，先写失败的测试再修复。
- 当路径成本高、不清晰或重度依赖集成时，说明为什么跳过 TDD。
- 不要夹带无关的清理。
- 如果改动超出已配置的工作量或风险预算，就停止。

## 13. 证明修复

保留最初的基线证据。

在修补后的构建上：

1. 运行同一条真实 UI 路径。
2. 重复两次。
3. 表明损坏状态已消失。
4. 表明预期状态已取而代之。
5. 采集修复后的录屏和截图。
6. 交叉核验与基线所用的同一个真实状态值。

编译、单元测试、代码审阅或看似合理的 diff 都不是修复后证据。

运行聚焦的测试，然后对改动行为周边的 blast radius 做冒烟检查。覆盖该改动可能触及的邻近状态、输入、权限、平台和失败路径。如果仍有回归，就停止，不开 pull request。

## 14. 开一个 draft pull request

只有在拿到前后对比证明之后：

- 审阅最终 diff，检查无关改动和密钥。
- 运行仓库要求的检查。
- 仓库工作流允许时，创建小而有序的 commit。
- 开一个 draft pull request。绝不从这个工作流 merge 或部署。
- 用 tracker 支持的 pull request 语法链接已配置的 tracker issue。
- 使用已配置的公共 URL 形式，通常是 `https://github.com/{owner}/{repo}/pull/{number}`。
- 包含复现步骤、根因、测试结果、前后证据和 blast-radius 检查。
- 让 pull request 文本和所有 Slack 更新都经过 pstack 的 `unslop` skill。

如果 pull request 创建失败，不要声称成功。把 commit 或分支状态保留在运行输出中，并把操作状态标记为 `Fix did not land`。

成功时，把操作状态标记为 `Draft pull request opened`，并在操作 thread 里发布一条简洁回复，附上 pull request 链接。不要再创建第二个来源频道根消息，也不要再发未经提示的来源回复。

## 15. 跟进与清理

在已配置的操作 thread 里观察一个跟进窗口。

- 基于已收集的证据回答直接提问。
- 当某个具体纠正使环境设置失效时，应用该纠正并重跑复现一次。
- 不要参与人类之间的协调和闲聊。
- 被要求停止时就停止。

始终调用控制适配器的清理能力。产物只保留到已配置的保留策略允许的时长。

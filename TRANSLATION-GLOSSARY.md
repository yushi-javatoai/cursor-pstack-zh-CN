# 翻译术语表

记录已决定的翻译术语与正在征集的翻译请求；流程见 [贡献指南](./CONTRIBUTING.md)。

## 已决定的翻译

只有决定后的译法才移入本表。术语用于保持含义和称呼一致，不要求逐字替换；表达的自然程度以中文读者能否直接理解并采取下一步行动为准。普通叙述优先使用完整中文，专用概念首次出现时可以附英文。产品名、命令、代码标识符和配置值保持原样。

| 英文术语 | 中文译法 | 说明/语境 | 首次来源 | 决定于（issue/PR） |
| --- | --- | --- | --- | --- |
| `skill` / `skills` | 保留英文 `skill`（不译） | 如「为什么这些 skill 存在」「**why** skill」；不译成「技能」或「技巧」 | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `playbook` 及 playbook 名称（`Bug fix`、`Opening a PR` 等） | 保留英文 `playbook`；playbook 名称保留英文原标题 | `poteto-mode` 通过标题推导 `playbooks/<title>.md` 路径，名称是行为关键 identifier；中文正文用自然语言解释其含义，不把名称译成中文 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `principle` 及 principle 名称（`Laziness Protocol` 等） | `principle` 译「原则」；principle 名称保留英文原标题（如 `Laziness Protocol`） | 名称是用户中途纠偏时直接输入的指令，并与 `principle-<title>` skill 名一一对应；正文解释用中文 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| 被按名称引用的编排性章节标题（`Non-negotiables`、`Principles`、`Autonomy`、`Subagents`、`Writing the reply`、`Playbooks`、`Phase A`~`Phase F`、`Attention`） | 保留英文；`Phase <letter>:` 前缀保留英文，冒号后的名称意译 | 其他 playbook 与 skill 以「per the Subagents section」「the Principles section」「(Non-negotiables)」「Phase B」「Attention section」等方式引用，译文正文也按英文名引用 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `subagent` | 保留英文 `subagent` | 不译成「子代理」 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `poteto` / `poteto-mode` / `poteto-help` / `poteto-agent` | 保留英文 | 产品与 skill 名称 | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `operator` | 操作者 | 指这次运行所服务的人（用户） | `skills/poteto-mode/worker.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `brief`（subagent 的任务说明） | 「任务简报」；首次出现可写「brief（任务简报）」 | 「subagent brief」「the same brief」 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `review panel` / `panel` / `seat` | 评审面板 / 面板 / 席位 | 评审面板由多个模型席位组成，每个席位一个 subagent | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `race` / `arm`（swarm 语境） | 竞速 / 参赛分支（arm） | 多个 worker 用同一份 brief 竞速；每个 arm 一个 worker | `skills/swarm/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `hillclimb` | 保留英文 `hillclimb`（playbook 名）；说明性文字可写「爬坡式优化」 | 围绕单一指标持续提出假设、测量并提交的流程 | `skills/poteto-mode/playbooks/hillclimb.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `repro` / `reproduce` | 复现 | 不译成「重现」 | `skills/poteto-mode/playbooks/bug-fix.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `verification` / `verify` | 验证 | 「验证 skill」= verification skill | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `feature map` | 保留英文 `feature map`；说明性语境可写「功能地图」 | 验证 skill 中记录应用功能与操作路径的文件 | `skills/create-verification-skill/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `formal verification` | 形式化验证 | TLA+、Lean 4 等 | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `statechart` | 状态图（skill 名保留 `statechart`） | | `skills/statechart/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `triage` | 保留英文 `triage` | 对 issue 报告分级、归类、路由 | `automations/benny/skills/triage-issue-reports/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `verdict`（benny 语境） | 判定 | 「one thread-only verdict」= 只在 thread 里给出的一条判定 | `automations/benny/skills/triage-issue-reports/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `slop` / `unslop` / `unslopped` / `AI tells` | slop 按语境译「垃圾」或「AI 味」；`unslop`（skill 名）保留英文；unslopped 译「去掉 AI 味」；`AI tells` 译「AI 腔」 | 不逐字直译 | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `stack`（PR stack）/ `land` | 保留 `stack`；首次可写「PR 栈（stack）」；`land` 译「合入」 | 「land the stack」= 把整条 stack 合入 | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `worktree` | 保留 `worktree` | git worktree | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `harness` | 保留 `harness` | 承载 agent 的运行环境（Cursor、Claude Code、dsh 等） | `docs/harness/claude-code.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `transcript` | 保留 `transcript`；说明性语境可写「会话记录」 | agent 会话记录文件 | `skills/reflect/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `context window` | 上下文窗口 | | `skills/principle-guard-the-context-window/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `reasoning budget` / effort 等级 / 模型 slug | 「推理预算」；`high`、`xhigh`、`fast` 等等级与 `claude-opus-5-5-xhigh-fast` 等 slug 保留原样 | | `skills/setup-pstack/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `control adapter` / `control skill` | 「控制适配器」；`control skill`、`control-ui`、`control-cli` 保留英文 | benny 驱动真实应用的控制层 | `automations/benny/skills/reproduce-and-fix-issues/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `forge` | 保留 `forge` | 代码托管平台 CLI（`gh`、`origin` 等）的统称 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `automations`（Cursor Automations） | 保留 `automations`；可写「Cursor Automations 自动化」 | | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `artifact` | 产物 | 运行产生的截图、trace、日志等 | `skills/poteto-mode/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `babysit` / `shipping` | 保留英文（playbook 名）；动词 `ship` 译「交付」 | | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `seam` / `diff` / `commit` / `PR` / `branch` / `rebase` / `feature flag` | 保留英文 | 开发者通用术语 | 全仓库 | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `session` | 会话 | | `README.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `blind` / `blinded`（eval 语境） | 盲评 | 评审者不知道哪个是哪个 | `skills/poteto-mode/playbooks/eval.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |
| `wave` | 批次 | 「in one wave」= 在同一批里完成 | `skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md` | 初始翻译约定（pstack 0.15.51，2026-12-23） |

## Translate terms（翻译请求）

| 英文术语 | 来源引用 | 建议译法 | 状态 | 关联 issue/PR | 备注 |
| --- | --- | --- | --- | --- | --- |
| （暂无请求） | | | | | |

## 如何更新本表

- 请求一经提交就加进 Translate terms 表。
- 术语决定后从请求区迁入已决定的翻译表并填「决定于」。
- 应用 PR 合并后由维护者把状态改为 `applied`，并保留该行。
- 应用时按大小写不敏感匹配，同一术语的大小写变体视为同一术语。
- 来源引用与 issue/PR 链接必须保留；不要删除历史行。

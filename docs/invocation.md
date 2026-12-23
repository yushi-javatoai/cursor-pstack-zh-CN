# model-invoked 与 user-invoked

本仓库中的每个 `skills/<name>/SKILL.md` 都是一个 skill。它们按一个维度区分：**invocation**，也就是谁能调用它：

- **User-invoked**：只能由人类显式输入名称来调用。在 frontmatter 中设置 `disable-model-invocation: true`。`description` 面向人类：浏览 slash 菜单时看到的一行摘要，可以保留触发措辞帮助用户认出它。pstack 的 60 个 skill 中有 59 个属于这一类。
- **Model-invoked**：模型和用户都可以调用。省略 `disable-model-invocation`。`description` 面向模型，保留丰富的触发措辞（如 "Use for /setup-pstack, ..."），让自动调用能命中。判断一个 skill 是否应保持 model-invoked 的测试是：模型能否有意义地自行想到要用它？本仓库里只有 `setup-pstack` 属于这一类：用户提到配置 pstack 模型、推理预算或模型选择时可以由模型主动触发。

同一个 skill 在不同 harness 里的调用写法不同，但指向同一个文件：

| harness | 调用写法 | 示例 |
| --- | --- | --- |
| Cursor | `/<name>` | `/poteto-mode` |
| Claude Code | `/pstack:<name>` | `/pstack:poteto-mode` |
| dsh | `/zh-<name>` | `/zh-poteto-mode` |

`dsh-plugin` 构建期会给 frontmatter 的 `name` 统一加 `zh-` 前缀；仓库本体与 `.claude-plugin` 里的 `name` 保持原样，不加前缀。

## 它们之间的依赖

依赖用 **`/skill` 风格的 prose invocation** 或加粗的 skill 名（如 "the **why** skill"、"the **arena** skill"）表达，并路由到 `skills/<name>/SKILL.md`。共享参考文档存放在拥有它们的 skill 内；其他 skill 通过调用该 skill 触达这些资料，而不是跨目录复制。

被其他文件按名称引用的编排性章节标题（`poteto-mode` 的 `Non-negotiables`、`Principles`、`Autonomy`、`Subagents`、`Writing the reply`、`Playbooks`，`Phase A` 到 `Phase F`，`show-me-your-work` 的 `Attention` 等）保留英文，不翻译，避免引用失效。

## playbook 与 principle 的名称

- **playbook**：`poteto-mode` 用 Title Case 标题（如 `Bug fix`）匹配 playbook，再打开 `skills/poteto-mode/playbooks/<title>.md`（kebab-case 文件名）。标题行是行为关键名称，保留英文。
- **principle**：24 个 `principle-<title>` skill 各承载一条规则。名称（如 `Laziness Protocol`、`Subtract Before You Add`）保留英文：它们既是 `poteto-mode` 内联索引里的条目名，也是用户在中途纠偏时直接输入的指令。

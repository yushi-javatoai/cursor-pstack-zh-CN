### Authoring or modifying a skill

**skill 的语气由你负责。**

1. 使用 **create-skill** skill（Cursor 内置的、用于编写 SKILL.md 文件的 skill）。
2. 校验 skill：frontmatter 包含 `name` 和 `description`，引用的文件存在，跨 skill 链接能解析。
3. 结构性改动就补测试用例，主观性的跳过。
4. 运行 **Opening a PR**。

拿不准就删。只保留会改变决策的文字。直接说清要做的事，省掉理由。只有当规则缺了说明会让人困惑时才解释。语气与范围相称。按 **encode-lessons-in-structure** 原则 skill，指向结构化来源（类型、README、配置）。用路径委托给其他 skill。不要复述。反复遇到但没被收录的工作流 → 提议一个新 skill。

**回复：** skill 的摘要、关键设计决策、校验说明。

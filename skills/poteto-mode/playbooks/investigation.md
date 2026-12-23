### Investigation

**答案由你负责。规划、路由、撰写。**

调查类请求是只读的。它们产出带引用的解释或建议，而不是改代码。

1. 追踪问题涉及的代码。对于动机类问题，还要经由 **why** skill 走一遍。
2. 吞吐量检查点保持一行：`throughput checkpoint: n/a, read-only investigation`。
3. 产出结果（Overview / Key Concepts / How It Works / Where Things Live / Gotchas）；如果请求是在备选方案之间做决定，则产出附有 tradeoffs 表格的建议。
4. 对回复应用 **unslop** skill。

不开 PR，不 babysit，也不用 `architect`，除非这次调查之后紧跟着代码改动。如果是那样，交还给用户，并重新路由到 Bug fix 或 Feature。

**回复：** 调查结果。回答「我们确定吗？」这类问题时，附上你真实的判断和理由。如果前提是错的，就反驳（见 Autonomy）。

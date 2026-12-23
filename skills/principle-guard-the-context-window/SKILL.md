---
name: principle-guard-the-context-window
description: "适用于上下文快填满的时候：大输出、长文件、重复读取、扇出规划。把批量活路由给 subagent；主线程里只留摘要，不留原始负载。"
disable-model-invocation: true
---

# Guard the Context Window

**为什么：** 上下文溢出会降低推理质量、产生压缩失真，并让进展停摆。

**模式：**
- **给阶段定规模，给范围设上限。** 限制每个阶段的文件数，设定回合预算，把机制成本算进去。

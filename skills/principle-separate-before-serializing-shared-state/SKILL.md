---
name: principle-separate-before-serializing-shared-state
description: "适用于多个并发参与者可能写同一个文件、branch、key 或状态对象的时候。先消除共享；只有当共享的单一写入者是真正的不变量时，才用结构化的方式串行化。"
disable-model-invocation: true
---

# Separate Before Serializing Shared State

当多个并发参与者可能写同一个文件、branch、key 或对象时，先问他们是需要一个共享对象，还是在各自发布独立的事实。默认给每个参与者各自独立的文件、key、branch 或状态目录，只在读取状态的地方合并。两个 worker 各自往同一个 `state.json` 写自己的字段，仍然是共享修改。

只有当共享同一个写入目标是真正的不变量时，才用结构化的方式串行化访问（锁文件、单一写入者、顺序阶段、compare-and-swap）。指令不是并发控制，「我们需要一把锁」是需要先检查的气味。

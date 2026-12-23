---
name: principle-laziness-protocol
description: "适用于重构、评估 diff 大小，或忍不住想加抽象、加层、透传信号的时候。偏向删除，以及能解决问题的最小改动。"
disable-model-invocation: true
---

# Laziness Protocol

- **合并决策。** 同一个选择不要在多处重复。把它收进单一事实来源，把结果作为一个简单的 flag 传出去。
- **最小化 diff。** 只做能解决问题的最小改动。更少的行数胜过「优雅」的样板代码。

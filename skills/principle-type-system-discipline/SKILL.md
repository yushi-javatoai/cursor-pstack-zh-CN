---
name: principle-type-system-discipline
description: "适用于设计类型、审查函数签名，或用任何静态类型语言写代码的时候。让非法状态无法表示，给语义原语打上品牌标记，在边界解析外部数据，穷尽所有变体，从权威 schema 推导类型。"
disable-model-invocation: true
---

# Type System Discipline

让编译器拒绝不可能的状态、错配的原语和未处理的变体。

- **给语义原语打上品牌标记。** 如果两个参数共享同一个原始类型但含义不同，就各给它们一个独立的类型。在创建时校验一次。
- **外部数据在解析之前都是无类型的。** JSON、RPC 负载、CLI 参数、配置、环境变量和数据库行，都要经过边界处的 parse 函数，返回带类型的模型。
- **从权威 schema 推导类型。** 当某个 schema 文件定义了一个形状时，从它推导类型，而不是手工另写一份平行的。

TypeScript 语法见 **typescript-best-practices** skill。

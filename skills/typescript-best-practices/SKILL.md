---
name: typescript-best-practices
description: TypeScript 最佳实践。在阅读或编辑任何 .ts 或 .tsx 文件时使用。
paths: ["**/*.ts", "**/*.tsx"]
disable-model-invocation: true
---

# TypeScript 最佳实践

先应用 **type-system-discipline** principle skill。

| 规则 | 摘要 |
|------|---------|
| 可辨识联合 | 用 `kind` 字面量判别字段来建模各个变体，让不可能的状态无法被表示。不要用装满可选字段的袋子。 |
| 品牌类型 | 用 `& { readonly __brand: "X" }` 给原语打品牌标记，让它们无法被混用。在边界校验一次。品牌只能来自会校验的类型守卫（`input is AgentId`），绝不来自 `as`。 |
| 构造式建模 | 把形状设计成非法值无法被构造出来。非空用 `[T, ...T[]]`，偶数长度用 `[T, T][]`，范围用 `start` 加 `duration`。不靠运行时守卫，也不寄希望于 refinement types。 |
| 最简全定义类型 | 只要 `T[]` 上的每个操作都是全定义的，就保留它。只有当宽松类型迫使你使用 `!`、类型断言或「绝不应该发生」的抛错时，才加强为 `NonEmpty<T>`。 |
| 用 `unknown` 而非 `any` | 外部数据是 `unknown`。 |
| 先 schema 后守卫 | 在手工编写逐属性的类型守卫之前，先用仓库的运行时 schema 库，并从 schema 推导类型，比如 `z.infer`。 |
| 不用 `as` 类型断言 | 每个 `as` 都是等着发生的运行时崩溃。只在校验之后才做类型断言。 |
| 收窄的优先级 | 判别字段 switch > `in` 运算符 > `typeof`/`instanceof` > 用户定义的类型守卫 > `as`。 |
| 类型守卫 | 必须校验它声称的内容。说谎的守卫比 `as` 更糟，因为 bug 藏在一个声称安全的名称后面。命名为 `isX` 或 `hasX`。 |
| 穷尽性 | 在 default 分支内联 `const _exhaustive: never = x;`，这样新增变体时编译器会报错。 |
| 用 `satisfies` 而非 `as` | 校验值，同时不拓宽字面量类型。 |
| 边界校验 | 在数据进入的地方解析成具名的领域类型。`Record<string, unknown>`（无论怎么拼写）都止步于那次解析。在内部信任类型。见 **boundary-discipline** principle skill。 |
| 从 schema 推导类型 | 在声明新 interface 之前，先用 `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof`。 |
| 对象参数 | 传对象而不是位置参数，让参数顺序自解释。热路径上跳过（逐帧渲染、tokenizer、parser）。 |
| 真实测试 | 能真实运行的就不要 mock。优先用框架提供的真实测试原语，带泄漏和可释放性检查，并在运行中的构建里验证 UI。只 mock 本地跑不起来的东西。 |
| 结构化遥测 | 优先用结构化 logger 诊断，带足够的上下文，能从一个 id 开始调试。交付的代码里不要有 `console.log`。 |

示例：`references/patterns.md`。

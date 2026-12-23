# TypeScript 模式

`SKILL.md` 中每条规则的代码示例。背后的原则与语言无关。见 **type-system-discipline** 和 **boundary-discipline** principle skill。

## 品牌类型

给原语打上品牌标记，让它们无法被混用。在边界校验一次。下游代码信任这个类型。

```ts
type AgentId = string & { readonly __brand: "AgentId" };

function isAgentId(input: string): input is AgentId {
  return isUUID(input);
}

function parseAgentId(input: string): AgentId {
  if (!isAgentId(input)) throw new Error(`Invalid agent id: ${input}`);
  return input;
}

function focusAgent(id: AgentId): void {
  /* input is trusted */
}
```

沿用 `readonly __brand: 'X'` 这个形状。不要另造新约定。

## 可辨识联合

用字面量判别字段来建模各个变体。所有变体共用同一个字段名，每个变体的取值互不相同，因此不可能的组合无法被表示。

```ts
// Don't. Boolean + optionals lets contradictory states exist.
type DiffState = { loading: boolean; diff?: GitDiff; error?: string };

// Do. Only valid states exist.
type DiffState =
  | { kind: "loading" }
  | { kind: "ready"; diff: GitDiff }
  | { kind: "error"; error: string };
```

选定一个判别字段名（`kind`、`type`、`tag`），并坚持用它。

## 构造式建模

用本身都合法的部件把类型搭出来，而不是靠运行时检查去约束一个宽松的类型。

非空，用可变参数元组：

```ts
type NonEmpty<T> = [T, ...T[]];

// Don't: T[] plus a length check every caller must repeat
function pickWinner(entries: string[]): string {
  if (entries.length === 0) throw new Error("no entries");
  return entries[Math.floor(Math.random() * entries.length)];
}

// Do: an empty value of the type can't exist
function pickWinner(entries: NonEmpty<string>): string {
  return entries[Math.floor(Math.random() * entries.length)];
}
```

当拿到的是普通的 `T[]` 时，用守卫收窄一次。这个事实此后就随类型一起传递：

```ts
const isNonEmpty = <T>(arr: T[]): arr is NonEmpty<T> => arr.length > 0;
```

偶数长度，用成对元组：

```ts
type Pairs<T> = [T, T][];
```

时间范围，用起点加时长表示：

```ts
// Don't: a comment holds the invariant
type TimeRange = { start: Date; end: Date }; // start <= end

// Do: a negative range can't be written; derive end when needed
type TimeRange = { start: Date; durationMs: number };
```

让 `durationMs` 保持普通数字。只有当原始数字可能被传到期望时长的位置时，才给它打品牌标记（按「品牌类型」一节），不要条件反射地打。选择让坏状态无法构造的表示方式，然后在其上暴露你需要的读取方式（`pairs.flat()`、`rangeEnd()` 辅助函数）。

## 最简全定义类型

不要什么都加强。当对 `T[]` 的每个操作都是全定义的，就保留它：

```ts
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0); // [] is 0, fine
```

当宽松类型在使用处迫使你撒谎时，就加强类型。迹象是 `!`、`arr[0] as T` 和「绝不应该发生」的抛错：

```ts
// Don't: partiality smuggled past the compiler
function newestSession(sessions: Session[]): Session {
  return sessions.at(0)!;
}

// Do: strengthen the input; the assertion disappears
function newestSession(sessions: NonEmpty<Session>): Session {
  return sessions[0];
}
```

把结果放宽为 `Session | undefined` 是另一种全定义的签名。

## 用 `unknown` 而非 `any`

外部数据始终是 `unknown`。使用前先收窄。

```ts
// Don't
function handle(input: any) {
  return input.foo.bar;
}

// Do
function handle(input: unknown) {
  if (typeof input === "object" && input !== null && "foo" in input) {
    // narrowed; compiler verifies access
  }
}
```

外部来源包括 RPC 负载、`JSON.parse`、`postMessage`、IPC、文件内容、环境变量、数据库结果。

## 先 schema，后手写守卫

在为外部数据手工编写逐属性的类型守卫之前，先找仓库的运行时 schema 库和已有的 schema。让一个 schema 独自负责校验，并从它推导 TypeScript 类型。不要同时维护一个 schema、一份重复的 interface 和一个可能与它们脱节的守卫。

```ts
import { z } from "zod";

const UserSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["admin", "member"]),
});

type User = z.infer<typeof UserSchema>;

function parseUser(input: unknown): User {
  return UserSchema.parse(input);
}
```

失败是预期分支时用 `safeParse`。仓库使用其他 schema 库时，用对应的推导辅助函数。不要为了一个守卫新增 schema 依赖。这条规则优先使用代码库已经信任的 schema 体系。

## 不用 `as` 类型断言

每个 `as` 都是潜在的运行时崩溃。只在类型系统验证过断言之后才做类型断言。

```ts
import { z } from "zod";

// Don't
const user = data as User;

// Don't
function isUser(data: unknown): data is User {
  return typeof data === "object" && data !== null && "id" in data;
}

// Do
const userSchema = z.object({ id: z.string(), name: z.string() });
type User = z.infer<typeof userSchema>;

function parseUser(data: unknown): User {
  return userSchema.parse(data);
}
```

当类型在先时，给校验器标注它所证明的类型。这样编译器会拒绝证明得比类型更少的校验器。把下面对象里的 `name` 删掉，赋值就会编译失败。

```ts
type User = { id: string; name: string };

const userSchema: z.ZodType<User> = z.object({ id: z.string(), name: z.string() });
```

从现有代码里重构掉 `as` 时，先找出 TypeScript 无法推导的原因：

- 缺少判别字段：加一个，改用可辨识联合。
- 源类型过宽（例如 `Record<string, unknown>`）：收窄它。
- 边界无类型：用负责这个形状的 schema 来解析。只有在没有任何 schema 的地方才新增 schema。
- 确实无法表达：用品牌类型或 `satisfies`。

## 收窄的优先级

按从最佳到最后手段排序：

1. **可辨识联合的 switch / if。** 编译器会自动收窄。
2. **`in` 运算符。** `"key" in obj` 会收窄到包含该键的变体。
3. **`typeof` / `instanceof`。** 用于原语和类实例。
4. **用户定义的类型守卫。** 以上都不够用时。
5. **`as` 类型断言。** 只在校验之后使用。

```ts
function area(s: Shape): number {
  if ("radius" in s) return Math.PI * s.radius ** 2; // narrowed to circle
  return s.width * s.height; // narrowed to rect
}
```

## 类型守卫

守卫必须真正校验它声称的内容。说谎的守卫比 `as` 更糟。

```ts
function isCircle(s: Shape): s is Shape & { kind: "circle" } {
  return s.kind === "circle";
}
```

尽可能优先用判别字段收窄。

## 穷尽性

在 default 分支里，把判别值赋给一个 `never` 类型的局部变量。

```ts
// Value-returning switch
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.width * s.height;
    default: {
      const _exhaustive: never = s;
      return _exhaustive;
    }
  }
}

// Void switch
function handle(s: Shape): void {
  switch (s.kind) {
    case "circle":
      drawCircle(s);
      break;
    case "rect":
      drawRect(s);
      break;
    default: {
      const _exhaustive: never = s;
      void _exhaustive;
    }
  }
}
```

有返回值的 switch 里用 return 风格，语句式 switch 里用 void 风格。

## 用 `satisfies` 而非 `as`

`satisfies` 校验值，同时不拓宽字面量类型。

```ts
// Don't. Widens, loses literal types.
const config = { theme: "dark", cols: 3 } as Config;

// Do. Validates AND preserves literal types.
const config = { theme: "dark", cols: 3 } satisfies Config;
// config.theme is "dark" (literal), not string
```

## 边界校验

在数据进入的地方校验一次。在内部信任类型。见 **boundary-discipline** principle skill。

- **传输格式**（proto、JSON-RPC）：解析时启用 `ignoreUnknownFields`，让向前兼容的变更不会破坏旧客户端。
- **持久化的 JSON：** 带版本号的 blob，解析外层包一个 try/catch。
- **不要在调用链深处重复校验。**

## 从 schema 推导类型

当 `.proto`、OpenAPI spec、GraphQL schema 或数据库迁移已经定义了一个形状时，从生成的类型推导，而不是复制一份。

```ts
// Don't. Duplicate shape, drifts when the schema changes.
type CheckSummary = {
  totalCount: number;
  checks: { name: string; status: string }[];
};
function renderChecks(s: CheckSummary) {
  /* ... */
}

// Do. Derive from the generated schema type.
import type { ChecksMessage } from "<generated module>";
function renderChecks(s: Pick<ChecksMessage, "totalCount" | "checks">) {
  /* ... */
}
```

在写新的 interface 之前，先用 `Pick`、`Omit`、`Parameters`、`ReturnType`、`Awaited`、`typeof`。

## 对象参数

```ts
// Don't. Swap two args, still compiles.
openFile(uri, {
  startLineNumber: 10,
  startColumn: 1,
  endLineNumber: 10,
  endColumn: 1,
});

// Do. Order-independent, self-documenting.
openFile({
  uri,
  selection: {
    startLineNumber: 10,
    startColumn: 1,
    endLineNumber: 10,
    endColumn: 1,
  },
});
```

热路径上跳过：逐帧渲染、tokenizer、parser，以及任何分配成本要紧的紧密循环。

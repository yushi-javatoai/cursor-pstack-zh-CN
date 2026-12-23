# 构建改动并清理 diff

构建类 playbook 共享同一条纪律：说出你观察到的现象，让 playbook 去要求证据。本页展示每种常见构建任务该在 prompt 里放什么，然后介绍让 diff 保持可评审的清理习惯。

## 用你已知的信息给每个构建 playbook 下 prompt

bug prompt 说明症状，并要求先复现：

```text
/poteto-mode this command emits two records after a retry. repro first, then fix and verify.
```

feature prompt 说明行为，以及什么绝不能改变：

```text
/poteto-mode add a --json flag. text output stays byte-identical. verify both forms.
```

refactoring prompt 在结构变动之前先钉住行为：

```text
/poteto-mode move parsing into one module, zero behavior change. record the current output first and prove it's unchanged after.
```

perf prompt 陈述测量值，而不是印象：

```text
/poteto-mode startup takes 1.8s on this fixture. trace it, fix the measured cause, show me before and after.
```

这些都路由到各自的 playbook（[Bug fix](../../skills/poteto-mode/playbooks/bug-fix.md)、[Feature](../../skills/poteto-mode/playbooks/feature.md)、[Refactoring](../../skills/poteto-mode/playbooks/refactoring.md)、[Perf issue](../../skills/poteto-mode/playbooks/perf-issue.md)），playbook 会补上你没写的步骤：修复之前先复现，实现之前先给数据形状命名，重构之前先钉住行为，优化之前先做 profiling。

要对一个数字做持续改进，用 [Hillclimb playbook](../../skills/poteto-mode/playbooks/hillclimb.md)。给它指标、目标和尝试次数下限，它会在冻结的测量 harness 下每次循环一个假设。它保留赢的改动，回滚其他一切。

两个 perf playbook 都会对它们的数字运行 [`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md)。Perf issue 审查它的 baseline 及其后的每个数字，Hillclimb 在冻结 harness 之前先审查它。[验证并交付](./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist) 展示什么时候该你自己输入它。

有时你想在任何修复之前先知道原因。对于线上症状，比如泄漏、空闲 CPU 空转或视觉 glitch，[Runtime forensics playbook](../../skills/poteto-mode/playbooks/runtime-forensics.md) 会对运行中的进程埋点。对于你已经采集好的 profile，[Trace forensics playbook](../../skills/poteto-mode/playbooks/trace-forensics.md) 读取产物，并把热点帧映射回源码。两者都只返回诊断，不返回修复：

```text
/poteto-mode here's a cpuprofile from the slow startup. tell me where the time goes and which source lines own it. no fix yet.
```

## 用 `/tdd` 先写失败测试

当一个 bug 有廉价的本地测试路径时，整个 prompt 可以只有两个词：

```text
/tdd implement
```

在上下文里，这就够了。[`/tdd`](../../skills/tdd/SKILL.md) 先写最小的、因预期原因失败的测试，再写修复，然后重跑测试。如果写测试需要大范围搭建 harness 或脆弱的 mock，这个 skill 会直说，并改用最接近的可执行检查代替。真实命令是更强证据的地方，不要硬写测试。

## 按名称加载 TypeScript 规则

[`typescript-best-practices`](../../skills/typescript-best-practices/SKILL.md) 把类型系统原则变成具体规则：可辨识联合、边界处的 `unknown`、穷举变体、从 schema 派生类型。它不会自动加载，所以任务碰到 `.ts` 或 `.tsx` 文件时，输入 `/typescript-best-practices`。

## commit 之前先清理

[Opening a PR playbook](../../skills/poteto-mode/playbooks/opening-a-pr.md) 会在每次 commit 前对 diff 运行 `/deslop`，poteto-mode 会把 [`/unslop`](../../skills/unslop/SKILL.md) 应用到 PR 描述和 commit 正文上。`/deslop` 随 `cursor-team-kit` 插件发布，不在 pstack 里。如果你没有它，就用平实的语言要求同样的结果：删除叙述性注释、没有依据的防护、死掉的兼容路径和无关的编辑。

对于文字，`/unslop` 接受一个目标和你有的任何额外规则：

```text
/unslop the readme changes, no emdashes
```

你会形成自己的简写。这个 skill 能从像 `unslop that, tighten it` 这样简短的 prompt 里读懂意图。

## 用 `/no-comments` 剥离注释

注释需要单独过一遍，而且不能由写注释的那个 agent 来做。作者会像你维护自己的注释那样维护自己的注释。所以在评审之前，把它们交给新的眼睛：

```text
/no-comments the diff
```

[`/no-comments`](../../skills/no-comments/SKILL.md) 会派生 [Comment Sicko](../../agents/comment-sicko.md)，一个只读的评论审查者，它的保留清单很短：license 头、公共 API 上的文档注释、解释代码无法表达之内容的链接、由你无法改变的外部依赖所强制要求的行为。其余全部删掉。你自己代码里的意外情况不享受这种豁免。注释会以重构标记的形式返回，`/no-comments` 会在根因处修复它接受的标记。当注释声称某个约束（例如「do not remove」）时，这个 skill 会提议把该声明编码成类型、测试或 lint。无论哪种方式，注释都会被去掉。

分工值得记清楚。`/deslop` 清理代码里的 slop，`/unslop` 清理文字里的 slop，`/no-comments` 把注释交给没有写它们的评审者。

**坑：** 清理不是可选的润色。带着叙述性注释和防御性冗余的 diff，在评审者眼里就是没做完，而多余的代码正是下一个 bug 藏身的地方。如果 diff 显得臃肿，在 commit 之前就说 `deslop it`，不要等评审指出来。

下一页：[验证并交付](./06-verify-and-ship.md)。

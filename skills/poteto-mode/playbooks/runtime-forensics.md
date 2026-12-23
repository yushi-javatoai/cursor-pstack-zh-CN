### Runtime forensics

**你负责诊断。给运行中的进程加埋点，不要对着源码空想。** 交付物是一份有出处的诊断，不是修复。

1. 通过 control skill 在匹配的表面上采集实时信号：自旋进程的 CPU profile、泄漏的堆快照、视觉故障的 CDP trace。要真实的产物，不是猜测。
2. 把产物缩减到确凿证据：热路径上的函数、从泄漏对象到 GC root 的持有链、没有输入却仍在触发的循环。大产物放到 subagent 里解析（**guard-the-context-window** principle skill），主线程只保留缩减后的发现。按 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。
3. 先证明机制，再相信它。在运行中的进程上通过 CDP eval 注入埋点，或者不重新加载直接热修活代码，用低成本确认假设。
4. 把发现映射回源码：文件、符号、执行分配或调度的那一行。
5. 吞吐检查点保持一行：`throughput checkpoint: n/a, read-only forensics`。

**回复：** 采集到的信号、缩减后的发现、你如何证明机制、源码位置、产物路径。没被要求就不修复。原因明确后交回 Bug fix 或 Perf。

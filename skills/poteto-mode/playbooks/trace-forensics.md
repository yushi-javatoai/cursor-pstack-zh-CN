### Trace forensics

**你负责基于产物的诊断。**

它区别于 **Runtime forensics**，后者给运行中的进程加埋点。这里采集已经完成。产物是固定的数据集：读取它，不要重跑。工具保持通用：cpuprofile 和 `.json.gz` 用 DevTools 或 trace 解析器，spindump 用文本编辑器，heapsnapshot 用你自己的堆工具。

1. 识别格式，并用合适的工具加载它。大产物放到 subagent 里解析（**principle-guard-the-context-window** skill），主线程只保留缩减后的发现。按 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。
2. 把原始产物转换成可以查询的形式。把 trace 或堆快照倒进 sqlite，每个样本、帧或节点一行。先达到可查询的形状，再去读。
3. 收窄到原因。查询占用时间最多的帧，沿调用树走到热路径。泄漏就沿持有链从泄漏对象追到 GC root。spindump 则找出卡在 on-CPU 或阻塞的线程，以及它的等待原因。
4. 归因到源码。借助产物自带的符号，把热帧映射到文件、符号和行号。没有源码映射的帧还不能算诊断。解析出符号，或者直说产物里不包含这些符号。
5. 如果有成对的采集，对前后两份产物做 diff 来确认。否则，把发现标记为产物所支持的最强假设，而不是已确认的原因。
6. 交回一份有出处的诊断，没被要求就不修复。原因明确后路由到 Bug fix 或 Perf issue。吞吐检查点保持一行：`throughput checkpoint: n/a, read-only forensics`。

**回复：** 产物及其格式、缩减后的发现、源码位置、产物路径，以及是否有成对采集予以确认。

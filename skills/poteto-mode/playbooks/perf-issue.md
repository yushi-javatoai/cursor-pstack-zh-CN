### Perf issue

**你负责测量这条线。规划、审查、核实数字。** 每个修复都要绑定一次测量，不要用读源码代替测量。

1. 通过匹配的 control skill 采集基线 trace。用 **benchmark-checklist** skill 核查基线以及之后的每个数字。
2. 追踪代码，为假设打底。没先跑过，就不要声称性能上限。
   依次尝试性能口诀，从最省事的开始：
   1. 不去做。如果某项工作的结果没人使用，就停掉它，而不是把它做得更便宜。
   2. 做一次，但不要做第二次。
   3. 少做一点。
   4. 晚点再做。
   5. 趁他们没注意时再做。
   6. 并发地做。
   7. 用更便宜的方式做。

   更靠前的口诀一旦达标，就停下。
3. 根据 trace 规划修复。如果跨函数边界，先用 `architect`。用你配置的 perf-issue 模型（默认 `claude-opus-5-5-xhigh-fast`）把实现委托给 subagent。按 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。审查 diff。采集修复后的 trace。
   应用 **sequence-verifiable-units** principle skill，每次尝试都先验证，再进行下一次。
4. 解析并比较产物（JSON 转成 sqlite，再做 diff）。「结论不明」或换了表面都不算通过。要标记出来。
5. 在 PR 里引用这次测量。
6. 运行 **Opening a PR**。

如果要对某个指标持续改进，而不是做一次性修复，用 Hillclimb playbook（`playbooks/hillclimb.md`）。

**回复：** 基线数字、修复后数字、差值、产物路径。

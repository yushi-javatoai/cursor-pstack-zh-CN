### Refactoring

**你负责契约。结构改变，行为不变。** 它区别于增加行为的 Feature 和修正行为的 Bug fix。

如果清理过程中暴露出缺失的功能或真正的 bug，把它拆出去，先对照钉住的契约交付结构性改动。允许重新设计，但要明确说出来，并转到 Feature。大型或跨领域的结构性工作属于 **figure-it-out** skill。这个 playbook 负责从聚焦到中等规模的改动。

1. 先钉住行为契约。追踪受影响的子系统以了解契约，然后在任何结构移动之前，写好刻画测试、快照或等价性 harness，把当前行为捕获下来。如果这块区域没有覆盖，先写钉子再碰结构。类型检查和 lint 不算钉子。
2. 按 **principle-model-the-domain** 说出代码缺失的结构。形状已经清晰且局部时，保留无聊的代码。重塑必须删掉分支或非法状态，而不是增加间接层。
3. 说出目标形状。写明如果今天来构建，模块布局、类型和调用图应该是什么样（**principle-foundational-thinking**、**principle-redesign-from-first-principles**）。如果目标跨函数边界，在移动之前先运行 **architect** skill 定形状。
4. 先做减法再做加法。在引入新形状之前，删掉死代码、收掉只有一个调用方的包装、去掉冗余的校验器、移除孤儿引用（**principle-subtract-before-you-add**）。能达到目标形状的最小改动才交付（**principle-laziness-protocol**）。「可能有用」的投机性清理会被回滚。
5. 以小步、保持行为的改动推进，每一步都让钉子保持绿色。对于 API 重塑，在同一批次里迁移所有调用方并删掉旧 API（**principle-migrate-callers-then-delete-legacy-apis**）。不要兼容 shim，不要新旧并行的路径。对照实际文件抽查每一处重命名。重命名会悄悄漏掉字符串、说明文字和反向引用里的使用位置。把机械性编辑委托给 subagent，使用你配置的 refactoring 模型（默认 `claude-opus-5-5-xhigh-fast`），并给出具体范围（文件路径、被移动的名字、要守住的行为）。按 Subagents 一节为每个 subagent 挑选适合这项工作的推理等级。
6. 在真实产物上证明行为未变，而不是「能编译」（**principle-prove-it-works**）。对于较大的重塑，运行等价性检查：用脚本比较新旧输出、把录制下来的基线在新代码上回放，或者通过相关 control skill 在匹配的表面上做一次冒烟运行。
7. 确认这次改动值得保留。成功的衡量标准是读者负荷降低（**principle-minimize-reader-load**）。如果 diff 没有在某处降低读者负荷，就回滚它。
8. rebase 成小的有序 commit：先一个减法 commit，再重塑，再后续清理。用 **sequence-verifiable-units** principle skill 来安排它们，让每个保持行为的切片在下一个之前保持绿色。运行 **Opening a PR**。

**回复：** 改动了什么结构、用来约束它的钉子、等价性证明、读者负荷的变化、交付了什么、回滚了什么。没有新行为。

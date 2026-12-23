# 把 prompt 写清楚

prompt 说明意图和完成检查。步骤由 playbook 提供，所以几句朴素的话胜过一份 spec。

## 写进去

- 目标。说清哪里不对，或者用户想要什么。
- 完成检查。它必须能通过或失败。「Make it better」和一个时长都不算检查。
- 要展示的证据。要求给出真实的命令输出、流程视频、存储的值，或者改动前后的数字对比。
- 用户已经知道的东西。症状、复现步骤、日志或链接，都能替 agent 省下一次搜索。
- 真正的约束。「repro first」「don't change any code yet」「zero behavior change」「let me review before proceeding」，每一条都会改变 agent 的行为。

## 不要写进去

- 怎么做。说清要达成什么，把找到更好办法的空间留给 agent。
- skill 或步骤清单。手写的顺序会丢掉或打乱 playbook 保留的步骤。只有在要覆盖某个既有选择时才点名 skill。
- 用户对原因的理论，等 agent 复述完问题之后再说。说出来的猜测会收窄搜索范围。

## 先加载上下文

- 面对混乱的报告，先让 agent 在做任何其他事之前，用自己的话、用平实的语言复述底层问题。误读会在任何代码出现之前就暴露出来。
- 在新的聊天里，用 `/recall` 找回之前围绕这个主题做过的工作。旧聊天里存着新 agent 缺失的上下文。
- 改动不熟悉的代码之前，用 `/how` 问清机制，用 `/why` 问清缘由。没有追踪过模型的 agent，会在第一个看似合理的位置修表面症状。
- 用 `/teach` 让 agent 论证某个选择，比如「convince me it fixes the cause and not the symptom」。论证比摘要更容易检查。

## 先设计，再定计划

- 永远不要接受第一个设计。要几个方案的原型，UI 就附带截图或视频，然后按证据挑选。
- 让原型来回答悬而未决的问题。不要对抗式地审查抽象计划，因为审查者会凭空发明永远不会发生的风险。
- 对共享 package 或 API，先要 README 或教程，再回头写代码。文档会成为 agent 对照自检的目标。
- 设计敲定之后再要计划。计划的每一步都以一次检查收尾。

## 简短跟进

- 聊天里已经装着任务之后，「do it」「continue」「keep going until done」本身就是完整的 prompt。
- 话题变了，就用「new task」开头。否则 mode 会把这条消息当成下一步。

## 离开之前

- 说一句「im going to bed」或「im stepping away」，agent 就不会再来问你。
- 把完成条件写成每次迭代都能运行的检查，并把这个判定条件交给 `/loop`。
- 要一个从指定 base 切出来的全新 worktree。
- 预先回答 agent 会停下来问你的问题，比如「don't ask me before committing」。
- 要一份决策日志，方便之后审计。
- 给一个退出条件：「if you're truly stuck after a few hours, stop and write up why」。

## 用一句话纠偏

- 重申目标：「i said the goal is to repro. i did not ask for a fix yet.」
- 点名原则：「apply prove it works. show me the real output, not the build log.」
- 原则名称之所以管用，是因为 agent 已经读过那条规则。它的回复要点明这条规则改变了哪个决定。

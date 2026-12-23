---
name: swarm
description: "扇出 N 个并行 worker，等它们全部完成，并返回一份报告。用于 /swarm、'swarm this'，或并行覆盖、竞速、连番考验和探索。"
disable-model-invocation: true
---

# Swarm

## 开始

在启动任何东西之前，先打开一份 todolist，每个阶段一个条目。

1. 框定
2. 扇出
3. 聚合
4. 报告

## Phase A: 框定

1. 写明完成谓词，以及 swarm 必须返回的产物或报告。
2. 选择形态。划分成切片、让 N 个 worker 用相同的任务简报竞速，或两者混合。竞速或混合形态要在派生之前声明 `first pass`、`rank all` 或 `best-of`。
3. 从 `~/.cursor/rules/pstack-models.mdc` 的 `swarm workers` 行选取 worker 模型。如果规则或该行缺失，使用 `claude-opus-5-5-high-fast`。对于 `auto` 或 `inherit-parent`，省略 `model`，让 worker 在父模型上运行。如果 Task 工具拒绝了某个 slug，就使用默认值并说明这一点。如果它拒绝了默认值，就使用其错误消息中同家族最接近的有效 slug。对于模型竞速，提前写明每个参赛分支的模型。按 **poteto-mode** skill 的 Subagents 一节，为每个 subagent 挑选适合这项工作的推理等级。
4. 当 worker 需要写入时，给每个 worker 各自可写的输出。当 worker 要验证或测量 commit 时，每份任务简报都写明确切的 SHA。测量类任务简报还要写明方法（样本数量、单个样本是什么、顺序）。worker 要把这两项都记录在结果里。

## Phase B: 扇出

在同一条消息里派生全部 N 个 worker，参数为 `subagent_type: generalPurpose`、`environment: "cloud"`、`run_in_background: true`，以及第 3 步选定的模型（`auto` 或 `inherit-parent` 时留空不设）。只有当 worker 需要访问用户电脑上的东西时，才使用 `environment: "local"`。

当 worker 必须从一个非默认的已推送 branch 开始时，传入 `cloud_base_branch`。

每份任务简报都独立自足。包含目标、范围、确切的切片或参赛分支（arm）、如何验证，以及要报告什么。报告使用 `PASS`、`ISSUES` 或 `BLOCKED`，并附上证据。能证明缺陷的 worker 报告 `ISSUES`，并列出它能证明的每一个 issue，而不只是第一个。

如果有 worker 掉队，按 N-1 继续，并注明这一点。

## Phase C: 聚合

读取最终结果。丢弃没有记录其任务简报所要求的 SHA 和方法的结果，并重新派生该 worker 一次。第二次仍未记录时，记为一个缺口。缺口不算通过。对于覆盖任务，每个必需的切片都需要有结果。对于竞速，应用事先声明的选择规则。使用 first pass、rank all 或 best-of。不要粘贴 worker 的原始输出。

## Phase D: 报告

返回一份合并的聊天内报告，包含结果表格、一行一条的 issue 摘要、缺口或掉队情况，以及使用竞速时的竞速规则。

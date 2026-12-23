---
name: how
description: "用于 \"how does X work\"、改动前的代码走读，以及放置 / 归属 / 分层问题（\"where should this live\"、\"which package owns this\"、\"is this the right layer\"）。解释子系统架构、运行时流程和上手心智模型。要了解动机请用 why。"
disable-model-invocation: true
---

# 讲清机制

探索代码库，回答「how does X work?」这类问题。

如果范围含糊，先说明你的理解，然后去探索。用户可以纠正方向。

## 1. 解释

派生一个 Task subagent，带上 `subagent_type: generalPurpose` 和 `readonly: true`，让它一次性完成探索和讲解。把用户的问题和这份任务简报交给它：

> 你在为一位资深工程师撰写架构说明。探索代码库并写出一份说明，让一位不熟悉这个领域的资深工程师读完就能带走扎实的心智模型。他们对架构的理解应足以支撑其自信地开始在这个领域工作。你对代码库只有只读权限。

## 2. 呈现

呈现 subagent 的输出。为了清晰或补充对话中的上下文，可以做轻微编辑。不要大幅重写。

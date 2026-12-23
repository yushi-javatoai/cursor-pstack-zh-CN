---
name: architect
description: "在写代码前先勾画类型、签名与模块结构，并在实现过程中持续把关。用于 /architect、'architect this'、'design this'，或任何直接跳到代码会锁死错误形状的非平凡工作。"
disable-model-invocation: true
---

# 架构设计

写代码之前，先追踪这次改动触及的每个系统，再为它勾画两种不同的形状（类型、签名、模块边界），选出满足以下条件的那一种：每份状态只有一个所有者，每项任务只有一种做法，调用方需要知道的最少。如果 workaround 反复出现，就重新设计，而不是继续打补丁。

设计规模较大或存在争议时，改用 **arena** skill，而不是独自勾画。

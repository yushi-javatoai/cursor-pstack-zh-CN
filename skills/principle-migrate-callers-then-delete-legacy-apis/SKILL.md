---
name: principle-migrate-callers-then-delete-legacy-apis
description: "适用于引入新内部 API、而旧调用方仍然存在的时候。在同一批次里迁移调用方并删掉旧 API，而不是保留兼容层。"
disable-model-invocation: true
---

# Migrate Callers Then Delete Legacy APIs

- 更新测试以断言新契约，删掉只保护重构前实现细节的测试

**适用条件：**
- 没有外部用户依赖向后兼容
- 项目能承受协同的破坏性变更
- 新 API 属于某项简化或重构计划的一部分

# Feature map 示例

为 Benny 可能复现的每个面向用户的功能建立映射。在驱动应用之前阅读相关章节。让这份 map 保持在用户视角。内部实现和当前代码路径在运行时发现，不要把它们固化在这里。

把本文件复制到 `.cursor/automations/benny/` 之外，例如 `.cursor/benny/feature-map.md`，并把 `control.feature_map_path` 指向那份副本。包刷新绝不能覆盖它。

## 每个功能的模板

### `<feature name>`

`<one-line user-visible purpose>`

#### 用户如何到达这里

- 点击路径：`<screen> -> <menu, tab, or panel> -> <control>`
- 键盘快捷键：`<shortcut or none>`

#### 控制适配器如何驱动它

- `<adapter action>` 配合 `<inputs>` 应当产生 `<visible result>`。
- 重置：`<how the adapter returns to a fresh state>`。

#### 稳定选择器

- `<role and accessible name>`
- `<ARIA relationship>`
- `<data-component or purpose-named data attribute>`

绝不使用生成的 CSS 或 StyleX 类名、动态哈希、子元素索引或脆弱的 DOM 位置。

#### 要演练的状态

- Default、hover、focus-visible、active、disabled
- Loading、empty、error
- Selected、open、expanded
- `<relevant feature-specific variants>`

标记不适用的状态。

#### 前置条件与准备

- 认证：`<account state>`
- 数据：`<fixture>`
- 权限：`<role>`
- Flags：`<flag or none>`
- 服务：`<required availability>`

#### 证据与交叉核验

- 截图：`<app identity, feature, and discriminating state>`
- 视频：`<entry path, interaction, and final state>`
- 交叉核验：`<read-only state or value that confirms the UI>`

#### 易踩的坑

- `<known dead end or wrong surface>`
- `<safe environment translation>`

## 虚构示例

这些功能属于一个虚构的任务应用。它们是示例，不是 Benny 必需的功能。

### 登录

让用户进入任务应用。

#### 用户如何到达这里

- 打开应用并选择 `Sign in`。没有快捷键。

#### 控制适配器如何驱动它

- `open_app`、`click Sign in`、`fill credentials` 和 `click Continue` 应当打开条目列表。
- 通过退出登录并清除一次性会话来完成重置。

#### 稳定选择器

- 按钮 `Sign in`，文本框 `Email` 和 `Password`，`data-component="sign-in-form"`

#### 要演练的状态

- Default、focus-visible、submitting、disabled、loading、error

#### 前置条件与准备

- 一次性账号和可用的认证服务

#### 证据与交叉核验

- 录制从落地页到条目列表的过程。只读检查会话状态。

#### 易踩的坑

- 营销页面是错误的界面。缺少认证服务属于阻塞。

### 条目列表与详情

让用户浏览条目并打开其中一个。

#### 用户如何到达这里

- 打开 `Items` 标签页，然后选择一行。

#### 控制适配器如何驱动它

- `select_tab Items` 和 `click <fixture item>` 应当打开它的详情。
- 通过关闭详情并清除选择来完成重置。

#### 稳定选择器

- 名为 `Items` 的标签页和列表，以 fixture 命名的行，`data-component="item-detail"`

#### 要演练的状态

- Loading、empty、error、selected、open、expanded

#### 前置条件与准备

- 有名称的 fixture 条目、读权限、可用的条目服务

#### 证据与交叉核验

- 展示选中项和匹配的详情标题。只读检查选中项的 ID。

#### 易踩的坑

- 搜索结果可能看起来很相似，但走的是另一条路径。

### 条目编辑器

让用户创建或编辑条目。

#### 用户如何到达这里

- 从详情中选择 `Edit`，或从列表中选择 `New item`。

#### 控制适配器如何驱动它

- `click Edit`、`fill <field>` 和 `click Save` 应当更新详情。
- 通过恢复 fixture 来完成重置。

#### 稳定选择器

- 按钮 `Edit`、`New item`、`Save`，表单 `Item editor`，与 label 关联的字段

#### 要演练的状态

- Default、focus-visible、dirty、validating、disabled、saving、error、success

#### 前置条件与准备

- 可编辑的 fixture、写权限、可用的保存服务

#### 证据与交叉核验

- 展示字段改动如何体现在更新后的详情中。只读检查存储的条目值。

#### 易踩的坑

- 不要注入表单状态。只读的详情字段不是编辑器。

### 设置

让用户更改个人偏好。

#### 用户如何到达这里

- 打开个人资料菜单，然后选择 `Settings`。

#### 控制适配器如何驱动它

- `open_menu Profile`、`click Settings` 和 `toggle <preference>` 应当更新控件。
- 通过恢复初始偏好来完成重置。

#### 稳定选择器

- 按钮 `Profile`、菜单项 `Settings`、区域 `Settings`、按用途命名的偏好属性

#### 要演练的状态

- Closed、open、selected、focus-visible、disabled、loading、error

#### 前置条件与准备

- 已登录的测试账号、已知的偏好设置、可用的偏好服务

#### 证据与交叉核验

- 展示菜单路径和最终的控件状态。只读检查偏好值。

#### 易踩的坑

- 操作系统设置是另一个界面。

## 完整性检查清单

- 每个可复现的面向用户的功能都有一个章节。
- 每个章节都写明用户路径、适配器动作和重置方式。
- 选择器使用角色、名称、ARIA、稳定的组件标记或按用途命名的属性。
- 没有任何选择器使用生成的类名或 DOM 位置。
- 覆盖了相关的 interaction、loading、empty、error、selected 和 expanded 状态。
- 认证、fixture、权限、flag 和服务都明确写出。
- 截图、视频和底层交叉核验的要求都明确写出。
- 列出了错误的界面、死胡同和安全的环境转译。
- 实现细节仍留给运行时发现。

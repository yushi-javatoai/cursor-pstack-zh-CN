---
name: create-verification-skill
description: "生成一个项目本地的验证 skill，让它像用户那样驱动你的应用，适用于任何语言、框架或平台。用于 /create-verification-skill、\"make a control skill for this repo\"，或当项目没有脚本化的方式来证明 UI/CLI/service 行为时。"
disable-model-invocation: true
---

# 创建验证 skill

每个正经项目都需要一种脚本化的方式来驱动真实应用并证明行为：启动它，像用户那样走一遍功能，再采集证据。这个 skill 会把它生成为一个贴合该仓库的项目本地 skill（`.cursor/skills/verify-<app>/`）。你写的生成物是给下一个 agent 看的，不是给人看的：它会在任务中途、在毫无背景的情况下，被一个从未见过这个应用的 agent 读到。

## 1. 从仓库找答案，而不是问用户

从代码库中回答这些问题，只在无法观察到的部分才问用户：

- **表面：** 用户实际碰到的是什么？Web UI、CLI/TUI、桌面应用、API、移动应用，还是库？一个仓库可能有好几种，选出主要的那一种，其余的记下来。
- **运行：** 应用在本地怎么启动？优先用仓库自己记录在文档里的开发命令（package scripts、Makefile、README quickstart）。记下端口、环境变量、种子数据、认证。
- **驱动：** agent 怎么用程序化的方式与它交互？优先用现成的 harness：Playwright/Cypress spec、expect 脚本、PTY helper、能用 curl 访问的 endpoint、调试端口。之后才选通用配方：Web 和 Electron 用浏览器/CDP，CLI/TUI 用 tmux/PTY harness，服务用纯 HTTP。
- **观察：** 能采集哪些证据？截图、终端 transcript、响应体、日志、退出码、数据库状态。
- **隔离：** 两个实例能并行运行吗（端口、数据目录、profile）？如果不能，就在生成的 skill 里明确说明：拒绝双重驱动共享实例，胜过破坏用户的会话。

如果检出的代码原样就构建不了或启动不了，先把它修好（或者精确报告问题）再生成；针对一个坏掉的底座写出的 skill 只会教出错步骤。当某个无关紧要的缺失资源挡住了启动（API 从不提供服务的静态目录、示例配置），生成的 skill 可以创建它，但要明确标记为验证脚手架，并在清理时移除。

## 2. 生成 skill

写入 `.cursor/skills/verify-<app>/SKILL.md`，带上 YAML frontmatter（`name: verify-<app>`，以及一个 `description`，写明应用、表面，以及什么时候该用它；没有 frontmatter 的 skill 永远不会注册），并包含以下章节，每一节都基于调研实际发现的内容（不留占位符）：

- **Launch:** 用于验证时启动应用的精确命令，以及如何判断它已就绪（一行日志、一个提示符）。Launch 必须能从空数据目录到达可用状态，包括所有迁移与种子数据。就绪意味着可用，而不只是某个进程在应答。数据库健康检查可能已经通过，而它的初始化脚本仍在运行。要包含收尾拆除。对于短命的 CLI 或 TUI，没有需要保活的服务器：启动意味着构建一次二进制（或安装依赖），然后每次驱动都启动在各自隔离的 PTY 或 tmux 会话中。
- **Doctor:** 一次只读检查，回答「这个实例值得驱动吗？」：进程已启动、版本/构建正确、端口属于我们、认证有效。只要看起来有任何不对，agent 就先运行它。
- **Drive:** 使用本仓库真实选择器/命令的 harness 配方，而不是示例。优先用稳定的句柄（ARIA 标签、data 属性、提示符字符串、路由路径），而不是坐标和 tab 顺序。
- **Evidence:** 证明要采集哪些内容，以及存放在哪里。写明证明标准：走真实的用户路径，而不是内部 setter 或仅测试用的 endpoint；采集动作和动作产生的状态，而不只是最终画面；在可见结果之外，同时验证副作用（写入的文件、插入的行、发出的消息）；只有生产边界已经隔离了外部系统的地方才用 mock。当安全路径是 dry-run 或测试模式时，要通过观察（文件、网络、git ref）核实它究竟跳过了什么，而不是相信它的名字：有些 dry-run 仍会访问网络或打开浏览器。
- **Cleanup:** 如何拆除本次 run 创建的实例。绝不按进程名杀进程；只杀掉你启动的。Cleanup 移除实例和临时状态，绝不移除证据：证明产物在拆除后仍然保留，存放位置由 skill 指明。
- **Helpers:** skill 随附的任何脚本都必须可执行，其调用方式要在 skill 正文中给出。需要读者自己逆向才能弄懂的 helper 不算 helper。

## 3. 初始化 feature map

创建 `.cursor/skills/verify-<app>/features/README.md`，并为每个你能识别出的面向用户功能各建一个文件（开始时瞄准最重要的 3-5 个，可从路由、命令、菜单或文档中找）。按 [`references/feature-map-example/`](references/feature-map-example/) 的形状来写：一个 README 索引，每个功能一个文件。每个文件都要从用户视角回答：这个功能是什么、怎么到达它、怎么用 harness 驱动它、以及什么可观察的终态能证明它能工作。四个 H2 是 `Sub-features`、`How to get to it (user POV)`、`Driving it with <harness>` 和 `Gotchas`。如果种子数据缺少某条旅程所需的前置条件，该旅程就报告失败，原因写进那个功能的 `Gotchas`。绝不要为了让旅程通过而削弱它。这份 feature map 是仓库持续维护的验证来源；当 feature map 列出了多个入口时，只驱动一个方便入口的证明是不完整的。

## 4. 交付前证明生成的 skill

把它的说明端到端跑一遍：启动、doctor、驱动 feature map 中的某一个功能（一个就够；有了 feature map，后面的 run 可以覆盖其余部分）、采集证据、清理。清理之后，确认证据仍存在于所指明的位置：把证明吃掉的清理就算这一步失败。修好失败的地方，并且每轮失败的迭代之后也要运行生成的清理流程，免得坏掉的尝试留下进程和端口。从未执行过的生成 skill 只是草稿，不是可交付物。如果你是在真实目标的替身上证明的（用容器代替全新 VM、用本地 stack 代替远程环境），列出替身做过而真实目标不会做的每一个准备步骤。在真实目标上运行并覆盖这些步骤之前，它们都保持未验证状态。

## 5. 提供维护循环

告诉用户可以用 `/maintain-verification-skill` 在应用变化时保持 feature map 诚实可靠。只在用户主动询问时才建议执行频率。

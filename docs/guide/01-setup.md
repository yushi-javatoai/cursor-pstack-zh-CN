# 配置 pstack

在本页里，你会安装插件、挑选 pstack 使用的模型，并运行第一个任务。配置就是一条命令加一段简短的对话。

## 安装插件

在 Claude Code 里，运行：

```text
/plugin marketplace add yushi-javatoai/cursor-pstack-zh-CN
/plugin install pstack@pstack-zh
```

Claude Code 会确认插件已安装。Claude Code 会给插件命令加前缀，所以本指南里的每条命令在那里都要带一个 `pstack:` 前缀，例如 `/pstack:setup-pstack`，它会把模型规则写到 `~/.claude/rules/pstack-models.md`。[Claude Code 适配器](../harness/claude-code.md) 覆盖了其他差异。

在 DeepSeek Harness（dsh）里，运行 `dsh plugin --profile web add @yushi-javatoai/dsh-pstack-zh`，之后用 `/zh-<name>` 调用 skill，例如 `/zh-poteto-mode`。在 Cursor 里，内置市场的 `/add-plugin pstack` 安装的是上游英文原版。中文版也可以装进其他 agent：`npx skills@latest add yushi-javatoai/cursor-pstack-zh-CN`。

## 挑选模型

运行：

```text
/setup-pstack
```

[`/setup-pstack`](../../skills/setup-pstack/SKILL.md) 会检测你能访问哪些模型，询问推理预算，展示每个角色（代码 delegate、判断、评审面板），并询问你想要什么。回答这些问题。它会写入 `~/.cursor/rules/pstack-models.mdc`，这是一条每个 pstack skill 都会读取的小规则。

默认值与 `large` 预算相同。代码、说明文字和判断运行在 Opus 5.5 的 `xhigh` 推理等级上，评审面板和 swarm worker 运行在 `high`。任何角色都不超过 `xhigh`。评审面板之外，Fable 5.2 只在两种情况下运行：你为某个任务点名它，或者同一份任务简报用 Opus 5.5 跑了两轮都没通过检查。`medium` 把每个角色降一级，`small` 降两级，两者都花更少的 token。

你只需覆盖你在意的部分。在规则里没有对应行的角色保持 skill 的默认值。要恢复某个默认值，删掉那个角色的行。重新运行 `/setup-pstack` 会保留任何模型与默认值不同的角色。当默认值改变时，在改变之前写下的规则仍会钉住旧默认值，直到你再次运行 `/setup-pstack`。那次运行会替换它认识的旧默认值，告诉你是哪些，并保留你的其他选择。要丢弃它不认识的钉选，先删除那个角色的行或整个文件。

你可能想知道用 Auto 会发生什么。把某个角色设为 `inherit-parent` 或 `auto`，pstack 就会省略 subagent 的 `model` 字段，于是 subagent 继承你父对话的模型。两个值含义相同，也都不是模型 slug。评审面板角色的值是一个列表，每个条目运行一个 subagent，所以列表长度决定面板大小。setup 还会配置 `swarm workers`，它是每个 `/swarm` worker 的默认模型，除非某次竞速为每个参赛分支指定了模型。

## 接受验证邀请，或者拒绝

在 setup 结束时，`/setup-pstack` 会在你的项目里寻找一种证明应用行为的方式：要么是一个 `verify-*` skill，要么是一个已有的 harness。如果两者都没找到，它会提议一次，用 [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 生成一个。

答应后，它会写入 `.cursor/skills/verify-<app>/`，这是一个项目本地的 skill，教 agent 像用户那样驱动你的应用。它在交给你之前会先证明这个 skill 能用一次。拒绝的话，setup 直接继续。你随时可以自己运行 `/create-verification-skill`。[验证并交付](./06-verify-and-ship.md#create-a-project-verification-skill) 深入介绍这部分。

如果你刚接触 pstack，就答应。能检查自己工作的 agent 会一直干到检查通过。做不到这一点的 agent 会把每个结果都交还给你手工核对。这份指南里的所有东西当中，验证 skill 的回报最大。

然后，setup 会提议一次，用 [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 生成一个形式化验证 skill，除非项目里已经有一个。测试只检查有人想到要写的用例。形式化验证 skill 在声明的范围内检查你代码的每一条关键性质（例如「一个任务绝不会同时运行两次」），覆盖范围内的所有情况。当你的代码有并发、重试、状态机或解析器时，bug 的代价高，测试又很少触达出问题的情形，这时就该答应。否则就拒绝，以后情况变了再运行它。[验证并交付](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) 覆盖了这部分。

配置完成后，开一个新对话。模型规则只对新会话生效。

## 控制成本

pstack 会在 subagent 和评审面板上额外消耗 token，这是严谨的代价。想少花一些：

- 重新运行 `/setup-pstack`，选一个更小的推理预算或更便宜的模型。主对话用强模型、代码角色用更便宜更快的模型，是个不错的搭配。
- 把某个角色设为 `auto` 或 `inherit-parent`，让它运行在对话自己的模型上。
- 缩短面板列表。每个条目运行一个 subagent。
- 把 `/poteto-mode` 留给需要严谨性的工作。小而明显的修改不需要。

## 运行第一个任务

挑一个真实但很小的任务，像跟同事描述那样描述它：

```text
/poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.
```

观察 todo 列表。它的前几项是匹配到的 playbook 的步骤原样复制过来的；对这段 prompt 来说，匹配到的是 Feature playbook。

从这里开始，你可以像平常一样继续追问。要让 `/poteto-mode` 在整个对话里一直启用，在 `/` 菜单里选中它后按 Option+Enter（Mac）或 Alt+Enter（Windows），而不是 Enter。这会让它变成一个 [Custom Mode](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，每一轮都留在上下文里，直到你退出它。Custom Mode 在 Agents Window 和 CLI 中可用。只按 Enter 则只会把 skill 附加到一条消息上，随着对话推进它会淡出。

下一页：[让工作走 `/poteto-mode`](./02-poteto-mode.md)。

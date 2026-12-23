# pstack 中文本地化 dsh 插件

## 这是什么

本插件包把 `cursor-pstack-zh-CN` 仓库的 60 个可用 skill，打包为 DeepSeek Harness（dsh）插件。

skill以 `zh-<name>` 命名，并以 `/zh-<name>` 调用，例如 `/zh-poteto-mode`、`/zh-tdd`。

## 30 秒安装

前提：机器上已能运行 dsh（`dsh --version` 有输出）。尚未安装时，先用 `npx @deepseek-ai/dsh web` 启动一次。

1. 把插件装进 web profile：

   ```sh
   dsh plugin --profile web add @yushi-javatoai/dsh-pstack-zh
   ```

   该包尚未发布到 npm 之前，用打包出的 tarball 绝对路径代替包名：

   ```sh
   (cd dsh-plugin && npm pack)
   dsh plugin --profile web add "$PWD/dsh-plugin/yushi-javatoai-dsh-pstack-zh-0.15.51.tgz"
   ```

2. 启动 dsh：

   ```sh
   dsh web
   ```

3. 在会话中输入 `/zh-poteto-mode`（或任意 `/zh-<name>`）即可调用。

确认插件已挂载：

```sh
dsh --profile web --dump-config | grep 'id: pstack-zh'
```

## 构建期改写

构建期会重写 skill 正文里的内部引用：`/poteto-mode` 会变成 `/zh-poteto-mode`。

dsh 会拒绝未知斜杠命令，而不会把它当作提示词。因此 Claude Code 专有的
`/clear` 会在构建期映射为 dsh 的「新建会话」动作；`/compact` 在 dsh 中可用，
保持原样。

非 `.md` 资源文件与 frontmatter 额外字段（如 `icon`、`color`、`paths`）原样复制，dsh 不消费它们。

仓库根目录内容不会被改动。

## 维护者发布

常规路径是 GitHub Actions 自动发布（见 `.github/workflows/publish-dsh-plugin.yml`）：
把 `package.json` 的 version 与 `.claude-plugin/plugin.json` 对齐后，按 `v<version>`
打 GitHub Release，workflow 会自动跑完全部门禁并发布到 npm。npm 侧需要一次性配置
Trusted Publishing（推荐）或 repo secret `NPM_TOKEN`，详见 workflow 文件头部注释。

手动发布作为兜底：先登录 npm（账号需有权发布 `@yushi-javatoai` scope，且开了 2FA 时
`npm publish` 会要求 OTP）：

```sh
npm login
npm whoami
```

然后构建并发布：

```sh
(cd dsh-plugin && npm run build)
(cd dsh-plugin && npm publish)
```

`private:false` 与 `publishConfig.access: public` 使该包可以公开发布。

发布成功后无需 tarball，直接安装：

```sh
dsh plugin --profile web add @yushi-javatoai/dsh-pstack-zh
```

## 局限

正文中裸写的skill名不会被重写。

当前只映射 `/clear`；其他 Claude Code / Cursor 专有命令不做改写。

principle skill（`principle-*`）也会以 `/zh-principle-*` 暴露，但通常由 `poteto-mode` 间接引用。

当前共 60 个 skill。

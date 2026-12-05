# MatMaster

MatMaster 是 Windows 上的节点式材质工作台。Windows x64 安装包和更新说明在 [GitHub Releases](https://github.com/StarBobis/MatMaster-Release/releases) 发布。QQ 群 1128317078 用于交流。

## 本地开发

使用 `package.json` 指定的 Bun 版本（1.4.3）安装依赖、运行开发服务和构建站点。站点使用 VitePress 2，具体预发布版本锁定在 `package.json` 和 `bun.lock`。

```sh
bun install --frozen-lockfile
bun run docs:dev
```

构建和预览静态站点：

```sh
bun run docs:build
bun run docs:preview
```

首页组件位于 `docs/.vitepress/theme/ProductHome.vue`，指南位于 `docs/guide/`。首页的材质球是同一模型在固定灯光下的三张展示用渲染图。

## 手动部署 GitHub Pages

1. 准备上线时，把站点和 `.github/workflows/pages.yml` 提交并推送到默认分支，让 GitHub 识别工作流。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 打开 **Actions → Deploy documentation to Pages → Run workflow**，选择要部署的分支并确认。部署完成后从 `github-pages` 环境打开站点。

工作流只有 `workflow_dispatch` 触发器。日常提交、推送和打标签均不会启动部署。Action 从 Pages 配置读取站点路径，只上传 `docs/.vitepress/dist/`。

## 打包和发布 Windows ZIP

完成 MatMaster 的 x64 Release 构建后，在本仓库用 PowerShell 运行：

```powershell
.\scripts\Package-MatMaster.ps1 -SourceRoot 'D:\Dev\MatMaster'
```

默认从同级 MatMaster 仓库的 `VERSION` 读取版本号，核对 `MatMaster.exe` 的版本、架构及 SHA-256。使用不同的构建目录时，传入 `-BuildOutput` 指定 Release 输出目录。

压缩包位于 `artifacts/MatMaster-v<版本>-windows-x64.zip`，内含同时提供桌面和 MCP 入口的 `MatMaster.exe` 及许可证。打包脚本生成本地文件。

在本仓库创建 GitHub Release，使用与 `VERSION` 对应的 `v<版本>` 标签，把更新内容写入 Release 正文，上传原名 ZIP，并发布为最新正式版本。客户端从 Release 正文读取更新说明，使用 GitHub 返回的文件大小和 SHA-256 验证 ZIP。

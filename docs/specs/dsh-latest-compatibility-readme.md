# DSH 最新兼容声明与 README 更新

**状态** 已实现并验收
**日期** 2026-12-28

## 目标

- 分开记录 DSH 官网默认安装器、npm 默认标签和 alpha 标签指向的运行时版本。
- 让插件 peer range 覆盖默认安装器、GitHub 最新预发布与 npm `latest`、`next` 当前指向的 `0.4.0-rc.1`，以及 npm `alpha` 的 `0.4.0-alpha.3`。
- 重整中英文 README 的安装、功能、兼容、安全、排障和开发信息，并保持两份说明一致。
- 在隔离 DSH_HOME 中验证 npm `next` 的 `0.4.0-rc.1` 与 npm `alpha` 的 `0.4.0-alpha.3` 运行时，覆盖插件加载与 Skill 导入流程。

## 版本核对

核对日期为 2026-12-28。

| 来源 | 核对结果 |
| --- | --- |
| DeepSeek Harness 官方 GitHub 最新预发布 | `dsh-v0.4.0-rc.1`，发布于 2026-12-26 16:14:27 UTC；没有上传的二进制附件，页面提供 GitHub 自动生成的源码归档 |
| `@deepseek-ai/dsh@0.4.0-rc.1` | npm 已发布，`next` 标签指向此版本 |
| DeepSeek Harness GitHub 上一条 alpha release | `0.4.0-alpha.3`，发布于 2026-12-26 16:13:57 UTC |
| DeepSeek macOS ARM64 与 Windows x64 默认下载地址 | 响应文件名均为 `0.4.0-rc.1`，最后修改时间为 2026-12-26 17:00:53 UTC 和 16:43:48 UTC |
| npm `latest` | `0.4.0-rc.1` |
| npm `next` | `0.4.0-rc.1` |
| npm `alpha` | `0.4.0-alpha.3` |
| `@deepseek-ai/dsh@0.4.0-alpha.3` 的 Node engines | `^24.22.3 || >=26.13.1` |
| `@deepseek-ai/dsh@0.4.0-rc.1` 的 Node engines | `^24.22.3 || >=26.13.1` |

核对方式为读取 DeepSeek Harness 官方 GitHub Releases API，对两个官网默认下载地址发送 HEAD 请求并读取 `content-disposition` 文件名，再运行 `npm view @deepseek-ai/dsh dist-tags --json`、`npm view @deepseek-ai/dsh@next version engines`、`npm view @deepseek-ai/dsh@alpha version engines` 和 `npm view dsh-mcp-skills-board dist-tags version --json`。截至 2026-12-28，官网默认下载地址、GitHub 最新预发布和 npm `latest`、`next` 均指向 `0.4.0-rc.1`，npm `alpha` 指向 `0.4.0-alpha.3`。GitHub 最新预发布没有上传二进制附件，但同版本 npm 包已发布，因此本轮使用 npm 包完成隔离 profile 验收。

## 兼容声明

`package.json` 的 `@deepseek-ai/dsh` peer range 设置如下。

```text
>=0.2.0-rc.2 <0.3.0 || >=0.3.0-rc.3 <0.3.0 || 0.4.0-alpha.2 || 0.4.0-alpha.3 || 0.4.0-rc.1
```

该范围保留之前的 `0.2.x` 声明，接受 `0.3.0-rc.3` 及之后但仍低于 `0.3.0` 的 prerelease，并显式接受 `0.4.0-alpha.2`、`0.4.0-alpha.3` 和 `0.4.0-rc.1`。后续 `0.4` prerelease 不会自动进入声明。

README 把版本声明和实测结果分栏展示。`0.2.x` 范围与 `0.4.0-alpha.2` 没有在本轮逐版本重测。`0.3.0-rc.3`、`0.3.0-rc.5` 和 `0.4.0-alpha.3` 的隔离 UI 验收来自此前本地测试，`0.4.0-rc.1` 在本轮重新实测。

## README 内容

- 中英文 README 按产品简介、快速开始、功能、任务指南、兼容性、安全、FAQ、开发与许可证组织，并保持章节顺序一致。
- README 首屏提供产品定位、语言入口、章节导航和真实界面截图；功能摘要与 MCP / Skills 任务指南分别说明能力和操作路径。
- 兼容说明区分 npm 已发布版 `0.3.5` 与当前分支，列出 DSH 发布渠道、验证结果、peer range 和 Node.js 要求。
- 本地 Skill 单文件与完整 Skill 包导入步骤、目录导入限制、伴随文件和二进制保留规则，以及 MCP 与 Skill 数据路径、环境变量引用和 OAuth 支持边界。
- 常见 profile / pnpm 问题排查信息，以及测试、打包和开发入口。

## 验收记录

### 自动化与打包

- `npm test` 通过，host、preset、panel layout 三组测试全部通过。
- peer range semver 边界检查通过。接受 `0.2.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.5`、`0.4.0-alpha.2`、`0.4.0-alpha.3` 和 `0.4.0-rc.1`，拒绝 `0.3.0-rc.2`、稳定版 `0.3.0`、`0.4.0-alpha.1`、`0.4.0-alpha.4` 和 `0.4.0-rc.2`。
- `npm pack --dry-run` 通过，打包清单为 19 个文件。
- `git diff --check` 通过。

### npm `alpha` / DSH `0.4.0-alpha.3`

- 使用 Node `24.22.3` 在隔离目录安装 `@deepseek-ai/dsh@0.4.0-alpha.3`，`dsh --version` 返回 `0.4.0-alpha.3`。在 `/private/tmp/dsh-alpha3-ui-acceptance-20261227/home` 下建立隔离 DSH_HOME，并将当前工作区插件接入 `web` profile。
- 独立 Web UI 加载成功，MCP 与 Skills 面板初始显示 12 项。
- 导入预览显示技能名 `dsh-alpha3-acceptance-20261227`、目标路径 `/private/tmp/dsh-alpha3-ui-acceptance-20261227/home/skills/dsh-alpha3-acceptance-20261227/SKILL.md` 和 SHA-256 `153f0fd3bdb6eb0a3d09fc25ee1aa3e8da1fbb6a4a2d5d80007bd3f9ea0c9635`。
- 取消后列表仍为 12 项。再次确认导入后界面显示“Skill 已导入”，列表增加至 13 项。
- 源文件和落盘文件均为 207 字节，SHA-256 一致，`cmp` 逐字节比较通过。
- 文件选择使用 macOS 原生文件选择器，没有修改浏览器扩展持久权限。

### npm `next` / DSH `0.4.0-rc.1`

- 使用 Node `24.22.3` 在隔离项目安装 `@deepseek-ai/dsh@0.4.0-rc.1`，`dsh --version` 返回 `0.4.0-rc.1`。官方 npm dist-tag 为 `next`。
- 在临时隔离 DSH_HOME 中，用 `dsh plugin --profile web add link:<工作区路径>` 接入当前工作区插件。独立 DSH Web UI 成功加载，技能页初始显示 12 项。测试结束后清理了该临时 profile。
- Plugins 页的插件详情与 `plugins.bundle.config` 配置区正常显示，Skill 面板和导入流程在同一隔离 profile 中可用。
- 导入 186 字节 BOM/CRLF fixture 时，预览显示名称、描述、目标路径、原文和 SHA-256 `da51dbf5a73159af4d5e9bf8eb9026a2804ad378620fd765b5c36ee65ae13a74`。取消后仍为 12 项，确认后增加至 13 项。
- 落盘目标文件与源文件摘要一致，`cmp` 字节比较通过。
- 浏览器 error/warn 日志为空，导入期间无 HTTP 4xx/5xx 响应。插件管理页详情也正常加载，控制台无错误。

alpha 与 rc 验收都使用位于 `/private/tmp` 的隔离服务和测试 profile，没有改动用户 DSH profile。rc.1 临时 profile 已清理，alpha.3 验收摘要保存在 `/private/tmp/dsh-alpha3-ui-acceptance-20261227/evidence/ui-acceptance.txt`。本轮没有推送分支或发布 npm 包。

## 参考来源

- [DeepSeek Harness `0.4.0-rc.1` 官方发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)
- [官网 macOS ARM64 默认下载地址](https://download.deepseek.com/desktop/dsh-latest-macos-arm64.dmg)
- [官网 Windows x64 默认下载地址](https://download.deepseek.com/desktop/dsh-latest-windows-x64.exe)
- [npm 上的 DSH Harness 包](https://www.npmjs.com/package/@deepseek-ai/dsh)

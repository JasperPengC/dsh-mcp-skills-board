<div align="center">

<img src="assets/icon.svg" width="76" height="76" alt="dsh-mcp-skills-board">

# dsh-mcp-skills-board

<p><b>在 DeepSeek Harness 中管理 MCP 服务器与 Agent Skills</b></p>

[![npm](https://img.shields.io/npm/v/dsh-mcp-skills-board?color=4f7cff&label=npm)](https://www.npmjs.com/package/dsh-mcp-skills-board)
[![license](https://img.shields.io/badge/license-MIT-4f7cff)](LICENSE)
[![DSH compatibility](https://img.shields.io/badge/DSH-兼容版本表-4f7cff)](#兼容版本)
[English](README.en.md)

</div>

把常用 MCP 配置和技能文件放在一个面板里。查看服务状态、调整技能调用方式、导入本机 `SKILL.md`，也能直接编辑和整理现有内容。

![技能管理面板](assets/screenshot-skills.png)

## 主要功能

- **MCP 服务器** — 添加、编辑、启停和移除 stdio 或 streamable-http 服务。支持表单与 JSON 编辑、Codex TOML 和 MCP JSON 导入，以及常用服务模板。
- **Agent Skills** — 扫描项目、用户和自定义技能根。可查看、创建、编辑、移动、复制和删除技能，并选择启用、手动调用、模型调用或关闭。
- **本地 Skill 导入** — 选择一个 `SKILL.md`，预览原文、解析字段和目标路径，再确认写入。
- **环境变量引用** — 在 env 或 headers 值中使用 `@env:NAME`，由 DSH 从环境变量读取值。

## 快速开始

桌面版可在插件管理页添加 `dsh-mcp-skills-board`。如果使用 CLI 安装，先启动 DSH 一次以初始化 profile，再完全退出 DSH，用安装目录随附的 CLI 执行：

```bash
dsh plugin --profile desktop add dsh-mcp-skills-board
```

命令完成后重新打开 DSH。使用 DSH Web profile 时，把 `desktop` 换成 `web`。桌面版 CLI 的初始化与安装步骤见 [DSH 官方说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md)。

## 兼容版本

这里记录的是 DSH Harness 运行时 `@deepseek-ai/dsh` 的版本。桌面应用自己的版本号可能不同。版本信息核对于 2026-12-27。

| DSH 运行时 | 发布通道 | 验收情况 |
| --- | --- | --- |
| `0.2.0-rc.2` 至 `<0.3.0` | 既有兼容范围 | 保留声明，本轮未逐个版本重测 |
| `0.3.0-rc.3` | 此前的 DSH NEXT | 隔离 profile UI 验收通过 |
| `0.3.0-rc.5` | npm `latest` | 隔离 profile UI 验收通过 |
| `0.4.0-alpha.2` | npm 早期 `alpha` | 保留在声明中，本轮未单独重测 |
| `0.4.0-alpha.3` | npm `alpha` | 隔离 profile UI 验收通过 |
| `0.4.0-rc.1` | 官网 macOS / Windows 安装器、npm `next`、GitHub 最新预发布 | npm 包隔离 profile UI 验收通过 |

截至 2026-12-27，官网 macOS ARM64 与 Windows x64 默认安装器、GitHub 最新预发布和 npm `next` 均指向 `0.4.0-rc.1`。npm `latest` 指向 `0.3.0-rc.5`，npm `alpha` 指向 `0.4.0-alpha.3`。本轮核对到官网安装器文件名也标为 `rc.1`，实际隔离 UI 验收使用 npm 上同版本的运行时包。版本声明与逐版本实测分开记录，`0.2.x` 和 `0.4.0-alpha.2` 没有在本轮逐版本重测。

当前 `@deepseek-ai/dsh` peer range 为 `>=0.2.0-rc.2 <0.3.0 || >=0.3.0-rc.3 <0.3.0 || 0.4.0-alpha.2 || 0.4.0-alpha.3 || 0.4.0-rc.1`。后续 `0.4` prerelease 不会自动纳入。

`>=0.2.0-rc.2 <0.3.0` 保留既有的 `0.2.x` 兼容声明。SemVer 不会因此自动接受 `0.3.0` 的 prerelease，所以受支持的 `0.3.0-rc.3` 起始版本单独列在 peer range 中。

`@deepseek-ai/dsh@0.4.0-alpha.3` 和 `0.4.0-rc.1` 都声明 Node.js `^24.22.3 || >=26.13.1`。本轮隔离验收使用 Node `24.22.3`。

版本来源：[官网桌面下载页](https://www.deepseek.com/download/)、[DSH `0.4.0-rc.1` 发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1) 和 [npm 包](https://www.npmjs.com/package/@deepseek-ai/dsh)。

## 使用本地 Skill

1. 打开技能页并选择「导入 Skill」。
2. 选取 UTF-8 Markdown 文件。文件需包含 `name` 与 `description` frontmatter，大小不超过 512 KiB。
3. 检查完整原文、技能名称、描述、内容摘要和目标路径。
4. 选一个可写技能根，再确认导入。

本轮只复制所选的 `SKILL.md`。预览中的 HTML 和脚本按文本展示，导入不会执行文件内容。发现常见相对资源引用时会提示伴随文件不会复制。预览是内容检查界面，导入后的 Skill 仍需用户自行审阅。

![技能详情](assets/screenshot-skill-detail.png)

## 数据与安全

- MCP 定义保存在 `$DSH_HOME/mcp-skills.json`，默认位置为 `~/.dsh/mcp-skills.json`，权限为 `0600`。
- DSH profile 的 `cordis.patch.yml` 中包含由本插件维护的围栏块。块外内容保持原样，其他来源声明的 MCP 行不会被本插件重写。
- 技能写入所选技能根，默认是 `~/.dsh/skills`。编辑时会保留未受管的 frontmatter 字段。
- 直接填写的 env 或 header 值可能出现在本机配置文件中。使用 `@env:NAME` 可把值留在环境变量中。
- MCP OAuth 当前不受支持。预设技能只读。MCP 配置能否立即生效取决于 profile 的热重载设置。

## 界面预览

![MCP 服务器](assets/screenshot-mcp.png)

| 新建技能 | 文件夹选择 |
| --- | --- |
| ![新建技能](assets/screenshot-skill-create.png) | ![文件夹选择](assets/screenshot-folder-picker.png) |

## 排障

<details>
<summary>Windows 更新或卸载时报 ERR_PNPM_UNEXPECTED_STORE</summary>

pnpm 发现 profile 的 `node_modules` 与当前 store 目录不一致时会拒绝操作。这会影响该 profile 中的插件管理操作。

先退出 DSH，再核对报错中的旧 store 路径与 `pnpm store path` 输出。可以把 pnpm 的 store 设置还原到旧路径，也可以在确认后清理该 profile 的 `node_modules` 并重新安装依赖。不要在 DSH 运行时删除 profile 目录。

</details>

## 开发

```bash
npm test
```

测试覆盖宿主 action、MCP 配置、技能扫描与写入、本地 Skill 导入校验、摘要和冲突处理，以及面板布局。

## 许可证

MIT。侧栏图标复用了 `@deepseek-ai/dsh-client-ui-primitives`（MIT）中 `IconSkillOutlineRegular` 的路径数据。

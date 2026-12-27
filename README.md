<div align="center">

<img src="assets/icon.svg" width="76" height="76" alt="dsh-mcp-skills-board">

# dsh-mcp-skills-board

<p><b>在 DeepSeek Harness 中管理 MCP 服务器与 Agent Skills</b></p>

[![npm](https://img.shields.io/npm/v/dsh-mcp-skills-board?color=4f7cff&label=npm)](https://www.npmjs.com/package/dsh-mcp-skills-board)
[![license](https://img.shields.io/badge/license-MIT-4f7cff)](LICENSE)
[![DSH compatibility](https://img.shields.io/badge/DSH-兼容版本表-4f7cff)](#兼容版本)
[English](README.en.md)

<p><a href="#快速开始">快速开始</a> · <a href="#主要功能">主要功能</a> · <a href="#兼容版本">兼容版本</a> · <a href="#界面预览">界面预览</a> · <a href="#数据与安全">数据与安全</a></p>

</div>

在同一面板维护 MCP 配置和本机 Skill 文件，涵盖服务管理、Skill 编辑与导入。

## 快速开始

在桌面版 DSH 的插件管理页搜索并安装 `dsh-mcp-skills-board`。也可以先启动 DSH 初始化 profile，再完全退出 DSH，使用安装目录随附的 CLI 安装：

```bash
dsh plugin --profile desktop add dsh-mcp-skills-board
```

重新打开 DSH 即可使用。若使用 Web profile，将 `desktop` 替换为 `web`。桌面版 CLI 的初始化与安装步骤见 [DSH 官方说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md)。

## 主要功能

- **MCP 服务器** — 管理 stdio 与 streamable-http 服务，支持表单 / JSON 编辑、Codex TOML / MCP JSON 导入和服务模板。
- **Agent Skills** — 汇总项目、用户和自定义技能根中的技能，支持创建、编辑、移动、复制、删除和调用方式设置。
- **本地 Skill 导入** — 预览 `SKILL.md` 原文、解析字段与目标位置，确认后写入。
- **环境变量引用** — 在 env 或 headers 中填写 `@env:NAME`，由 DSH 从环境变量读取值。

![技能管理面板](assets/screenshot-skills.png)

## 兼容版本

版本号指 DSH Harness 运行时 `@deepseek-ai/dsh`，桌面应用版本可能不同。以下信息核对于 2026-12-27。

| npm 标签 | 当前指向 |
| --- | --- |
| `latest` | `0.3.0-rc.5` |
| `next` | `0.4.0-rc.1` |
| `alpha` | `0.4.0-alpha.3` |

官网 macOS ARM64 / Windows x64 默认安装器和 GitHub 最新预发布均为 `0.4.0-rc.1`。当前最新运行时的隔离 UI 验收通过。

| DSH 运行时 | 来源 | 验收 |
| --- | --- | --- |
| `0.4.0-rc.1` | 官网安装器、npm `next` | 隔离 UI 通过 |
| `0.4.0-alpha.3` | npm `alpha` | 隔离 UI 通过 |
| `0.3.0-rc.5` | npm `latest` | 此前隔离 UI 通过 |
| `0.3.0-rc.3` | 此前 DSH NEXT | 此前隔离 UI 通过 |
| `0.2.0-rc.2` 至 `<0.3.0`、`0.4.0-alpha.2` | 保留的兼容声明 | 本轮未逐版本重测 |

<details>
<summary>查看完整 peer range、运行要求与版本来源</summary>

当前 `@deepseek-ai/dsh` peer range 为 `>=0.2.0-rc.2 <0.3.0 || >=0.3.0-rc.3 <0.3.0 || 0.4.0-alpha.2 || 0.4.0-alpha.3 || 0.4.0-rc.1`。后续 `0.4` prerelease 不会自动纳入。SemVer 不会通过 `>=0.2.0-rc.2 <0.3.0` 自动接受 `0.3.0` prerelease，因此 `0.3.0-rc.3` 起始范围单独声明。

`@deepseek-ai/dsh@0.4.0-alpha.3` 和 `0.4.0-rc.1` 均声明 Node.js `^24.22.3 || >=26.13.1`。本轮隔离验收使用 Node `24.22.3`。rc.1 UI 验收使用 npm 上的同版本运行时包。

版本来源：[官网桌面下载页](https://www.deepseek.com/download/)、[DSH `0.4.0-rc.1` 发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1) 和 [npm 包](https://www.npmjs.com/package/@deepseek-ai/dsh)。

</details>

## 使用本地 Skill

1. 打开技能页并选择「导入 Skill」。
2. 选取 UTF-8 Markdown 文件。文件需包含 `name` 与 `description` frontmatter，大小不超过 512 KiB。
3. 检查完整原文、技能名称、描述、内容摘要和目标路径。
4. 选一个可写技能根，再确认导入。

本轮只复制所选的 `SKILL.md`。预览中的 HTML 和脚本按文本展示，导入不会执行文件内容。发现常见相对资源引用时会提示伴随文件不会复制。预览是内容检查界面，导入后的 Skill 仍需用户自行审阅。

## 界面预览

| MCP 服务器 | Skill 详情 |
| --- | --- |
| ![MCP 服务器管理](assets/screenshot-mcp.png) | ![Skill 详情与编辑](assets/screenshot-skill-detail.png) |

| 新建 Skill | 技能根目录选择 |
| --- | --- |
| ![新建 Skill](assets/screenshot-skill-create.png) | ![技能根目录选择器](assets/screenshot-folder-picker.png) |

## 数据与安全

- MCP 定义保存在 `$DSH_HOME/mcp-skills.json`，默认位置为 `~/.dsh/mcp-skills.json`，权限为 `0600`。
- DSH profile 的 `cordis.patch.yml` 中包含由本插件维护的围栏块。块外内容保持原样，其他来源声明的 MCP 行不会被本插件重写。
- 技能写入所选技能根，默认是 `~/.dsh/skills`。编辑时会保留未受管的 frontmatter 字段。
- 直接填写的 env 或 header 值可能出现在本机配置文件中。使用 `@env:NAME` 可把值留在环境变量中。
- MCP OAuth 当前不受支持。预设技能只读。MCP 配置能否立即生效取决于 profile 的热重载设置。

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

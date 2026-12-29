<div align="center">

<img src="assets/icon.svg" width="72" height="72" alt="MCP & Skills Board 图标">

# MCP & Skills Board

<p><b>在 DeepSeek Harness 里，集中管理 MCP 服务与 Agent Skills</b></p>

[![npm](https://img.shields.io/npm/v/dsh-mcp-skills-board?color=4f7cff&label=npm)](https://www.npmjs.com/package/dsh-mcp-skills-board)
[![license](https://img.shields.io/badge/license-MIT-4f7cff)](LICENSE)
[![DSH compatibility](https://img.shields.io/badge/DSH-compatibility-4f7cff)](#兼容性)

<p>简体中文 · <a href="README.en.md">English</a></p>

<p><a href="#快速开始">快速开始</a> · <a href="#功能">功能</a> · <a href="#使用指南">使用指南</a> · <a href="#兼容性">兼容性</a> · <a href="#常见问题">常见问题</a> · <a href="CHANGELOG.md">更新记录</a></p>

</div>

**dsh-mcp-skills-board** 是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的第三方插件。通过侧栏面板或插件页配置区，接入 MCP 服务、复用已有配置、整理本机技能，并分别设置技能的模型调用与手动调用权限。

![按来源分组的 Skills 列表，包含搜索与调用方式开关](assets/readme-skills.png)

## 快速开始

> [!NOTE]
> 本 README 对应当前开发分支。插件市场和 DSH CLI 当前安装 npm 发布版 **0.3.5**，其 DSH peer range 为 `>=0.2.0-rc.2 <0.3.0`。对 DSH `0.3.0-rc.3` 及之后、但低于 `0.3.0` 的 prerelease，以及 `0.4.0-alpha.2`、`0.4.0-alpha.3`、`0.4.0-rc.1` 的兼容声明和本地 Skill 导入，属于尚未发布的当前分支。使用这些运行时请按[本地接入方式](#本地开发与贡献)验证。

### 从插件市场安装

1. 打开 DSH 桌面版的插件管理页，搜索 `dsh-mcp-skills-board` 并安装。
2. 安装后重新打开 DSH，从侧栏进入「MCP 与技能」。也可以在插件页中打开配置区。

### 使用 DSH CLI

先启动一次 DSH 初始化 profile，再完全退出 DSH，使用安装目录随附的 CLI 执行下面的命令。

```bash
dsh plugin --profile desktop add dsh-mcp-skills-board
```

重新打开 DSH 即可使用。Web 部署将 `desktop` 替换为 `web`。CLI 路径与初始化步骤见 [DSH 官方说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md)。

## 功能

- **MCP 服务** — 添加 stdio 或 streamable-http 服务，查看运行状态与工具数，逐项启停。
- **配置迁移** — 导入 Codex `config.toml`、Claude / Cursor `mcpServers` JSON，导出本插件托管的服务定义。
- **配置编辑** — 在表单与 JSON 间切换，使用 filesystem、GitHub、fetch、git、SQLite、Brave Search 模板，通过 `@env:NAME` 引用环境变量。
- **Skills 管理** — 按项目、用户、自定义根与预设来源浏览技能，在可写根中新建、编辑和整理文件。
- **调用控制** — 分别设置模型与用户调用，支持启用、仅手动、仅模型、关闭四种状态。
- **快速查找** — 搜索名称、描述、命令或路径，按 `/` 聚焦搜索。界面支持中英文并跟随 DSH 主题。

## 使用指南

### 接入或迁移 MCP 服务

1. 在「MCP 服务」页选择「添加服务器」，通过表单填写命令或 URL，也可以切到 JSON 编辑单个服务。
2. 已有配置时，使用工具栏的「导入」粘贴或选择 Codex TOML、MCP JSON 文件。同名服务会跳过。
3. 保存后查看列表中的运行状态和工具数量，按需启停。需要迁移时，用「导出」复制或下载本插件托管的服务定义。

下面是可在导入窗口使用的 JSON 示例。请替换示例 URL，并在启动 DSH 的环境中设置 `MCP_AUTHORIZATION`，其值应为完整的 Authorization 请求头值。

```json
{
  "mcpServers": {
    "my-service": {
      "url": "https://mcp.example.com/mcp",
      "headers": {
        "Authorization": "@env:MCP_AUTHORIZATION"
      }
    }
  }
}
```

模板用于填入常见启动配置，仍需本机具备对应命令、依赖和授权。`@env:NAME` 也适用于 stdio 服务的 env 值。DSH 需要能读取对应的环境变量。MCP 状态取自 DSH 的加载状态与工具注册信息，配置生效时机取决于 profile 的热重载设置。

![MCP 服务列表，显示状态、工具数、导入导出与添加入口](assets/readme-mcp.png)

### 创建和整理 Skills

1. 在「技能」页按来源分组查找技能，打开详情查看正文和路径。
2. 选择「新建技能」，填写名称、描述和 Markdown 正文，选择可写技能根后保存。
3. 分别设置「允许模型调用」和「允许手动调用」。已有技能可通过更多菜单重命名、移动、复制或删除，预设技能只读。

目录型 Skill 的移动、复制和删除会连同 `scripts/`、`references/`、`assets/` 等伴随文件一起处理。根目录下的单文件 Skill 仍按单文件操作。

<details>
<summary>查看技能编辑与目录选择界面</summary>

![Skill 详情与编辑](assets/screenshot-skill-detail.png)

| 新建技能 | 选择技能根目录 |
| --- | --- |
| ![填写名称、描述、正文和调用方式](assets/screenshot-skill-create.png) | ![浏览并选择技能保存位置](assets/screenshot-folder-picker.png) |

</details>

### 导入本地 Skill 与完整 Skill 包 · 待发布

当前分支提供两种导入方式，都会先在写入前展示来源、解析字段、SHA-256 摘要和目标路径。

- **单文件导入**。在「技能」页选择「导入 Skill」，选取含 `name` 和 `description` frontmatter 的 UTF-8 `SKILL.md`，大小不超过 512 KiB。此模式只写入所选文件，伴随资源不会复制。
- **完整包导入**。选择「导入 Skill 包」后选取一个目录。目录根部必须有且仅有一个 `SKILL.md`，`scripts/`、`references/`、`assets/` 等相对路径会保留，二进制文件按原始字节写入。

完整包导入会显示文件清单、文件数、总大小和包摘要。限制为最多 256 个文件、单文件不超过 2 MiB、总大小不超过 8 MiB。目标目录已存在时会拒绝导入，预览和取消都不会落盘。

浏览器目录选择不会可靠提供符号链接或原始 Unix 权限，因此导入不会保留这些属性。当前版本支持目录导入，不支持 ZIP。预览把 HTML 和脚本作为文本展示，导入不会执行文件内容。常见相对资源引用会触发提醒，导入内容仍需自行审阅。

## 兼容性

以下结果对应**当前开发分支**，版本号指 DSH Harness 运行时 `@deepseek-ai/dsh`，桌面应用版本可能不同。版本来源核对于 **2026-12-28**。

- **`0.4.0-rc.1`** — 官网默认安装器、GitHub 最新预发布、npm `latest` 与 `next`。隔离 UI 验收通过。
- **`0.4.0-alpha.3`** — npm `alpha`。隔离 UI 验收通过。

官网安装器已核对 macOS ARM64 与 Windows x64 下载地址。隔离 UI 验证使用 npm 运行时包，未运行这些桌面安装器。历史版本与完整 peer range 见下方说明。

<details>
<summary>历史版本、完整 peer range 与 Node.js 要求</summary>

`0.3.0-rc.3` 和 `0.3.0-rc.5` 此前通过隔离 UI 验收。`>=0.2.0-rc.2 <0.3.0` 范围与 `0.4.0-alpha.2` 保留兼容声明，本轮未逐版本重测。

当前 `@deepseek-ai/dsh` peer range 为 `>=0.2.0-rc.2 <0.3.0 || >=0.3.0-rc.3 <0.3.0 || 0.4.0-alpha.2 || 0.4.0-alpha.3 || 0.4.0-rc.1`。后续 `0.4` prerelease 不会自动纳入。SemVer 不会通过 `>=0.2.0-rc.2 <0.3.0` 自动接受 `0.3.0` prerelease，因此 `0.3.0-rc.3` 起始范围单独声明。

`@deepseek-ai/dsh@0.4.0-alpha.3` 和 `0.4.0-rc.1` 均声明 Node.js `^24.22.3 || >=26.13.1`。本轮隔离验收使用 Node `24.22.3`。rc.1 UI 验收使用 npm 上的同版本运行时包。

插件自身声明 Node.js `>=22.19`，实际运行还须满足所选 DSH 版本的要求。

版本来源见[官网桌面下载页](https://www.deepseek.com/download/)、[DSH 发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1) 和 [npm 包](https://www.npmjs.com/package/@deepseek-ai/dsh)。

</details>

## 数据与安全

- MCP 定义保存在 `$DSH_HOME/mcp-skills.json`，默认位置为 `~/.dsh/mcp-skills.json`。在 macOS / Linux 上以 `0600` 权限写入，Windows 访问权限由系统 ACL 管理。
- DSH profile 的 `cordis.patch.yml` 中包含由本插件维护的围栏块。块外内容保持原样，其他来源声明的 MCP 行不会被本插件重写。
- 技能写入所选技能根，默认是 `~/.dsh/skills`。编辑时会保留未受管的 frontmatter 字段。
- 直接填写的 env 或 header 值可能保存在本机配置文件中，也可能随 MCP 配置导出。使用 `@env:NAME` 可把值留在环境变量中，分享导出内容前仍应检查。
- MCP OAuth 当前不受支持。请自行确认 MCP 服务及 Skill 来源，导入预览不提供安全认证。

## 常见问题

<details>
<summary>为什么安装后没有「导入 Skill」或提示新版 DSH 不兼容？</summary>

npm 当前发布的是 `0.3.5`，本地 Skill 导入与新版 peer range 尚未发布。可以查看更新记录，或按下方方式在隔离 profile 中接入当前分支。不要把当前分支的验收结果视为已发布包的兼容声明。

</details>

<details>
<summary>为什么部分 MCP 服务不能编辑，部分 Skill 不能修改？</summary>

其他配置层声明的 MCP 服务在这里可查看与启停，编辑和删除面向本插件托管的服务。MCP 导出仅包含本插件托管的服务定义，不包含其他配置层、启停覆盖项或 Skills。预设技能只读，技能写入操作需要可写技能根。

</details>

<details>
<summary>修改后是否需要重启 DSH？</summary>

MCP 配置能否立即生效取决于 profile 的 patch 热重载设置。不支持热重载时，界面会提示下次启动生效。技能文件由宿主扫描，调用可用性还取决于当前会话与调用方式设置。

</details>

<details>
<summary>Windows 更新或卸载时报 ERR_PNPM_UNEXPECTED_STORE</summary>

pnpm 发现 profile 的 `node_modules` 与当前 store 目录不一致时会拒绝操作。这会影响该 profile 中的插件管理操作。

先退出 DSH，再核对报错中的旧 store 路径与 `pnpm store path` 输出。可以把 pnpm 的 store 设置还原到旧路径，也可以在确认后清理该 profile 的 `node_modules` 并重新安装依赖。不要在 DSH 运行时删除 profile 目录。

</details>

## 本地开发与贡献

欢迎提交 [Issue](https://github.com/JasperPengC/dsh-mcp-skills-board/issues) 或 Pull Request。反馈问题时请带上 DSH 运行时版本、插件版本、操作系统与复现步骤，日志和配置请先移除密钥。

在仓库目录执行以下检查。

```bash
npm test
npm pack --dry-run
```

测试覆盖宿主 action、MCP 配置、技能扫描与写入、本地 Skill 导入校验、摘要和冲突处理，以及面板布局。打包检查不会发布 npm 包。

本地调试可把工作区接入隔离的测试 profile。下面的 `<repo>` 替换为仓库绝对路径，`<test-home>` 替换为专用测试目录。安装命令会初始化 `web` profile，已有测试 profile 须先停止。

```bash
DSH_HOME="<test-home>" dsh plugin --profile web add "link:<repo>"
DSH_HOME="<test-home>" dsh web
```

两个命令须使用同一个 `DSH_HOME`。测试版本应同时满足上方 Node.js 与 DSH 兼容要求。

## 许可证

[MIT](LICENSE)。本项目为第三方插件，与 DeepSeek 官方无隶属关系。侧栏图标复用了 `@deepseek-ai/dsh-client-ui-primitives`（MIT）中 `IconSkillOutlineRegular` 的路径数据。

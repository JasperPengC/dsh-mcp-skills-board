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

截图使用隔离测试环境中的合成演示项，没有读取个人 Skill 或 MCP 配置。浅色和深色截图会根据系统主题自动切换。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-skills-dark.png">
  <img src="assets/readme-skills-light.png" alt="按来源分组的 Skills 卡片列表，包含搜索与调用方式开关">
</picture>

## 快速开始

> [!NOTE]
> 本 README 描述当前源码版本已实现的功能。npm 当前版本为 `0.5.1`，插件市场的可用版本以 DSH 页面显示为准。插件声明 `engines.dsh: >=0.4.0-rc.1` 作为最低兼容版本。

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
- **完整 Skill 包** — 导入整个技能目录，保留 `scripts/`、`references/`、`assets/` 等相对路径和二进制文件。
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

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-mcp-dark.png">
  <img src="assets/readme-mcp-light.png" alt="MCP 服务器列表，显示两个停用的 stdio 演示项和启停控制">
</picture>

### 创建和整理 Skills

1. 在「技能」页按来源分组查找技能，打开详情查看正文和路径。
2. 选择「新建技能」，填写名称、描述和 Markdown 正文，选择可写技能根后保存。
3. 分别设置「允许模型调用」和「允许手动调用」。已有技能可通过更多菜单重命名、移动、复制或删除，预设技能只读。

目录型 Skill 的移动、复制和删除会连同 `scripts/`、`references/`、`assets/` 等伴随文件一起处理。根目录下的单文件 Skill 仍按单文件操作。

<details>
<summary>查看技能编辑与目录选择界面</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshot-skill-detail-dark.png">
  <img src="assets/screenshot-skill-detail-light.png" alt="Skill 详情弹窗，包含名称、路径、描述和 Markdown 正文">
</picture>

**新建技能**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshot-skill-create-dark.png">
  <img src="assets/screenshot-skill-create-light.png" alt="新建 Skill 表单，含名称、保存位置、描述、正文和调用开关">
</picture>

**选择技能保存目录**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshot-folder-picker-dark.png">
  <img src="assets/screenshot-folder-picker-light.png" alt="技能保存目录选择器，列出合成目录和快捷位置">
</picture>

</details>

### 导入本地 Skill 与完整 Skill 包

插件支持两种导入方式，都会先在写入前展示来源、解析字段、SHA-256 摘要和目标路径。

- **单文件导入**。在「技能」页选择「导入 Skill」，选取含 `name` 和 `description` frontmatter 的 UTF-8 `SKILL.md`，大小不超过 512 KiB。此模式只写入所选文件，伴随资源不会复制。
- **完整包导入**。选择「导入 Skill 包」后选取一个目录。目录根部必须有且仅有一个 `SKILL.md`，`scripts/`、`references/`、`assets/` 等相对路径会保留，二进制文件按原始字节写入。

完整包导入会显示文件清单、文件数、总大小和包摘要。限制为最多 256 个文件、单文件不超过 2 MiB、总大小不超过 8 MiB。目标目录已存在时会拒绝导入，预览和取消都不会落盘。

浏览器目录选择不会可靠提供符号链接或原始 Unix 权限，因此导入不会保留这些属性。当前版本支持目录导入，不支持 ZIP。预览把 HTML 和脚本作为文本展示，导入不会执行文件内容。常见相对资源引用会触发提醒，导入内容仍需自行审阅。

## 兼容性

以下结果对应**当前源码版本**的兼容性验收，版本号指 DSH Harness 运行时 `@deepseek-ai/dsh`，桌面应用版本可能不同。版本来源核对于 **2026-12-31**。截至该日，npm 的 `latest` 和 `next` 标签指向 `0.4.0-rc.2`，`alpha` 标签指向 `0.4.1-alpha.1`。

- **`0.4.1-alpha.1`** — 本地构建安装后，Skills、MCP、详情、新建和目录选择界面验收通过。
- **`0.4.0-rc.2`** — 本地构建安装与插件组合验收通过。
- **`0.4.0-rc.1`** — 隔离 UI 验收通过。
- **`0.4.0-alpha.3`** — 隔离 UI 验收通过。

插件声明开放下限 `>=0.4.0-rc.1`，由 DSH 在安装、启动和 profile 重组时检查。该范围内的每个版本不会因此自动获得实测通过。上方逐项列出已经执行的验收版本与范围。

<details>
<summary>历史版本、完整 peer range 与 Node.js 要求</summary>

`0.3.0-rc.3` 和 `0.3.0-rc.5` 此前通过隔离 UI 验收。旧版 `0.2` / `0.3` 的兼容声明已在 `0.4` 起始线调整时移除，本轮未对这些旧运行时复测。

当前兼容声明为 `engines.dsh: >=0.4.0-rc.1`，`peerDependencies` 保持为 `*`，由 DSH 优先读取 `engines.dsh` 执行版本检查。这样 npm 安装解析不会因 SemVer 对跨版本 prerelease 的默认规则再次阻断更新。DSH 仍会在启动和 profile 重组时执行兼容性检查，因此开放范围不等于跳过验收。

`@deepseek-ai/dsh@0.4.1-alpha.1`、`0.4.0-alpha.3`、`0.4.0-rc.1` 和 `0.4.0-rc.2` 均声明 Node.js `^24.22.3 || >=26.13.1`。本轮验收使用 Node `24.22.3`。

插件自身声明 Node.js `>=22.19`，实际运行还须满足所选 DSH 版本的要求。

版本来源见[官网桌面下载页](https://www.deepseek.com/download/)、[DSH 发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2) 和 [npm 包](https://www.npmjs.com/package/@deepseek-ai/dsh)。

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

如果安装器提示 DSH 不兼容，先确认 DSH 版本和 Node.js 版本满足上方要求。当前包使用开放的最低版本声明，仍会拒绝低于 `0.4.0-rc.1` 的运行时。新版 DSH 需要通过本地安装和 UI 回归后再纳入发布记录。

</details>

<details>
<summary>为什么部分 MCP 服务不能编辑，部分 Skill 不能修改？</summary>

其他配置层声明的 MCP 服务在这里可查看与启停，编辑和删除面向本插件托管的服务。MCP 导出仅包含本插件托管的服务定义，不包含其他配置层、启停覆盖项或 Skills。预设技能只读，技能写入操作需要可写技能根。

</details>

<details>
<summary>修改后是否需要重启 DSH？</summary>

保存 MCP 配置时，插件会更新自己的配置文件和 profile 的 `cordis.patch.yml`。`patchReload` 位于 `<DSH_HOME>/profiles/<profile>/package.json` 的 `dsh.profile` 中。设为 `"live"` 时由 DSH 热重载应用，未设置或设为 `"startup"` 时下次启动 DSH 才生效，界面会说明这一点。修改 `patchReload` 后需要重启一次 DSH。Skill 文件单独写入技能根，不会显示 MCP patch 的重启提示。

```json
{
  "dsh": {
    "profile": {
      "patchReload": "live"
    }
  }
}
```

热重载是否可用由当前 DSH profile 决定。Skill 文件由宿主扫描，调用可用性还取决于当前会话与调用方式设置。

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

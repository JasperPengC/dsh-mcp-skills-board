# Changelog

## Unreleased

- 兼容声明覆盖已切换到 `0.4.0-rc.1` 的官网默认安装器、npm `next` 和 GitHub 最新预发布，也保留 npm `latest` 的 `0.3.0-rc.5` 与 npm `alpha` 的 `0.4.0-alpha.3`。`0.4.0-rc.1` 已通过隔离 profile UI 验收。
- 重整中英文 README 的安装步骤、功能概览、兼容版本表、数据说明和排障入口，并标明版本声明与实测结果的区别。
- 新增本地单文件 Skill 导入预览与确认。预览显示原文、目标路径和常见相对资源提示，确认后写入可写技能根，不覆盖现有目录。
- 兼容声明增加 DSH `0.3.0-rc.3` 精确 prerelease 版本。该运行时不满足此前的 `>=0.2.0-rc.2 <0.3.0` peer range。

## 0.3.5

- 修复：侧栏「MCP 与技能」面板内容过多时无法查看底部条目。现在只滚动列表内容区，标题、标签和工具栏保持可见

## 0.3.4

- 修复：在服务器弹窗的 JSON 视图里粘贴不生效。表单级的粘贴处理在 JSON 视图也会拦截事件（preventDefault），把内容写进表单值而不是 JSON 文本框；现在只在「表单」视图生效，JSON 文本框自己正常粘贴
- 修复：粘贴内容带 BOM（Windows 剪贴板常见）时 JSON 解析失败，现在会先去掉 BOM

## 0.3.3

- 修复：查看预设技能（如内置的 dsh-doc）时误报「… is not inside a scanned skill root」。预设技能住在安装包内（Windows 下是 `app.asar` 路径），不归任何扫描根所有；现在直接由代理预设注册表提供文档，不再读文件
- 修复：扫描已发现的磁盘技能（含 bundled 根）即使不在本页组合的根里也能打开
- 前端改为按行的 id 请求详情，磁盘行与预设行统一

## 0.3.2

- 修复：在 DSH 0.2.2-rc.2 及以后（`connection.requestRejection` 已被移除）部署上，所有路由都返回 403，界面报「读取失败：this deployment composes no connection service」。现在改为由 webServer 的路由准入（`auth: required`）负责鉴权，插件不再自建拦截
- 修复：准入检查抛错时不再把整页锁死

## 0.3.1

- 修复：外部配置的 MCP 服务器（如 box）明细显示 `[object Object]`，现在显示 `!!js` 表达式原文
- 修复：外部配置行在列表和详情里都不再显示「编辑」，只保留启停与详情，避免保存必然失败的 409
- 修复：编辑服务器时的启用开关不再写「创建后立即启用」，改用「启用这台服务器」
- 新增：添加/编辑服务器的弹窗顶部有「表单 / JSON」分段切换；JSON 视图可直接粘贴 `{"mcpServers":{...}}` 或单个服务器对象，保存前校验，切回表单会自动填表
- 修复：测试未隔离 `~/.agents/skills`，会被本机真实技能干扰

## 0.3.0

- MCP 配置导入/导出：支持 Codex 的 `config.toml`、Claude/Cursor 的 `mcpServers` JSON，以及本插件导出的 JSON
- 环境变量/请求头支持 `@env:变量名` 写法，生成 `!!js process.env.变量名`，不把密钥写进 patch 文件
- 添加服务器提供模板：filesystem、github、fetch、git、sqlite、brave-search
- 技能支持重命名/移动、复制、删除
- MCP 页工具栏新增导入/导出；`/` 快捷键聚焦搜索

## 0.2.0

- 界面重做：自绘按钮、输入框、下拉选择、开关、弹窗、Toast，跟随 DSH 主题，不依赖原生控件样式
- 弹窗按内容自适应高度，文本域随内容增高；常规场景不出现滚动条
- 技能支持新建、查看、编辑：名称、描述、何时使用、正文、两个调用开关
- 新增文件夹选择器：可手动输入路径、快速位置跳转、进入子目录，技能创建位置与 MCP 工作目录共用
- 宿主新增 `GET /mcp-skills/browse` 与 `skill-read` / `skill-create` / `skill-save` 动作
- 仓库地址更新为 `JasperPengC/dsh-mcp-skills-board`（GitHub 账号更名）

## 0.1.0

- 首个版本：MCP 服务器与技能管理面板，侧栏入口与插件页配置区
- MCP 服务器的状态灯、工具数、逐行启停、增删改
- 技能四态切换、按来源分组、预设技能只读

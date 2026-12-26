# 本地 Skill 导入预览实施计划

> **For implementation agents:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to complete this plan task-by-task. Keep the red/green cycle for each behavior change.

**目标：** 给技能页增加单个本地 `SKILL.md` 的预览和明确确认导入流程，保留原文件文本，不覆盖已有内容，并在真实 DSH NEXT profile 验证最终扫描结果。

**实现方式：** 新增两个宿主 action。预览 action 对文本做 UTF-8/大小/frontmatter 必填字段检查，返回内容摘要、字段与资源引用提醒。确认 action 再校验同一摘要、可写根 `rootKey` 和目标冲突，以同目录临时文件加原子硬链接完成无覆盖写入，之后重读并扫描验收。客户端只用 File API 读取用户选中的文件，用纯文本组件展示内容。

**技术栈：** Node.js ESM、现有 HTTP action/state、React-like DSH client、Node 内置 `crypto` 与 `fs/promises`、Node test runner。

---

### Task 1：宿主预览与导入契约

**Files:**
- Modify: `test/host.test.mjs`
- Modify: `lib/index.js`

- [x] 先在 host 集成测试中加入合法文件预览用例，并断言预览不创建目标目录或文件。
- [x] 增加缺字段、重复必填字段、非法名称、超限和非法 root 的失败用例，确认目标仍不变。
- [x] 运行 `node test/host.test.mjs`，确认新预览 action 缺失导致 RED。
- [x] 实现 content byte limit、BOM/换行解析、顶层字段读取、kebab-case 校验和 SHA-256 摘要。
- [x] 新增 `skill-import-preview` action，错误返回使用现有 action 错误结构。
- [x] 运行 host test，确认预览通过且其它既有 host 行为未退化。

### Task 2：无覆盖写入与写后检查

**Files:**
- Modify: `test/host.test.mjs`
- Modify: `lib/index.js`

- [x] 先添加确认导入成功、摘要不匹配、只读根、重名冲突和已有目录冲突测试，确认 action 缺失时 RED。
- [x] 只接受 state 声明的唯一 `rootKey`（由 root id 与绝对路径共同构成），不接收任意文件系统路径；覆盖跨项目与多个 custom 根重复 id 的情况。
- [x] 使用安全的 skill 名拼出目标路径，检查同名目录和文件且拒绝覆盖。
- [x] 写临时文件后重读校验，再用同目录 `link()` 原子创建 `<root>/<name>/SKILL.md`，目标存在时失败且不替换；失败时清理临时产物和新建空目录。
- [x] 确认成功响应前重新扫描技能并核对 id、名称、描述和摘要。
- [x] 运行 host test，确认冲突和验证失败都不破坏用户文件。

### Task 3：客户端预览与确认导入

**Files:**
- Modify: `lib/client.js`
- Modify: `test/panel-layout.test.mjs`

- [x] 先补 UI layout/文本断言，覆盖导入按钮、文件选择、原文预览、目标根选择、预期路径和明确确认按钮。
- [x] 运行 `node test/panel-layout.test.mjs`，确认新断言 RED。
- [x] 增加中英文文案和 `SkillImportDialog`，以 fatal UTF-8 解码读取 `.md` 文件并保留 BOM 字符。
- [x] 选中文件后请求 preview，内容以纯文本渲染；没有通过 preview 不显示可确认状态。
- [x] 目标仅从 writable roots 选取。确认时提交原始文本、唯一 `rootKey` 和摘要。错误时保留预览方便重选目标或取消。
- [x] 在存在常见 Markdown 相对链接/图片时显示“伴随文件不会复制”提示。
- [x] 运行 panel test，确认按钮事件、显示文本及取消行为。

### Task 4：宿主兼容与回归

**Files:**
- Modify: `test/host.test.mjs`
- Modify: `test/panel-layout.test.mjs`
- Modify: `README.md`
- Modify: `README.en.md`
- Modify: `CHANGELOG.md`

- [x] 加入 BOM/CRLF、未知 frontmatter、相对链接提醒、预览摘要被改动、多项目重复 root ID 和多字节 UTF-8 上限等边界测试。真实 UI 验收另以脚本标签字符串确认原文按文本显示。
- [x] 补充 README 功能描述、单文件导入范围、资源文件限制和不构成安全审计的说明。
- [x] 写入未发布版本的 changelog 条目，不改包版本、不发布。
- [x] 运行 `npm test` 和 `npm pack --dry-run`。
- [x] 检查 `git diff --check`、打包文件清单和 peer range 精确包含本机验收的 DSH `0.3.0-rc.3`，并排除其它 `0.3.0` prerelease 和 stable。

### Task 5：本机 DSH 真实验收

**Files:**
- Create or use a temporary fixture outside the repository and import it only through an isolated DSH profile's `DSH_HOME` skills root.

- [x] 确认桌面 profile 的插件 symlink 指向当前 worktree；为避免改动被正在运行的桌面实例吸收，真实验收改用隔离 `DSH_HOME` 与工作树副本。
- [x] 用 DSH NEXT 安装包自带 CLI 从 `web` 模板创建临时 `board-test` profile，并在专用端口启动。
- [x] 通过 DSH Web UI 打开 MCP 与技能页，确认“导入 Skill”入口出现。
- [x] 将最新工作树副本链接到隔离 profile，以带 UTF-8 BOM、CRLF 和相对资源引用的 fixture 实测预览、取消，再选择同一 fixture 确认导入。取消后仍显示 13 条，确认后显示 14 条。
- [x] 核对预览展示 BOM、CRLF、哈希、目标路径和资源提醒；脚本标签按纯文本显示且页面变量未执行。落盘文件与源文件逐字节一致，SHA-256 一致，没有复制 `references/`。
- [x] 检查新条目的调用策略。未声明策略的文件按 DSH `0.3.0-rc.3` 当前默认值显示为“启用”。
- [x] 关闭隔离 CLI 与本地认证引导服务。未重启桌面 DSH；真实用户 profile 未被测试文件写入。

### Task 6：最终核验

- [x] 再运行 `npm test`、`npm pack --dry-run` 和 `git diff --check`。
- [x] 审阅所有 diff，确认没有日志输出导入正文或密钥。导入路径只用于正常状态和 UI 展示。
- [x] 记录分支、规格与计划路径、测试结果、真实验收证据和未覆盖项。未经单独授权不推送分支或发布。

### 验收记录

2026-12-26 使用 DSH NEXT 内置 CLI（`0.3.0-rc.3`）在隔离 `DSH_HOME` 的 `board-test` Web profile 中完成 UI 验收。profile 从 `web` 模板初始化，通过本地 `link:` 插件加载工作树副本，测试期间没有重启桌面 profile。

更新后的插件副本在导入面板中展示来源文件名、名称、描述、目标路径、SHA-256、原文和相对资源提醒。带 BOM 的原文以 BOM 开头，11 处 CRLF 保留，HTML `<script>` 作为文本出现，且 `window.__portableSkillImportRan` 未执行。取消后列表维持 13 条；同一文件再次确认后列表增至 14 条并出现 `bom-preserve-accept-20261226`。该 fixture 未声明调用策略，UI 显示当前 DSH 默认值“启用”。

fixture 为 `/tmp/dsh-board-live-test.KeQ2hq/import-bom-crlf.md`，落盘位置为 `/tmp/dsh-board-live-test.KeQ2hq/home/skills/bom-preserve-accept-20261226/SKILL.md`。源和目标均为 247 字节，逐字节相同，SHA-256 均为 `dd8558da36ea5efff81e2d157f3dac9ffd47d08250bedd96b6ed5aec89901e24`。没有创建 `references/` 目录。隔离 CLI 和本地认证引导服务已停止，真实用户 profile 未被测试文件写入。

验收取舍：使用隔离 CLI profile 与工作树副本完成真实 UI 验收。当前桌面实例正在运行且其插件 symlink 指向本工作树，隔离能避免中断用户会话或让测试代码进入桌面 profile。代价是没有验证 Desktop 专属启动和热重载行为。验收结束后已关闭隔离 CLI 与本地认证引导服务，并清理 `/tmp/dsh-board-live-test.KeQ2hq`。

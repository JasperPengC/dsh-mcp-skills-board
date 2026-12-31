/**
 * MCP & Skills board — browser half.
 *
 * Hand-written in the client module system's lazy-CJS factory form: executing
 * this file only REGISTERS the factory; the body runs on first materialization.
 * The only module-table word it uses is `react` (for createElement).
 *
 * The page is a self-contained UI kit: buttons, inputs, a keyboard-accessible
 * select, switches, modals and toasts are all built here over React elements,
 * with no native browser chrome and no CSS framework. Everything derives from
 * the host page's design tokens so the panel follows the active theme.
 *
 * @module dsh-mcp-skills-board/client
 */
window.__ModuleLoader__.load({
  id: 'dsh-mcp-skills-board',
  factory: (require) => {
    const React = require('react')
    const h = React.createElement
    const NS = 'mcp-skills'
    const PANEL_ID = 'mcp-skills'
    const STATE_URL = '/mcp-skills/state'
    const ACTION_URL = '/mcp-skills/action'
    const BROWSE_URL = '/mcp-skills/browse'
    const STYLE_ID = 'dsh-mcp-skills-board'
    const module = { exports: {} }
    const exports = module.exports

    const DICTIONARIES = {
      zh: {
        nav: 'MCP 与技能',
        title: 'MCP 与技能',
        intro: '管理当前环境中的 Skills 与 MCP 服务。',
        viewActions: '视图选项',
        importActions: '导入与导出',
        createActions: '新建',
        refreshActions: '刷新数据',
        search: '搜索名称、描述、命令或路径',
        skillsTab: '技能',
        mcpTab: 'MCP 服务',
        refresh: '刷新',
        widthComfortable: '切换到舒适宽度',
        widthFull: '切换到全宽',
        addServer: '添加服务器',
        editServer: '编辑 MCP 服务器',
        newSkill: '新建技能',
        importSkill: '导入 Skill',
        importSkillPackage: '导入 Skill 包',
        skillImportTitle: '导入 Skill',
        skillPackageImportTitle: '导入 Skill 包',
        skillImportHint: '只导入所选 SKILL.md。导入不会执行内容，也不会复制伴随资源，请先审阅原文。',
        skillImportPick: '选择 SKILL.md',
        skillPackageImportPick: '选择 Skill 包目录',
        skillPackageImportHint: '选择包含根级 SKILL.md 的 Skill 目录。导入会保留 scripts、references、assets 等伴随文件，并在确认前展示文件清单。',
        skillPackageImportLimit: '最多 256 个文件，单文件 2 MiB，总大小 8 MiB。',
        skillPackageImportFiles: '文件清单',
        skillPackageImportSummary: '包摘要',
        skillPackageImportFileCount: '文件数',
        skillPackageImportTotalSize: '总大小',
        skillPackageImportBinary: '二进制文件按原始字节写入，不保留原始权限。',
        skillPackageImportReadError: '无法读取 Skill 包中的文件',
        skillImportSource: '来源文件',
        skillImportTarget: '目标技能根',
        skillImportHash: '内容摘要',
        skillImportPreview: '文件原文预览',
        skillImportConfirm: '确认导入',
        skillImportNoRoot: '没有可写技能根',
        skillImportInvalidFile: '请选择 .md 文件',
        skillImportReadError: '无法按 UTF-8 读取此文件',
        skillImportTooLarge: '文件超过 512 KiB 大小限制',
        skillImportNeedPreview: '请先选择文件并完成预览',
        skillImportResourceWarning: '检测到相对资源引用。本次只导入 SKILL.md，不会复制伴随文件。',
        skillImportCreated: 'Skill 已导入',
        editSkill: '编辑技能',
        viewSkill: '技能详情',
        createSkill: '新建技能',
        saveSkill: '保存技能',
        loading: '正在读取…',
        retry: '重试',
        loadFailed: '读取失败',
        emptySkills: '没有发现技能。扫描根：',
        emptyMcp: '还没有 MCP 服务器，点「添加服务器」创建第一台。',
        emptyFiltered: '没有匹配的条目',
        policyTitle: '调用方式',
        policyEnabled: '启用',
        policyManual: '仅手动',
        policyModel: '仅模型',
        policyOff: '停用',
        enabled: '已启用',
        disabled: '已停用',
        description: '描述',
        whenToUse: '何时使用',
        path: '路径',
        bodyLines: '正文行数',
        modelInvocable: '模型可调用',
        userInvocable: '用户可调用',
        yes: '是',
        no: '否',
        entryId: '条目 id',
        transport: '传输方式',
        target: '目标',
        phase: '连接状态',
        tools: '工具',
        timeout: '超时',
        none: '无',
        globalGroup: '全局',
        currentProject: '当前项目',
        restartHint: 'MCP 配置已保存。当前 profile 在启动时加载 patch，重启 DSH 后生效。',
        errorRow: '该条目无法解析',
        readOnly: '只读',
        edit: '编辑',
        close: '关闭',
        remove: '删除',
        deleteServer: '删除服务器',
        deleteConfirm: '删除后无法恢复，确认删除这台服务器？',
        confirmDelete: '确认删除',
        name: '名称',
        nameHint: '工具前缀 mcp__<名称>__，只能字母、数字、下划线、连字符',
        command: '命令',
        args: '参数',
        argsHint: '一行一个',
        env: '环境变量',
        envHint: '每行 KEY=VALUE',
        cwd: '工作目录',
        cwdHint: '可留空，继承进程目录',
        url: '地址',
        headers: '请求头',
        headersHint: '每行 Name: value',
        toolCallTimeoutMs: '工具超时（毫秒）',
        enableOnAdd: '创建后立即启用',
        save: '保存',
        cancel: '取消',
        saving: '保存中…',
        required: '必填',
        invalidName: '名称只能包含字母、数字、下划线或连字符，1–32 个字符',
        invalidCommand: 'stdio 服务器需要启动命令',
        invalidUrl: '地址必须以 http:// 或 https:// 开头',
        configPath: '配置文件',
        patchPath: 'patch 文件',
        managedCount: '本页管理',
        missingRow: '尚未进入组合（配置已保存）',
        formError: '保存失败',
        pending: '处理中…',
        skillName: '技能名称',
        skillNameHint: 'kebab-case：小写字母、数字和连字符，例如 release-notes',
        skillNameLocked: '技能名称创建后不可修改',
        skillDescription: '描述',
        skillDescriptionHint: '一句话说明这个技能做什么',
        skillWhen: '何时使用',
        skillWhenHint: '可选，写清楚触发场景，模型更容易选对',
        skillBody: '技能正文',
        skillBodyHint: 'Markdown。留空也可以，之后随时补',
        skillBodyEmpty: '正文为空',
        skillRoot: '创建位置',
        browse: '浏览…',
        pickFolder: '选择文件夹',
        pickerGo: '打开',
        pickerChoose: '选择此文件夹',
        pickerEmpty: '这里没有子文件夹',
        pickerRoots: '快速位置',
        pickerPath: '路径',
        pickFolderMissing: '该文件夹还不存在，选中后会在保存时自动创建。',
        browseMissing: '文件夹浏览需要重启一次 DSH 才能使用（宿主新增了 /mcp-skills/browse 接口）',
        importConfig: '导入',
        exportConfig: '导出',
        importTitle: '导入 MCP 配置',
        importHint: '支持 Codex 的 config.toml、Claude/Cursor 的 mcpServers JSON，以及本插件导出的 JSON。',
        importPlaceholder: '粘贴 JSON 或 TOML…',
        importPickFile: '选择文件…',
        importRun: '开始导入',
        importAdded: '新增',
        importSkipped: '跳过',
        exportTitle: '导出 MCP 配置',
        exportHint: '复制或下载当前配置，可再导入到其它 profile。',
        exportCopy: '复制',
        exportCopied: '已复制',
        exportDownload: '下载 JSON',
        menu: '更多操作',
        renameSkill: '重命名',
        moveSkill: '移动到…',
        duplicateSkill: '复制为新技能',
        deleteSkill: '删除技能',
        moveTitle: '重命名 / 移动技能',
        duplicateTitle: '复制技能',
        deleteTitle: '删除技能',
        deleteSkillConfirm: '删除后无法恢复，确认删除这个技能？',
        skillMoved: '已更新技能位置',
        skillCopied: '已复制技能',
        skillDeleted: '已删除技能',
        locationLabel: '位置',
        externalReadOnly: '在其它配置层声明，这里只能启停',
        templates: '模板',
        formMode: '表单',
        jsonMode: 'JSON',
        jsonHint: '按 JSON 编辑这一个服务器，保存前会校验；切回表单会把 JSON 内容填进表单。',
        jsonInvalid: 'JSON 不是合法的服务器定义',
        pasteJsonPlaceholder: '{ "mcpServers": { "memory": { "command": "npx", "args": ["-y", "@modelcontextprotocol/server-memory"] } } }',
        pasteJsonInvalid: '这段内容不是可识别的服务器 JSON',
        pasteJsonMultiple: '这段内容有多个服务器，请用工具栏的「导入」',
        envRefHint: '值写成 @env:变量名 时，生成 !!js process.env.变量名，不把密钥写进文件',
        searchFocusHint: '/ 聚焦搜索',
        skillPolicy: '调用方式',
        skillModel: '允许模型调用',
        skillUser: '允许手动调用',
        skillModelHint: '模型可以自动选用这个技能',
        skillUserHint: '可以在对话里手动触发',
        enableOnAddHint: '保存后立即启用',
        enableOnEdit: '启用这台服务器',
        enableOnEditHint: '关闭只是停用，定义会保留',
        skillRootHint: '选择这个技能写到哪里',
        skillCreated: '技能已创建',
        noWritableRoot: '没有可写的技能目录，先在 dsh 配置里加一个 skillRoots',
        skillSaved: '技能已保存',
        skillDuplicate: '同名技能已存在',
        invalidSkillName: '技能名称必须是 kebab-case（小写字母、数字、连字符）',
        descriptionRequired: '描述不能为空',
        body: '正文',
        details: '详情',
        source: '来源',
        external: '外部配置',
        duplicate: '已存在',
        actionFailed: '操作失败',
        selected: '已选择',
        filterHint: '按名称、描述、路径或命令过滤',
        count: '项',
      },
      en: {
        nav: 'MCP & Skills',
        title: 'MCP & Skills',
        intro: 'Manage Skills and MCP servers in this environment.',
        viewActions: 'View options',
        importActions: 'Import and export',
        createActions: 'Create',
        refreshActions: 'Refresh data',
        search: 'Search name, description, command, or path',
        skillsTab: 'Skills',
        mcpTab: 'MCP servers',
        refresh: 'Refresh',
        widthComfortable: 'Use comfortable width',
        widthFull: 'Use full width',
        addServer: 'Add server',
        editServer: 'Edit MCP server',
        newSkill: 'New skill',
        importSkill: 'Import Skill',
        importSkillPackage: 'Import Skill package',
        skillImportTitle: 'Import Skill',
        skillPackageImportTitle: 'Import Skill package',
        skillImportHint: 'Only the selected SKILL.md is imported. Its contents are not executed and companion files are not copied. Review the source first.',
        skillImportPick: 'Choose SKILL.md',
        skillPackageImportPick: 'Choose package directory',
        skillPackageImportHint: 'Choose a Skill directory with one root-level SKILL.md. scripts, references, assets, and other companion files are preserved and listed before confirmation.',
        skillPackageImportLimit: 'Up to 256 files, 2 MiB per file, and 8 MiB total.',
        skillPackageImportFiles: 'File manifest',
        skillPackageImportSummary: 'Package digest',
        skillPackageImportFileCount: 'Files',
        skillPackageImportTotalSize: 'Total size',
        skillPackageImportBinary: 'Binary files are written byte-for-byte. Original permissions are not preserved.',
        skillPackageImportReadError: 'A file in the Skill package could not be read',
        skillImportSource: 'Source file',
        skillImportTarget: 'Destination skill root',
        skillImportHash: 'Content hash',
        skillImportPreview: 'Source preview',
        skillImportConfirm: 'Confirm import',
        skillImportNoRoot: 'No writable skill root',
        skillImportInvalidFile: 'Choose an .md file',
        skillImportReadError: 'This file could not be decoded as UTF-8',
        skillImportTooLarge: 'File exceeds the 512 KiB size limit',
        skillImportNeedPreview: 'Choose a file and preview it first',
        skillImportResourceWarning: 'Relative resources were found. Only SKILL.md is imported, so companion files will be missing.',
        skillImportCreated: 'Skill imported',
        editSkill: 'Edit skill',
        viewSkill: 'Skill details',
        createSkill: 'New skill',
        saveSkill: 'Save skill',
        loading: 'Reading…',
        retry: 'Retry',
        loadFailed: 'Read failed',
        emptySkills: 'No skills discovered. Scanned roots: ',
        emptyMcp: 'No MCP servers yet. Use "Add server" to create one.',
        emptyFiltered: 'Nothing matches',
        policyTitle: 'Invocation',
        policyEnabled: 'Enabled',
        policyManual: 'Manual only',
        policyModel: 'Model only',
        policyOff: 'Off',
        enabled: 'Enabled',
        disabled: 'Disabled',
        description: 'Description',
        whenToUse: 'When to use',
        path: 'Path',
        bodyLines: 'Body lines',
        modelInvocable: 'Model invocable',
        userInvocable: 'User invocable',
        yes: 'Yes',
        no: 'No',
        entryId: 'Entry id',
        transport: 'Transport',
        target: 'Target',
        phase: 'Connection',
        tools: 'Tools',
        timeout: 'Timeout',
        none: 'None',
        globalGroup: 'Global',
        currentProject: 'Current project',
        restartHint: 'MCP settings are saved. This profile loads patch changes at startup, so restart DSH to apply them.',
        errorRow: 'This entry cannot be parsed',
        readOnly: 'Read-only',
        edit: 'Edit',
        close: 'Close',
        remove: 'Remove',
        deleteServer: 'Remove server',
        deleteConfirm: 'This cannot be undone. Remove this server?',
        confirmDelete: 'Remove',
        name: 'Name',
        nameHint: 'Tool prefix mcp__<name>__; letters, digits, underscore, hyphen',
        command: 'Command',
        args: 'Arguments',
        argsHint: 'One per line',
        env: 'Environment',
        envHint: 'KEY=VALUE per line',
        cwd: 'Working directory',
        cwdHint: 'Optional; inherits the process directory',
        url: 'URL',
        headers: 'Headers',
        headersHint: 'Name: value per line',
        toolCallTimeoutMs: 'Tool timeout (ms)',
        enableOnAdd: 'Enable after creating',
        save: 'Save',
        cancel: 'Cancel',
        saving: 'Saving…',
        required: 'Required',
        invalidName: 'Name must be 1–32 letters, digits, underscores, or hyphens',
        invalidCommand: 'A stdio server needs a command',
        invalidUrl: 'URL must start with http:// or https://',
        configPath: 'Config file',
        patchPath: 'Patch file',
        managedCount: 'Managed here',
        missingRow: 'Not in the composition yet (saved)',
        formError: 'Save failed',
        pending: 'Working…',
        skillName: 'Skill name',
        skillNameHint: 'kebab-case: lowercase letters, digits and dashes, e.g. release-notes',
        skillNameLocked: 'The name is fixed after creation',
        skillDescription: 'Description',
        skillDescriptionHint: 'One sentence about what this skill does',
        skillWhen: 'When to use',
        skillWhenHint: 'Optional; describe the trigger so the model picks it reliably',
        skillBody: 'Skill body',
        skillBodyHint: 'Markdown. Can stay empty and be filled in later',
        skillBodyEmpty: 'Empty body',
        skillRoot: 'Create in',
        browse: 'Browse…',
        pickFolder: 'Choose folder',
        pickerGo: 'Open',
        pickerChoose: 'Use this folder',
        pickerEmpty: 'No subfolders here',
        pickerRoots: 'Quick locations',
        pickerPath: 'Path',
        pickFolderMissing: 'This folder does not exist yet; it is created when you save.',
        browseMissing: 'Folder browsing needs one DSH restart (the host now serves /mcp-skills/browse)',
        importConfig: 'Import',
        exportConfig: 'Export',
        importTitle: 'Import MCP configuration',
        importHint: 'Accepts Codex config.toml, Claude/Cursor mcpServers JSON, and this plugin\'s own JSON export.',
        importPlaceholder: 'Paste JSON or TOML…',
        importPickFile: 'Choose file…',
        importRun: 'Import',
        importAdded: 'Added',
        importSkipped: 'Skipped',
        exportTitle: 'Export MCP configuration',
        exportHint: 'Copy or download the current configuration and import it into another profile.',
        exportCopy: 'Copy',
        exportCopied: 'Copied',
        exportDownload: 'Download JSON',
        menu: 'More actions',
        renameSkill: 'Rename',
        moveSkill: 'Move to…',
        duplicateSkill: 'Duplicate as…',
        deleteSkill: 'Delete',
        moveTitle: 'Rename or move skill',
        duplicateTitle: 'Duplicate skill',
        deleteTitle: 'Delete skill',
        deleteSkillConfirm: 'This cannot be undone. Delete this skill?',
        skillMoved: 'Skill location updated',
        skillCopied: 'Skill duplicated',
        skillDeleted: 'Skill deleted',
        locationLabel: 'Location',
        externalReadOnly: 'Declared in another config layer; only the switch applies here',
        templates: 'Templates',
        formMode: 'Form',
        jsonMode: 'JSON',
        jsonHint: 'Edit this one server as JSON; it is validated on save, and switching back to Form fills the fields.',
        jsonInvalid: 'This JSON is not a valid server definition',
        pasteJson: 'Paste JSON',
        pasteJsonTitle: 'Paste server JSON',
        pasteJsonHint: 'Accepts { "mcpServers": { ... } }, one server object, or a single name → object map. For several servers use Import.',
        pasteJsonPlaceholder: '{ "mcpServers": { "memory": { "command": "npx", "args": ["-y", "@modelcontextprotocol/server-memory"] } } }',
        pasteJsonApply: 'Fill the form',
        pasteJsonInvalid: 'This is not a recognizable server JSON',
        pasteJsonMultiple: 'This contains several servers; use Import in the toolbar instead',
        pasteJsonFilled: 'Filled the form',
        envRefHint: 'A value written as @env:NAME becomes !!js process.env.NAME, so the secret is not stored in the file',
        searchFocusHint: '/ to search',
        skillPolicy: 'Invocation',
        skillModel: 'Model can invoke',
        skillUser: 'User can invoke',
        skillModelHint: 'The model may pick this skill automatically',
        skillUserHint: 'You can trigger it manually in a conversation',
        enableOnAddHint: 'Enable right after saving',
        enableOnEdit: 'Enable this server',
        enableOnEditHint: 'Turning it off only disables it; the definition stays',
        skillRootHint: 'Where this skill file is written',
        skillCreated: 'Skill created',
        noWritableRoot: 'No writable skill directory; add a skillRoots entry first',
        skillSaved: 'Skill saved',
        skillDuplicate: 'A skill with this name already exists',
        invalidSkillName: 'Skill name must be kebab-case (lowercase letters, digits, dashes)',
        descriptionRequired: 'Description is required',
        body: 'Body',
        details: 'Details',
        source: 'Source',
        external: 'Configured elsewhere',
        duplicate: 'Exists',
        actionFailed: 'Action failed',
        selected: 'Selected',
        filterHint: 'Filter by name, description, path or command',
        count: 'items',
      },
    }

    const STYLES = `
.ms-root {
  --ms-accent: var(--dsw-static-blue-500, #4f7cff);
  --ms-accent-soft: rgba(79, 124, 255, 0.14);
  --ms-text: var(--dsw-alias-label-primary, #e8eaee);
  --ms-text-2: var(--dsw-alias-label-secondary, #a9adb6);
  --ms-text-3: var(--dsw-alias-label-tertiary, #7c828c);
  --ms-panel-bg: var(--dsw-alias-bg-layer-0, #fff);
  --ms-surface: var(--dsw-alias-bg-layer-1, rgba(255,255,255,0.045));
  --ms-surface-2: var(--dsw-alias-bg-layer-2, rgba(255,255,255,0.07));
  --ms-surface-3: var(--dsw-alias-bg-layer-3, rgba(255,255,255,0.1));
  --ms-border: var(--dsw-alias-border-l2, rgba(255,255,255,0.1));
  --ms-border-strong: var(--dsw-alias-border-l3, rgba(255,255,255,0.17));
  --ms-green: var(--dsw-static-green-400, #34c759);
  --ms-amber: var(--dsw-static-amber-400, #f5a623);
  --ms-red: var(--dsw-static-red-400, #e5484d);
  --ms-mono: var(--ds-font-family-code, ui-monospace, "SF Mono", Menlo, monospace);
  --ms-radius: 14px;
  --ms-radius-sm: 9px;
  --ms-control-height: 36px;
  width: 100%;
  box-sizing: border-box;
  color: var(--ms-text);
  font-family: inherit;
  font-size: 13px;
  line-height: 1.5;
}
.ms-root.is-panel { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0;
  container: ms-board / inline-size; width: 100%; min-width: 0; max-width: none; margin: 0; padding: 26px clamp(16px, 2vw, 24px) 0; }
.ms-root.is-panel.is-width-comfortable { max-width: 1280px; margin-left: auto; margin-right: auto; }
.ms-root.is-panel.is-width-full > :is(.ms-head, .ms-controlbar, .ms-panel-scroll) { width: 100%; }
.ms-root.is-panel.is-width-full > .ms-panel-scroll { margin: 0; padding: 3px 4px 40px; }
.ms-root.is-panel > :is(.ms-head, .ms-controlbar) { flex-shrink: 0; }
.ms-panel-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto;
  overscroll-behavior-y: contain; padding: 3px 12px 40px 3px; margin: 0 -15px 0 -3px; }
.ms-root:not(.is-panel) { padding: 0; }
.ms-root *, .ms-root *::before, .ms-root *::after { box-sizing: border-box; }

/* header */
.ms-head { display: flex; flex-direction: column; gap: 5px; margin-bottom: 22px; }
.ms-title { font-size: 25px; font-weight: 620; letter-spacing: -0.025em; line-height: 1.2; }
.ms-intro { font-size: 13px; color: var(--ms-text-3); max-width: 680px; line-height: 1.45; }

/* Keep the navigation and its tools on one clear working line. */
.ms-controlbar { display: flex; flex-direction: column; align-items: stretch; gap: 12px; margin-bottom: 22px; }

/* tabs */
.ms-tabs { display: flex; align-items: center; gap: 3px; width: auto; }
.ms-tab { position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 38px; padding: 0 14px;
  border: 1px solid transparent; border-radius: 10px; background: transparent; color: var(--ms-text-3);
  font: inherit; font-size: 13px; font-weight: 520; cursor: pointer;
  transition: color 140ms ease, background 140ms ease, border-color 140ms ease; }
.ms-tab:hover { color: var(--ms-text); background: var(--ms-surface); }
.ms-tab.is-active { color: var(--ms-text); background: var(--ms-surface-2); border-color: transparent; }
.ms-tab-count { min-width: 18px; color: var(--ms-text-3); font-size: 12px; font-variant-numeric: tabular-nums; text-align: center; }
.ms-tab.is-active .ms-tab-count { color: var(--ms-text-2); }

/* toolbar */
.ms-toolbar { display: flex; align-items: center; justify-content: flex-start; gap: 10px; width: 100%; min-width: 0; flex-wrap: wrap; }
.ms-search { flex: 1 1 auto; max-width: none; min-width: 180px; display: flex; align-items: center; gap: 9px; height: var(--ms-control-height); padding: 0 13px;
  border: 1px solid var(--ms-border); border-radius: var(--ms-radius-sm); background: var(--ms-surface);
  color: var(--ms-text-3); transition: border-color 140ms ease, background 140ms ease; }
.ms-search:focus-within { border-color: var(--ms-accent); background: var(--ms-surface-2); }
.ms-search input { flex: 1 1 auto; min-width: 0; height: 100%; border: 0; outline: 0; background: transparent;
  color: var(--ms-text); font: inherit; }
.ms-search input::placeholder { color: var(--ms-text-3); }
.ms-toolbar-actions { display: flex; align-items: center; gap: 0; margin-left: 0; padding: 3px; border: 1px solid var(--ms-border); border-radius: 12px;
  background: var(--ms-surface); flex: 0 0 auto; flex-wrap: nowrap; }
.ms-toolbar-group { display: flex; align-items: center; gap: 2px; flex: 0 0 auto; }
.ms-toolbar-group + .ms-toolbar-group { margin-left: 4px; padding-left: 6px; border-left: 1px solid var(--ms-border); }

/* buttons */
.ms-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: var(--ms-control-height);
  padding: 0 12px; border-radius: 8px; border: 1px solid var(--ms-border);
  background: var(--ms-surface); color: var(--ms-text); font: inherit; font-weight: 500; cursor: pointer;
  white-space: nowrap; transition: background 140ms ease, border-color 140ms ease, transform 90ms ease; }
.ms-btn:hover:not(:disabled) { background: var(--ms-surface-2); border-color: var(--ms-border-strong); }
.ms-btn:active:not(:disabled) { transform: translateY(1px); }
.ms-btn:disabled { opacity: 0.55; cursor: default; }
.ms-btn.is-sm { height: 32px; padding: 0 11px; font-size: 12px; }
.ms-btn.is-primary { background: var(--ms-accent); border-color: transparent; color: #fff; }
.ms-btn.is-primary:hover:not(:disabled) { background: var(--ms-accent); filter: brightness(1.08); }
.ms-btn.is-ghost { background: transparent; border-color: transparent; color: var(--ms-text-2); }
.ms-btn.is-ghost:hover:not(:disabled) { background: var(--ms-surface-2); color: var(--ms-text); }
.ms-btn.is-danger { color: var(--ms-red); border-color: transparent; background: transparent; }
.ms-btn.is-danger:hover:not(:disabled) { background: rgba(229,72,77,0.12); border-color: transparent; }
.ms-btn.is-danger-solid { background: var(--ms-red); border-color: transparent; color: #fff; }
.ms-btn-icon { display: inline-flex; align-items: center; justify-content: center; }
.ms-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px;
  padding: 0; border: 1px solid transparent; border-radius: 8px; background: transparent;
  color: var(--ms-text-3); cursor: pointer; transition: background 140ms ease, color 140ms ease; }
.ms-icon-btn:hover:not(:disabled) { background: var(--ms-surface-2); color: var(--ms-text); }
.ms-icon-btn.is-primary { background: var(--ms-accent); border-color: transparent; color: #fff; }
.ms-icon-btn.is-primary:hover:not(:disabled) { background: var(--ms-accent); color: #fff; filter: brightness(1.08); }
.ms-icon-btn:disabled { opacity: 0.5; cursor: default; }
.ms-toolbar-actions .ms-btn { height: var(--ms-control-height); }
.ms-toolbar-actions .ms-icon-btn { width: var(--ms-control-height); height: var(--ms-control-height); border-radius: 8px; }

/* inputs */
.ms-input, .ms-textarea { width: 100%; border: 1px solid var(--ms-border); border-radius: var(--ms-radius-sm);
  background: var(--ms-surface); color: var(--ms-text); font: inherit; padding: 8px 11px;
  transition: border-color 140ms ease, background 140ms ease; outline: none; }
.ms-input { height: var(--ms-control-height); }
.ms-textarea { min-height: 62px; max-height: 28vh; resize: vertical; line-height: 1.55;
  field-sizing: content; }
.ms-textarea.is-code { font-family: var(--ms-mono); font-size: 12.5px; min-height: 104px; max-height: 30vh; }
.ms-textarea.is-json { min-height: 260px; max-height: 44vh; }
.ms-input:hover, .ms-textarea:hover { border-color: var(--ms-border-strong); }
.ms-input:focus, .ms-textarea:focus { border-color: var(--ms-accent); background: var(--ms-surface-2); }
.ms-input::placeholder, .ms-textarea::placeholder { color: var(--ms-text-3); }
.ms-input:disabled { opacity: 0.6; cursor: default; }
.ms-field { display: flex; flex-direction: column; gap: 6px; }
.ms-field-label { font-size: 12px; font-weight: 500; color: var(--ms-text-2); display: flex; gap: 4px; align-items: center; }
.ms-req { color: var(--ms-red); }
.ms-hint { font-size: 11.5px; color: var(--ms-text-3); line-height: 1.45; }
.ms-error-text { font-size: 12px; color: var(--ms-red); }
.ms-form-grid { display: flex; flex-direction: column; gap: 13px; }
.ms-form-row { display: flex; gap: 14px; align-items: flex-start; }
.ms-form-row > .ms-field { flex: 1 1 0; min-width: 0; }
.ms-switch-row { display: flex; align-items: center; gap: 10px; font-size: 12.5px; color: var(--ms-text-2); }
.ms-toggle-cards { display: flex; gap: 10px; }
.ms-toggle-card { flex: 1 1 0; display: flex; align-items: center; gap: 10px; min-width: 0;
  padding: 10px 12px; border: 1px solid var(--ms-border); border-radius: var(--ms-radius-sm);
  background: var(--ms-surface); }
.ms-toggle-card-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ms-toggle-card-title { font-size: 12.5px; color: var(--ms-text); }
.ms-toggle-card-hint { font-size: 11px; color: var(--ms-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ms-section { display: flex; flex-direction: column; gap: 12px; }
.ms-section + .ms-section { padding-top: 14px; border-top: 1px solid var(--ms-border); }
/* row action menu */
.ms-menu-wrap { position: relative; display: inline-flex; }
.ms-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 50; min-width: 168px; padding: 4px;
  border: 1px solid var(--ms-border-strong); border-radius: 10px; background: var(--ms-surface-3);
  box-shadow: 0 14px 34px rgba(0,0,0,0.3); display: flex; flex-direction: column; gap: 1px; }
.ms-menu-item { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 10px; border: 0;
  border-radius: 7px; background: transparent; color: var(--ms-text); font: inherit; font-size: 12.5px;
  text-align: left; cursor: pointer; white-space: nowrap; }
.ms-menu-item:hover { background: var(--ms-surface-2); }
.ms-menu-item.is-danger { color: var(--ms-red); }
.ms-menu-item.is-danger:hover { background: rgba(229,72,77,0.12); }
.ms-template-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }

/* path field + folder picker */
.ms-path-field { display: flex; align-items: center; gap: 8px; }
.ms-path-field .ms-input { flex: 1 1 auto; min-width: 0; font-family: var(--ms-mono); font-size: 12px; }
.ms-path-field .ms-btn { flex: 0 0 auto; }
.ms-picker { display: flex; flex-direction: column; gap: 12px; }
.ms-picker-row { display: flex; align-items: center; gap: 8px; }
.ms-picker-row .ms-input { flex: 1 1 auto; min-width: 0; font-family: var(--ms-mono); font-size: 12px; }
.ms-picker-roots { display: flex; flex-wrap: wrap; gap: 6px; }
.ms-picker-list { max-height: 300px; min-height: 180px; overflow-y: auto; border: 1px solid var(--ms-border);
  border-radius: 12px; background: var(--ms-surface); padding: 4px; display: flex; flex-direction: column; gap: 1px; }
.ms-picker-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border: 0;
  border-radius: 8px; background: transparent; color: var(--ms-text); font: inherit; font-size: 12.5px;
  text-align: left; cursor: pointer; }
.ms-picker-item:hover { background: var(--ms-surface-2); }
.ms-picker-item.is-hidden { color: var(--ms-text-3); }
.ms-picker-item svg { flex: 0 0 auto; color: var(--ms-text-3); }
.ms-picker-empty { padding: 24px 12px; text-align: center; color: var(--ms-text-3); font-size: 12px; }
.ms-picker-path { font-family: var(--ms-mono); font-size: 11.5px; color: var(--ms-text-3); word-break: break-all; }

/* segmented control (form / json) */
.ms-segment-row { display: flex; align-items: center; gap: 10px; }
.ms-segment { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: 10px;
  border: 1px solid var(--ms-border); background: var(--ms-surface); }
.ms-segment-item { border: 0; background: transparent; color: var(--ms-text-2); font: inherit; font-size: 12px;
  padding: 5px 16px; border-radius: 8px; cursor: pointer; transition: background 140ms ease, color 140ms ease; }
.ms-segment-item:hover { background: var(--ms-surface-2); color: var(--ms-text); }
.ms-segment-item.is-active, .ms-segment-item.is-active:hover {
  background: var(--ms-accent); color: #fff; font-weight: 550;
  box-shadow: 0 1px 3px rgba(79, 124, 255, 0.45); }
.ms-segment-item:focus-visible { outline: 2px solid var(--ms-accent); outline-offset: 1px; }

.ms-modal-sub { font-size: 11.5px; color: var(--ms-text-3); font-family: var(--ms-mono);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ms-dialog-actions { display: flex; align-items: center; gap: 8px; }
.ms-root :focus-visible { outline: 2px solid var(--ms-accent); outline-offset: 2px; border-radius: 6px; }

/* custom select */
.ms-select { position: relative; display: inline-flex; flex-direction: column; min-width: 120px; }
.ms-select.is-sm { min-width: 96px; }
.ms-select-btn { display: inline-flex; align-items: center; justify-content: space-between; gap: 8px;
  height: var(--ms-control-height); padding: 0 10px; border: 1px solid var(--ms-border); border-radius: var(--ms-radius-sm);
  background: var(--ms-surface); color: var(--ms-text); font: inherit; font-size: 12.5px; cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease; }
.ms-select.is-sm .ms-select-btn { height: 32px; font-size: 12px; }
.ms-select-btn:hover:not(:disabled) { border-color: var(--ms-border-strong); background: var(--ms-surface-2); }
.ms-select-btn:disabled { opacity: 0.55; cursor: default; }
.ms-select-caret { display: inline-flex; color: var(--ms-text-3); transition: transform 140ms ease; }
.ms-select.is-open .ms-select-caret { transform: rotate(180deg); }
.ms-pop { position: absolute; z-index: 40; top: calc(100% + 5px); left: 0; min-width: 100%; padding: 4px;
  border: 1px solid var(--ms-border-strong); border-radius: 10px; background: var(--ms-surface-3);
  box-shadow: 0 14px 34px rgba(0,0,0,0.28);
  display: flex; flex-direction: column; gap: 1px; }
.ms-option { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%;
  padding: 7px 9px; border: 0; border-radius: 7px; background: transparent; color: var(--ms-text-2);
  font: inherit; font-size: 12.5px; text-align: left; cursor: pointer; white-space: nowrap; }
.ms-option:hover { background: var(--ms-surface); color: var(--ms-text); }
.ms-option.is-selected { color: var(--ms-text); background: var(--ms-surface-2); }
.ms-option svg { color: var(--ms-accent); }

/* switch */
.ms-switch { position: relative; width: 40px; height: 24px; flex: 0 0 auto; padding: 0; border: 1px solid var(--ms-border);
  border-radius: 13px; background: var(--ms-surface-3); cursor: pointer;
  transition: background 160ms ease, border-color 160ms ease; }
.ms-switch.is-on { background: var(--ms-accent); border-color: transparent; }
.ms-switch .ms-knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%;
  background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.3); transition: transform 160ms cubic-bezier(.3,.7,.4,1); }
.ms-switch.is-on .ms-knob { transform: translateX(16px); }
.ms-switch:disabled { opacity: 0.5; cursor: default; }

/* chips, dots */
.ms-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 6px;
  background: var(--ms-surface-3); color: var(--ms-text-2); font-size: 11px; line-height: 17px; white-space: nowrap; }
.ms-chip.is-mono { font-family: var(--ms-mono); font-size: 10.5px; }
.ms-dot { width: 7px; height: 7px; flex: 0 0 auto; border-radius: 50%; background: var(--ms-text-3); }
.ms-dot.is-on { background: var(--ms-green); box-shadow: 0 0 0 3px rgba(52,199,89,0.14); }
.ms-dot.is-warn { background: var(--ms-amber); box-shadow: 0 0 0 3px rgba(245,166,35,0.14); }
.ms-dot.is-error { background: var(--ms-red); box-shadow: 0 0 0 3px rgba(229,72,77,0.14); }

/* list */
.ms-groups { display: flex; flex-direction: column; gap: 24px; }
.ms-group { display: flex; flex-direction: column; gap: 9px; }
.ms-group-head { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; padding: 0 8px 7px;
  border: 0; border-bottom: 1px solid var(--ms-border); background: none; color: var(--ms-text-3);
  font: inherit; font-size: 12px; font-weight: 550; cursor: pointer; text-align: left; }
.ms-group-head:hover { color: var(--ms-text-2); }
.ms-chevron { display: inline-flex; transition: transform 140ms ease; }
.ms-chevron.is-open { transform: rotate(90deg); }
.ms-group-label { font-weight: 600; font-size: 13px; color: var(--ms-text-2); }
.ms-group-path { flex: 0 1 520px; min-width: 0; font-family: var(--ms-mono); font-size: 11px; color: var(--ms-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ms-group-current { padding: 1px 6px; border-radius: 5px; background: var(--ms-accent-soft); color: var(--ms-accent); font-size: 10.5px; }
.ms-group-count { margin-left: auto; min-width: 24px; font-size: 11px; color: var(--ms-text-3); font-variant-numeric: tabular-nums; text-align: right; }
.ms-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 460px), 1fr)); gap: 8px; width: 100%; min-width: 0; }
.ms-card { display: flex; align-items: center; gap: 12px; min-width: 0; min-height: 76px; padding: 12px 14px;
  border: 1px solid var(--ms-border); border-radius: 12px; background: var(--ms-surface); cursor: pointer;
  transition: border-color 130ms ease, background 130ms ease; }
.ms-card:hover { border-color: var(--ms-border-strong); background: var(--ms-surface-2); }
.ms-card:active { background: var(--ms-surface-2); }
.ms-card.is-plain { cursor: default; }
.ms-row-leading { position: relative; display: inline-flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; flex: 0 0 36px; border: 1px solid var(--ms-border); border-radius: 50%;
  background: var(--ms-surface); color: var(--ms-text-3);
  transition: color 130ms ease, border-color 130ms ease, background 130ms ease; }
.ms-row-leading.has-icon { border-color: transparent; border-radius: 9px; background: transparent; }
.ms-row-leading.has-mark { border-color: transparent; background: transparent; }
.ms-card:hover .ms-row-leading:not(.has-icon):not(.has-mark) { border-color: var(--ms-border-strong); background: var(--ms-surface); color: var(--ms-text); }
.ms-card:hover .ms-row-leading.has-icon { background: transparent; }
.ms-card:hover .ms-row-leading.has-mark { background: transparent; }
.ms-row-leading > svg { display: block; }
.ms-skill-icon { display: block; width: 28px; height: 28px; object-fit: contain; }
.ms-skill-mark { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px;
  border-radius: 9px; background: color-mix(in srgb, var(--ms-mark-color) 15%, var(--ms-panel-bg));
  color: var(--ms-mark-color); font-size: 11px; font-weight: 650; letter-spacing: -0.035em; line-height: 1; }
.ms-skill-mark.tone-0 { --ms-mark-color: #3973d6; }
.ms-skill-mark.tone-1 { --ms-mark-color: #7556c9; }
.ms-skill-mark.tone-2 { --ms-mark-color: #18877d; }
.ms-skill-mark.tone-3 { --ms-mark-color: #bc6a20; }
.ms-skill-mark.tone-4 { --ms-mark-color: #bf5272; }
.ms-skill-mark.tone-5 { --ms-mark-color: #257ca6; }
.ms-skill-mark.tone-6 { --ms-mark-color: #63862a; }
.ms-skill-mark.tone-7 { --ms-mark-color: #b54c43; }
.ms-row-status { position: absolute; right: -3px; bottom: -3px; width: 9px; height: 9px; border: 2px solid var(--ms-panel-bg); }
.ms-card-skill + .ms-card-skill { margin-top: 0; }
.ms-card-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.ms-card-title-row { display: flex; align-items: center; gap: 8px; min-width: 0; line-height: 1.25; }
.ms-card-title { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ms-card-sub { max-width: 68ch; font-size: 12px; line-height: 1.4; color: var(--ms-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ms-card:hover .ms-card-sub { color: var(--ms-text-2); }
.ms-card-actions { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; }
.ms-card-skill .ms-select.is-sm .ms-select-btn { border-color: transparent; background: transparent; color: var(--ms-text-2); }
.ms-card-skill .ms-select.is-sm .ms-select-btn:hover:not(:disabled) { border-color: var(--ms-border); background: var(--ms-surface-2); color: var(--ms-text); }
.ms-card-meta { display: flex; align-items: center; gap: 6px; flex: 0 0 auto; }
.ms-card-mcp .ms-chip { padding: 2px 6px; background: var(--ms-surface); color: var(--ms-text-2); }

/* empty / skeleton */
.ms-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
  padding: 56px 20px; border: 1px dashed var(--ms-border); border-radius: var(--ms-radius);
  color: var(--ms-text-3); text-align: center; }
.ms-empty-icon { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  background: var(--ms-surface-2); color: var(--ms-text-3); }
.ms-empty-title { font-size: 13px; color: var(--ms-text-2); }
.ms-empty-hint { font-size: 12px; }
.ms-skeleton { display: flex; flex-direction: column; gap: 8px; }
.ms-skeleton-row { height: 58px; border-radius: var(--ms-radius); background: linear-gradient(90deg,
  var(--ms-surface) 25%, var(--ms-surface-2) 37%, var(--ms-surface) 63%); background-size: 400% 100%;
  animation: ms-shimmer 1.4s ease infinite; }
@keyframes ms-shimmer { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }

/* banners */
.ms-banner { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; margin-bottom: 12px;
  border-radius: 10px; border: 1px solid var(--ms-border); background: var(--ms-surface); font-size: 12.5px; }
.ms-banner.is-error { border-color: rgba(229,72,77,0.35); background: rgba(229,72,77,0.08); color: var(--ms-text); }
.ms-banner.is-warn { border-color: rgba(245,166,35,0.3); background: rgba(245,166,35,0.08); }
.ms-banner-text { flex: 1 1 auto; min-width: 0; }
.ms-banner-actions { display: flex; gap: 6px; flex: 0 0 auto; }

/* meta footer */
.ms-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin-top: 18px;
  font-size: 11.5px; color: var(--ms-text-3); }
.ms-meta code, .ms-mono { font-family: var(--ms-mono); font-size: 11.5px; }
.ms-meta code { color: var(--ms-text-2); background: transparent; padding: 1px 0; border-radius: 0; }
.ms-meta-sep { opacity: 0.5; }

/* overlay + dialog */
.ms-overlay { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center;
  padding: 20px; background: rgba(8, 10, 14, 0.5);
  animation: ms-fade 140ms ease; }
@keyframes ms-fade { from { opacity: 0; } to { opacity: 1; } }
.ms-modal { display: flex; flex-direction: column; width: min(640px, calc(100vw - 40px));
  max-height: calc(100vh - 40px); border: 1px solid var(--ms-border-strong); border-radius: 18px; overflow: hidden;
  background: var(--dsw-alias-bg-layer-2, #2c2c2e);
  box-shadow: 0 30px 80px rgba(0,0,0,0.38); animation: ms-rise 160ms cubic-bezier(.2,.7,.3,1); }
.ms-modal.is-wide { width: min(760px, calc(100vw - 40px)); }
.ms-modal-body { overscroll-behavior: contain; }
@keyframes ms-rise { from { opacity: 0; transform: translateY(10px) scale(0.99); } to { opacity: 1; transform: none; } }
.ms-modal-head { display: flex; align-items: center; gap: 10px; padding: 16px 16px 12px 20px; }
.ms-modal-title { flex: 1 1 auto; min-width: 0; font-size: 15px; font-weight: 600; overflow: hidden;
  text-overflow: ellipsis; white-space: nowrap; }
.ms-modal-tools { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; }
.ms-modal-body { flex: 0 1 auto; min-height: 0; overflow-y: auto; padding: 2px 20px 16px; display: flex;
  flex-direction: column; gap: 16px; }
.ms-modal-foot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding: 12px 18px;
  border-top: 1px solid var(--ms-border); background: var(--ms-surface); }
.ms-modal-foot .ms-spacer { flex: 1 1 auto; }

/* detail lists */
.ms-kv { display: flex; flex-direction: column; border: 1px solid var(--ms-border); border-radius: 12px; overflow: hidden; background: var(--ms-surface); }
.ms-kv-row { display: flex; gap: 14px; padding: 9px 12px; font-size: 12.5px; }
.ms-kv-row + .ms-kv-row { border-top: 1px solid var(--ms-border); }
.ms-kv-key { width: 110px; flex: 0 0 auto; color: var(--ms-text-3); }
.ms-kv-val { flex: 1 1 auto; min-width: 0; color: var(--ms-text); word-break: break-word; }
.ms-kv-val.is-mono { font-family: var(--ms-mono); font-size: 12px; }
.ms-tool-list { display: flex; flex-wrap: wrap; gap: 5px; }
.ms-body-block { border: 1px solid var(--ms-border); border-radius: 12px; background: var(--ms-surface);
  padding: 12px 14px; max-height: 260px; overflow: auto; font-family: var(--ms-mono); font-size: 12px;
  line-height: 1.65; white-space: pre-wrap; word-break: break-word; color: var(--ms-text-2); }
.ms-import-preview { max-height: 340px; }
.ms-import-mode { display: flex; align-self: flex-start; gap: 2px; padding: 2px; border: 1px solid var(--ms-border); border-radius: 10px; background: var(--ms-surface); }
.ms-import-mode > button { flex: 0 1 auto; min-width: 0; }
.ms-import-summary { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 12px 0; }
.ms-import-summary .ms-kv { min-width: 0; }
.ms-import-files { display: flex; flex-direction: column; gap: 4px; max-height: 220px; overflow: auto; padding: 8px 10px; border: 1px solid var(--ms-border); border-radius: 10px; background: var(--ms-surface-2); }
.ms-import-file { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; min-width: 0; font-size: 12px; line-height: 1.5; }
.ms-import-file-path { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ms-text-2); }
.ms-import-file-size { flex: 0 0 auto; color: var(--ms-text-3); font-variant-numeric: tabular-nums; }
.ms-import-source { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ms-import-note { margin-top: 8px; color: var(--ms-text-3); font-size: 12px; line-height: 1.5; }
.ms-import-note.is-callout { padding: 8px 10px; border: 1px solid var(--ms-border); border-radius: 10px; background: var(--ms-surface-2); }
.ms-import-mode .ms-segment-item { min-width: 0; }
@media (max-width: 560px) {
  .ms-root.is-panel { padding: 22px 16px 0; }
  .ms-title { font-size: 24px; }
  .ms-intro { font-size: 13.5px; }
  .ms-head { margin-bottom: 20px; }
  .ms-import-summary { grid-template-columns: 1fr; }
  .ms-import-mode { align-self: stretch; }
  .ms-import-mode > button { flex: 1 1 0; }
  .ms-actions-row { align-items: flex-start; flex-direction: column; }
  .ms-import-source { max-width: 100%; }
}
@container ms-board (min-width: 1120px) {
  .ms-controlbar { flex-direction: row; align-items: center; justify-content: flex-start; gap: 22px; }
  .ms-tabs { flex: 0 0 auto; }
  .ms-toolbar { width: auto; flex: 1 1 auto; justify-content: flex-start; flex-wrap: nowrap; }
  .ms-search { flex: 1 1 auto; max-width: none; }
  .ms-toolbar-actions { margin-left: 0; }
}
@container ms-board (min-width: 1320px) {
  .ms-groups { gap: 28px; }
  .ms-group { gap: 10px; }
  .ms-cards { gap: 12px; }
  .ms-card { min-height: 84px; padding: 14px; }
  .ms-card-main { align-self: center; gap: 4px; }
  .ms-card-sub { max-width: 48ch; }
  .ms-card-actions { margin-left: auto; align-self: center; }
}
@container ms-board (min-width: 681px) and (max-width: 1119px) {
  .ms-toolbar { width: 100%; flex-wrap: nowrap; }
  .ms-search { flex: 1 1 auto; width: auto; max-width: none; }
  .ms-toolbar-actions { margin-left: 0; }
}
@container ms-board (max-width: 680px) {
  .ms-controlbar { align-items: stretch; flex-direction: column; gap: 10px; }
  .ms-tabs { width: 100%; }
  .ms-tab { flex: 1 1 0; justify-content: center; }
  .ms-toolbar { justify-content: stretch; width: 100%; flex-wrap: wrap; }
  .ms-search { flex: 1 1 100%; max-width: none; }
  .ms-toolbar-actions { flex: 0 0 auto; margin-left: 0; }
  .ms-card { display: grid; grid-template-columns: 36px minmax(0, 1fr); grid-template-areas: 'leading main' '. actions';
    align-items: start; gap: 8px 10px; padding: 12px; }
  .ms-row-leading { grid-area: leading; }
  .ms-card-main { grid-area: main; }
  .ms-card-actions { grid-area: actions; margin-left: 0; justify-self: start; flex-wrap: wrap; max-width: 100%; }
  .ms-card-actions > * { min-width: 0; }
}
@container ms-board (min-width: 980px) {
  .ms-cards-skills { align-content: start; }
  .ms-card-skill { min-height: 84px; }
  .ms-card-skill .ms-card-sub { max-width: 42ch; }
}
.ms-root :is(button, input, textarea) { -webkit-tap-highlight-color: transparent; }
@media (prefers-reduced-motion: reduce) {
  .ms-root *, .ms-root *::before, .ms-root *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: 0.01ms !important; }
}
.ms-hint-empty { color: var(--ms-text-3); font-style: normal; }

/* toast */
.ms-toast { position: fixed; right: 22px; bottom: 22px; z-index: 120; max-width: 380px; padding: 10px 14px;
  border-radius: 10px; border: 1px solid var(--ms-border-strong); background: var(--ms-surface-3);
  box-shadow: 0 16px 40px rgba(0,0,0,0.3); font-size: 12.5px;
  animation: ms-toast-in 180ms cubic-bezier(.2,.7,.3,1); }
.ms-toast.is-ok { border-left: 3px solid var(--ms-green); }
.ms-toast.is-error { border-left: 3px solid var(--ms-red); }
@keyframes ms-toast-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* misc */
.ms-actions-row { display: flex; align-items: center; gap: 8px; }
.ms-divider { height: 1px; background: var(--ms-border); margin: 2px 0; }
.ms-spin { animation: ms-rotate 900ms linear infinite; display: inline-flex; }
@keyframes ms-rotate { to { transform: rotate(360deg); } }
.ms-scroll::-webkit-scrollbar { width: 8px; height: 8px; }
.ms-scroll::-webkit-scrollbar-thumb { background: var(--ms-border-strong); border-radius: 4px; }
.ms-only-desk { display: initial; }
`

    /** A bare observable snapshot source: the renderer binds it to a hook. */
    function createSource(initial) {
      let snapshot = initial
      const listeners = new Set()
      return {
        getSnapshot: () => snapshot,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set: (next) => {
          snapshot = next
          for (const listener of [...listeners]) listener()
        },
      }
    }

    /** The four skill invocation states, as the two frontmatter bits. */
    const POLICY_STATES = [
      { value: '11', labelKey: 'policyEnabled', dot: 'is-on' },
      { value: '01', labelKey: 'policyManual', dot: 'is-warn' },
      { value: '10', labelKey: 'policyModel', dot: 'is-on' },
      { value: '00', labelKey: 'policyOff', dot: 'is-off' },
    ]

    /** The two invocation bits of one skill row, as the selector value. */
    function policyValue(row) {
      return `${row.modelInvocable ? '1' : '0'}${row.userInvocable ? '1' : '0'}`
    }

    /** One skill row's state key. */
    function skillState(row) {
      if (row.error) return 'is-error'
      if (row.readOnly) return 'is-on'
      return POLICY_STATES.find(state => state.value === policyValue(row))?.dot ?? 'is-off'
    }

    /** One MCP row's state, from enablement and the Loader's fiber phase. */
    function mcpState(row) {
      if (row.enabled !== true) return 'is-off'
      if (row.missing) return 'is-warn'
      if (row.phase === 'failed') return 'is-error'
      if (row.phase === 'active') return row.tools > 0 ? 'is-on' : 'is-warn'
      return 'is-warn'
    }

    /** One-line message for one thrown value. */
    function messageOf(error) {
      return error instanceof Error ? error.message : String(error)
    }

    /** Non-empty trimmed lines, as an argv list. */
    function linesToArgs(text) {
      return String(text).split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0)
    }

    /** `KEY=VALUE` (or `Name: value`) lines, as a string map. */
    function linesToMap(text, separator) {
      const map = {}
      for (const line of String(text).split(/\r?\n/)) {
        const trimmed = line.trim()
        if (trimmed.length === 0) continue
        const at = trimmed.indexOf(separator)
        if (at <= 0) continue
        const key = trimmed.slice(0, at).trim()
        const value = trimmed.slice(at + 1).trim()
        if (key.length > 0) map[key] = value
      }
      return map
    }

    /** A string map back to editable lines. */
    function mapToLines(map, separator) {
      return Object.entries(map)
        .map(([key, value]) => `${key}${separator === ':' ? ': ' : '='}${textOf(value)}`)
        .filter(line => !line.endsWith('=') && !line.endsWith(':'))
        .join('\n')
    }

    /** One empty server form. */
    function emptyServer() {
      return {
        name: '',
        transport: 'stdio',
        enabled: true,
        command: '',
        args: '',
        env: '',
        cwd: '',
        url: '',
        headers: '',
        toolCallTimeoutMs: 60000,
      }
    }

    /** One MCP row's config, as form values. */
    function serverToValues(row) {
      return {
        name: row.serverName,
        transport: row.transport,
        enabled: row.enabled === true,
        command: textOf(row.config?.command),
        args: (row.config?.args ?? []).map(textOf).join('\n'),
        env: mapToLines(row.config?.env ?? {}, '='),
        cwd: textOf(row.config?.cwd),
        url: textOf(row.config?.url),
        headers: mapToLines(row.config?.headers ?? {}, ':'),
        toolCallTimeoutMs: row.toolCallTimeoutMs ?? 60000,
      }
    }

    // -----------------------------------------------------------------------
    // Icons (16px stroke glyphs, inherit currentColor)
    // -----------------------------------------------------------------------

    function Svg(paths, opts) {
      return function IconComponent(props) {
        const size = props?.size ?? 16
        return h('svg', {
          width: size, height: size, viewBox: opts?.viewBox ?? '0 0 24 24', fill: 'none',
          stroke: 'currentColor', strokeWidth: opts?.strokeWidth ?? 1.8,
          strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
        }, ...paths.map((d, index) => h('path', { key: index, d })))
      }
    }

    const IconSearch = Svg(['M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13', 'M16 16l4.5 4.5'])
    const IconWidthComfortable = Svg(['M3 5h18v14H3z', 'M7 8h10v8H7z'])
    const IconWidthFull = Svg(['M4 8V4h4', 'M16 4h4v4', 'M20 16v4h-4', 'M8 20H4v-4'])
    const IconPlus = Svg(['M12 5v14', 'M5 12h14'])
    const IconRefresh = Svg(['M20 12a8 8 0 1 1-2.4-5.7', 'M20 4v4h-4'])
    const IconEdit = Svg(['M4 20h4l10-10-4-4L4 16v4z', 'M13.5 6.5l4 4'])
    const IconClose = Svg(['M6 6l12 12', 'M18 6L6 18'])
    const IconChevron = Svg(['M9 6l6 6-6 6'])
    const IconChevronDown = Svg(['M6 9.5l6 6 6-6'])
    const IconCheck = Svg(['M5 12.5l4.5 4.5L19 7.5'])
    const IconTrash = Svg(['M5 7h14', 'M10 7V5h4v2', 'M7 7l1 12h8l1-12'])
    const IconServer = Svg(['M4 5h16v5H4z', 'M4 14h16v5H4z', 'M7.5 7.5h.01', 'M7.5 16.5h.01'])
    const IconSkill = Svg(['M6 4h9l3 3v13H6z', 'M9 10h6', 'M9 13.5h4', 'M17.5 16.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z'])
    const IconInfo = Svg(['M12 8h.01', 'M11 12h1v5h1'])
    const IconFolder = Svg(['M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'])
    const IconMore = Svg(['M6 12h.01', 'M12 12h.01', 'M18 12h.01'], { strokeWidth: 2.6 })
    const IconDownload = Svg(['M12 4v10', 'M8 10l4 4 4-4', 'M5 19h14'])
    const IconUpload = Svg(['M12 19V8', 'M8 12l4-4 4 4', 'M5 5h14'])
    const IconFolderUpload = Svg(['M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M12 16v-6', 'M9.5 12.5 12 10l2.5 2.5'])
    const IconSpinner = Svg(['M12 3a9 9 0 1 0 9 9'], { strokeWidth: 2 })

    /** A stable, compact mark for skills that do not ship a brand icon. */
    function skillMark(name) {
      const value = String(name ?? '')
      const words = value.split(/[-_.\s]+/).filter(Boolean)
      const label = words.length > 1
        ? words.slice(0, 2).map(word => word[0]).join('')
        : (words[0] ?? '?').slice(0, 2)
      let hash = 2166136261
      for (const character of value) hash = Math.imul(hash ^ character.codePointAt(0), 16777619)
      return { label: label.toUpperCase(), tone: (hash >>> 0) % 8 }
    }

    // -----------------------------------------------------------------------
    // Primitives
    // -----------------------------------------------------------------------

    function Button(props) {
      const variant = props.variant ?? 'secondary'
      const size = props.size ?? 'md'
      const className = ['ms-btn', `is-${variant}`, size === 'sm' ? 'is-sm' : '', props.className ?? '']
        .filter(Boolean).join(' ')
      return h('button', {
        type: 'button',
        className,
        disabled: props.disabled === true,
        title: props.title,
        'aria-label': props['aria-label'],
        onClick: props.onClick,
      }, props.icon === undefined ? null : h('span', { className: 'ms-btn-icon' }, props.icon),
        props.children === undefined || props.children === null ? null : h('span', null, props.children))
    }

    function IconButton(props) {
      return h('button', {
        type: 'button',
        className: 'ms-icon-btn' + (props.className ? ` ${props.className}` : ''),
        title: props.title,
        'aria-label': props['aria-label'] ?? props.title,
        disabled: props.disabled === true,
        onClick: props.onClick,
      }, props.children)
    }

    function Field(props) {
      return h('div', { className: 'ms-field' + (props.wide ? ' is-wide' : '') },
        h('div', { className: 'ms-field-label' }, props.label,
          props.required === true ? h('span', { className: 'ms-req' }, '*') : null),
        props.children,
        props.hint === undefined ? null : h('div', { className: 'ms-hint' }, props.hint),
        props.error === undefined || props.error === null ? null : h('div', { className: 'ms-error-text' }, props.error))
    }

    function Toggle(props) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': props.checked === true,
        'aria-label': props.label,
        disabled: props.disabled === true,
        className: 'ms-switch' + (props.checked === true ? ' is-on' : ''),
        onClick: () => { if (props.disabled !== true) props.onChange(props.checked !== true) },
      }, h('span', { className: 'ms-knob' }))
    }

    function Select(props) {
      const [open, setOpen] = React.useState(false)
      const ref = React.useRef(null)
      const options = props.options ?? []
      const current = options.find(option => option.value === props.value)
      const disabled = props.disabled === true
      React.useEffect(() => {
        if (!open) return undefined
        const onDown = (event) => { if (ref.current !== null && !ref.current.contains(event.target)) setOpen(false) }
        const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
        document.addEventListener('mousedown', onDown)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('mousedown', onDown)
          document.removeEventListener('keydown', onKey)
        }
      }, [open])
      return h('div', {
        className: ['ms-select', open ? 'is-open' : '', disabled ? 'is-disabled' : '', props.size === 'sm' ? 'is-sm' : ''].filter(Boolean).join(' '),
        ref,
      },
      h('button', {
        type: 'button',
        className: 'ms-select-btn',
        disabled,
        'aria-haspopup': 'listbox',
        'aria-expanded': open,
        'aria-label': props['aria-label'],
        onClick: () => { if (!disabled) setOpen(value => !value) },
      }, h('span', { className: 'ms-select-value' }, current === undefined ? (props.placeholder ?? '') : current.label),
        h('span', { className: 'ms-select-caret' }, h(IconChevronDown, { size: 13 }))),
      open ? h('div', { className: 'ms-pop ms-scroll', role: 'listbox' },
        options.map(option => h('button', {
          key: option.value,
          type: 'button',
          role: 'option',
          'aria-selected': option.value === props.value,
          className: 'ms-option' + (option.value === props.value ? ' is-selected' : ''),
          onClick: () => {
            setOpen(false)
            if (option.value !== props.value) props.onChange(option.value)
          },
        }, h('span', null, option.label),
          option.value === props.value ? h(IconCheck, { size: 13 }) : null))) : null)
    }

    function Modal(props) {
      React.useEffect(() => {
        const onKey = (event) => { if (event.key === 'Escape') props.onClose() }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
      }, [props.onClose])
      React.useEffect(() => {
        const previous = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => { document.body.style.overflow = previous }
      }, [])
      return h('div', {
        className: 'ms-overlay',
        onMouseDown: (event) => { if (event.target === event.currentTarget) props.onClose() },
      }, h('div', {
        className: 'ms-modal' + (props.wide ? ' is-wide' : ''),
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': props.title,
      },
      h('div', { className: 'ms-modal-head' },
        h('div', { className: 'ms-modal-title' }, props.title),
        h('div', { className: 'ms-modal-tools' },
          props.tools ?? null,
          h(IconButton, { title: props.closeLabel ?? 'Close', onClick: props.onClose }, h(IconClose)))),
      h('div', { className: 'ms-modal-body ms-scroll' }, props.children),
      props.footer === undefined || props.footer === null ? null
        : h('div', { className: 'ms-modal-foot' }, props.footer)))
    }

    function Toast(props) {
      React.useEffect(() => {
        const timer = setTimeout(() => props.onDone(), 2600)
        return () => clearTimeout(timer)
      }, [props.id])
      return h('div', { className: 'ms-toast is-' + props.kind, role: 'status' }, props.text)
    }

    function EmptyState(props) {
      return h('div', { className: 'ms-empty' },
        h('div', { className: 'ms-empty-icon' }, props.icon),
        h('div', { className: 'ms-empty-title' }, props.title),
        props.hint === undefined ? null : h('div', { className: 'ms-empty-hint' }, props.hint))
    }

    function Skeleton() {
      return h('div', { className: 'ms-skeleton' },
        h('div', { className: 'ms-skeleton-row' }),
        h('div', { className: 'ms-skeleton-row' }),
        h('div', { className: 'ms-skeleton-row' }))
    }

    function Banner(props) {
      return h('div', { className: 'ms-banner is-' + props.kind },
        h('div', { className: 'ms-banner-text' }, props.text),
        props.actions === undefined ? null : h('div', { className: 'ms-banner-actions' }, props.actions))
    }

    function KeyValue(props) {
      return h('div', { className: 'ms-kv-row' },
        h('div', { className: 'ms-kv-key' }, props.label),
        h('div', { className: 'ms-kv-val' + (props.mono ? ' is-mono' : '') }, props.children))
    }

    /** The writable root that contains one skill path, if any. */
    function writableRootOf(roots, path) {
      let best = null
      const text = String(path ?? '').replace(/\\/g, '/')
      for (const root of roots ?? []) {
        const rootPath = String(root.path ?? '').replace(/\\/g, '/')
        if (rootPath.length === 0) continue
        const windowsStyle = /^[A-Za-z]:\//.test(text) || /^[A-Za-z]:\//.test(rootPath) || String(path ?? '').includes('\\') || String(root.path ?? '').includes('\\')
        const comparableText = windowsStyle ? text.toLowerCase() : text
        const comparableRoot = windowsStyle ? rootPath.toLowerCase() : rootPath
        const boundary = rootPath.endsWith('/') ? '' : '/'
        if (comparableText === comparableRoot || comparableText.startsWith(comparableRoot + boundary)) {
          if (best === null || rootPath.length > best.length) best = rootPath
        }
      }
      if (best === null) return null
      return (roots ?? []).find(root => String(root.path ?? '').replace(/\\/g, '/') === best)?.path ?? best
    }

    /** Parent directory of one POSIX or Windows path (browser side only). */
    function dirnameOf(path) {
      const original = String(path ?? '')
      const separator = original.includes('\\') ? '\\' : '/'
      const text = original.replace(/\\/g, '/').replace(/\/+$/, '')
      const at = text.lastIndexOf('/')
      if (at < 0) return text
      if (at === 0) return separator
      const parent = at === 2 && /^[A-Za-z]:/.test(text) ? text.slice(0, 3) : text.slice(0, at)
      return parent.replace(/\//g, separator)
    }

    /** Common MCP servers offered as one-click templates in the add form. */
    const SERVER_TEMPLATES = [
      { id: 'filesystem', values: { name: 'filesystem', transport: 'stdio', command: 'npx', args: '-y\n@modelcontextprotocol/server-filesystem\n/tmp' } },
      { id: 'github', values: { name: 'github', transport: 'stdio', command: 'npx', args: '-y\n@modelcontextprotocol/server-github', env: 'GITHUB_TOKEN=@env:GITHUB_TOKEN' } },
      { id: 'fetch', values: { name: 'fetch', transport: 'stdio', command: 'uvx', args: 'mcp-server-fetch' } },
      { id: 'git', values: { name: 'git', transport: 'stdio', command: 'uvx', args: 'mcp-server-git' } },
      { id: 'sqlite', values: { name: 'sqlite', transport: 'stdio', command: 'uvx', args: 'mcp-server-sqlite\n--db-path\n/path/to/db.sqlite' } },
      { id: 'brave', values: { name: 'brave-search', transport: 'stdio', command: 'npx', args: '-y\n@modelcontextprotocol/server-brave-search', env: 'BRAVE_API_KEY=@env:BRAVE_API_KEY' } },
    ]

    /** Map-like values may arrive as strings, numbers or unevaluated expressions. */
    function textOf(value) {
      if (typeof value === 'string') return value
      if (typeof value === 'number' || typeof value === 'boolean') return String(value)
      if (value !== null && typeof value === 'object' && typeof value.__jsExpr === 'string') return `!js ${value.__jsExpr}`
      if (value !== null && typeof value === 'object') {
        try { return JSON.stringify(value) } catch { return '' }
      }
      return ''
    }

    /** One JSON server object as form values. */
    function valuesFromServerJson(name, raw) {
      const url = textOf(raw?.url)
      const declaredTransport = raw?.transport === 'streamable-http' || raw?.transport === 'stdio' ? raw.transport : null
      const transport = declaredTransport ?? (url.length > 0 ? 'streamable-http' : 'stdio')
      const args = Array.isArray(raw?.args) ? raw.args.map(textOf).filter(part => part.length > 0) : []
      const env = raw?.env !== null && typeof raw?.env === 'object' ? raw.env : {}
      const headers = raw?.headers !== null && typeof raw?.headers === 'object' ? raw.headers : {}
      const timeout = typeof raw?.toolCallTimeoutMs === 'number'
        ? raw.toolCallTimeoutMs
        : typeof raw?.tool_timeout_sec === 'number' ? Math.round(raw.tool_timeout_sec * 1000) : 60000
      return {
        name,
        transport,
        enabled: raw?.enabled !== false && raw?.disabled !== true,
        command: textOf(raw?.command),
        args: args.join('\n'),
        env: Object.entries(env).map(([key, value]) => `${key}=${textOf(value)}`).join('\n'),
        cwd: textOf(raw?.cwd),
        url,
        headers: Object.entries(headers).map(([key, value]) => `${key}: ${textOf(value)}`).join('\n'),
        toolCallTimeoutMs: timeout,
      }
    }

    /** The editable JSON form of one server. */
    function serverJsonText(values) {
      const stdio = values.transport === 'stdio'
      const server = {
        name: values.name,
        transport: values.transport,
        enabled: values.enabled === true,
        ...(stdio
          ? {
            command: values.command,
            args: linesToArgs(values.args),
            env: linesToMap(values.env, '='),
            ...(values.cwd.trim().length === 0 ? {} : { cwd: values.cwd }),
          }
          : { url: values.url, headers: linesToMap(values.headers, ':') }),
        toolCallTimeoutMs: Number(values.toolCallTimeoutMs) || 60000,
      }
      return JSON.stringify(server, null, 2)
    }

    /** Parse pasted server JSON into one form value set, or report why not. */
    function parsePastedServer(text) {
      let parsed
      try {
        parsed = JSON.parse(String(text ?? '').replace(/^\uFEFF/, ''))
      } catch {
        return { error: 'invalid' }
      }
      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'invalid' }
      const isServer = (value) => value !== null && typeof value === 'object'
        && (typeof value.command === 'string' || typeof value.url === 'string')
      if (typeof parsed.name === 'string' && isServer(parsed)) return { values: valuesFromServerJson(parsed.name, parsed) }
      const inner = parsed.mcpServers ?? parsed.servers
      const map = inner !== null && typeof inner === 'object' && !Array.isArray(inner) ? inner : parsed
      const entries = Object.entries(map).filter(([, value]) => isServer(value))
      if (entries.length === 0) return { error: 'invalid' }
      if (entries.length > 1) return { error: 'multiple' }
      return { values: valuesFromServerJson(entries[0][0], entries[0][1]) }
    }

    /** A popover menu anchored to an icon button. */
    function RowMenu(props) {
      const [open, setOpen] = React.useState(false)
      const ref = React.useRef(null)
      React.useEffect(() => {
        if (!open) return undefined
        const onDown = (event) => { if (ref.current !== null && !ref.current.contains(event.target)) setOpen(false) }
        const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
        document.addEventListener('mousedown', onDown)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('mousedown', onDown)
          document.removeEventListener('keydown', onKey)
        }
      }, [open])
      return h('div', { className: 'ms-menu-wrap', ref },
        h(IconButton, {
          title: props.t('menu'),
          onClick: (event) => { event.stopPropagation(); setOpen(value => !value) },
        }, h(IconMore, { size: 15 })),
        open ? h('div', { className: 'ms-menu', onClick: (event) => event.stopPropagation() },
          (props.items ?? []).map(item => h('button', {
            key: item.key,
            type: 'button',
            className: 'ms-menu-item' + (item.danger === true ? ' is-danger' : ''),
            onClick: () => { setOpen(false); item.onClick() },
          }, item.label))) : null)
    }

    /** A text path with a browse button that opens the folder picker. */
    function PathField(props) {
      return h(Field, {
        label: props.label,
        required: props.required,
        hint: props.hint,
      }, h('div', { className: 'ms-path-field' },
        h('input', {
          className: 'ms-input',
          value: props.value,
          placeholder: props.placeholder,
          spellCheck: false,
          onChange: (event) => props.onChange(event.target.value),
        }),
        h(Button, { variant: 'secondary', onClick: props.onBrowse }, props.t('browse'))))
    }

    /** Server-backed folder picker, shared by every path field. */
    function DirectoryPickerDialog(props) {
      const { t } = props
      const [listing, setListing] = React.useState(null)
      const [manual, setManual] = React.useState(props.startPath ?? '')
      const [error, setError] = React.useState(null)
      const [loading, setLoading] = React.useState(true)

      const load = React.useCallback(async (path) => {
        setLoading(true)
        setError(null)
        try {
          const query = path === undefined || path === null || String(path).trim().length === 0 ? '' : `?path=${encodeURIComponent(String(path).trim())}`
          const response = await fetch(`${BROWSE_URL}${query}`, { credentials: 'same-origin', headers: { accept: 'application/json' } })
          const payload = await response.json().catch(() => ({}))
          if (response.status === 404) throw new Error(t('browseMissing'))
          if (!response.ok) throw new Error(payload.message ?? `HTTP ${response.status}`)
          setListing(payload)
          setManual(payload.path ?? '')
          if (typeof payload.error === 'string' && payload.error.length > 0) setError(payload.error)
        } catch (failure) {
          setError(messageOf(failure))
        } finally {
          setLoading(false)
        }
      }, [])

      React.useEffect(() => { void load(props.startPath) }, [])

      const current = listing?.path ?? ''
      const entries = Array.isArray(listing?.entries) ? listing.entries : []
      const roots = Array.isArray(listing?.roots) ? listing.roots : []

      return h(Modal, {
        title: t('pickFolder'),
        onClose: props.onCancel,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('span', { key: 'path', className: 'ms-picker-path' }, current || t('pickerPath')),
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', onClick: props.onCancel }, t('cancel')),
          h(Button, {
            key: 'choose',
            variant: 'primary',
            disabled: loading || current.length === 0 || error !== null,
            onClick: () => props.onPick(current),
          }, t('pickerChoose')),
        ],
      },
      h('div', { className: 'ms-picker' },
        h('div', { className: 'ms-picker-row' },
          h('input', {
            className: 'ms-input',
            value: manual,
            spellCheck: false,
            placeholder: t('pickerPath'),
            onChange: (event) => setManual(event.target.value),
            onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); void load(manual) } },
          }),
          h(Button, { variant: 'secondary', disabled: loading, onClick: () => { void load(manual) } }, t('pickerGo'))),
        roots.length === 0 ? null : h('div', { className: 'ms-picker-roots' },
          h('span', { className: 'ms-hint' }, t('pickerRoots')),
          ...roots.map(root => h(Button, {
            key: root.path,
            size: 'sm',
            variant: 'secondary',
            title: root.path,
            onClick: () => { void load(root.path) },
          }, root.label))),
        error === null ? null : h(Banner, { kind: 'error', text: error }),
        listing !== null && listing.missing === true && error === null ? h(Banner, { kind: 'warn', text: t('pickFolderMissing') }) : null,
        h('div', { className: 'ms-picker-list ms-scroll' },
          listing === null || listing.parent === null || listing.parent === undefined ? null : h('button', {
            type: 'button',
            className: 'ms-picker-item is-hidden',
            onClick: () => { void load(listing.parent) },
          }, h(IconChevron, { size: 14 }), '..'),
          entries.length === 0 && loading !== true
            ? h('div', { className: 'ms-picker-empty' }, t('pickerEmpty'))
            : entries.map(entry => h('button', {
              key: entry.path,
              type: 'button',
              className: 'ms-picker-item' + (entry.hidden === true ? ' is-hidden' : ''),
              title: entry.path,
              onClick: () => { void load(entry.path) },
            }, h(IconFolder, { size: 15 }), entry.name)))))
    }

    /** Rename/move and duplicate share one form. */
    function SkillMoveDialog(props) {
      const { mode, row, t } = props
      const [name, setName] = React.useState(props.initialName ?? row.name)
      const [location, setLocation] = React.useState(props.initialLocation ?? dirnameOf(row.path))
      const [picker, setPicker] = React.useState(null)
      const [error, setError] = React.useState(null)
      const [busy, setBusy] = React.useState(false)

      const submit = async () => {
        if (busy) return
        const clean = name.trim()
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(clean)) {
          setError(t('invalidSkillName'))
          return
        }
        if (location.trim().length === 0) {
          setError(t('noWritableRoot'))
          return
        }
        setBusy(true)
        const failure = await props.onSubmit({ name: clean, rootPath: location.trim() })
        setBusy(false)
        if (failure !== null && failure !== undefined) setError(failure)
      }

      const modal = h(Modal, {
        title: mode === 'rename' ? t('moveTitle') : t('duplicateTitle'),
        onClose: props.onCancel,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('span', { key: 'hint', className: 'ms-hint' }, '⌘/Ctrl + Enter'),
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.onCancel }, t('cancel')),
          h(Button, { key: 'save', variant: 'primary', disabled: busy, onClick: submit }, busy ? t('saving') : t('save')),
        ],
      },
      h('div', { className: 'ms-form-grid', onKeyDown: (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); void submit() }
      } },
      h('div', { className: 'ms-modal-sub' }, row.path),
      h(Field, { label: t('skillName'), required: true, hint: t('skillNameHint') },
        h('input', { className: 'ms-input', value: name, spellCheck: false, autoFocus: true, onChange: (event) => setName(event.target.value) })),
      h(PathField, {
        label: t('locationLabel'),
        required: true,
        hint: t('skillRootHint'),
        value: location,
        onChange: setLocation,
        onBrowse: () => setPicker({ startPath: location }),
        t,
      }),
      error === null ? null : h('div', { className: 'ms-error-text' }, error)))

      return h(React.Fragment, null, modal, picker === null ? null : h(DirectoryPickerDialog, {
        t,
        startPath: picker.startPath,
        onCancel: () => setPicker(null),
        onPick: (path) => { setLocation(path); setPicker(null) },
      }))
    }

    /** Confirmation for deleting one skill file. */
    function SkillDeleteDialog(props) {
      const { row, t } = props
      const [busy, setBusy] = React.useState(false)
      const submit = async () => {
        if (busy) return
        setBusy(true)
        await props.onConfirm()
        setBusy(false)
      }
      return h(Modal, {
        title: t('deleteTitle'),
        onClose: props.onCancel,
        closeLabel: t('close'),
        footer: [
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.onCancel }, t('cancel')),
          h(Button, { key: 'delete', variant: 'danger-solid', disabled: busy, onClick: submit }, busy ? t('saving') : t('deleteSkill')),
        ],
      },
      h('div', { className: 'ms-modal-sub' }, row.path),
      h('div', null, t('deleteSkillConfirm')))
    }

    /** Paste-or-pick a configuration file to import MCP servers. */
    function ImportDialog(props) {
      const { t } = props
      const [text, setText] = React.useState('')
      const [error, setError] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const fileRef = React.useRef(null)

      const submit = async () => {
        if (busy) return
        if (text.trim().length === 0) {
          setError(t('required'))
          return
        }
        setBusy(true)
        const failure = await props.onSubmit(text)
        setBusy(false)
        if (failure !== null && failure !== undefined) setError(failure)
      }

      return h(Modal, {
        title: t('importTitle'),
        onClose: props.onCancel,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.onCancel }, t('cancel')),
          h(Button, { key: 'run', variant: 'primary', disabled: busy, onClick: submit }, busy ? t('saving') : t('importRun')),
        ],
      },
      h('input', {
        type: 'file',
        ref: fileRef,
        style: { display: 'none' },
        accept: '.json,.toml,application/json,text/plain',
        onChange: async (event) => {
          const file = event.target.files?.[0]
          if (file === undefined) return
          setText(await file.text())
        },
      }),
      h('div', { className: 'ms-hint' }, t('importHint')),
      h('textarea', {
        className: 'ms-textarea is-code',
        rows: 10,
        value: text,
        spellCheck: false,
        placeholder: t('importPlaceholder'),
        onChange: (event) => setText(event.target.value),
      }),
      h('div', { className: 'ms-actions-row' },
        h(Button, { variant: 'secondary', onClick: () => { fileRef.current?.click() } }, t('importPickFile'))),
      error === null ? null : h('div', { className: 'ms-error-text' }, error))
    }

    /** Read-only JSON snapshot with copy and download. */
    function ExportDialog(props) {
      const { payload, t } = props
      const text = React.useMemo(() => JSON.stringify(payload, null, 2), [payload])
      const [copied, setCopied] = React.useState(false)

      const copy = async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        } catch {
          setCopied(false)
        }
      }

      const download = () => {
        const blob = new Blob([text], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const anchor = document.createElement('a')
        anchor.href = url
        anchor.download = 'dsh-mcp-servers.json'
        anchor.click()
        URL.revokeObjectURL(url)
      }

      return h(Modal, {
        title: t('exportTitle'),
        onClose: props.onClose,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'download', variant: 'secondary', icon: h(IconDownload), onClick: download }, t('exportDownload')),
          h(Button, { key: 'copy', variant: 'primary', onClick: copy }, copied ? t('exportCopied') : t('exportCopy')),
        ],
      },
      h('div', { className: 'ms-hint' }, t('exportHint')),
      h('textarea', {
        className: 'ms-textarea is-code',
        rows: 14,
        value: text,
        readOnly: true,
        spellCheck: false,
      }))
    }

    // -----------------------------------------------------------------------
    // Skill dialogs
    // -----------------------------------------------------------------------

    function SkillViewDialog(props) {
      const { row, doc, loading, t } = props
      const policy = row.readOnly ? null : POLICY_STATES.find(state => state.value === policyValue(row))
      return h(Modal, {
        title: t('viewSkill'),
        onClose: props.onClose,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'close', variant: 'ghost', onClick: props.onClose }, t('close')),
          row.readOnly ? null : h(Button, { key: 'edit', variant: 'primary', icon: h(IconEdit), onClick: () => props.onEdit(doc ?? row) }, t('edit')),
        ].filter(Boolean),
      },
      h('div', { className: 'ms-card-title-row' },
        h('span', { className: 'ms-card-title' }, row.name),
        row.readOnly ? h('span', { className: 'ms-chip' }, t('readOnly')) : null,
        policy === undefined || policy === null ? null : h('span', { className: 'ms-chip' }, t(policy.labelKey))),
      h('div', { className: 'ms-kv' },
        h(KeyValue, { label: t('path'), mono: true }, row.path),
        h(KeyValue, { label: t('description') }, row.description || h('span', { className: 'ms-hint-empty' }, t('none'))),
        h(KeyValue, { label: t('whenToUse') }, row.whenToUse || h('span', { className: 'ms-hint-empty' }, t('none'))),
        h(KeyValue, { label: t('bodyLines') }, String(row.bodyLines))),
      h('div', { className: 'ms-field-label' }, t('body')),
      loading
        ? h('div', { className: 'ms-body-block' }, h('span', { className: 'ms-spin' }, h(IconSpinner)))
        : h('div', { className: 'ms-body-block' }, doc === null || doc === undefined || String(doc.body ?? '').trim().length === 0
          ? h('span', { className: 'ms-hint-empty' }, t('skillBodyEmpty'))
          : doc.body))
    }

    /** Import one local SKILL.md or a complete Skill package directory. */
    function SkillImportDialog(props) {
      const { t } = props
      const writableRoots = (props.roots ?? []).filter(root => root.writable !== false && typeof root.key === 'string')
      const [mode, setMode] = React.useState(props.mode === 'package' ? 'package' : 'file')
      const [sourceName, setSourceName] = React.useState('')
      const [content, setContent] = React.useState('')
      const [packageFiles, setPackageFiles] = React.useState([])
      const [preview, setPreview] = React.useState(null)
      const [rootKey, setRootKey] = React.useState(writableRoots[0]?.key ?? '')
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const fileRef = React.useRef(null)
      const packageRef = React.useRef(null)
      const selectedRoot = writableRoots.find(root => root.key === rootKey)

      React.useEffect(() => {
        if (writableRoots.length > 0 && !writableRoots.some(root => root.key === rootKey)) setRootKey(writableRoots[0].key)
      }, [writableRoots, rootKey])

      const resetPreview = (nextMode) => {
        setMode(nextMode)
        setSourceName('')
        setContent('')
        setPackageFiles([])
        setPreview(null)
        setError(null)
      }

      const arrayBufferToBase64 = (buffer) => {
        const bytes = new Uint8Array(buffer)
        let binary = ''
        const chunkSize = 0x8000
        for (let index = 0; index < bytes.length; index += chunkSize) {
          binary += String.fromCharCode(...bytes.subarray(index, Math.min(index + chunkSize, bytes.length)))
        }
        return btoa(binary)
      }

      const decodeBuffer = (buffer) => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buffer)

      const chooseFile = async (event) => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (file === undefined) return
        resetPreview('file')
        setSourceName(file.name)
        if (!file.name.toLowerCase().endsWith('.md')) {
          setError(t('skillImportInvalidFile'))
          return
        }
        if (file.size > 512 * 1024) {
          setError(t('skillImportTooLarge'))
          return
        }
        let text
        try {
          text = decodeBuffer(await file.arrayBuffer())
        } catch {
          setError(t('skillImportReadError'))
          return
        }
        setContent(text)
        setBusy(true)
        try {
          const result = await props.onPreview(text)
          if (!result.ok || result.preview === null || typeof result.preview?.contentHash !== 'string') {
            setError(result.error ?? t('formError'))
            return
          }
          setPreview(result.preview)
        } catch {
          setError(t('formError'))
        } finally {
          setBusy(false)
        }
      }

      const choosePackage = async (event) => {
        const selected = Array.from(event.target.files ?? [])
        event.target.value = ''
        if (selected.length === 0) return
        resetPreview('package')
        setSourceName(selected[0].webkitRelativePath?.split('/')[0] ?? selected[0].name)
        if (selected.length > 256 || selected.reduce((sum, file) => sum + file.size, 0) > 8 * 1024 * 1024 || selected.some(file => file.size > 2 * 1024 * 1024)) {
          setError(t('skillPackageImportLimit'))
          return
        }
        setBusy(true)
        try {
          const entries = []
          let manifestText = ''
          for (const file of selected) {
            const buffer = await file.arrayBuffer()
            const path = file.webkitRelativePath || file.name
            entries.push({ path, data: arrayBufferToBase64(buffer) })
            if (path.endsWith('/SKILL.md') || path === 'SKILL.md') manifestText = decodeBuffer(buffer)
          }
          setPackageFiles(entries)
          setContent(manifestText)
          const result = await props.onPackagePreview(entries)
          if (!result.ok || result.preview === null || typeof result.preview?.contentHash !== 'string') {
            setError(result.error ?? t('formError'))
            return
          }
          setPreview(result.preview)
        } catch {
          setError(t('skillPackageImportReadError'))
        } finally {
          setBusy(false)
        }
      }

      const submit = async () => {
        if (busy) return
        if (preview === null || selectedRoot === undefined) {
          setError(t('skillImportNeedPreview'))
          return
        }
        setBusy(true)
        try {
          const failure = mode === 'package'
            ? await props.onSubmitPackage({ files: packageFiles, rootKey, packageHash: preview.contentHash })
            : await props.onSubmit({ content, rootKey, contentHash: preview.contentHash })
          if (failure !== null && failure !== undefined) setError(failure)
        } catch {
          setError(t('formError'))
        } finally {
          setBusy(false)
        }
      }

      const rootValue = String(selectedRoot?.path ?? '')
      const separator = rootValue.includes('\\') ? '\\' : '/'
      const isDriveRoot = /^[A-Za-z]:[\\/]+$/.test(rootValue)
      const isPosixRoot = /^\/+$/ .test(rootValue)
      const rootPath = isDriveRoot || isPosixRoot ? rootValue : rootValue.replace(/[\\/]+$/, '')
      const rootPrefix = /[\\/]$/.test(rootPath) ? rootPath : `${rootPath}${separator}`
      const targetPath = preview === null || selectedRoot === undefined
        ? ''
        : `${rootPrefix}${preview.name}${separator}SKILL.md`
      const formatBytes = (value) => {
        if (!Number.isFinite(value)) return '—'
        if (value < 1024) return `${value} B`
        if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KiB`
        return `${(value / (1024 * 1024)).toFixed(1)} MiB`
      }
      const packageMode = mode === 'package'
      const title = packageMode ? t('skillPackageImportTitle') : t('skillImportTitle')

      return h(Modal, {
        title,
        onClose: props.onCancel,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.onCancel }, t('cancel')),
          h(Button, { key: 'import', variant: 'primary', disabled: busy || preview === null || selectedRoot === undefined, onClick: submit }, busy ? t('saving') : t('skillImportConfirm')),
        ],
      },
      h('div', { className: 'ms-import-mode ms-segment', role: 'tablist', 'aria-label': t('skillImportTitle') },
        h('button', {
          type: 'button',
          role: 'tab',
          'aria-selected': !packageMode,
          className: 'ms-segment-item' + (packageMode ? '' : ' is-active'),
          onClick: () => resetPreview('file'),
          disabled: busy,
        }, t('importSkill')),
        h('button', {
          type: 'button',
          role: 'tab',
          'aria-selected': packageMode,
          className: 'ms-segment-item' + (packageMode ? ' is-active' : ''),
          onClick: () => resetPreview('package'),
          disabled: busy,
        }, t('importSkillPackage'))),
      h('input', {
        type: 'file',
        ref: fileRef,
        style: { display: 'none' },
        accept: '.md,text/markdown,text/plain',
        onChange: chooseFile,
      }),
      h('input', {
        type: 'file',
        ref: packageRef,
        style: { display: 'none' },
        multiple: true,
        directory: '',
        webkitdirectory: '',
        onChange: choosePackage,
      }),
      h('div', { className: 'ms-hint' }, packageMode ? t('skillPackageImportHint') : t('skillImportHint')),
      h('div', { className: 'ms-import-note' }, packageMode ? t('skillPackageImportLimit') : t('skillImportHint')),
      h('div', { className: 'ms-actions-row' },
        h(Button, { variant: 'secondary', disabled: busy, onClick: () => { (packageMode ? packageRef.current : fileRef.current)?.click() } }, packageMode ? t('skillPackageImportPick') : t('skillImportPick')),
        sourceName.length === 0 ? null : h('span', { className: 'ms-hint ms-import-source', title: sourceName }, `${t('skillImportSource')} · ${sourceName}`)),
      h(Field, { label: t('skillImportTarget'), required: true },
        h(Select, {
          value: rootKey,
          disabled: busy || writableRoots.length === 0,
          options: writableRoots.map(root => ({ value: root.key, label: `${root.label} · ${root.path}` })),
          onChange: setRootKey,
          'aria-label': t('skillImportTarget'),
        })),
      preview === null ? null : h(React.Fragment, null,
        h('div', { className: 'ms-kv' },
          h(KeyValue, { label: t('skillName') }, preview.name),
          h(KeyValue, { label: t('skillDescription') }, preview.description),
          h(KeyValue, { label: t('path'), mono: true }, targetPath),
          h(KeyValue, { label: `SHA-256 · ${packageMode ? t('skillPackageImportSummary') : t('skillImportHash')}`, mono: true }, preview.contentHash)),
        packageMode
          ? h(React.Fragment, null,
            h('div', { className: 'ms-import-summary' },
              h(KeyValue, { label: t('skillPackageImportFileCount') }, String(preview.fileCount)),
              h(KeyValue, { label: t('skillPackageImportTotalSize') }, formatBytes(preview.byteLength))),
            h('div', { className: 'ms-import-note is-callout' }, t('skillPackageImportBinary')),
            h('div', { className: 'ms-field-label' }, t('skillPackageImportFiles')),
            h('div', { className: 'ms-import-files' }, (preview.files ?? []).map(file => h('div', { key: file.path, className: 'ms-import-file' },
              h('span', { className: 'ms-import-file-path', title: file.path }, file.path),
              h('span', { className: 'ms-import-file-size' }, formatBytes(file.byteLength))))),
            preview.warnings?.map((warning, index) => h(Banner, { key: `warning-${index}`, kind: 'warn', text: warning })),
            h('div', { className: 'ms-field-label' }, t('skillImportPreview')),
            h('pre', { className: 'ms-body-block ms-import-preview' }, content))
          : h(React.Fragment, null,
            preview.warnings?.length > 0 ? h(Banner, { kind: 'warn', text: t('skillImportResourceWarning') }) : null,
            h('div', { className: 'ms-field-label' }, t('skillImportPreview')),
            h('pre', { className: 'ms-body-block ms-import-preview' }, content))),
      writableRoots.length === 0 ? h('div', { className: 'ms-error-text' }, t('skillImportNoRoot')) : null,
      error === null ? null : h('div', { className: 'ms-error-text' }, error))
    }

    function SkillEditorDialog(props) {
      const { mode, initial, roots, t } = props
      const isCreate = mode === 'create'
      const writableRoots = (roots ?? []).filter(root => root.writable !== false)
      const [values, setValues] = React.useState(() => ({
        name: initial?.name ?? '',
        description: initial?.description ?? '',
        whenToUse: initial?.whenToUse ?? '',
        body: initial?.body ?? '',
        model: initial?.modelInvocable !== false,
        user: initial?.userInvocable !== false,
        rootPath: writableRoots[0]?.path ?? '',
      }))
      const [picker, setPicker] = React.useState(null)
      const [error, setError] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const set = (key) => (event) => setValues(current => ({ ...current, [key]: event.target.value }))
      const toggle = (key) => (next) => setValues(current => ({ ...current, [key]: next }))

      const submit = async () => {
        if (busy) return
        const name = values.name.trim()
        if (isCreate && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
          setError(t('invalidSkillName'))
          return
        }
        if (isCreate && values.rootPath.trim().length === 0) {
          setError(t('noWritableRoot'))
          return
        }
        if (values.description.trim().length === 0) {
          setError(t('descriptionRequired'))
          return
        }
        setBusy(true)
        const failure = await props.onSubmit({
          name,
          description: values.description.trim(),
          whenToUse: values.whenToUse.trim(),
          body: values.body,
          model: values.model,
          user: values.user,
          rootPath: values.rootPath,
        })
        setBusy(false)
        if (failure !== null && failure !== undefined) setError(failure)
      }

      const onKeyDown = (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
          event.preventDefault()
          void submit()
        }
      }

      const toggleCard = (title, hint, checked, onChange) => h('div', { className: 'ms-toggle-card' },
        h(Toggle, { checked, label: title, onChange }),
        h('div', { className: 'ms-toggle-card-text' },
          h('span', { className: 'ms-toggle-card-title' }, title),
          h('span', { className: 'ms-toggle-card-hint' }, hint)))

      const modal = h(Modal, {
        title: isCreate ? t('createSkill') : t('editSkill'),
        onClose: props.onCancel,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('span', { key: 'hint', className: 'ms-hint' }, '⌘/Ctrl + Enter'),
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.onCancel }, t('cancel')),
          h(Button, { key: 'save', variant: 'primary', disabled: busy, onClick: submit }, busy ? t('saving') : t('save')),
        ],
      },
      h('div', { className: 'ms-form-grid', onKeyDown },
        isCreate ? null : h('div', { className: 'ms-modal-sub' }, initial?.path ?? ''),
        h('div', { className: 'ms-form-row' },
          h(Field, {
            label: t('skillName'),
            required: isCreate,
            hint: isCreate ? t('skillNameHint') : t('skillNameLocked'),
          }, h('input', {
            className: 'ms-input',
            value: values.name,
            spellCheck: false,
            autoFocus: isCreate,
            disabled: !isCreate,
            readOnly: !isCreate,
            placeholder: 'release-notes',
            onChange: set('name'),
          })),
          isCreate
            ? h(PathField, {
              label: t('skillRoot'),
              value: values.rootPath,
              placeholder: t('noWritableRoot'),
              onChange: (next) => setValues(current => ({ ...current, rootPath: next })),
              onBrowse: () => setPicker({ startPath: values.rootPath }),
              t,
            })
            : null),
        h(Field, { label: t('skillDescription'), required: true, hint: t('skillDescriptionHint') },
          h('textarea', { className: 'ms-textarea', rows: 2, value: values.description, onChange: set('description') })),
        h(Field, { label: t('skillWhen'), hint: t('skillWhenHint') },
          h('textarea', { className: 'ms-textarea', rows: 2, value: values.whenToUse, onChange: set('whenToUse') })),
        h(Field, { label: t('skillBody'), hint: t('skillBodyHint') },
          h('textarea', { className: 'ms-textarea is-code', rows: 8, value: values.body, spellCheck: false, onChange: set('body') })),
        h('div', { className: 'ms-toggle-cards' },
          toggleCard(t('skillModel'), t('skillModelHint'), values.model, toggle('model')),
          toggleCard(t('skillUser'), t('skillUserHint'), values.user, toggle('user'))),
        error === null ? null : h('div', { className: 'ms-error-text' }, error)))

      return h(React.Fragment, null, modal, picker === null ? null : h(DirectoryPickerDialog, {
        t,
        startPath: picker.startPath,
        onCancel: () => setPicker(null),
        onPick: (path) => {
          setValues(current => ({ ...current, rootPath: path }))
          setPicker(null)
        },
      }))
    }

    // -----------------------------------------------------------------------
    // MCP dialogs
    // -----------------------------------------------------------------------

    function ServerViewDialog(props) {
      const { row, t } = props
      const [confirm, setConfirm] = React.useState(false)
      const [busy, setBusy] = React.useState(false)
      const run = async (action) => {
        if (busy) return
        setBusy(true)
        await action()
        setBusy(false)
      }
      const tools = Array.isArray(row.toolNames) ? row.toolNames : []
      return h(Modal, {
        title: t('details'),
        onClose: props.onClose,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('div', { key: 'left', className: 'ms-actions-row' },
            row.managed !== false
              ? (confirm
                ? h(Button, { key: 'd1', variant: 'danger', disabled: busy, onClick: () => setConfirm(false) }, t('cancel'))
                : null)
              : null,
            row.managed !== false
              ? (confirm
                ? h(Button, { key: 'd2', variant: 'danger-solid', disabled: busy, onClick: () => run(props.onDelete) }, t('confirmDelete'))
                : h(Button, { key: 'd3', variant: 'danger', icon: h(IconTrash), disabled: busy, onClick: () => setConfirm(true) }, t('remove')))
              : null),
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          row.managed !== true ? h('span', { key: 'hint', className: 'ms-hint' }, t('externalReadOnly')) : null,
          h(Button, { key: 'close', variant: 'ghost', onClick: props.onClose }, t('close')),
          row.managed === true
            ? h(Button, { key: 'edit', variant: 'primary', icon: h(IconEdit), onClick: () => props.onEdit(row) }, t('edit'))
            : null,
        ],
      },
      h('div', { className: 'ms-card-title-row' },
        h('span', { className: 'ms-dot ' + mcpState(row) }),
        h('span', { className: 'ms-card-title' }, row.serverName),
        h('span', { className: 'ms-chip' }, row.transport)),
      h('div', { className: 'ms-kv' },
        h(KeyValue, { label: t('entryId'), mono: true }, row.id),
        h(KeyValue, { label: t('target'), mono: true }, row.detail || t('none')),
        h(KeyValue, { label: t('phase') }, row.missing === true ? t('missingRow') : (row.phase ?? t('none'))),
        h(KeyValue, { label: t('timeout') }, `${row.toolCallTimeoutMs ?? t('none')} ms`),
        h(KeyValue, { label: t('tools') }, tools.length === 0
          ? t('none')
          : h('div', { className: 'ms-tool-list' }, tools.map(name => h('span', { key: name, className: 'ms-chip is-mono' }, name))))),
      h('div', { className: 'ms-switch-row' },
        h(Toggle, {
          checked: row.enabled === true,
          label: t('enabled'),
          disabled: busy,
          onChange: (next) => run(() => props.onToggle(next)),
        }),
        h('span', null, row.enabled === true ? t('enabled') : t('disabled'))),
      confirm ? h('div', { className: 'ms-error-text' }, t('deleteConfirm')) : null)
    }

    function ServerEditorDialog(props) {
      const { mode, initial, t } = props
      const isCreate = mode === 'create'
      const [values, setValues] = React.useState(initial ?? emptyServer())
      const [view, setView] = React.useState('form')
      const [jsonText, setJsonText] = React.useState(() => serverJsonText(initial ?? emptyServer()))
      const [picker, setPicker] = React.useState(null)
      const [error, setError] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const set = (key) => (event) => setValues(current => ({ ...current, [key]: event.target.value }))
      const setBool = (key) => (next) => setValues(current => ({ ...current, [key]: next }))

      /** Turn the current values into the request payload, or report what is wrong. */
      const serverFrom = (current) => {
        const name = current.name.trim()
        if (!/^[A-Za-z0-9_-]{1,32}$/.test(name)) return { error: t('invalidName') }
        const stdio = current.transport === 'stdio'
        if (stdio && current.command.trim().length === 0) return { error: t('invalidCommand') }
        if (!stdio && !/^https?:\/\//.test(current.url.trim())) return { error: t('invalidUrl') }
        return {
          server: {
            name,
            transport: current.transport,
            enabled: current.enabled === true,
            command: stdio ? current.command.trim() : '',
            args: stdio ? linesToArgs(current.args) : [],
            env: stdio ? linesToMap(current.env, '=') : {},
            cwd: stdio ? current.cwd.trim() : '',
            url: stdio ? '' : current.url.trim(),
            headers: stdio ? {} : linesToMap(current.headers, ':'),
            toolCallTimeoutMs: Number(current.toolCallTimeoutMs) || 60000,
          },
        }
      }

      const submit = async () => {
        if (busy) return
        let current = values
        if (view === 'json') {
          const parsed = parsePastedServer(jsonText)
          if (parsed.values === undefined) {
            setError(parsed.error === 'multiple' ? t('pasteJsonMultiple') : t('jsonInvalid'))
            return
          }
          current = parsed.values
        }
        const built = serverFrom(current)
        if (built.server === undefined) {
          setError(built.error)
          return
        }
        setBusy(true)
        const failure = await props.onSubmit(built.server)
        setBusy(false)
        if (failure !== null && failure !== undefined) setError(failure)
      }

      const onKeyDown = (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
          event.preventDefault()
          void submit()
        }
      }

      /** Switch the editor view, carrying the content across both ways. */
      const showView = (next) => {
        if (next === view) return
        if (next === 'json') {
          setJsonText(serverJsonText(values))
          setView('json')
          setError(null)
          return
        }
        const parsed = parsePastedServer(jsonText)
        if (parsed.values === undefined) {
          setError(parsed.error === 'multiple' ? t('pasteJsonMultiple') : t('jsonInvalid'))
          return
        }
        setValues(parsed.values)
        setView('form')
        setError(null)
      }

      // Pasting a server JSON object anywhere in the form fills every field.
      // Only in form view: in JSON view the textarea handles its own paste, and
      // intercepting here would cancel it while leaving the textarea unchanged.
      const onFormPaste = (event) => {
        if (view !== 'form' || !isCreate) return
        const text = event.clipboardData?.getData('text/plain') ?? ''
        if (text.trim().startsWith('{') !== true) return
        const pasted = parsePastedServer(text)
        if (pasted.values === undefined) return
        event.preventDefault()
        setValues(pasted.values)
      }

      const stdio = values.transport === 'stdio'
      const timeoutField = h(Field, { label: t('toolCallTimeoutMs') },
        h('input', {
          className: 'ms-input',
          type: 'number',
          min: '1000',
          max: '600000',
          step: '1000',
          value: values.toolCallTimeoutMs,
          onChange: set('toolCallTimeoutMs'),
        }))

      const segment = h('div', { className: 'ms-segment-row' },
        h('div', { className: 'ms-segment', role: 'tablist' },
          h('button', {
            type: 'button',
            role: 'tab',
            className: 'ms-segment-item' + (view === 'form' ? ' is-active' : ''),
            'aria-selected': view === 'form',
            onClick: () => showView('form'),
          }, t('formMode')),
          h('button', {
            type: 'button',
            role: 'tab',
            className: 'ms-segment-item' + (view === 'json' ? ' is-active' : ''),
            'aria-selected': view === 'json',
            onClick: () => showView('json'),
          }, t('jsonMode'))))

      const formBody = [
        isCreate
          ? h('div', { className: 'ms-field' },
            h('div', { className: 'ms-field-label' }, t('templates')),
            h('div', { className: 'ms-template-row' },
              ...SERVER_TEMPLATES.map(template => h(Button, {
                key: template.id,
                size: 'sm',
                variant: 'secondary',
                onClick: () => setValues({ ...emptyServer(), ...template.values }),
              }, template.values.name))))
          : null,
        h('div', { className: 'ms-form-row' },
          h(Field, { label: t('name'), required: true },
            h('input', { className: 'ms-input', value: values.name, spellCheck: false, autoFocus: isCreate, onChange: set('name') })),
          h('div', { className: 'ms-field' },
            h('div', { className: 'ms-field-label' }, t('transport')),
            h(Select, {
              value: values.transport,
              'aria-label': t('transport'),
              options: [{ value: 'stdio', label: 'stdio' }, { value: 'streamable-http', label: 'streamable-http' }],
              onChange: (next) => setValues(current => ({ ...current, transport: next })),
            }))),
        stdio
          ? h('div', { className: 'ms-form-row' },
            h(Field, { label: t('command'), required: true },
              h('input', { className: 'ms-input', value: values.command, placeholder: 'npx', spellCheck: false, onChange: set('command') })),
            timeoutField)
          : h('div', { className: 'ms-form-row' },
            h(Field, { label: t('url'), required: true },
              h('input', { className: 'ms-input', value: values.url, placeholder: 'https://example.com/mcp', spellCheck: false, onChange: set('url') })),
            timeoutField),
        stdio
          ? h(Field, { label: t('args'), hint: t('argsHint') },
            h('textarea', {
              className: 'ms-textarea is-code',
              rows: 3,
              value: values.args,
              placeholder: '-y\n@modelcontextprotocol/server-filesystem',
              spellCheck: false,
              onChange: set('args'),
            }))
          : h(Field, { label: t('headers'), hint: t('headersHint') + ' · ' + t('envRefHint') },
            h('textarea', {
              className: 'ms-textarea is-code',
              rows: 3,
              value: values.headers,
              placeholder: 'Authorization: Bearer ...',
              spellCheck: false,
              onChange: set('headers'),
            })),
        stdio
          ? h('div', { className: 'ms-form-row' },
            h(Field, { label: t('env'), hint: t('envHint') + ' · ' + t('envRefHint') },
              h('textarea', { className: 'ms-textarea is-code', rows: 2, value: values.env, placeholder: 'GITHUB_TOKEN=...', spellCheck: false, onChange: set('env') })),
            h(PathField, {
              label: t('cwd'),
              hint: t('cwdHint'),
              value: values.cwd,
              onChange: (next) => setValues(current => ({ ...current, cwd: next })),
              onBrowse: () => setPicker({ startPath: values.cwd }),
              t,
            }))
          : null,
        h('div', { className: 'ms-toggle-cards' },
          h('div', { className: 'ms-toggle-card' },
            h(Toggle, { checked: values.enabled, label: isCreate ? t('enableOnAdd') : t('enableOnEdit'), onChange: setBool('enabled') }),
            h('div', { className: 'ms-toggle-card-text' },
              h('span', { className: 'ms-toggle-card-title' }, isCreate ? t('enableOnAdd') : t('enableOnEdit')),
              h('span', { className: 'ms-toggle-card-hint' }, isCreate ? t('enableOnAddHint') : t('enableOnEditHint'))))),
      ]

      const jsonBody = [
        h('div', { className: 'ms-hint' }, t('jsonHint')),
        h('textarea', {
          className: 'ms-textarea is-code is-json',
          rows: 14,
          value: jsonText,
          spellCheck: false,
          placeholder: t('pasteJsonPlaceholder'),
          onChange: (event) => { setJsonText(event.target.value); setError(null) },
        }),
      ]

      const modal = h(Modal, {
        title: isCreate ? t('addServer') : t('editServer'),
        onClose: props.onCancel,
        closeLabel: t('close'),
        wide: true,
        footer: [
          h('span', { key: 'hint', className: 'ms-hint' }, '⌘/Ctrl + Enter'),
          h('div', { key: 'spacer', className: 'ms-spacer' }),
          h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.onCancel }, t('cancel')),
          h(Button, { key: 'save', variant: 'primary', disabled: busy, onClick: submit }, busy ? t('saving') : t('save')),
        ],
      },
      h('div', { className: 'ms-form-grid', onKeyDown, onPaste: onFormPaste },
        isCreate ? null : h('div', { className: 'ms-modal-sub' }, values.name),
        segment,
        ...(view === 'json' ? jsonBody : formBody),
        error === null ? null : h('div', { className: 'ms-error-text' }, error)))

      return h(React.Fragment, null,
        modal,
        picker === null ? null : h(DirectoryPickerDialog, {
          t,
          startPath: picker.startPath,
          onCancel: () => setPicker(null),
          onPick: (path) => {
            setValues(current => ({ ...current, cwd: path }))
            setPicker(null)
          },
        }))
    }

    // -----------------------------------------------------------------------
    // Board
    // -----------------------------------------------------------------------

    /**
     * The Settings page. Props are the framework shares: `useBoard` (the data
     * source bound to a selector hook), `load`/`dispatch`, `t`, `presentation`.
     */
    function BoardSection(props) {
      const snapshot = props.useBoard(value => value)
      const t = props.t
      const presentation = props.presentation === 'panel' ? 'panel' : 'page'
      const [widthMode, setWidthMode] = React.useState(() => {
        if (presentation !== 'panel') return 'full'
        try {
          return window.localStorage.getItem('dsh-mcp-skills-board.widthMode') === 'comfortable' ? 'comfortable' : 'full'
        } catch {
          return 'full'
        }
      })
      const [query, setQuery] = React.useState('')
      const searchRef = React.useRef(null)
      const [tab, setTab] = React.useState('skills')
      const [dialog, setDialog] = React.useState(null)
      const [toast, setToast] = React.useState(null)
      const [collapsed, setCollapsed] = React.useState({})

      React.useEffect(() => {
        if (snapshot.status === 'idle') void props.load()
      }, [snapshot.status])

      const pushToast = (kind, text) => setToast({ id: `${Date.now()}-${Math.random()}`, kind, text })

      const act = async (action, successText) => {
        const result = await props.dispatch(action)
        if (result.ok) {
          if (successText !== undefined) pushToast('ok', successText)
        } else {
          pushToast('error', result.error ?? t('actionFailed'))
        }
        return result
      }

      const needle = query.trim().toLowerCase()
      const matches = (haystack) => needle.length === 0 || String(haystack ?? '').toLowerCase().includes(needle)

      const skills = snapshot.skills.filter(row => matches(`${row.name} ${row.description} ${row.whenToUse} ${row.path}`))
      const servers = snapshot.mcp.filter(row => matches(`${row.serverName} ${row.detail} ${row.id} ${row.transport}`))
      const allRoots = Array.isArray(snapshot.roots) ? snapshot.roots : []
      const pinnedId = snapshot.groups.find(group => group.current)?.id

      const groupLabel = (group) => group.kind === 'global' ? t('globalGroup') : (group.label ?? group.path ?? group.id)
      const isOpen = (group) => collapsed[group.id] !== true
      const toggleGroup = (id) => setCollapsed(current => ({ ...current, [id]: current[id] !== true }))

      const setSkillPolicy = async (row, value) => {
        await act({ action: 'skill', id: row.path, model: value[0] === '1', user: value[1] === '1' })
      }

      const openSkillView = async (row) => {
        setDialog({ kind: 'skill-view', row, doc: null, loading: true })
        const result = await props.dispatch({ action: 'skill-read', id: row.id ?? row.path })
        if (result.ok && result.payload?.skill) {
          const doc = result.payload.skill
          setDialog(current => current !== null && current.kind === 'skill-view' && current.row.path === row.path
            ? { ...current, doc, loading: false }
            : current)
        } else {
          setDialog(current => current !== null && current.kind === 'skill-view' ? { ...current, loading: false } : current)
          pushToast('error', result.error ?? t('loadFailed'))
        }
      }

      const submitSkill = async (dialogs, values) => {
        const result = await act(dialogs.kind === 'skill-create'
          ? { action: 'skill-create', rootPath: values.rootPath, name: values.name, description: values.description, whenToUse: values.whenToUse, body: values.body, model: values.model, user: values.user }
          : { action: 'skill-save', id: dialogs.row.path, description: values.description, whenToUse: values.whenToUse, body: values.body, model: values.model, user: values.user },
        dialogs.kind === 'skill-create' ? t('skillCreated') : t('skillSaved'))
        if (!result.ok) return result.error ?? t('formError')
        setDialog(null)
        return null
      }

      const previewSkillImport = async (content) => {
        const result = await props.dispatch({ action: 'skill-import-preview', content })
        return result.ok
          ? { ok: true, preview: result.payload?.skillImportPreview }
          : { ok: false, error: result.error ?? t('formError') }
      }

      const previewSkillPackage = async (files) => {
        const result = await props.dispatch({ action: 'skill-package-import-preview', files })
        return result.ok
          ? { ok: true, preview: result.payload?.skillPackageImportPreview }
          : { ok: false, error: result.error ?? t('formError') }
      }

      const submitSkillImport = async ({ content, rootKey, contentHash }) => {
        const result = await act({ action: 'skill-import', content, rootKey, contentHash }, t('skillImportCreated'))
        if (!result.ok) return result.error ?? t('formError')
        setDialog(null)
        return null
      }

      const submitSkillPackage = async ({ files, rootKey, packageHash }) => {
        const result = await act({ action: 'skill-package-import', files, rootKey, packageHash }, t('skillImportCreated'))
        if (!result.ok) return result.error ?? t('formError')
        setDialog(null)
        return null
      }

      const openExport = async () => {
        const result = await props.dispatch({ action: 'mcp-export' })
        if (result.ok && result.payload?.export) setDialog({ kind: 'mcp-export', payload: result.payload.export })
        else pushToast('error', result.error ?? t('actionFailed'))
      }

      const submitImport = async (text) => {
        const result = await props.dispatch({ action: 'mcp-import', text })
        if (!result.ok) return result.error ?? t('formError')
        const info = result.payload?.importResult ?? { added: [], skipped: [] }
        pushToast('ok', `${t('importAdded')} ${info.added.length} · ${t('importSkipped')} ${info.skipped.length}`)
        setDialog(null)
        return null
      }

      const submitSkillMove = async (mode, row, values) => {
        const result = await props.dispatch({
          action: mode === 'rename' ? 'skill-rename' : 'skill-duplicate',
          id: row.path,
          name: values.name,
          rootPath: values.rootPath,
        })
        if (!result.ok) return result.error ?? t('formError')
        pushToast('ok', mode === 'rename' ? t('skillMoved') : t('skillCopied'))
        setDialog(null)
        return null
      }

      const confirmSkillDelete = async (row) => {
        const result = await props.dispatch({ action: 'skill-delete', id: row.path })
        if (!result.ok) {
          pushToast('error', result.error ?? t('actionFailed'))
          return
        }
        pushToast('ok', t('skillDeleted'))
        setDialog(null)
      }

      const toggleGroupRow = async (row, next) => {
        await act({ action: 'mcp-toggle', id: row.id, enabled: next })
      }

      const removeServer = async (row) => {
        const result = await act({ action: 'mcp-remove', id: row.id })
        if (result.ok) {
          pushToast('ok', t('remove'))
          setDialog(null)
        }
      }

      async function submitServer(form, server) {
        const result = await act({ action: 'mcp-save', server, previousName: form.previousName })
        if (!result.ok) return result.error ?? t('formError')
        setDialog(null)
        return null
      }

      const renderSkillRow = (row) => {
        const policyOptions = POLICY_STATES.map(state => ({ value: state.value, label: t(state.labelKey) }))
        return h('article', {
          key: row.path,
          className: 'ms-card ms-card-skill',
          role: 'button',
          tabIndex: 0,
          onClick: () => { void openSkillView(row) },
          onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); void openSkillView(row) } },
        },
        h('span', { className: 'ms-row-leading' + (row.iconDataUrl ? ' has-icon' : ' has-mark') },
          row.iconDataUrl
            ? h('img', { className: 'ms-skill-icon', src: row.iconDataUrl, alt: '', 'aria-hidden': 'true', draggable: false, decoding: 'async', loading: 'lazy' })
            : (() => {
              const mark = skillMark(row.name)
              return h('span', { className: `ms-skill-mark tone-${mark.tone}`, 'aria-hidden': 'true' }, mark.label)
            })(),
          h('span', { className: 'ms-row-status ms-dot ' + skillState(row) })),
        h('div', { className: 'ms-card-main' },
          h('div', { className: 'ms-card-title-row' },
            h('span', { className: 'ms-card-title' }, row.name),
            row.readOnly === true ? h('span', { className: 'ms-chip' }, t('readOnly')) : null),
          h('div', { className: 'ms-card-sub' }, row.error ? `${t('errorRow')} — ${row.error}` : (row.description || row.path))),
        h('div', { className: 'ms-card-actions', onClick: (event) => event.stopPropagation() },
          row.readOnly === true
            ? null
            : h(Select, {
              value: policyValue(row),
              size: 'sm',
              'aria-label': t('policyTitle'),
              options: policyOptions,
              onChange: (next) => { void setSkillPolicy(row, next) },
            }),
          row.readOnly === true
            ? null
            : h(IconButton, {
              title: t('edit'),
              onClick: async () => {
                setDialog({ kind: 'skill-edit', row, doc: null })
                const result = await props.dispatch({ action: 'skill-read', id: row.path })
                if (result.ok && result.payload?.skill) {
                  setDialog(current => current !== null && current.kind === 'skill-edit' && current.row.path === row.path
                    ? { ...current, doc: result.payload.skill }
                    : current)
                } else {
                  pushToast('error', result.error ?? t('loadFailed'))
                  setDialog(null)
                }
              },
            }, h(IconEdit, { size: 15 })),
          row.readOnly === true
            ? null
            : h(RowMenu, {
              t,
              items: [
                { key: 'rename', label: t('moveSkill'), onClick: () => setDialog({ kind: 'skill-move', mode: 'rename', row, initialLocation: writableRootOf(snapshot.roots, row.path) ?? dirnameOf(row.path) }) },
                { key: 'duplicate', label: t('duplicateSkill'), onClick: () => setDialog({ kind: 'skill-move', mode: 'duplicate', row, initialName: `${row.name}-copy`, initialLocation: writableRootOf(snapshot.roots, row.path) ?? dirnameOf(row.path) }) },
                { key: 'delete', label: t('deleteSkill'), danger: true, onClick: () => setDialog({ kind: 'skill-delete', row }) },
              ],
            })))
      }

      const renderServerRow = (row) => h('article', {
        key: row.id,
        className: 'ms-card ms-card-mcp',
        role: 'button',
        tabIndex: 0,
        onClick: () => setDialog({ kind: 'mcp-view', row }),
        onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setDialog({ kind: 'mcp-view', row }) } },
      },
      h('span', { className: 'ms-row-leading' },
        h(IconServer, { size: 17 }),
        h('span', { className: 'ms-row-status ms-dot ' + mcpState(row) })),
      h('div', { className: 'ms-card-main' },
        h('div', { className: 'ms-card-title-row' },
          h('span', { className: 'ms-card-title' }, row.serverName),
          row.managed === false ? h('span', { className: 'ms-chip' }, t('external')) : null),
        h('div', { className: 'ms-card-sub' }, row.detail || row.id)),
      h('div', { className: 'ms-card-actions', onClick: (event) => event.stopPropagation() },
        h('span', { className: 'ms-chip' }, row.transport),
        h('span', { className: 'ms-chip' }, `${t('tools')} ${row.tools ?? 0}`),
        h(Toggle, {
          checked: row.enabled === true,
          label: t('enabled'),
          onChange: (next) => { void toggleGroupRow(row, next) },
        }),
        row.managed === false
          ? h(IconButton, {
            title: t('details'),
            onClick: () => setDialog({ kind: 'mcp-view', row }),
          }, h(IconChevron, { size: 15 }))
          : h(IconButton, {
            title: t('edit'),
            onClick: () => setDialog({
              kind: 'mcp-form',
              row,
              previousName: row.serverName,
              values: serverToValues(row),
            }),
          }, h(IconEdit, { size: 15 }))))

      const renderGroups = (groups, rowsFor, renderRow, emptyText) => {
        if (rowsFor.length === 0) {
          return h(EmptyState, {
            icon: h(tab === 'skills' ? IconSkill : IconServer, { size: 18 }),
            title: emptyText,
            hint: needle.length > 0 ? t('emptyFiltered') : undefined,
          })
        }
        const visible = groups
          .map(group => ({ group, rows: rowsFor.filter(row => row.groupId === group.id) }))
          .filter(entry => entry.rows.length > 0)
        return h('div', { className: 'ms-groups' }, visible.map(({ group, rows }) => h('section', { key: group.id, className: 'ms-group' },
          h('button', {
            type: 'button',
            className: 'ms-group-head',
            'aria-expanded': isOpen(group),
            onClick: () => toggleGroup(group.id),
          },
          h('span', { className: 'ms-chevron' + (isOpen(group) ? ' is-open' : '') }, h(IconChevron, { size: 13 })),
          h('span', { className: 'ms-group-label' }, groupLabel(group)),
          group.path === undefined || group.path === null ? null : h('span', { className: 'ms-group-path' }, group.path),
          group.current === true ? h('span', { className: 'ms-group-current' }, t('currentProject')) : null,
          h('span', { className: 'ms-group-count' }, String(rows.length))),
          isOpen(group) ? h('div', { className: `ms-cards ms-cards-${tab}` }, rows.map(renderRow)) : null)))
      }

      const skillGroups = snapshot.groups.filter(group => group.kind !== 'preset' || true)
      const mcpGroups = snapshot.groups.filter(group => group.kind === 'global' || group.kind === 'project' || group.kind === 'custom')

      const tabs = h('div', { className: 'ms-tabs', role: 'tablist' },
        tabButton('skills', t('skillsTab'), snapshot.skills.length),
        tabButton('mcp', t('mcpTab'), snapshot.mcp.length))

      function tabButton(id, label, count) {
        const active = tab === id
        return h('button', {
          key: id,
          type: 'button',
          role: 'tab',
          'aria-selected': active,
          className: 'ms-tab' + (active ? ' is-active' : ''),
          onClick: () => setTab(id),
        }, h('span', null, label), h('span', { className: 'ms-tab-count' }, String(count)))
      }

      function toggleWidthMode() {
        const next = widthMode === 'full' ? 'comfortable' : 'full'
        setWidthMode(next)
        try {
          window.localStorage.setItem('dsh-mcp-skills-board.widthMode', next)
        } catch {
          // Keep the control usable when the host disables browser storage.
        }
      }

      const toolbar = h('div', { className: 'ms-toolbar' },
        h('div', { className: 'ms-search' },
          h(IconSearch, { size: 15 }),
          h('input', {
            ref: searchRef,
            value: query,
            placeholder: t('search'),
            'aria-label': t('search'),
            spellCheck: false,
            onChange: (event) => setQuery(event.target.value),
          })),
        h('div', { className: 'ms-toolbar-actions' },
          h('div', { className: 'ms-toolbar-group', role: 'group', 'aria-label': t('viewActions') },
            presentation === 'panel'
              ? h(IconButton, {
                className: 'is-width-toggle',
                title: t(widthMode === 'full' ? 'widthComfortable' : 'widthFull'),
                'aria-label': t(widthMode === 'full' ? 'widthComfortable' : 'widthFull'),
                onClick: toggleWidthMode,
              }, widthMode === 'full' ? h(IconWidthComfortable, { size: 17 }) : h(IconWidthFull, { size: 17 }))
              : null),
          h('div', { className: 'ms-toolbar-group', role: 'group', 'aria-label': t('importActions') },
            tab === 'mcp'
              ? h(IconButton, {
                title: t('importConfig'),
                onClick: () => setDialog({ kind: 'mcp-import' }),
              }, h(IconUpload, { size: 16 }))
              : h(IconButton, { title: t('importSkill'), onClick: () => setDialog({ kind: 'skill-import' }) }, h(IconUpload, { size: 16 })),
            tab === 'mcp'
              ? h(IconButton, {
                title: t('exportConfig'),
                onClick: () => { void openExport() },
              }, h(IconDownload, { size: 16 }))
              : h(IconButton, { title: t('importSkillPackage'), onClick: () => setDialog({ kind: 'skill-import', mode: 'package' }) }, h(IconFolderUpload, { size: 16 }))),
          h('div', { className: 'ms-toolbar-group', role: 'group', 'aria-label': t('createActions') },
            tab === 'skills'
              ? h(IconButton, { className: 'is-primary', title: t('newSkill'), onClick: () => setDialog({ kind: 'skill-create', values: null }) }, h(IconPlus, { size: 17 }))
              : h(IconButton, { className: 'is-primary', title: t('addServer'), onClick: () => setDialog({ kind: 'mcp-form', values: emptyServer(), previousName: undefined }) }, h(IconPlus, { size: 17 }))),
          h('div', { className: 'ms-toolbar-group', role: 'group', 'aria-label': t('refreshActions') },
            h(IconButton, { title: t('refresh'), onClick: () => { void props.load() } }, h(IconRefresh, { size: 16 })))))

      const banners = []
      if (snapshot.status === 'error') {
        banners.push(h(Banner, {
          key: 'error',
          kind: 'error',
          text: `${t('loadFailed')}：${snapshot.error}`,
          actions: h(Button, { size: 'sm', onClick: () => { void props.load() } }, t('retry')),
        }))
      }
      if (snapshot.notice === 'restartHint') {
        banners.push(h(Banner, { key: 'restart', kind: 'warn', text: t('restartHint') }))
      }

      const loading = snapshot.status === 'idle' || snapshot.status === 'loading'
      const body = loading
        ? h(Skeleton)
        : tab === 'skills'
          ? renderGroups(skillGroups, skills, renderSkillRow, t('emptySkills'))
          : renderGroups(mcpGroups, servers, renderServerRow, t('emptyMcp'))

      const meta = h('div', { className: 'ms-meta' },
        h('span', null, t('configPath'), ' ', h('code', null, snapshot.configPath ?? '—')),
        h('span', { className: 'ms-meta-sep' }, '·'),
        h('span', null, t('patchPath'), ' ', h('code', null, snapshot.profile?.patchPath ?? '—')),
        h('span', { className: 'ms-meta-sep' }, '·'),
        h('span', null, `${t('managedCount')} ${snapshot.managedCount ?? 0}`))

      const dialogs = []
      if (dialog?.kind === 'skill-view') {
        dialogs.push(h(SkillViewDialog, {
          key: 'skill-view',
          row: dialog.row,
          doc: dialog.doc,
          loading: dialog.loading === true,
          t,
          onClose: () => setDialog(null),
          onEdit: (doc) => setDialog({ kind: 'skill-edit', row: dialog.row, doc }),
        }))
      }
      if (dialog?.kind === 'skill-edit' && dialog.doc !== null) {
        dialogs.push(h(SkillEditorDialog, {
          key: 'skill-edit',
          mode: 'edit',
          initial: dialog.doc,
          roots: allRoots,
          t,
          onCancel: () => setDialog(null),
          onSubmit: (values) => submitSkill(dialog, values),
        }))
      }
      if (dialog?.kind === 'skill-create') {
        dialogs.push(h(SkillEditorDialog, {
          key: 'skill-create',
          mode: 'create',
          initial: null,
          roots: allRoots,
          t,
          onCancel: () => setDialog(null),
          onSubmit: (values) => submitSkill(dialog, values),
        }))
      }
      if (dialog?.kind === 'skill-import') {
        dialogs.push(h(SkillImportDialog, {
          key: 'skill-import',
          mode: dialog.mode,
          roots: allRoots,
          t,
          onCancel: () => setDialog(null),
          onPreview: previewSkillImport,
          onPackagePreview: previewSkillPackage,
          onSubmit: submitSkillImport,
          onSubmitPackage: submitSkillPackage,
        }))
      }
      if (dialog?.kind === 'mcp-view') {
        dialogs.push(h(ServerViewDialog, {
          key: 'mcp-view',
          row: dialog.row,
          t,
          onClose: () => setDialog(null),
          onEdit: (row) => setDialog({ kind: 'mcp-form', row, previousName: row.serverName, values: serverToValues(row) }),
          onToggle: (next) => toggleGroupRow(dialog.row, next),
          onDelete: () => removeServer(dialog.row),
        }))
      }
      if (dialog?.kind === 'skill-move') {
        dialogs.push(h(SkillMoveDialog, {
          key: 'skill-move',
          mode: dialog.mode,
          row: dialog.row,
          initialName: dialog.initialName,
          initialLocation: dialog.initialLocation,
          t,
          onCancel: () => setDialog(null),
          onSubmit: (values) => submitSkillMove(dialog.mode, dialog.row, values),
        }))
      }
      if (dialog?.kind === 'skill-delete') {
        dialogs.push(h(SkillDeleteDialog, {
          key: 'skill-delete',
          row: dialog.row,
          t,
          onCancel: () => setDialog(null),
          onConfirm: () => confirmSkillDelete(dialog.row),
        }))
      }
      if (dialog?.kind === 'mcp-import') {
        dialogs.push(h(ImportDialog, {
          key: 'mcp-import',
          t,
          onCancel: () => setDialog(null),
          onSubmit: submitImport,
        }))
      }
      if (dialog?.kind === 'mcp-export') {
        dialogs.push(h(ExportDialog, {
          key: 'mcp-export',
          payload: dialog.payload,
          t,
          onClose: () => setDialog(null),
        }))
      }
      if (dialog?.kind === 'mcp-form') {
        dialogs.push(h(ServerEditorDialog, {
          key: 'mcp-form',
          mode: dialog.previousName === undefined ? 'create' : 'edit',
          initial: dialog.values ?? emptyServer(),
          t,
          onCancel: () => setDialog(null),
          onSubmit: (server) => submitServer(dialog, server),
        }))
      }

      const onRootKeyDown = (event) => {
        const tag = String(event.target?.tagName ?? '').toLowerCase()
        if (event.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          event.preventDefault()
          searchRef.current?.focus()
        }
      }

      const content = h(React.Fragment, null,
        ...banners,
        h('div', { className: 'ms-panel', role: 'tabpanel' }, body),
        meta)

      return h('div', {
        className: presentation === 'panel'
          ? `ms-root is-panel is-width-${widthMode}`
          : 'ms-root',
        onKeyDown: onRootKeyDown,
      },
        h('div', { className: 'ms-head' },
          h('div', { className: 'ms-title' }, t('title')),
          h('div', { className: 'ms-intro' }, t('intro'))),
        h('div', { className: 'ms-controlbar' }, tabs, toolbar),
        presentation === 'panel'
          ? h('div', {
            key: tab,
            className: 'ms-panel-scroll ms-scroll',
            role: 'region',
            'aria-label': t(tab === 'skills' ? 'skillsTab' : 'mcpTab'),
            tabIndex: 0,
          }, content)
          : content,
        ...dialogs,
        toast === null ? null : h(Toast, {
          key: toast.id,
          id: toast.id,
          kind: toast.kind,
          text: toast.text,
          onDone: () => setToast(null),
        }))
    }

    /**
     * Sidebar glyph. This is the official `IconSkillOutlineRegular` artwork from
     * `@deepseek-ai/dsh-client-ui-primitives` (document + sparkle, 17-grid,
     * 1-unit stroke), copied here so the entry matches the sidebar's icon weight
     * without adding a client-module dependency.
     */
    function BoardNavIcon(props) {
      const size = typeof props.size === 'number' ? props.size : 18
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 17 17',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      h('path', { d: 'M4.57788 5.77124H10.7029' }),
      h('path', { d: 'M4.57788 8.89819H7.91879' }),
      h('path', {
        d: 'M12.1404 1.19446C12.9442 1.19446 13.6404 1.81999 13.6404 2.64465V8.89856H12.6404V2.64465C12.6404 2.42015 12.4411 2.19446 12.1404 2.19446H3.14038C2.83968 2.19446 2.64038 2.42015 2.64038 2.64465V13.0929C2.64082 13.3172 2.84001 13.5421 3.14038 13.5421H8.88159V14.5421H3.14038C2.33675 14.5421 1.6408 13.9172 1.64038 13.0929V2.64465C1.64038 1.81999 2.33651 1.19446 3.14038 1.19446H12.1404Z',
        fill: 'currentColor',
        stroke: 'none',
      }),
      h('path', {
        d: 'M12.0051 15.1056C12.0051 13.6395 10.8166 12.451 9.35059 12.451C10.8166 12.451 12.0051 11.2626 12.0051 9.79651C12.0051 11.2626 13.1936 12.451 14.6597 12.451C13.1936 12.451 12.0051 13.6395 12.0051 15.1056Z',
      }))
    }

    // -----------------------------------------------------------------------
    // Registration
    // -----------------------------------------------------------------------

    /**
     * Register the page: locale dictionary, stylesheet, and the three slot
     * contributions (main panel, sidebar entry, plugin-page section).
     * @param ctx - the browser plugin context.
     */
    function apply(ctx) {
      const source = createSource({
        status: 'idle',
        error: null,
        notice: null,
        pending: null,
        skills: [],
        mcp: [],
        groups: [],
        roots: [],
        profile: null,
        configPath: undefined,
        configErrors: [],
        managedCount: 0,
      })

      const setState = (patch) => source.set({ ...source.getSnapshot(), ...patch })

      /** The directory the GUI's current Session runs in, read per request. */
      const currentCwd = () => {
        try {
          const list = ctx.get('sessions')?.list?.getSnapshot()
          const id = list?.current
          const cwd = id === undefined ? undefined : list?.byId?.[id]?.cwd
          return typeof cwd === 'string' && cwd.length > 0 ? cwd : undefined
        } catch {
          return undefined
        }
      }

      const stateUrl = (cwd) => (cwd === undefined ? STATE_URL : `${STATE_URL}?cwd=${encodeURIComponent(cwd)}`)

      const adopt = (payload) => {
        setState({
          status: 'ready',
          error: null,
          skills: Array.isArray(payload.skills) ? payload.skills : [],
          mcp: Array.isArray(payload.mcp) ? payload.mcp : [],
          groups: Array.isArray(payload.groups) ? payload.groups : [],
          roots: Array.isArray(payload.roots) ? payload.roots : [],
          profile: payload.profile ?? null,
          configPath: payload.configPath,
          configErrors: Array.isArray(payload.configErrors) ? payload.configErrors : [],
          managedCount: typeof payload.managedCount === 'number' ? payload.managedCount : 0,
        })
      }

      const load = async (silent) => {
        if (silent !== true) setState({ status: source.getSnapshot().status === 'ready' ? 'ready' : 'loading', error: null })
        try {
          const response = await fetch(stateUrl(currentCwd()), { credentials: 'same-origin', headers: { accept: 'application/json' } })
          const payload = await response.json().catch(() => ({}))
          if (!response.ok) throw new Error(payload.message ?? `HTTP ${response.status}`)
          adopt(payload)
        } catch (error) {
          setState({ status: 'error', error: messageOf(error) })
        }
      }

      /**
       * Send one action. Resolves to { ok, payload, error }; a failed write is
       * reported to the caller, which keeps the open form in place.
       */
      const dispatch = async (action) => {
        setState({ pending: action.action, error: null, notice: null })
        try {
          const response = await fetch(ACTION_URL, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ ...action, cwd: currentCwd() }),
          })
          const payload = await response.json().catch(() => ({}))
          if (!response.ok || payload.ok !== true) throw new Error(payload.message ?? `HTTP ${response.status}`)
          adopt(payload)
          if (payload.applied === 'restart') setState({ notice: 'restartHint' })
          setTimeout(() => { void load(true) }, 700)
          return { ok: true, payload, error: null }
        } catch (error) {
          const message = messageOf(error)
          setState({ error: message })
          return { ok: false, payload: null, error: message }
        } finally {
          setState({ pending: null })
        }
      }

      ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), 'mcp-skills: dictionaries')
      ctx.effect(() => {
        if (document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`) !== null) return () => {}
        const tag = document.createElement('style')
        tag.dataset.plugin = 'dsh-mcp-skills-board'
        tag.dataset.pluginCss = STYLE_ID
        tag.textContent = STYLES
        document.head.appendChild(tag)
        return () => { tag.remove() }
      }, 'mcp-skills: styles')

      // The sidebar is the primary entry: one click from anywhere. The same
      // component also renders inside the Plugins page's bundle section, where
      // the plugin manager draws the surrounding chrome (presentation differs).
      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        locale: NS,
        inject: () => ({
          presentation: 'panel',
          hooks: { board: source },
          load,
          dispatch,
        }),
      }, BoardSection))
      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 30,
        locale: NS,
        label: () => ctx.locale.bind(NS)('nav'),
      }, BoardNavIcon))

      // The Plugins page declares one keyed slot per bundle that brings its own
      // configuration; the bundle's own detail page renders it between the
      // description and the component rows.
      ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
        name: 'plugins.bundle.config',
        key: 'dsh-mcp-skills-board',
        locale: NS,
        inject: () => ({
          hooks: { board: source },
          load,
          dispatch,
        }),
      }, BoardSection))
    }

    exports.name = 'mcp-skills-client'
    exports.inject = ['slots', 'locale']
    exports.apply = apply
    return module.exports
  },
})

import { mkdtemp, mkdir, writeFile, readFile, readdir, stat, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

const PLUGIN = new URL('../lib/index.js', import.meta.url).href
const createHashForTest = (text) => createHash('sha256').update(text, 'utf8').digest('hex')
const packageFile = (path, content) => ({ path, data: Buffer.isBuffer(content) ? content.toString('base64') : Buffer.from(content, 'utf8').toString('base64') })
const home = await mkdtemp(join(tmpdir(), 'mcp-skills-test-'))
const profileDir = join(home, 'profiles', 'test')
await mkdir(profileDir, { recursive: true })
await writeFile(join(profileDir, 'package.json'), JSON.stringify({ name: 'p', dsh: { profile: { bundles: ['dsh-mcp-skills-board'], patchReload: 'live' } } }))
const patchPath = join(profileDir, 'cordis.patch.yml')
await writeFile(patchPath, '# user comment before\n- insert:\n    - id: keep-me\n      name: keep-me\n')

const routes = []
let rejection
let loaderEntries = []
const ctx = {
  inject(services, cb) { cb({ effect(fn) { fn(); return () => {} }, webServer: { register(def) { routes.push(def); return () => {} } } }) },
  effect(fn) { fn(); return () => {} },
  get(name) {
    if (name === 'connection') return { requestRejection: () => rejection }
    if (name === 'tools') return { schemas: () => [] }
    if (name === 'loader') return { entries: () => loaderEntries }
    return undefined
  },
}
const plugin = await import(PLUGIN + '?t=' + Date.now())
plugin.apply(ctx, { dshHome: home, agentsHome: join(home, 'agents'), projectRoot: home, skillRoots: [] })

async function call(method, path, body) {
  const req = {
    method,
    url: path,
    headers: { 'content-type': 'application/json' },
    async *[Symbol.asyncIterator]() { if (body !== undefined) yield Buffer.from(JSON.stringify(body)) },
  }
  const res = { statusCode: 0, headers: {}, payload: '', setHeader(k, v) { this.headers[k] = v }, end(payload) { this.payload = payload ?? '' } }
  const route = routes.find(candidate => candidate.path === path.split('?')[0])
  assert.ok(route, `route not registered: ${path}`)
  await route.handler(req, res)
  return { status: res.statusCode, json: res.payload ? JSON.parse(res.payload) : null }
}

// 1. state
let result = await call('GET', '/mcp-skills/state')
assert.equal(result.status, 200)
assert.equal(result.json.skills.length, 0)
assert.equal(result.json.profile.patchReload, 'live')
assert.equal(result.json.configPath, join(home, 'mcp-skills.json'))
console.log('1 state ok:', result.json.groups.map(g => g.id).join(','))

// 2. add a stdio server
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save',
  server: { name: 'github', transport: 'stdio', enabled: true, command: 'npx', args: ['-y', '@modelcontextprotocol/server-github'], env: { GITHUB_TOKEN: 'x' }, cwd: '', url: '', headers: {}, toolCallTimeoutMs: 60000 },
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.mcp.length, 1)
assert.equal(result.json.mcp[0].serverName, 'github')
assert.equal(result.json.mcp[0].missing, true)
assert.equal(result.json.mcp[0].managed, true)
const config = JSON.parse(await readFile(join(home, 'mcp-skills.json'), 'utf8'))
assert.equal(config.servers.length, 1)
const mode = (await stat(join(home, 'mcp-skills.json'))).mode & 0o777
if (process.platform === 'win32') {
  assert.equal(mode & 0o200, 0o200, 'config remains owner-writable on Windows')
} else {
  assert.equal(mode, 0o600, 'config permissions')
}
let patch = await readFile(patchPath, 'utf8')
assert.match(patch, /keep-me/)
assert.match(patch, /# >>> dsh-mcp-skills/)
assert.match(patch, /id: "mcp-github"/)
console.log('2 add ok; patch mode/block ok')

// 2a. Windows-style MCP cwd survives sidecar JSON and YAML patch rendering.
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save',
  server: {
    name: 'windows-cwd', transport: 'stdio', enabled: true, command: 'node', args: [], env: {},
    cwd: 'C:\\Users\\Alice\\Workspace', url: '', headers: {}, toolCallTimeoutMs: 60000,
  },
})
assert.equal(result.status, 200, JSON.stringify(result.json))
const windowsCwdConfig = JSON.parse(await readFile(join(home, 'mcp-skills.json'), 'utf8'))
assert.equal(windowsCwdConfig.servers.find(server => server.name === 'windows-cwd')?.cwd, 'C:\\Users\\Alice\\Workspace')
patch = await readFile(patchPath, 'utf8')
assert.ok(patch.includes('cwd: "C:\\\\Users\\\\Alice\\\\Workspace"'), 'Windows cwd must remain escaped in the YAML patch')
result = await call('POST', '/mcp-skills/action', { action: 'mcp-remove', id: 'mcp-windows-cwd' })
assert.equal(result.status, 200)
console.log('2a Windows-style MCP cwd round-trips through JSON and YAML ok')

// 3. toggle off
result = await call('POST', '/mcp-skills/action', { action: 'mcp-toggle', id: 'mcp-github', enabled: false })
assert.equal(result.status, 200)
assert.equal(result.json.mcp[0].enabled, false)
patch = await readFile(patchPath, 'utf8')
assert.match(patch, /disabled: true/)
console.log('3 toggle ok')

// 4. edit + rename
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save', previousName: 'github',
  server: { name: 'github-2', transport: 'stdio', enabled: true, command: 'npx', args: [], env: {}, cwd: '', url: '', headers: {}, toolCallTimeoutMs: 30000 },
})
assert.equal(result.status, 200, JSON.stringify(result.json))
patch = await readFile(patchPath, 'utf8')
assert.match(patch, /id: "mcp-github-2"/)
assert.doesNotMatch(patch, /id: "mcp-github"/)
console.log('4 edit+rename ok')

// 5. duplicate name rejected
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save',
  server: { name: 'github-2', transport: 'stdio', enabled: true, command: 'echo', args: [], env: {}, cwd: '', url: '', headers: {} },
})
assert.equal(result.status, 409)
console.log('5 duplicate rejected ok')

// 6. remove
result = await call('POST', '/mcp-skills/action', { action: 'mcp-remove', id: 'mcp-github-2' })
assert.equal(result.status, 200)
assert.equal(result.json.mcp.length, 0)
patch = await readFile(patchPath, 'utf8')
assert.doesNotMatch(patch, /# >>> dsh-mcp-skills/)
assert.match(patch, /# user comment before/)
assert.match(patch, /keep-me/)
console.log('6 remove ok; user content preserved')

// 7. skills
await mkdir(join(home, 'skills', 'demo'), { recursive: true })
await writeFile(join(home, 'skills', 'demo', 'SKILL.md'), '---\nname: demo\ndescription: A demo skill\nwhenToUse: testing\n---\nBody line\n')
await mkdir(join(home, 'skills', 'demo', 'agents'), { recursive: true })
await mkdir(join(home, 'skills', 'demo', 'assets'), { recursive: true })
const demoIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path fill="#0ACF83" d="M0 0h10v10H0z"/></svg>'
await writeFile(join(home, 'skills', 'demo', 'agents', 'openai.yaml'), 'interface:\n  icon_small: "./assets/icon.svg"\n  icon_large: "./assets/large.png"\n')
await writeFile(join(home, 'skills', 'demo', 'assets', 'icon.svg'), demoIcon)
await writeFile(join(home, 'skills', 'demo', 'assets', 'large.png'), Buffer.from([0x89, 0x50, 0x4e, 0x47]))
result = await call('GET', '/mcp-skills/state')
assert.equal(result.json.skills.length, 1)
assert.equal(result.json.skills[0].name, 'demo')
assert.equal(result.json.skills[0].modelInvocable, true)
assert.equal(result.json.skills[0].iconDataUrl, `data:image/svg+xml;base64,${Buffer.from(demoIcon).toString('base64')}`, 'Codex skill icons retain their original color asset')
await writeFile(join(home, 'skills', 'demo', 'agents', 'openai.yaml'), 'interface:\n  icon_small: "./assets/missing.svg"\n  icon_large: "./assets/large.png"\n')
result = await call('GET', '/mcp-skills/state')
assert.equal(result.json.skills[0].iconDataUrl, `data:image/png;base64,${Buffer.from([0x89, 0x50, 0x4e, 0x47]).toString('base64')}`, 'large icon is used when the small icon is unavailable')
await writeFile(join(home, 'outside.svg'), demoIcon)
await writeFile(join(home, 'skills', 'demo', 'agents', 'openai.yaml'), 'interface:\n  icon_small: "../../outside.svg"\n')
result = await call('GET', '/mcp-skills/state')
assert.equal(result.json.skills[0].iconDataUrl, null, 'skill icon paths cannot read files outside the skill directory')
await writeFile(join(home, 'skills', 'demo', 'agents', 'openai.yaml'), 'interface:\n  icon_small: "./assets/icon.svg"\n')
const skillPath = join(home, 'skills', 'demo', 'SKILL.md')
result = await call('POST', '/mcp-skills/action', { action: 'skill', id: skillPath, model: false, user: true })
assert.equal(result.status, 200)
assert.equal(result.json.skills[0].modelInvocable, false)
assert.match(await readFile(skillPath, 'utf8'), /disable-model-invocation: true/)
console.log('7 skill toggle ok')

// 8. badge http server
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save',
  server: { name: 'web', transport: 'streamable-http', enabled: false, command: '', args: [], env: {}, cwd: '', url: 'https://example.com/mcp', headers: { Authorization: 'Bearer t' }, toolCallTimeoutMs: 60000 },
})
assert.equal(result.status, 200, JSON.stringify(result.json))
patch = await readFile(patchPath, 'utf8')
assert.match(patch, /transport: "streamable-http"/)
assert.match(patch, /url: "https:\/\/example.com\/mcp"/)
console.log('8 http server ok')

// 9. auth rejection
rejection = 401
result = await call('GET', '/mcp-skills/state')
assert.equal(result.status, 401)
rejection = undefined
console.log('9 auth fence ok')

// 10. skill create
result = await call('GET', '/mcp-skills/state')
assert.ok(Array.isArray(result.json.roots))
assert.equal(result.json.roots.find(root => root.id === 'user-dsh').writable, true)
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-create',
  root: 'user-dsh',
  name: 'release-helper',
  description: '帮助整理发布说明',
  whenToUse: '准备发版时',
  body: '# 发布说明\n\n按提交记录整理。',
  model: true,
  user: true,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
const createdPath = join(home, 'skills', 'release-helper', 'SKILL.md')
const created = await readFile(createdPath, 'utf8')
assert.match(created, /^---\nname: release-helper\n/)
assert.match(created, /description: 帮助整理发布说明/)
assert.match(created, /whenToUse: 准备发版时/)
assert.match(created, /# 发布说明/)
assert.equal(result.json.skills.length, 2)
console.log('10 skill create ok')

// 11. skill read + save (unknown frontmatter keys are preserved)
await writeFile(createdPath, created.replace('---\n\n', 'license: MIT\n---\n\n'))
result = await call('POST', '/mcp-skills/action', { action: 'skill-read', id: createdPath })
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.skill.name, 'release-helper')
assert.match(result.json.skill.body, /# 发布说明/)
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-save',
  id: createdPath,
  description: '更新后的描述',
  whenToUse: '',
  body: '新的正文',
  model: false,
  user: true,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
const saved = await readFile(createdPath, 'utf8')
assert.match(saved, /description: 更新后的描述/)
assert.match(saved, /disable-model-invocation: true/)
assert.match(saved, /license: MIT/)
assert.match(saved, /新的正文/)
assert.doesNotMatch(saved, /whenToUse:/)

// 12. invalid skill name is refused
result = await call('POST', '/mcp-skills/action', { action: 'skill-create', root: 'user-dsh', name: 'Bad Name', description: 'x', model: true, user: true })
assert.equal(result.status, 409)
console.log('11-12 skill read/save/validation ok')

// 13. folder browse route
await mkdir(join(home, 'browse-dir', 'sub'), { recursive: true })
result = await call('GET', `/mcp-skills/browse?path=${encodeURIComponent(join(home, 'browse-dir'))}`)
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.path, join(home, 'browse-dir'))
assert.ok(result.json.entries.some(entry => entry.name === 'sub' && entry.path === join(home, 'browse-dir', 'sub')))
assert.ok(Array.isArray(result.json.roots) && result.json.roots.length > 0)
console.log('13 browse ok')

// 14. create a skill inside a chosen subfolder of a writable root
await mkdir(join(home, 'skills', 'team'), { recursive: true })
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-create',
  rootPath: join(home, 'skills', 'team'),
  name: 'browse-made',
  description: '在子目录里创建',
  model: true,
  user: true,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.ok((await stat(join(home, 'skills', 'team', 'browse-made', 'SKILL.md'))).isFile())

result = await call('POST', '/mcp-skills/action', {
  action: 'skill-create',
  rootPath: join(home, 'outside'),
  name: 'nope',
  description: 'x',
  model: true,
  user: true,
})
assert.equal(result.status, 409)
console.log('14 chosen-folder create ok')


// 15. @env references stay out of the patch file
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save',
  server: { name: 'envref', transport: 'stdio', enabled: true, command: 'npx', args: [], env: { TOKEN: '@env:GITHUB_TOKEN' }, cwd: '', url: '', headers: {}, toolCallTimeoutMs: 60000 },
})
assert.equal(result.status, 200, JSON.stringify(result.json))
patch = await readFile(patchPath, 'utf8')
assert.match(patch, /"TOKEN": !!js process\.env\.GITHUB_TOKEN/)
assert.doesNotMatch(patch, /"@env:/)
console.log('15 env reference ok')

// 16. JSON import (Claude/Cursor shape) + duplicate skip
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-import',
  text: JSON.stringify({ mcpServers: {
    imported_stdio: { command: 'npx', args: ['-y', 'pkg'], env: { A: '1' } },
    imported_http: { url: 'https://example.com/mcp', headers: { Authorization: 'Bearer t' } },
  } }),
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.deepEqual(result.json.importResult.added.sort(), ['imported_http', 'imported_stdio'])
assert.equal(result.json.importResult.skipped.length, 0)
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-import',
  text: JSON.stringify({ mcpServers: { imported_stdio: { command: 'npx' } } }),
})
assert.equal(result.json.importResult.added.length, 0)
assert.equal(result.json.importResult.skipped[0].reason, 'name already in use')
console.log('16 json import ok')

// 17. Codex TOML import
const codexToml = `
[mcp_servers.codex_demo]
command = "npx"
args = ["-y", "@example/server"]
env = { DEMO = "1" }
enabled = false
tool_timeout_sec = 45
cwd = 'C:\\Users\\alice\\codex-workspace'

[mcp_servers.codex_http]
url = "https://example.com/mcp"
http_headers = { Authorization = "Bearer t" }
`
result = await call('POST', '/mcp-skills/action', { action: 'mcp-import', text: codexToml })
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.deepEqual(result.json.importResult.added.sort(), ['codex_demo', 'codex_http'])
patch = await readFile(patchPath, 'utf8')
assert.match(patch, /transport: "streamable-http"/)
assert.match(patch, /toolCallTimeoutMs: 45000/)
const codexConfig = JSON.parse(await readFile(join(home, 'mcp-skills.json'), 'utf8'))
assert.equal(codexConfig.servers.find(server => server.name === 'codex_demo')?.cwd, 'C:\\Users\\alice\\codex-workspace')
console.log('17 codex toml import ok')

// 17a. argv entries are preserved exactly: an empty entry and entries with
// leading/trailing spaces survive import, the sidecar and the patch block.
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-import',
  text: JSON.stringify({ mcpServers: {
    argv_exact: { command: 'node', args: ['--label=', '', ' padded ', '  '] },
  } }),
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.deepEqual(result.json.importResult.added, ['argv_exact'])
const argvConfig = JSON.parse(await readFile(join(home, 'mcp-skills.json'), 'utf8'))
assert.deepEqual(
  argvConfig.servers.find(server => server.name === 'argv_exact')?.args,
  ['--label=', '', ' padded ', '  '],
)
patch = await readFile(patchPath, 'utf8')
const renderedArgs = ['- "--label="', '- ""', '- " padded "', '- "  "'].map(entry => patch.indexOf(entry))
assert.ok(renderedArgs.every(index => index >= 0), 'every argv entry is rendered unchanged in the patch block')
assert.deepEqual(renderedArgs, [...renderedArgs].sort((left, right) => left - right), 'argv order is preserved')
console.log('17a argv entries preserved exactly ok')

// 18. export snapshot
result = await call('POST', '/mcp-skills/action', { action: 'mcp-export' })
assert.equal(result.status, 200)
assert.equal(result.json.export.format, 'dsh-mcp-skills-board')
const exported = result.json.export.servers.find(server => server.name === 'envref')
assert.ok(exported, 'export includes envref')
assert.equal(exported.env.TOKEN, '@env:GITHUB_TOKEN')
console.log('18 export ok')

// 19. skill rename / duplicate / delete
await mkdir(join(home, 'skills', 'ops-skill'), { recursive: true })
const opsFile = join(home, 'skills', 'ops-skill', 'SKILL.md')
await writeFile(opsFile, '---\nname: ops-skill\ndescription: ops\nlicense: MIT\n---\nBody\n')
result = await call('POST', '/mcp-skills/action', { action: 'skill-rename', id: opsFile, name: 'ops-renamed' })
assert.equal(result.status, 200, JSON.stringify(result.json))
const renamed = join(home, 'skills', 'ops-renamed', 'SKILL.md')
assert.ok((await stat(renamed)).isFile())
const renamedText = await readFile(renamed, 'utf8')
assert.match(renamedText, /^---\nname: ops-renamed\n/)
assert.match(renamedText, /license: MIT/)

result = await call('POST', '/mcp-skills/action', { action: 'skill-duplicate', id: renamed, name: 'ops-copy' })
assert.equal(result.status, 200, JSON.stringify(result.json))
const copied = join(home, 'skills', 'ops-copy', 'SKILL.md')
assert.match(await readFile(copied, 'utf8'), /name: ops-copy/)

result = await call('POST', '/mcp-skills/action', { action: 'skill-delete', id: copied })
assert.equal(result.status, 200, JSON.stringify(result.json))
let gone = false
try { await stat(copied) } catch { gone = true }
assert.ok(gone, 'deleted file is gone')
console.log('19 skill rename/copy/delete ok')

// 20. composed managed row reports the sidecar source text, not the evaluated config
loaderEntries = [{
  id: 'tree-envref',
  options: {
    id: 'mcp-envref',
    name: '@deepseek-ai/dsh-mcp-client',
    config: { serverName: 'envref', transport: 'stdio', command: 'npx', args: [], env: { TOKEN: { expression: 'process.env.GITHUB_TOKEN' } }, toolCallTimeoutMs: 60000 },
  },
  disabled: false,
}]
result = await call('GET', '/mcp-skills/state')
const envrefRow = result.json.mcp.find(row => row.serverName === 'envref')
assert.ok(envrefRow, 'composed managed row is present')
assert.equal(envrefRow.managed, true)
assert.equal(envrefRow.config.env.TOKEN, '@env:GITHUB_TOKEN', 'sidecar value wins over the evaluated config')
loaderEntries = []
console.log('20 composed row keeps sidecar values ok')

// 21. external rows with unevaluated !!js values still get a readable detail
loaderEntries = [
  {
    id: 'tree-box',
    options: {
      id: 'mcp-box',
      name: '@deepseek-ai/dsh-mcp-client',
      config: {
        serverName: 'box',
        transport: 'streamable-http',
        url: { __jsExpr: "process.env.BOX_MCP_URL || 'https://mcp.box.simular.ai/mcp'" },
        headers: { Authorization: { __jsExpr: 'ctx.boxAuth.authorization' } },
        toolCallTimeoutMs: 180000,
      },
    },
    disabled: false,
  },
  {
    id: 'tree-dynstdio',
    options: {
      id: 'mcp-dynstdio',
      name: '@deepseek-ai/dsh-mcp-client',
      config: {
        serverName: 'dynstdio',
        transport: 'stdio',
        command: { __jsExpr: "process.env.DEMO_BIN || 'npx'" },
        args: ['-y', { __jsExpr: 'process.env.DEMO_PKG' }],
        toolCallTimeoutMs: 60000,
      },
    },
    disabled: false,
  },
]
result = await call('GET', '/mcp-skills/state')
const boxRow = result.json.mcp.find(row => row.serverName === 'box')
assert.ok(boxRow, 'external box row present')
assert.equal(boxRow.managed, false)
assert.doesNotMatch(boxRow.detail, /\[object Object\]/, 'box detail has no [object Object]')
assert.match(boxRow.detail, /mcp\.box\.simular\.ai/, 'box detail keeps the url text')
const dynRow = result.json.mcp.find(row => row.serverName === 'dynstdio')
assert.ok(dynRow, 'external stdio row present')
assert.doesNotMatch(dynRow.detail, /\[object Object\]/, 'stdio detail has no [object Object]')
assert.match(dynRow.detail, /!js process\.env\.DEMO_BIN/, 'unevaluated command shows its expression')
assert.match(dynRow.detail, /-y/)
loaderEntries = []
console.log('21 js expression details ok')

// 22. a host that dropped connection.requestRejection (DSH 0.2.2-rc.2+) still serves the board
const newHostRoutes = []
const newHostCtx = {
  inject(services, cb) { cb({ effect(fn) { fn(); return () => {} }, webServer: { register(def) { newHostRoutes.push(def); return () => {} } } }) },
  effect(fn) { fn(); return () => {} },
  get(name) {
    // The service is composed, but the admission method moved to the webserver.
    if (name === 'connection') return {}
    if (name === 'tools') return { schemas: () => [] }
    if (name === 'loader') return { entries: () => [] }
    return undefined
  },
}
const newHostPlugin = await import(PLUGIN + '?t=' + Date.now())
newHostPlugin.apply(newHostCtx, { dshHome: home, agentsHome: join(home, 'agents'), projectRoot: home, skillRoots: [] })
for (const [method, path] of [['GET', '/mcp-skills/state'], ['GET', '/mcp-skills/browse'], ['POST', '/mcp-skills/action']]) {
  const req = { method, url: path, headers: { 'content-type': 'application/json' }, async *[Symbol.asyncIterator]() { yield Buffer.from('{"action":"mcp-export"}') } }
  const res = { statusCode: 0, headers: {}, payload: '', setHeader(k, v) { this.headers[k] = v }, end(payload) { this.payload = payload ?? '' } }
  await newHostRoutes.find(route => route.path === path).handler(req, res)
  assert.notEqual(res.statusCode, 403, method + ' ' + path + ' must not be fenced off when the host owns admission')
}
console.log('22 host without requestRejection ok')

// 23. local skill import preview validates without writing
const importSkill = '\uFEFF---\r\nname: portable-sample\r\ndescription: Imported for testing\r\nlicense: MIT\r\n---\r\n\r\n# Portable sample\r\n\r\nSee [the reference](references/guide.md).\r\n'
result = await call('POST', '/mcp-skills/action', { action: 'skill-import-preview', content: importSkill })
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.skillImportPreview.name, 'portable-sample')
assert.equal(result.json.skillImportPreview.description, 'Imported for testing')
assert.equal(result.json.skillImportPreview.byteLength, Buffer.byteLength(importSkill))
assert.equal(result.json.skillImportPreview.contentHash.length, 64)
assert.match(result.json.skillImportPreview.warnings.join(' '), /companion files/i)
const importHash = result.json.skillImportPreview.contentHash
const importTarget = join(home, 'skills', 'portable-sample', 'SKILL.md')
const importRootKey = result.json.roots.find(root => root.id === 'user-dsh')?.key
assert.equal(typeof importRootKey, 'string')
await assert.rejects(stat(importTarget), { code: 'ENOENT' }, 'preview must not write files')
console.log('23 skill import preview is read-only and reports dependencies ok')

// UTF-8 byte limits are measured in bytes, including for multi-byte source text.
const maxImportBytes = 512 * 1024
const unicodeImportPrefix = '---\nname: unicode-boundary\ndescription: Multi-byte boundary\n---\n'
const unicodePrefixBytes = Buffer.byteLength(unicodeImportPrefix, 'utf8')
const unicodeFillBytes = maxImportBytes - unicodePrefixBytes
const unicodeBoundaryContent = unicodeImportPrefix
  + '界'.repeat(Math.floor(unicodeFillBytes / Buffer.byteLength('界', 'utf8')))
  + 'x'.repeat(unicodeFillBytes % Buffer.byteLength('界', 'utf8'))
assert.equal(Buffer.byteLength(unicodeBoundaryContent, 'utf8'), maxImportBytes)
result = await call('POST', '/mcp-skills/action', { action: 'skill-import-preview', content: unicodeBoundaryContent })
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.skillImportPreview.byteLength, Buffer.byteLength(unicodeBoundaryContent, 'utf8'))
result = await call('POST', '/mcp-skills/action', { action: 'skill-import-preview', content: `${unicodeBoundaryContent}x` })
assert.equal(result.status, 409, 'a multi-byte file one byte over the limit must be rejected')
console.log('23a multi-byte UTF-8 import size boundary is measured in bytes ok')

// 24. skill import revalidates the preview hash and refuses existing targets
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: importRootKey, content: importSkill, contentHash: importHash,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.importedSkill.name, 'portable-sample')
assert.equal(result.json.importedSkill.path, importTarget)
assert.equal(await readFile(importTarget, 'utf8'), importSkill)
assert.equal(result.json.skills.filter(skill => skill.name === 'portable-sample').length, 1)
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: importRootKey, content: importSkill, contentHash: '0'.repeat(64),
})
assert.equal(result.status, 409)
assert.equal(await readFile(importTarget, 'utf8'), importSkill, 'hash mismatch must preserve the imported file')
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: importRootKey, content: importSkill, contentHash: importHash,
})
assert.equal(result.status, 409, 'a duplicate skill must not be overwritten')
assert.equal(await readFile(importTarget, 'utf8'), importSkill)
console.log('24 skill import verifies hash, reads back, and refuses overwrite ok')

// Concurrent requests for the same destination leave one complete file and reject the other.
const raceContentA = importSkill.replace('portable-sample', 'parallel-import').replace('Imported for testing', 'First concurrent import')
const raceContentB = importSkill.replace('portable-sample', 'parallel-import').replace('Imported for testing', 'Second concurrent import')
const raceResults = await Promise.all([raceContentA, raceContentB].map(content => call('POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: importRootKey, content, contentHash: createHashForTest(content),
})))
assert.equal(raceResults.filter(item => item.status === 200).length, 1, 'one concurrent import must win')
assert.equal(raceResults.filter(item => item.status === 409).length, 1, 'the competing import must conflict')
const raceTarget = join(home, 'skills', 'parallel-import', 'SKILL.md')
const raceWritten = await readFile(raceTarget, 'utf8')
assert.ok(raceWritten === raceContentA || raceWritten === raceContentB, 'the destination contains one complete source')
assert.equal(createHashForTest(raceWritten), raceResults.find(item => item.status === 200).json.importedSkill.contentHash)
console.log('24a concurrent skill imports keep a complete winner without overwrite ok')

// 25. invalid skill imports and read-only roots leave the filesystem unchanged
for (const invalid of [
  '',
  '---\ndescription: Missing name\n---\nBody\n',
  '---\nname: bad name\ndescription: Invalid name\n---\nBody\n',
  '---\nname: duplicate-name\nname: duplicate-name\ndescription: Duplicate name\n---\nBody\n',
  '---\nname: no-description\n---\nBody\n',
]) {
  result = await call('POST', '/mcp-skills/action', { action: 'skill-import-preview', content: invalid })
  assert.equal(result.status, 409, JSON.stringify(result.json))
}
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: JSON.stringify(['bundled', '/bundled']), content: importSkill, contentHash: importHash,
})
assert.equal(result.status, 409)
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: importRootKey, content: importSkill, contentHash: '1'.repeat(64),
})
assert.equal(result.status, 409)
console.log('25 invalid skill imports and read-only roots rejected ok')

// 25a. complete Skill package import preserves companion files and bytes
const packageFiles = [
  packageFile('portable-package/SKILL.md', '---\nname: portable-package\ndescription: A complete package\n---\n\n# Package\n\nSee [the guide](references/guide.md).\n'),
  packageFile('portable-package/scripts/run.sh', '#!/bin/sh\nprintf package\n'),
  packageFile('portable-package/references/guide.md', '# Guide\n\nKeep this file.\n'),
  packageFile('portable-package/assets/icon.bin', Buffer.from([0, 1, 2, 255, 128, 64])),
]
result = await call('POST', '/mcp-skills/action', { action: 'skill-package-import-preview', files: packageFiles })
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.skillPackageImportPreview.name, 'portable-package')
assert.equal(result.json.skillPackageImportPreview.fileCount, 4)
assert.equal(result.json.skillPackageImportPreview.files.map(file => file.path).join(','), 'assets/icon.bin,references/guide.md,scripts/run.sh,SKILL.md')
assert.equal(result.json.skillPackageImportPreview.byteLength, 169)
assert.equal(result.json.skillPackageImportPreview.contentHash.length, 64)
const packageHash = result.json.skillPackageImportPreview.contentHash
const packageRootKey = result.json.roots.find(root => root.id === 'user-dsh')?.key
const packageTarget = join(home, 'skills', 'portable-package')
await assert.rejects(stat(join(packageTarget, 'SKILL.md')), { code: 'ENOENT' }, 'package preview must not write files')
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-package-import', rootKey: packageRootKey, files: packageFiles, packageHash,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.importedSkillPackage.fileCount, 4)
assert.equal(await readFile(join(packageTarget, 'SKILL.md'), 'utf8'), '---\nname: portable-package\ndescription: A complete package\n---\n\n# Package\n\nSee [the guide](references/guide.md).\n')
assert.equal(await readFile(join(packageTarget, 'scripts/run.sh'), 'utf8'), '#!/bin/sh\nprintf package\n')
assert.deepEqual([...await readFile(join(packageTarget, 'assets/icon.bin'))], [0, 1, 2, 255, 128, 64])
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-package-import', rootKey: packageRootKey, files: packageFiles, packageHash: '0'.repeat(64),
})
assert.equal(result.status, 409)
assert.equal(await readFile(join(packageTarget, 'references/guide.md'), 'utf8'), '# Guide\n\nKeep this file.\n')
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-package-import', rootKey: packageRootKey, files: packageFiles, packageHash,
})
assert.equal(result.status, 409, 'an existing package must not be overwritten')
assert.equal(await readFile(join(packageTarget, 'SKILL.md'), 'utf8'), '---\nname: portable-package\ndescription: A complete package\n---\n\n# Package\n\nSee [the guide](references/guide.md).\n')
assert.deepEqual([...await readFile(join(packageTarget, 'assets/icon.bin'))], [0, 1, 2, 255, 128, 64])
const emptyConflictFiles = [packageFile('portable-package-empty/SKILL.md', '---\nname: portable-package-empty\ndescription: Empty destination conflict\n---\n')]
const emptyConflictTarget = join(home, 'skills', 'portable-package-empty')
await mkdir(emptyConflictTarget)
result = await call('POST', '/mcp-skills/action', { action: 'skill-package-import-preview', files: emptyConflictFiles })
assert.equal(result.status, 200, JSON.stringify(result.json))
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-package-import', rootKey: packageRootKey, files: emptyConflictFiles,
  packageHash: result.json.skillPackageImportPreview.contentHash,
})
assert.equal(result.status, 409, 'an existing empty package directory must not be replaced')
assert.deepEqual(await readdir(emptyConflictTarget), [])
for (const invalidFiles of [
  [packageFile('portable-package/SKILL.md', packageFiles[0].data), packageFile('../outside.txt', 'no')],
  [packageFiles[0], packageFile('portable-package/SKILL.md', 'duplicate')],
  [packageFile('portable-package/other.md', '---\nname: other\ndescription: Other\n---\n')],
  [packageFile('portable-package/extra/SKILL.md', '---\nname: nested\ndescription: Nested\n---\n')],
]) {
  result = await call('POST', '/mcp-skills/action', { action: 'skill-package-import-preview', files: invalidFiles })
  assert.equal(result.status, 409, JSON.stringify(result.json))
}
console.log('25a complete Skill package import preserves companion files and rejects unsafe packages ok')

// 25b. Directory-style Skill lifecycle keeps the complete package intact.
const lifecycleContent = '---\nname: lifecycle-package\ndescription: Lifecycle package\n---\n\n# Lifecycle\n'
const lifecycleFiles = [
  packageFile('lifecycle-package/SKILL.md', lifecycleContent),
  packageFile('lifecycle-package/references/guide.md', '# Guide\n'),
  packageFile('lifecycle-package/scripts/run.sh', '#!/bin/sh\nprintf lifecycle\n'),
]
result = await call('POST', '/mcp-skills/action', { action: 'skill-package-import-preview', files: lifecycleFiles })
assert.equal(result.status, 200, JSON.stringify(result.json))
const lifecycleHash = result.json.skillPackageImportPreview.contentHash
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-package-import', rootKey: packageRootKey, files: lifecycleFiles, packageHash: lifecycleHash,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
const lifecyclePath = join(home, 'skills', 'lifecycle-package', 'SKILL.md')
result = await call('POST', '/mcp-skills/action', { action: 'skill-rename', id: lifecyclePath, name: 'lifecycle-renamed' })
assert.equal(result.status, 200, JSON.stringify(result.json))
const lifecycleRenamed = join(home, 'skills', 'lifecycle-renamed')
assert.equal(await readFile(join(lifecycleRenamed, 'references/guide.md'), 'utf8'), '# Guide\n')
assert.equal(await readFile(join(lifecycleRenamed, 'scripts/run.sh'), 'utf8'), '#!/bin/sh\nprintf lifecycle\n')
await assert.rejects(stat(join(home, 'skills', 'lifecycle-package')), { code: 'ENOENT' })
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-duplicate', id: join(lifecycleRenamed, 'SKILL.md'), name: 'lifecycle-copy',
})
assert.equal(result.status, 200, JSON.stringify(result.json))
const lifecycleCopy = join(home, 'skills', 'lifecycle-copy')
assert.equal(await readFile(join(lifecycleCopy, 'references/guide.md'), 'utf8'), '# Guide\n')
assert.equal(await readFile(join(lifecycleCopy, 'scripts/run.sh'), 'utf8'), '#!/bin/sh\nprintf lifecycle\n')
result = await call('POST', '/mcp-skills/action', { action: 'skill-delete', id: join(lifecycleCopy, 'SKILL.md') })
assert.equal(result.status, 200, JSON.stringify(result.json))
await assert.rejects(stat(lifecycleCopy), { code: 'ENOENT' })
console.log('25b complete Skill lifecycle preserves companion files across rename/copy/delete ok')

// 25c. UTF-8 byte limits are enforced for scanned Skills and generated bodies.
const oversizedUnicodePath = join(home, 'skills', 'oversized-unicode.md')
await writeFile(oversizedUnicodePath, `---\nname: oversized-unicode\ndescription: oversized\n---\n${'汉'.repeat(180000)}`)
result = await call('GET', '/mcp-skills/state')
assert.match(result.json.skills.find(skill => skill.path === oversizedUnicodePath)?.error ?? '', /file exceeds/)
await rm(oversizedUnicodePath, { force: true })
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-create', root: 'user-dsh', name: 'oversized-body', description: 'oversized', body: '汉'.repeat(100000), model: true, user: true,
})
assert.equal(result.status, 409)
console.log('25c UTF-8 byte limits for scanned Skills and generated bodies ok')

if (process.platform === 'darwin') {
  for (const files of [
    [packageFile('case-package/SKILL.md', lifecycleContent.replace('lifecycle-package', 'case-package')), packageFile('case-package/A.txt', 'upper'), packageFile('case-package/a.txt', 'lower')],
    [packageFile('unicode-package/SKILL.md', lifecycleContent.replace('lifecycle-package', 'unicode-package')), packageFile('unicode-package/é.txt', 'nfc'), packageFile('unicode-package/e\u0301.txt', 'nfd')],
  ]) {
    result = await call('POST', '/mcp-skills/action', { action: 'skill-package-import-preview', files })
    assert.equal(result.status, 409, JSON.stringify(result.json))
  }
  console.log('25d macOS package collision checks ok')
}

if (process.platform === 'win32') {
  const windowsReservedFiles = [packageFile('con/SKILL.md', '---\nname: con\ndescription: reserved\n---\n')]
  result = await call('POST', '/mcp-skills/action', { action: 'skill-package-import-preview', files: windowsReservedFiles })
  assert.equal(result.status, 409, JSON.stringify(result.json))
  result = await call('POST', '/mcp-skills/action', {
    action: 'skill-create', root: 'user-dsh', name: 'con', description: 'reserved', body: '', model: true, user: true,
  })
  assert.equal(result.status, 409)
  console.log('25e Windows reserved Skill names rejected ok')
}

// 26. repeated root ids still point to the exact selected custom root
const customRoots = [join(home, 'custom-a'), join(home, 'custom-b')]
const customRoutes = []
const customCtx = {
  ...ctx,
  inject(services, cb) { cb({ effect(fn) { fn(); return () => {} }, webServer: { register(def) { customRoutes.push(def); return () => {} } } }) },
}
const customPlugin = await import(PLUGIN + '?t=' + Date.now())
customPlugin.apply(customCtx, { dshHome: home, agentsHome: join(home, 'agents'), projectRoot: home, skillRoots: customRoots })
const customStateRoute = customRoutes.find(route => route.path === '/mcp-skills/state')
const customActionRoute = customRoutes.find(route => route.path === '/mcp-skills/action')
async function callCustom(route, method, path, body) {
  const req = { method, url: path, headers: { 'content-type': 'application/json' }, async *[Symbol.asyncIterator]() { if (body !== undefined) yield Buffer.from(JSON.stringify(body)) } }
  const res = { statusCode: 0, headers: {}, payload: '', setHeader(k, v) { this.headers[k] = v }, end(payload) { this.payload = payload ?? '' } }
  await route.handler(req, res)
  return { status: res.statusCode, json: res.payload ? JSON.parse(res.payload) : null }
}
const customState = await callCustom(customStateRoute, 'GET', '/mcp-skills/state')
const customRootRows = customState.json.roots.filter(root => root.id === 'custom')
assert.equal(customRootRows.length, 2)
assert.notEqual(customRootRows[0].key, customRootRows[1].key)
result = await callCustom(customActionRoute, 'POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: customRootRows[1].key,
  content: importSkill.replace('portable-sample', 'custom-root-proof'), contentHash: createHashForTest(importSkill.replace('portable-sample', 'custom-root-proof')),
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.importedSkill.path, join(customRoots[1], 'custom-root-proof', 'SKILL.md'))
console.log('26 repeated root ids import into the selected root ok')

// Workspace registry projects expose repeated project-dsh ids with distinct root keys.
const projectA = join(home, 'projects', 'project-a')
const projectB = join(home, 'projects', 'project-b')
await mkdir(projectA, { recursive: true })
await mkdir(projectB, { recursive: true })
const projectRoutes = []
const projectCtx = {
  ...ctx,
  inject(services, cb) { cb({ effect(fn) { fn(); return () => {} }, webServer: { register(def) { projectRoutes.push(def); return () => {} } } }) },
  get(name) {
    if (name === 'workspaceRegistry') return { list: () => [{ path: projectA }, { path: projectB }] }
    return ctx.get(name)
  },
}
const projectPlugin = await import(PLUGIN + '?t=' + Date.now())
projectPlugin.apply(projectCtx, { dshHome: home, agentsHome: join(home, 'agents'), projectRoot: home, skillRoots: [] })
const projectState = await callCustom(projectRoutes.find(route => route.path === '/mcp-skills/state'), 'GET', '/mcp-skills/state')
const projectRoots = projectState.json.roots.filter(root => root.id === 'project-dsh')
assert.equal(projectRoots.length, 2)
assert.notEqual(projectRoots[0].key, projectRoots[1].key)
const selectedProjectRoot = projectRoots.find(root => root.path === join(projectB, '.dsh', 'skills'))
assert.ok(selectedProjectRoot, 'the second project root appears in the workspace state')
const projectContent = importSkill.replace('portable-sample', 'selected-project-proof')
const projectAction = await callCustom(projectRoutes.find(route => route.path === '/mcp-skills/action'), 'POST', '/mcp-skills/action', {
  action: 'skill-import', rootKey: selectedProjectRoot.key,
  content: projectContent, contentHash: createHashForTest(projectContent),
})
assert.equal(projectAction.status, 200, JSON.stringify(projectAction.json))
assert.equal(projectAction.json.importedSkill.path, join(projectB, '.dsh', 'skills', 'selected-project-proof', 'SKILL.md'))
assert.equal(await readFile(projectAction.json.importedSkill.path, 'utf8'), projectContent)
console.log('27 repeated project-dsh ids import into the selected workspace ok')

// Startup-only profiles should report restart only after a managed MCP patch write.
await writeFile(join(profileDir, 'package.json'), JSON.stringify({ name: 'p', dsh: { profile: { bundles: ['dsh-mcp-skills-board'], patchReload: 'startup' } } }))
result = await call('POST', '/mcp-skills/action', {
  action: 'skill-create', root: 'user-dsh', name: 'startup-profile-skill', description: 'A synthetic Skill', body: 'Demo content.', model: true, user: true,
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(Object.hasOwn(result.json, 'applied'), false, 'Skill writes must not report MCP patch reload state')
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-save',
  server: { name: 'startup-demo', transport: 'stdio', enabled: true, command: 'node', args: [], env: {}, cwd: '', url: '', headers: {}, toolCallTimeoutMs: 60000 },
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.applied, 'restart', 'MCP patch writes need a restart on startup-only profiles')
result = await call('POST', '/mcp-skills/action', {
  action: 'mcp-import', text: JSON.stringify({ mcpServers: { 'startup-demo': { command: 'node' } } }), format: 'json',
})
assert.equal(result.status, 200, JSON.stringify(result.json))
assert.equal(result.json.importResult.skipped[0]?.name, 'startup-demo')
assert.equal(Object.hasOwn(result.json, 'applied'), false, 'no-op MCP imports must not report a patch reload')
console.log('28 restart notice is limited to MCP patch changes ok')

console.log('\nALL HOST TESTS PASSED')

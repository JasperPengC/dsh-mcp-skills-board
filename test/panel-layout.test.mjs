import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const source = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
const panelRule = source.match(/\.ms-root\.is-panel\s*\{([^}]*)\}/)?.[1]
const scrollRule = source.match(/\.ms-panel-scroll\s*\{([^}]*)\}/)?.[1]

assert.ok(panelRule, 'panel root CSS rule exists')
assert.match(panelRule, /\bflex:\s*1\s+1\s+auto\s*;/, 'panel root fills available flex height')
assert.match(panelRule, /\bmin-height:\s*0\s*;/, 'panel root can shrink inside the host flex layout')
assert.match(panelRule, /\bflex-direction:\s*column\s*;/, 'panel stacks controls and content vertically')
assert.doesNotMatch(panelRule, /\boverflow(?:-y)?:\s*(?:auto|scroll)\b/, 'panel controls stay outside the scroll area')
assert.ok(scrollRule, 'content scroll CSS rule exists')
assert.match(scrollRule, /\bmin-height:\s*0\s*;/, 'content can shrink within the panel')
assert.match(scrollRule, /\boverflow-y:\s*auto\s*;/, 'content scrolls when its list is taller')

assert.match(source, /function SkillImportDialog\(props\)/, 'skills can be imported through a dedicated preview dialog')
assert.match(source, /skill-import-preview/, 'the UI requests host-side validation before import')
assert.match(source, /TextDecoder\(['"]utf-8['"],\s*\{[^}]*fatal:\s*true[^}]*\}\)/, 'invalid UTF-8 files are rejected')
assert.match(source, /TextDecoder\(['"]utf-8['"],\s*\{[^}]*ignoreBOM:\s*true[^}]*\}\)/, 'UTF-8 BOM is preserved for preview and import')
assert.match(source, /skillImportReadError:/, 'invalid UTF-8 has a localized read error')
assert.throws(() => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.of(0xc3, 0x28)), TypeError, 'fatal decoding rejects malformed UTF-8')
assert.match(source, /skillImportTooLarge:\s*'[^']*512 KiB[^']*'/, 'oversized files have a distinct localized message')
assert.match(source, /file\.size > 512 \* 1024[\s\S]{0,100}skillImportTooLarge/, 'oversized files do not show an encoding error')
const importDialog = source.slice(source.indexOf('function SkillImportDialog(props)'), source.indexOf('function SkillEditorDialog(props)'))
assert.equal((importDialog.match(/catch \{\s*setError\(t\('formError'\)\)/g) ?? []).length, 2, 'preview and submit request failures are surfaced')
assert.equal((importDialog.match(/finally \{\s*setBusy\(false\)/g) ?? []).length, 3, 'file, package preview, and submit always clear the busy state')
assert.match(source, /ms-import-preview/, 'the selected source is shown as inert text')
assert.match(source, /companion files are not copied|伴随文件不会复制/i, 'single-file imports disclose missing companion files')
assert.match(source, /skill-package-import-preview/, 'package imports use a separate host preview action')
assert.match(source, /skill-package-import/, 'package imports use a separate host write action')
assert.match(source, /(?:['"])?webkitdirectory(?:['"])?\s*:\s*(['"]{2}|true)/, 'package imports use a directory picker')
assert.match(source, /skillPackageImportFiles/, 'package previews show a file manifest')
assert.match(source, /ms-import-files/, 'package previews use the shared import file list style')
assert.match(source, /skillPackageImportLimit:/, 'package limits are visible before selection')
assert.match(source, /Binary files are written byte-for-byte|二进制文件按原始字节写入/i, 'package binary handling is disclosed')
assert.match(source, /h\(Button, \{ size: 'sm', variant: 'primary',[\s\S]*?t\('newSkill'\)\)/, 'new skill action uses the shared compact toolbar size')
assert.match(source, /h\(Button, \{ size: 'sm', variant: 'primary',[\s\S]*?t\('addServer'\)\)/, 'add server action uses the shared compact toolbar size')
assert.match(source, /\.ms-toolbar-actions \.ms-btn \{[^}]*height:\s*34px\s*;/, 'toolbar buttons match the search input height')
assert.match(source, /\.ms-toolbar-actions \.ms-icon-btn \{[^}]*width:\s*34px[^}]*height:\s*34px\s*;/, 'toolbar refresh control matches the search input height')

const browserPathStart = source.indexOf('function writableRootOf(')
const browserPathEnd = source.indexOf('const SERVER_TEMPLATES', browserPathStart)
assert.ok(browserPathStart >= 0 && browserPathEnd > browserPathStart, 'browser path helpers exist')
const browserPaths = new Function(`${source.slice(browserPathStart, browserPathEnd)}; return { writableRootOf, dirnameOf }`)()
const windowsRoot = 'C:\\Users\\alice\\.dsh\\skills'
const windowsSkill = `${windowsRoot}\\demo\\SKILL.md`
assert.equal(browserPaths.writableRootOf([{ path: windowsRoot }], windowsSkill), windowsRoot, 'Windows backslash paths resolve to their writable skill root')
assert.equal(browserPaths.writableRootOf([{ path: windowsRoot }], `${windowsRoot}/demo/SKILL.md`), windowsRoot, 'mixed Windows path separators still resolve to their writable skill root')
assert.equal(browserPaths.writableRootOf([{ path: windowsRoot }], 'c:\\users\\ALICE\\.dsh\\skills\\demo\\SKILL.md'), windowsRoot, 'Windows root matching ignores drive and directory casing')
assert.equal(browserPaths.dirnameOf(windowsSkill), `${windowsRoot}\\demo`, 'Windows skill paths produce the containing directory')
assert.equal(browserPaths.dirnameOf('C:/SKILL.md'), 'C:/', 'a skill file directly under a drive root retains the drive root')
assert.equal(browserPaths.writableRootOf([{ path: 'C:\\' }], 'C:\\demo\\SKILL.md'), 'C:\\', 'drive-root skill directories are matched correctly')
assert.equal(browserPaths.writableRootOf([{ path: '/' }], '/demo/SKILL.md'), '/', 'POSIX root paths retain their root separator')

console.log('panel layout scroll contract ok')

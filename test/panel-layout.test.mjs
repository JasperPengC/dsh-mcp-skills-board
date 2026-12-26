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
assert.equal((importDialog.match(/finally \{\s*setBusy\(false\)/g) ?? []).length, 2, 'preview and submit always clear the busy state')
assert.match(source, /ms-import-preview/, 'the selected source is shown as inert text')
assert.match(source, /companion files are not copied|伴随文件不会复制/i, 'single-file imports disclose missing companion files')

console.log('panel layout scroll contract ok')

import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const source = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
const panelRule = source.match(/\.ms-root\.is-panel\s*\{([^}]*)\}/)?.[1]

assert.ok(panelRule, 'panel root CSS rule exists')
assert.match(panelRule, /\bflex:\s*1\s+1\s+auto\s*;/, 'panel root fills available flex height')
assert.match(panelRule, /\bmin-height:\s*0\s*;/, 'panel root can shrink inside the host flex layout')
assert.match(panelRule, /\boverflow-y:\s*auto\s*;/, 'panel root scrolls when its content is taller')
assert.match(source, /className:\s*presentation\s*===\s*'panel'\s*\?\s*'ms-root is-panel ms-scroll'/, 'panel root uses the existing scrollbar styling')

console.log('panel layout scroll contract ok')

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

console.log('panel layout scroll contract ok')

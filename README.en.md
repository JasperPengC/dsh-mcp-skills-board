<div align="center">

<img src="assets/icon.svg" width="76" height="76" alt="dsh-mcp-skills-board">

# dsh-mcp-skills-board

<p><b>Manage MCP servers and Agent Skills in DeepSeek Harness</b></p>

[![npm](https://img.shields.io/npm/v/dsh-mcp-skills-board?color=4f7cff&label=npm)](https://www.npmjs.com/package/dsh-mcp-skills-board)
[![license](https://img.shields.io/badge/license-MIT-4f7cff)](LICENSE)
[![DSH compatibility](https://img.shields.io/badge/DSH-compatibility%20matrix-4f7cff)](#supported-versions)
[中文](README.md)

</div>

Keep MCP configuration and skill files in one panel. Inspect server status, change skill invocation modes, import a local `SKILL.md`, and edit or organize existing items.

![Skills panel](assets/screenshot-skills.png)

## What it does

- **MCP servers** — Add, edit, toggle, and remove stdio or streamable-http servers. Use Form or JSON, import Codex TOML and MCP JSON, or start from a service template.
- **Agent Skills** — Scan project, user, and custom roots. View, create, edit, move, copy, and delete skills, then choose enabled, manual-only, model-only, or off.
- **Local Skill import** — Select one `SKILL.md`, review its source text, parsed fields, and destination, then confirm the write.
- **Environment references** — Use `@env:NAME` in env or header values so DSH reads the value from the environment.

## Quick start

In the desktop app, add `dsh-mcp-skills-board` from the plugin manager. To install with the CLI, launch DSH once to initialize its profile, then fully quit DSH and use the CLI bundled with the installation:

```bash
dsh plugin --profile desktop add dsh-mcp-skills-board
```

Reopen DSH after the command completes. For the DSH Web profile, replace `desktop` with `web`. See the [official DSH instructions](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md) for desktop CLI setup.

## Supported versions

The versions below refer to the DSH Harness runtime package `@deepseek-ai/dsh`. Desktop app version numbers can differ. Checked on December 27, 2026.

| DSH runtime | Release channel | Validation |
| --- | --- | --- |
| `0.2.0-rc.2` through `<0.3.0` | Existing compatibility range | Declaration retained, not retested release by release this round |
| `0.3.0-rc.3` | Earlier DSH NEXT build | Isolated-profile UI acceptance passed |
| `0.3.0-rc.5` | npm `latest` | Isolated-profile UI acceptance passed |
| `0.4.0-alpha.2` | Earlier npm `alpha` | Declaration retained, not retested separately this round |
| `0.4.0-alpha.3` | npm `alpha` | Isolated-profile UI acceptance passed |
| `0.4.0-rc.1` | Official macOS / Windows installers, npm `next`, latest GitHub prerelease | Isolated-profile UI acceptance passed on the npm package |

As of December 27, 2026, the official macOS ARM64 and Windows x64 installers, the latest GitHub prerelease, and npm `next` point to `0.4.0-rc.1`. npm `latest` points to `0.3.0-rc.5`, and npm `alpha` points to `0.4.0-alpha.3`. The official installer filenames also identify `rc.1`. UI acceptance in this iteration used the npm runtime package at the same version. The compatibility declaration and per-release test results are listed separately. The `0.2.x` range and `0.4.0-alpha.2` were not retested release by release this round.

The current `@deepseek-ai/dsh` peer range is `>=0.2.0-rc.2 <0.3.0 || >=0.3.0-rc.3 <0.3.0 || 0.4.0-alpha.2 || 0.4.0-alpha.3 || 0.4.0-rc.1`. Later `0.4` prereleases are not included automatically.

`>=0.2.0-rc.2 <0.3.0` retains the existing `0.2.x` compatibility declaration. SemVer does not automatically match `0.3.0` prereleases through that interval, so the supported range beginning at `0.3.0-rc.3` is listed separately.

`@deepseek-ai/dsh@0.4.0-alpha.3` and `0.4.0-rc.1` both declare Node.js `^24.22.3 || >=26.13.1`. The isolated acceptance tests in this iteration used Node `24.22.3`.

Version sources: the [official desktop download page](https://www.deepseek.com/en/download/), the [DSH `0.4.0-rc.1` release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1), and the [npm package](https://www.npmjs.com/package/@deepseek-ai/dsh).

## Import a local Skill

1. Open the Skills page and choose **Import Skill**.
2. Select a UTF-8 Markdown file with `name` and `description` frontmatter. The limit is 512 KiB.
3. Review the full source, parsed fields, content hash, and destination.
4. Select a writable skill root and confirm the import.

Only the selected `SKILL.md` is copied. HTML and scripts appear as text in the preview, and the import does not execute file contents. If common relative resource links are found, the UI warns that companion files will not be copied. Review imported Skills before using them.

![Skill details](assets/screenshot-skill-detail.png)

## Data and security

- MCP definitions live in `$DSH_HOME/mcp-skills.json`, defaulting to `~/.dsh/mcp-skills.json` with mode `0600`.
- Each DSH profile has a fenced block in `cordis.patch.yml` managed by this plugin. Content outside the block is preserved, and MCP rows from other sources are not rewritten.
- Skills are saved under the selected root, defaulting to `~/.dsh/skills`. Editing preserves unmanaged frontmatter fields.
- Direct env or header values can appear in local configuration files. Use `@env:NAME` to keep the value in an environment variable.
- MCP OAuth is not supported. Preset skills are read-only. Whether MCP changes apply immediately depends on the profile's reload settings.

## Screens

![MCP servers](assets/screenshot-mcp.png)

| New skill | Folder picker |
| --- | --- |
| ![New skill](assets/screenshot-skill-create.png) | ![Folder picker](assets/screenshot-folder-picker.png) |

## Troubleshooting

<details>
<summary>On Windows, update or removal fails with ERR_PNPM_UNEXPECTED_STORE</summary>

pnpm refuses the operation when the profile's `node_modules` is linked from a different store directory. This affects plugin management operations in that profile.

Quit DSH and compare the old store path in the error with the output of `pnpm store path`. You can restore the old pnpm store setting, or clean the profile's `node_modules` and reinstall dependencies after confirming the path. Do not remove profile files while DSH is running.

</details>

## Development

```bash
npm test
```

Tests cover host actions, MCP configuration, skill scanning and writes, local Skill import validation, hashes and conflicts, and panel layout.

## License

MIT. The sidebar icon reuses the `IconSkillOutlineRegular` path data from `@deepseek-ai/dsh-client-ui-primitives` (MIT).

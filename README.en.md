<div align="center">

<img src="assets/icon.svg" width="76" height="76" alt="dsh-mcp-skills-board">

# dsh-mcp-skills-board

<p><b>Manage MCP servers and Agent Skills in DeepSeek Harness</b></p>

[![npm](https://img.shields.io/npm/v/dsh-mcp-skills-board?color=4f7cff&label=npm)](https://www.npmjs.com/package/dsh-mcp-skills-board)
[![license](https://img.shields.io/badge/license-MIT-4f7cff)](LICENSE)
[![DSH compatibility](https://img.shields.io/badge/DSH-compatibility%20matrix-4f7cff)](#supported-versions)
[中文](README.md)

<p><a href="#quick-start">Quick start</a> · <a href="#features">Features</a> · <a href="#supported-versions">Compatibility</a> · <a href="#screenshots">Screenshots</a> · <a href="#data-and-security">Security</a></p>

</div>

A single panel for MCP configuration and local Skill files, from server controls to Skill editing and import.

## Quick start

In the DSH desktop plugin manager, search for and install `dsh-mcp-skills-board`. To use the CLI, launch DSH once to initialize its profile, then fully quit DSH and run the CLI bundled with the installation:

```bash
dsh plugin --profile desktop add dsh-mcp-skills-board
```

Reopen DSH to use the plugin. For a Web profile, replace `desktop` with `web`. See the [official DSH instructions](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md) for desktop CLI setup.

## Features

- **MCP servers** — Manage stdio and streamable-http servers, edit in Form or JSON, import Codex TOML or MCP JSON, and use service templates.
- **Agent Skills** — Browse project, user, and custom roots. Create, edit, move, copy, delete, and configure invocation modes.
- **Local Skill import** — Preview the source, parsed fields, and destination for a `SKILL.md` before writing it.
- **Environment references** — Set env or header values to `@env:NAME` and let DSH read them from the environment.

![Skills management panel](assets/screenshot-skills.png)

## Supported versions

Versions refer to the DSH Harness runtime package `@deepseek-ai/dsh`. Desktop app version numbers can differ. Checked on December 27, 2026.

| npm tag | Current version |
| --- | --- |
| `latest` | `0.3.0-rc.5` |
| `next` | `0.4.0-rc.1` |
| `alpha` | `0.4.0-alpha.3` |

The default macOS ARM64 and Windows x64 installers, along with the latest GitHub prerelease, are `0.4.0-rc.1`. Isolated UI acceptance passed on the current latest runtime.

| DSH runtime | Source | Validation |
| --- | --- | --- |
| `0.4.0-rc.1` | Official installers, npm `next` | Isolated UI passed |
| `0.4.0-alpha.3` | npm `alpha` | Isolated UI passed |
| `0.3.0-rc.5` | npm `latest` | Earlier isolated UI passed |
| `0.3.0-rc.3` | Earlier DSH NEXT | Earlier isolated UI passed |
| `0.2.0-rc.2` through `<0.3.0`, `0.4.0-alpha.2` | Retained compatibility declarations | Not retested release by release |

<details>
<summary>Full peer range, runtime requirements, and sources</summary>

The current `@deepseek-ai/dsh` peer range is `>=0.2.0-rc.2 <0.3.0 || >=0.3.0-rc.3 <0.3.0 || 0.4.0-alpha.2 || 0.4.0-alpha.3 || 0.4.0-rc.1`. Later `0.4` prereleases are not included automatically. SemVer does not match `0.3.0` prereleases through `>=0.2.0-rc.2 <0.3.0`, so the range beginning at `0.3.0-rc.3` is declared separately.

`@deepseek-ai/dsh@0.4.0-alpha.3` and `0.4.0-rc.1` both declare Node.js `^24.22.3 || >=26.13.1`. The isolated acceptance tests used Node `24.22.3`. The rc.1 UI acceptance used the npm runtime package at the same version.

Version sources: the [official desktop download page](https://www.deepseek.com/en/download/), the [DSH `0.4.0-rc.1` release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1), and the [npm package](https://www.npmjs.com/package/@deepseek-ai/dsh).

</details>

## Import a local Skill

1. Open the Skills page and choose **Import Skill**.
2. Select a UTF-8 Markdown file with `name` and `description` frontmatter. The limit is 512 KiB.
3. Review the full source, parsed fields, content hash, and destination.
4. Select a writable skill root and confirm the import.

Only the selected `SKILL.md` is copied. HTML and scripts appear as text in the preview, and the import does not execute file contents. If common relative resource links are found, the UI warns that companion files will not be copied. Review imported Skills before using them.

## Screenshots

| MCP servers | Skill details |
| --- | --- |
| ![MCP server management](assets/screenshot-mcp.png) | ![Skill details and editing](assets/screenshot-skill-detail.png) |

| Create a Skill | Choose a skill root |
| --- | --- |
| ![Create a Skill](assets/screenshot-skill-create.png) | ![Skill root picker](assets/screenshot-folder-picker.png) |

## Data and security

- MCP definitions live in `$DSH_HOME/mcp-skills.json`, defaulting to `~/.dsh/mcp-skills.json` with mode `0600`.
- Each DSH profile has a fenced block in `cordis.patch.yml` managed by this plugin. Content outside the block is preserved, and MCP rows from other sources are not rewritten.
- Skills are saved under the selected root, defaulting to `~/.dsh/skills`. Editing preserves unmanaged frontmatter fields.
- Direct env or header values can appear in local configuration files. Use `@env:NAME` to keep the value in an environment variable.
- MCP OAuth is not supported. Preset skills are read-only. Whether MCP changes apply immediately depends on the profile's reload settings.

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

<div align="center">

<img src="assets/icon.svg" width="72" height="72" alt="MCP & Skills Board icon">

# MCP & Skills Board

<p><b>Manage MCP servers and Agent Skills in one place inside DeepSeek Harness</b></p>

[![npm](https://img.shields.io/npm/v/dsh-mcp-skills-board?color=4f7cff&label=npm)](https://www.npmjs.com/package/dsh-mcp-skills-board)
[![license](https://img.shields.io/badge/license-MIT-4f7cff)](LICENSE)
[![DSH compatibility](https://img.shields.io/badge/DSH-compatibility-4f7cff)](#compatibility)

<p><a href="README.md">简体中文</a> · English</p>

<p><a href="#quick-start">Quick start</a> · <a href="#features">Features</a> · <a href="#usage-guide">Usage guide</a> · <a href="#compatibility">Compatibility</a> · <a href="#faq">FAQ</a> · <a href="CHANGELOG.md">Changelog</a></p>

</div>

**dsh-mcp-skills-board** is a third-party plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). Connect MCP servers, reuse existing configurations, organize local skills, and control model and manual invocation from the sidebar panel or the plugin's configuration section.

Screenshots use synthetic demo entries from an isolated DSH profile. They contain no personal Skill or MCP configuration, and the image pairs follow the system color scheme. The UI shown is Chinese, and an English locale is available.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-skills-dark.png">
  <img src="assets/readme-skills-light.png" alt="Skills grouped by source, with search and invocation controls">
</picture>

## Quick start

> [!NOTE]
> This README describes features implemented in the current source revision. The npm package is currently `0.5.1`. Check DSH for the version currently available in its plugin marketplace. The plugin declares `engines.dsh: >=0.4.0-rc.1` as its minimum compatible version.

### Install from the plugin marketplace

1. Open the plugin manager in DSH Desktop, search for `dsh-mcp-skills-board`, and install it.
2. Reopen DSH and choose **MCP & Skills** in the sidebar. You can also open the configuration section on the plugin page.

### Install with the DSH CLI

Launch DSH once to initialize its profile, then fully quit DSH. Run the following command with the CLI bundled with your installation.

```bash
dsh plugin --profile desktop add dsh-mcp-skills-board
```

Reopen DSH to use the plugin. For a Web deployment, replace `desktop` with `web`. See the [official DSH instructions](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md) for CLI paths and initialization steps.

## Features

- **MCP servers** — Add stdio or streamable-http servers, inspect runtime status and tool counts, and toggle individual servers.
- **Configuration migration** — Import Codex `config.toml` or Claude / Cursor `mcpServers` JSON, and export server definitions managed by this plugin.
- **Configuration editing** — Switch between Form and JSON, use filesystem, GitHub, fetch, git, SQLite, and Brave Search templates, and reference environment variables with `@env:NAME`.
- **Skills management** — Browse project, user, custom-root, and preset skills, then create, edit, and organize files in writable roots.
- **Complete Skill packages** — Import an entire Skill directory while preserving relative paths and binary files under `scripts/`, `references/`, `assets/`, and other folders.
- **Invocation controls** — Set model and user invocation separately, with enabled, manual-only, model-only, and off states.
- **Quick search** — Find names, descriptions, commands, or paths, press `/` to focus search, and use the Chinese or English interface that follows the DSH theme.

## Usage guide

### Connect or migrate MCP servers

1. On the **MCP servers** tab, choose **Add server** and enter a command or URL in the form. You can also switch to JSON to edit a single server.
2. To reuse existing configuration, choose **Import** in the toolbar, then paste or select a Codex TOML or MCP JSON file. Servers with names already in use are skipped.
3. After saving, inspect runtime status and tool counts in the list, and toggle servers as needed. To move configuration elsewhere, choose **Export** to copy or download server definitions managed by this plugin.

You can paste the following JSON into the import dialog. Replace the example URL and set `MCP_AUTHORIZATION` in the environment used to launch DSH. Its value should be the complete Authorization header value.

```json
{
  "mcpServers": {
    "my-service": {
      "url": "https://mcp.example.com/mcp",
      "headers": {
        "Authorization": "@env:MCP_AUTHORIZATION"
      }
    }
  }
}
```

Templates fill common launch settings. The corresponding commands, dependencies, and credentials still need to be available in your environment. `@env:NAME` also works in env values for stdio servers. DSH needs access to the corresponding environment variable. MCP status comes from DSH's loading state and registered tools. When configuration changes take effect depends on the profile's hot-reload settings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-mcp-dark.png">
  <img src="assets/readme-mcp-light.png" alt="MCP server list showing two disabled stdio demo entries and their enablement controls">
</picture>

### Create and organize Skills

1. Find skills by source group on the **Skills** tab. Open a skill to read its body and file path.
2. Choose **New skill**, enter a name, description, and Markdown body, then select a writable skill root and save.
3. Set model and manual invocation separately. Use an existing skill's menu to rename, move, copy, or delete it. Directory-style Skills keep their `scripts/`, `references/`, `assets/`, and other companion files through these operations. Preset skills are read-only.

<details>
<summary>View the skill editor and folder picker</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshot-skill-detail-dark.png">
  <img src="assets/screenshot-skill-detail-light.png" alt="Skill details dialog with its name, path, description, and Markdown body">
</picture>

**New skill**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshot-skill-create-dark.png">
  <img src="assets/screenshot-skill-create-light.png" alt="New Skill form with name, save location, description, body, and invocation controls">
</picture>

**Choose a skill location**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshot-folder-picker-dark.png">
  <img src="assets/screenshot-folder-picker-light.png" alt="Skill folder picker showing synthetic folders and quick locations">
</picture>

</details>

### Import a local Skill or complete Skill package

The plugin provides two import modes. Both show the source, parsed fields, SHA-256 digest, and destination before writing.

- **Single-file import**. On the **Skills** tab, choose **Import Skill** and select a UTF-8 `SKILL.md` with `name` and `description` frontmatter, up to 512 KiB. Only that file is written. Companion resources stay where they are.
- **Complete package import**. Choose **Import Skill package** and select a directory. The directory must contain exactly one root-level `SKILL.md`. Relative paths under `scripts/`, `references/`, `assets/`, and other companion directories are preserved. Binary files are written byte-for-byte.

Package preview shows the file manifest, file count, total size, and the package digest. Limits are 256 files, 2 MiB per file, and 8 MiB total. An existing destination directory rejects the import. Preview and cancellation leave the filesystem unchanged.

Browser directory pickers cannot reliably provide symlinks or original Unix permissions, so those attributes are not preserved. Directory import is supported in this release. ZIP import is not. The preview displays HTML and scripts as text, and importing does not execute file contents. Common relative resource links trigger a warning. Review the imported content yourself before using it.

## Compatibility

These results cover compatibility acceptance for the **current source revision**. Version numbers refer to the DSH Harness runtime package `@deepseek-ai/dsh`. Desktop app versions may differ. Version sources were checked on **December 31, 2026**. On that date, npm's `latest` and `next` tags pointed to `0.4.0-rc.2`, and `alpha` pointed to `0.4.1-alpha.1`.

- **`0.4.1-alpha.1`** — Plugin installation on a local build passed. The Skills, MCP, detail, creation, and folder-picker interfaces passed UI acceptance.
- **`0.4.0-rc.2`** — Local build installation and bundle composition acceptance passed.
- **`0.4.0-rc.1`** — Isolated UI acceptance passed.
- **`0.4.0-alpha.3`** — Isolated UI acceptance passed.

The plugin declares an open lower bound of `>=0.4.0-rc.1`, which DSH checks during installation, startup, and profile composition. A version in this range has not automatically passed runtime testing. The versions and acceptance coverage above list the runtimes checked so far.

<details>
<summary>Historical versions, complete peer range, and Node.js requirements</summary>

`0.3.0-rc.3` and `0.3.0-rc.5` previously passed isolated UI acceptance. The old `0.2` / `0.3` compatibility declarations were removed when the supported line moved to `0.4`. These older runtimes were not retested this round.

The current compatibility declaration is `engines.dsh: >=0.4.0-rc.1`, while `peerDependencies` remains `*`. DSH prioritizes `engines.dsh` for compatibility checks. This also avoids npm SemVer blocking prereleases from a later minor line. DSH still checks the range during startup and profile recomposition, so an open range does not skip validation.

`@deepseek-ai/dsh@0.4.1-alpha.1`, `0.4.0-alpha.3`, `0.4.0-rc.1`, and `0.4.0-rc.2` declare Node.js `^24.22.3 || >=26.13.1`. This iteration used Node `24.22.3`.

The plugin itself declares Node.js `>=22.19`. Your runtime must also satisfy the requirements of the selected DSH version.

Version sources include the [official desktop download page](https://www.deepseek.com/en/download/), the [DSH release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2), and the [npm package](https://www.npmjs.com/package/@deepseek-ai/dsh).

</details>

## Data and security

- MCP definitions are saved in `$DSH_HOME/mcp-skills.json`, defaulting to `~/.dsh/mcp-skills.json`. Files are written with mode `0600` on macOS / Linux. Windows access permissions are managed by system ACLs.
- The plugin maintains a fenced block in the DSH profile's `cordis.patch.yml`. Content outside the block is preserved, and MCP rows declared by other sources are left unchanged.
- Skills are saved under the selected skill root, defaulting to `~/.dsh/skills`. Editing preserves unmanaged frontmatter fields.
- Direct env or header values may be stored in local configuration files and included in MCP exports. Use `@env:NAME` to keep the value in an environment variable, and review exported content before sharing it.
- MCP OAuth is currently unsupported. Check the sources of MCP servers and Skills yourself. The import preview does not certify their safety.

## FAQ

<details>
<summary>Why is Import Skill missing, or why does installation report incompatibility with a newer DSH version?</summary>

If installation reports an incompatible DSH, check the DSH and Node.js versions against the requirements above. The current package uses an open minimum version and still rejects runtimes below `0.4.0-rc.1`. New DSH runtimes must pass local installation and UI regression before they are added to the release notes.

</details>

<details>
<summary>Why can some MCP servers or Skills only be viewed?</summary>

MCP servers declared in other configuration layers can be inspected and toggled here. Editing and deletion are available for servers managed by this plugin. MCP exports contain the plugin-managed server definitions. Other configuration layers, enablement overrides, and Skills are excluded. Preset skills are read-only, and skill-writing operations require a writable root.

</details>

<details>
<summary>Do I need to restart DSH after making changes?</summary>

Saving MCP configuration updates the plugin's config file and the profile's `cordis.patch.yml`. `patchReload` lives under `dsh.profile` in `<DSH_HOME>/profiles/<profile>/package.json`. DSH hot reloads the patch when the value is `"live"`. If the field is unset or set to `"startup"`, the change takes effect on the next DSH launch and the interface says so. Restart DSH once after changing `patchReload`. Skill files are written separately and do not show the MCP patch restart notice.

```json
{
  "dsh": {
    "profile": {
      "patchReload": "live"
    }
  }
}
```

Hot reload availability depends on the DSH profile. The host scans Skill files, and their availability also depends on the current session and invocation settings.

</details>

<details>
<summary>Windows updates or removal fail with ERR_PNPM_UNEXPECTED_STORE</summary>

pnpm refuses the operation when the profile's `node_modules` is linked to a different store directory. This affects plugin management operations in that profile.

Quit DSH and compare the old store path in the error with the output of `pnpm store path`. You can restore the old pnpm store setting, or clean the profile's `node_modules` and reinstall dependencies after confirming the path. Keep the profile directory intact while DSH is running.

</details>

## Local development and contributing

[Issues](https://github.com/JasperPengC/dsh-mcp-skills-board/issues) and pull requests are welcome. When reporting a problem, include the DSH runtime version, plugin version, operating system, and reproduction steps. Remove secrets from logs and configuration first.

Run the following checks from the repository directory.

```bash
npm test
npm pack --dry-run
```

Tests cover host actions, MCP configuration, skill scanning and writes, local Skill import validation, hashes and conflicts, and panel layout. The packaging check leaves the npm registry unchanged.

For local debugging, link the workspace into an isolated test profile. Replace `<repo>` with the absolute repository path and `<test-home>` with a dedicated test directory. The install command initializes the `web` profile. Stop an existing test profile before running it.

```bash
DSH_HOME="<test-home>" dsh plugin --profile web add "link:<repo>"
DSH_HOME="<test-home>" dsh web
```

Use the same `DSH_HOME` for both commands. The test runtime must satisfy the Node.js and DSH compatibility requirements above.

## License

[MIT](LICENSE). This project is an independent third-party plugin with no affiliation to DeepSeek. The sidebar icon reuses the `IconSkillOutlineRegular` path data from `@deepseek-ai/dsh-client-ui-primitives` (MIT).

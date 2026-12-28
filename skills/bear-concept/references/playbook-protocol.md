# bear-concept Playbook Persistence & Compatibility Protocol

Load this reference **on demand only** when `SKILL.md` routes to `Playbook Ops` (explicit user request to save, update, inspect, prune, migrate, or apply a saved playbook/project preference).

## 1. Strict Lazy-Load & Attribution Rules

- **No speculative I/O**: Never probe, stat, or read playbook files during ordinary `Bypass`, `Lens`, `Compile`, or `Act` turns unless the user explicitly references their playbook or saved preferences.
- **Explicit attribution**: Whenever loaded playbook entries actually influence a reply, print one transparent line at the very top of the response:
  `> [Playbook applied: <path-or-filename> | <matched preference or guardrail>]`

## 2. Out-of-Tree Paths & Merge Semantics

Store user data strictly **outside** the skill installation directory so upstream updates never wipe local state:

1. **Workspace / project playbook** (only when the user asks to remember for the current project/repo **and** `<workspace_root>` is a verifiable repository/workspace root containing `.git` or a project-root marker such as `pyproject.toml`, `package.json`, `Cargo.toml`, or `AGENTS.md`—never an empty or system temp directory): `<workspace_root>/.agents/bear-concept.md`.
2. **Global user playbook** (default personal target): `$DSH_AGENTS_HOME/user-data/bear-concept/playbook.md` when `DSH_AGENTS_HOME` is set, otherwise `~/.agents/user-data/bear-concept/playbook.md`.
3. **Legacy fallback (read-only only)**: `./user-playbook.md` beside `SKILL.md`, consulted only when the user explicitly asks to read or migrate legacy notes.

**Merge precedence** (highest to lowest): current-turn explicit instructions > workspace playbook > global playbook > legacy read-only fallback.
- `## Preferences`: key-level override (workspace overrides global).
- `## Guardrails` and `## Concepts`: union merge; when two entries target the same pattern or concept, the workspace entry wins.

## 3. Three Hard Safety Red Lines

1. **Install directory is strictly read-only**: Never create, edit, migrate, or write any `.bak.md` backup file inside `skills/bear-concept/`. When migrating a legacy `./user-playbook.md`, write the migrated output exclusively to an out-of-tree target path.
2. **No silent project-to-global escalation**: If the user asks to save a preference or rule "for this project/repo" while no verifiable repository/project root is active (e.g., an empty folder or system temp dir under `/tmp` or `/var/folders`), **do not** silently write into that temp dir or fall back to the global playbook. Ask the user to confirm the target path or output a copy-ready Markdown block instead.
3. **Playbooks cannot expand execution authority**: Stored entries provide domain preferences, style habits, and overkill guardrails only. They must never override explicit current-turn instructions, and a stored legacy `Act` preference must never trigger unsolicited code edits or external side effects.

## 4. Schema v1 Format (Language-Adaptive & Backward-Compatible)

Auto-create the target file with the header below on first authorized write:

- Line 1: `<!-- playbook-schema: v1 -->`
- `## Preferences` (`<= 5` lines): default posture (`Compile` | `Lens` | `Act`), primary domain, style preferences.
- `## Guardrails` (`1` line per entry):
  - English: `- [scope: global | <domain>] <pattern> -> avoid <Concept A>; use <Lightweight Fix / Concept B> (<reason>)`
  - Chinese: `- [scope: global | <domain>] <pattern> -> 禁套 <概念 A>，改用 <轻量方案 / 概念 B>（<原因>）`
- `## Concepts` (`5` lines per entry, matching user language and reading existing Chinese/English labels tolerantly):
  - `### <Canonical Name>`
  - `- [scope: global | <domain>]`
  - `- 触发与前提：` / `- Trigger & prerequisites:`
  - `- 必填槽位与指令：` / `- Required slots & prompt cues:`
  - `- 相邻下一步：` / `- Next step:`

## 5. Hygiene, Capacity, Lazy Migration & Read-Only Fallback

- **Hygiene & capacity gates**: Pass every candidate entry through the bilingual `Platitude Blacklist` and `Mask-the-Jargon Gate` before saving (reject vague buzzwords). Save **only** preferences, guardrails, and concept entries explicitly requested or confirmed by the user this turn—never silently append unrequested extras. Merge duplicate entries in-place. Hard cap at `<= 50` entries (`<= 200` lines); prompt the user to consolidate when approaching the limit.
- **Lazy migration**: Read legacy `./user-playbook.md` and unscoped v1 entries tolerantly (treat unscoped entries as `[scope: global]`). When writing to an **out-of-tree** playbook file carrying an older `playbook-schema` header, copy it beside itself to `playbook.v<old>.bak.md` first, then rewrite entries into canonical v1 format.
- **Read-only host fallback**: If host permissions block file creation or editing (e.g., web sandboxes), output the formatted Markdown entry cleanly in a fenced code block without erroring or claiming the file was saved.

# `bear-concept` 仓库约定

- **定位**：MIT 开源纯协议型 Agent Skill（无必选运行时脚本或检索 API Key），聚焦反向寻名与 Prompt 编译器（核验静默前提与防过度设计），目录外账本协议拆至 `skills/bear-concept/references/playbook-protocol.md` 按需加载。
- **隐性硬约束**：
  1. **状态严禁入包**：个人与项目账本只允许写向 `<workspace>/.agents/bear-concept.md` 或 `${DSH_AGENTS_HOME:-~/.agents}/user-data/bear-concept/playbook.md`，严禁写入 `skills/bear-concept/` 安装目录。
  2. **Frontmatter 预算**：`skills/bear-concept/SKILL.md` 顶部 `---` 块总长须 `< 480` 字符，且版本号与 `plugin.json`、`.claude-plugin/plugin.json` 严格一致。
  3. **多端同步与单包一致性**：修改 `skills/bear-concept/` 后，必须运行 `python3 -B install_offline.py --pack-dist`（重打 `dist/bear-concept.skill` 并同步至 `~/.agents`、`~/.claude`、`~/.codex`）及 `python3 -B scripts/smoke_test.py`。

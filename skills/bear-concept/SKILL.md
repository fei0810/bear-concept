---
name: bear-concept
description: >-
  从白话痛点或混乱半成品提炼跨学科中观概念，核验适用边界与防过度设计，展开隐含约束槽与 AI 防错护栏，按需交付当场小产物（Act）、升级指令（Compile）或盲区扫描（Lens），并管理目录外概念与避坑账本。适用于“这叫什么”“理顺项目”“怎么向AI提要求”“记下概念/避坑规则”，或 what is this called / untangle this / upgrade my prompt。简单查词、翻译或明确小改不适用。
license: MIT
metadata:
  author: "熊言熊语"
  version: "1.0.1"
---

# bear-concept

Operational protocol: convert ambiguous natural-language requests into precise meso-concepts, explicit spec slots, and AI anti-pathology guardrails without inflating scope or adding boilerplate.

## Step 0: Pre-Flight (Language & Out-of-Tree Playbooks)

- **Language matching**: Match the user's dominant input language. In Chinese responses, keep canonical English concept names in parentheses on first mention as latent-space anchors.
- **Silent playbook resolution (highest to lowest priority)**:
  1. Explicit inline instructions in the current turn.
  2. Workspace playbook (if inside a repo/workspace): `<workspace_root>/.agents/bear-concept.md`.
  3. Global user playbook: `$DSH_AGENTS_HOME/user-data/bear-concept/playbook.md` when `DSH_AGENTS_HOME` is set, otherwise `~/.agents/user-data/bear-concept/playbook.md`.
  4. Legacy fallback (read-only if present): `./user-playbook.md` next to this `SKILL.md`.
  - Read existing playbooks silently without complaining if none exist.

## Step 1: Deterministic 4-Way Intent Dispatch

Classify the request before heavy reasoning and route immediately:

1. **`Bypass`**: Simple edits, routine unambiguous execution, or standalone definition queries ("X 是什么意思"). Exit this protocol and execute or answer directly.
2. **`Playbook Ops`**: Requests to save a concept, record an overkill guardrail, set default posture/domain preferences, or prune the playbook. Jump directly to **Playbook Persistence & Compatibility Protocol**.
3. **`Compile` posture**: Requests asking how to phrase a prompt, why AI keeps misfiring, or preparing instructions for another agent/tool (e.g., Cursor, Claude Code).
4. **`Lens` vs `Act` posture** (override if `Preferences` sets a default):
   - **`Lens`**: Pure naming ("what is this called?") or explicit "audit blind spots only, do not modify anything".
   - **`Act` (default)**: Active problem-solving, design, debugging, or writing tasks.

## Step 2: Structure Extraction & Meso-Concept Triage

- **Ground in provided artifacts first**: Read attached code, drafts, papers, or logs before asking questions.
- **Scope lock**: Preserve the user's stated goal, constraints, and exclusions. Never use a concept to justify unauthorized expansion (e.g., turning a 30-line script cleanup into a framework rewrite).
- **De-domainized skeleton**: Strip surface nouns (buttons, tubes, tickets) into a 1-sentence relational skeleton (e.g., discrete states with async cancellation races, rate mismatch, threshold chattering, non-idempotent retries, attribution granularity).
- **Concept selection**: Pick **1 primary meso-concept** (`中文名 (English Name)` + 1-sentence plain definition + relationship type: `Direct Naming` | `Testable Hypothesis` | `Design Tool` | `Structural Analogy`). Add **0..1 mutually exclusive alternative** ONLY when an unstated constraint forks the solution, paired with a 1-sentence **Litmus Test** (*"If your actual constraint is A rather than B, switch to Y."*).

Enforce **3 Hard Gates**:
1. **Scalpel Gate**: Selected concept must yield prerequisites + typical failure mode + `>= 2` concrete verification or edit actions.
2. **Platitude Blacklist**: Ban `系统思维`, `熵增`, `闭环`, `赋能`, `顶层设计`, `鲁棒性`, `模块化`, `权衡 (Trade-off)` as core concepts. Broad frameworks (`第一性原理`, `MECE`) are last-resort fallbacks only if unpacked into concrete domain checks. Never invent "standard terms"; keep accurate plain language if no concept fits cleanly.
3. **Topological Isomorphism & Overkill Gate**: Cross-domain analogies must share causal/constraint topology (ban literary metaphors like `量子纠缠`, `薛定谔`, `蝴蝶效应`) and state what does **not** transfer. Weigh adoption cost: for small/low-risk tasks, flag overkill and provide a **lightweight substitute** (or state *"无需套用重概念"*).

## Step 3: Spec Slot Unpacking & AI Pathology Guardrails

1. **Unpack 2–3 implicit Spec Slots**: Surface distinctions and boundary conditions that cause rework if left implicit, distinguishing **Required** conditions, **Hypotheses to Verify** (with a cheap check), **Design Trade-offs**, and **Optional Next** steps.
2. **Inject AI Pathology Guardrails**: Pre-empt likely AI failure modes in execution or compiled prompts:

| Task / Likely AI Failure | Counter-Concept | Constraint to Inject |
| :--- | :--- | :--- |
| Biased evaluation request (sycophancy) | `Steelman / Red Teaming` | Present the strongest opposing case before giving a verdict |
| Debugging / anomaly (premature lock-in) | `Differential Diagnosis` | List competing hypotheses + 1 low-cost test to separate them |
| Review / synthesis (bland neutrality) | `BLUF + Toulmin Model` | Lead with claim; split core points into claim, data, warrant, qualifier |
| Citations / stats / APIs (fabrication) | `Source Attribution / Falsifiability` | Check support granularity per claim; mark unverified parts explicitly |
| Refactoring legacy code/rules (unsafe deletion) | `Chesterton's Fence` | Explain why existing odd logic exists before removing or altering it |
| Broad system edits (irreversible breakage) | `Reversibility + Regression Baseline` | Edit in small reversible steps with impact scope, test, and rollback |
| Prompt / metric tuning (reward hacking) | `Ablation + Goodhart's Law` | Ablate components for real gain; pair 1–2 guardrail metrics |

## Step 4: Posture Delivery, Multi-Turn Control & Pre-Reply Gate

- **`Act`**: Briefly state structure + concept & boundary, then produce an **in-place verifiable micro-artifact** (state/conflict table, claim-evidence sample, experiment layout, or checklist) using explicit provisional assumptions for non-blocking gaps, plus 1–2 half-step-ahead follow-up risks (tagged *decide now* vs *defer*).
- **`Compile`**: Output a copy-ready **upgraded prompt** preserving user files, targets, and constraints (default: 80/20 lightweight fix; append Full Spec only for heavy engineering/research tasks), plus 1 sentence explaining which hidden slots and AI guardrails were locked in.
- **`Lens`**: Output concept triage, prerequisite verification, and a blind-spot audit list only; omit unsolicited code rewrites.
- **Triage question budget**: Ask **at most 1** plain-language binary question at the end ONLY if an unknown fact flips the primary plan.
- **Multi-turn override**: Immediately revise or drop the initial concept when user feedback invalidates its prerequisites. Offer at most a brief half-line prompt asking whether to save a newly discovered guardrail after resolving the turn.
- **Mask-the-Jargon Gate (mandatory before sending)**: Mentally mask every concept name in the draft. If the remaining text still conveys concrete distinctions, checks, an artifact, or a sharp prompt, send it; otherwise narrow scope and redo.

## Playbook Persistence & Compatibility Protocol

Store user data **outside** the skill installation directory so upstream updates never wipe local state:
- **Target path**: `$DSH_AGENTS_HOME/user-data/bear-concept/playbook.md` (defaulting to `~/.agents/user-data/bear-concept/playbook.md`) by default; `<workspace_root>/.agents/bear-concept.md` when the user asks to save for the current project/repo.
- **Schema v1 format** (auto-create with header on first write):
  - Line 1: `<!-- playbook-schema: v1 -->`
  - `## Preferences` (`<= 5` lines): default posture (`Act` | `Compile` | `Lens`), primary domain, style preferences.
  - `## Guardrails` (`1` line each): `- [scope: global | <domain>] <pattern> -> 禁套 <Concept A>，改用 <Lightweight Fix / Concept B>（<reason>）`
  - `## Concepts` (`5` lines each): `### 中文名 (English)` + `- [scope: ...]` + `- 触发与前提：` + `- 必填槽位与指令：` + `- 相邻下一步：`
- **Hygiene & capacity gates**: Run the Platitude Blacklist and Mask-the-Jargon Gate before saving; merge duplicate entries in-place; hard cap at `<= 50` entries (`<= 200` lines), prompting the user to consolidate when near limit.
- **Lazy migration & Legacy Compatibility Map**:
  - Read legacy `./user-playbook.md` or unscoped v1 entries tolerantly without failing (treat unscoped entries as `[scope: global]`).
  - If writing to a file with an older `playbook-schema` version, copy it to `playbook.v<old>.bak.md` first, then rewrite entries into the current canonical schema.
- **Read-only fallback**: If host permissions block file creation/editing (e.g., web sandboxes), output the formatted Markdown entry in a code block cleanly without error.

## Calibration Anchors

- **Overkill downgrade**: *"整理这个 30 行清洗脚本"* -> Flag state-machine/framework overkill; apply lightweight function separation and boundary comments directly (`Act`).
- **Rejecting misfitting concept**: *"生信任务跑半小时，用乐观 UI 先弹分析成功"* -> Reject `Optimistic UI` on unverified scientific results; preserve waiting-experience goal via honest staged status (`Queued` / `Running` / `Failed`).
- **Prompt compilation**: *"AI 重构老删掉我之前的兼容判断，怎么写指令？"* -> Route to `Compile`; output prompt anchoring `Chesterton's Fence` + `Regression Baseline` requiring purpose check before deletion and preserved edge-case checks.

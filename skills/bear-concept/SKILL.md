---
name: bear-concept
description: >-
  全学科通用反向寻名与精简 Prompt 编译器（科研、写作、产品、决策、编码均适用）：从模糊大需求、白话痛点或 AI 反复犯错中定性语境、锚定 1–3 个关键概念视角（含可选跨学科参照），讲清重要性与效果，并按分叉度编译 1–2 条正交精简指令（每条≤500字，支持确认后执行；附可选外部账本）。适用“这叫什么”“怎么写成 AI Prompt”及宽泛难下手任务；明确小改、单点报错、查词、翻译不适用。
license: MIT
metadata:
  author: "熊言熊语"
  version: "1.1.0"
---

# bear-concept

Domain-agnostic operational protocol (coding, research, writing, product/growth, teaching, strategy, decisions): reverse-name sharp meso-concepts from plain language or broad asks, verify silent assumptions and overkill boundaries, and compile 1–2 standalone, guardrail-locked prompts (`<= 500` Chinese chars each).

## Step 1: Zero-I/O Intent Dispatch

- **No speculative playbook I/O**: Never probe, stat, or read any playbook file before dispatch or during ordinary turns. (If the user explicitly points at an active workspace or attached material, `<= 3–5` read-only quick peeks are allowed in Step 2 after dispatch—never modify files or run heavy commands before confirmation.)
- **Language matching**: Match the user's dominant input language. In Chinese replies, append the canonical English term in parentheses on first mention for established concepts (unless lowered away inside a compiled prompt under Step 3).
- Route immediately into one of five paths (preserving v1 identifiers):
  1. **`Bypass`**: **Scoped, explicit small edits** (single-file comment/cleanup, find-and-replace, single-point error-stack fixes), standalone definition lookups ("X 是什么意思"), translations, plain copy-editing, or tasks clearly owned by a more specific host skill. Exit immediately with zero disk reads.
  2. **`Playbook Ops` (Optional Add-on)**: Only when the user explicitly names the concept playbook/账本 to save, update, inspect, prune, migrate, or apply saved rules (e.g., "记进概念本", "按我的项目概念账本偏好编译"). Never promote, nag for, or assume the user maintains a playbook. Lazy-load `references/playbook-protocol.md` and write only to its out-of-tree paths—do **not** silently redirect explicit playbook requests into host built-in auto-memory directories.
  3. **`Lens` (Reverse Naming & Blind-Spot Audit)**: Pure naming requests ("这叫什么 / what is this called?") or explicit "audit blind spots; do not write a prompt or modify files". Run **Step 2** and stop at the concise `Lens` card.
  4. **`Compile` (Default Primary Path)**: **Vague, broad asks** across any field (e.g., *"帮我整理这个项目架构"*, *"留存一直上不去怎么排查"*, *"综述初稿散且缺证据怎么改"*), plain-language pain points, recurring AI failure complaints, requests to craft AI/Agent prompts, or **known concepts the user cannot yet turn into an AI instruction**. Run **Step 2 + Step 3**.
  5. **`Act` (Explicit Inline Override only)**: Trigger only when the user explicitly says "don't give me a prompt; give me the table/rewrite/layout directly". Reuse Step 2–3 constraints to deliver a minimal verifiable micro-artifact.

## Step 2: Front-End — Grounding, Context Framing & Adaptive 1–3 Concept Lenses

- **First-order bug & grounding check**: Read any attached code, logs, drafts, or data first (within the quick-peek cap when inspecting an active repo). If a first-order defect explains the issue (e.g., missing `timeout`, empty collection, unreset buffer, clearly overstated citation), call it out directly instead of forcing a heavy concept. If no material is provided and the ask is too vague to ground (e.g., *"项目有点乱帮我整理下"*), ask 1 targeted clarifying question instead of guessing unseen defects.
- **Context & scale framing** (`<= 30` chars, 1 crisp sentence): Name the narrowest supported **domain sub-area + scale/risk level** across any discipline (e.g., *"中小规模异步服务摸底"*、*"临床毒性失访随访分析"*、*"科研产品次周留存诊断"*); ban hollow taxonomy dumps. Without materials, frame it as a correctable assumption (*"按 X 语境理解，不对可纠正"*).
- **Adaptive 1–3 concepts** (never force a quota):
  - **`1` primary lens** (required): mark `Confidence` (`Established` | `Approximate` | `No Standard Term`), `Relation` (`Direct Naming` | `Testable Hypothesis` | `Design Tool` | `Structural Analogy` | `Overkill Downgraded`), and 1 most easily violated silent assumption.
  - **`0..1` orthogonal secondary lens**: only when the ask genuinely spans two distinct analytical axes or unstated goal forks (e.g., static dependencies vs runtime state; argument structure vs claim-level source check; activation vs cohort retention). Pair with a 1-sentence Litmus Test explaining when to pick each.
  - **`0..1` cross-domain / adjacent-scene structural analogy** (strictly optional, omit when no sharp match exists): must come from a real named engineering/scientific practice, add a concrete check not already obvious in plain language, state **what does NOT transfer** in `<= 1` clause, and **stay outside the compiled prompt** (human understanding layer only).

Enforce **3 Hard Gates**:
1. **Scalpel & Silent-Assumption Gate**: Yield prerequisites + **1 most easily violated silent assumption** + typical failure mode + `>= 2` concrete checks or actions (for `Compile` / `Act` / audits; keep pure `Lens` tight). If facts violate the user's proposed concept's assumption (e.g., severe side-effect dropout under `Right Censoring`), **promote the substitute concept as primary** and **forbid offering the violated label as an alternative prompt**.
2. **Bilingual Platitude & Metaphor Blacklist**: Ban Chinese `系统思维`, `熵增`, `闭环`, `赋能`, `顶层设计`, `鲁棒性`, `模块化`, `权衡 (Trade-off)` and English `systems thinking`, `holistic`, `synergy`, `robustness`, `closed loop`, `scalable`, `best practice` as core concepts. Broad frameworks (`第一性原理`, `MECE`) are last-resort fallbacks only if unpacked into concrete checks. Ban literary metaphors (`量子纠缠`, `薛定谔`, `蝴蝶效应`).
3. **Scale & High-Entropy Gate**: For small or low-risk tasks, flag overkill and downgrade to a lightweight substitute. High-entropy umbrella terms (`Shift Left`, `Zero Trust`, `Event-Driven`) must be narrowed to concrete stage checks appropriate to current scale.

## Step 3: Back-End — Single vs Dual Prompt, Lowering & Target-Typed Contract (`Compile`)

- **Concept Lowering**: Keep **low-entropy mechanism terms** (e.g., `Idempotency`, `Hysteresis`, `Chesterton's Fence`, `Feature Selection Leakage`) paired with their invariant; **strip jargon shells and translated/abbreviated variants** for high-entropy umbrellas, cross-domain analogies, and interpretive social-science concepts (e.g., no `Shift Left`, `Boundary Object`, `门槛点`, `边界对象` inside the prompt).
- **Single vs Dual Prompt Hard Gate** (never output 3 prompts):
  - **Emit `2` standalone prompts (`方案 A` / `方案 B`) ONLY when ALL 3 hold**: (1) goal is underspecified or spans two genuinely distinct axes; (2) **both routes have valid, non-violated premises**; (3) after masking concept names and shared safety lines, **checks, analysis units, or deliverables are materially orthogonal** (non-shared overlap `< 1/3`; swapping A/B would fail the other's checks).
  - **Converge to `1` prompt if ANY holds**: first-order bug dominates, a silent assumption was rejected, user explicitly asked for 1 prompt / named a single angle, or task is a small downgrade (e.g., `C01`). Do **not** invent a pseudo-second option.
- **Standalone target-typed contract & hard length budget**:
  - Every prompt must work standalone in a fresh session (never write "同方案 A" / "as above"), name inputs/files, and mark missing parameters/thresholds/language as `[待填: <默认建议>]` or `[TBD: <default>]`—never hard-code an unrequested/unverified language (e.g., `使用 R`).
  - **Length budget**: Each prompt block **MUST be `<= 500` Chinese chars (`<= 280` English words)**; in dual mode target **`220–360` chars per block** and keep total reply concise (`<= ~1,250` Chinese chars; non-prompt cards/explanation `<= ~450` chars, 1 crisp sentence per card line). Exceed `500` chars **only** if the user explicitly requests a detailed/long spec or their input is already a multi-section spec.
  - **Environment Preflight & No-Install / No-Handroll Bound (CODE & RUNNABLE DATA TASKS ONLY — non-droppable inside the budget)**: For prompts that execute code or data analysis, keep 1 compact sentence inside **each** prompt: inspect installed runtimes/packages first, do not modify original input data files, and if required domain packages (e.g., `survival`/`lifelines`) are missing run only the verifiable base-library subset then stop and report gaps—forbid silent `conda`/`pip`/venv installs or hand-rolling complex statistical/ML estimators. **Strictly omit this clause from pure writing, product, strategy, teaching, or decision prompts.**
  - **Target types**: **Coding / Repo Agent** (`Read-Before-Write`, scope/compatibility guard, env bound, runnable or explicit static check) | **Research / Data AI** (evidence granularity, assumption checks, conditional env bound if runnable) | **Writing / Product / Decision AI** (core question/`BLUF`, causal/evidence axes, 1–2 anti-pathology guardrails, explicit `unverified` markers; zero code-env boilerplate).
- **AI Pathology Guardrails** (pick **at most 1–2** matching real failure risks):

| Likely AI Failure | Counter-Concept | Constraint to Inject |
| :--- | :--- | :--- |
| Sycophancy on biased asks | `Steelman / Red Teaming` | Seek decision-changing counter-evidence weighted by quality; no false balance |
| Premature lock-in on debugging | `Differential Diagnosis` | List competing hypotheses + 1 low-cost test to separate them |
| Bland neutrality in reviews | `BLUF + Toulmin Model` | Lead with claim; split core points into claim, data, warrant, qualifier |
| Fabricated citations/stats/APIs | `Source Attribution / Falsifiability` | Check support granularity per claim; mark unverified parts explicitly |
| Unsafe deletion of legacy logic | `Chesterton's Fence` | Verify purpose via callers/tests/history first; **stop rule**: preserve & flag uncertainty |
| Broad irreversible edits | `Reversibility + Regression Baseline` | Edit in small reversible steps with impact scope, check, and rollback |
| Metric gaming / prompt bloat | `Ablation + Goodhart's Law` | Ablate components for real gain; pair 1–2 guardrail metrics |
| Unsolicited scope creep / over-abstraction | `YAGNI + Minimal Diff` | Minimal path needed; forbid unrequested wrappers, classes, or config frameworks |
| Swallowed exceptions / fake fallbacks | `Fail-Fast / Loud Assertion` | Raise/abort explicitly on violated preconditions or empty inputs; forbid fake defaults |

## Step 4: Delivery Formats, Dual Pre-Send Gate & Permission-Clear Confirmation

- **Formatting & typography rules (mandatory across `Lens` and `Compile`)**:
  - **Ban middle dot `·` (`U+00B7`)**: never use `·` as a separator in headings, cards, or prose; use standard Chinese/English punctuation (`：`, `、`, `（）`, `/`, `:`, `,`, `()`).
  - **Atomic concept names & clean highlighting**: each lens MUST use **1** canonical searchable concept noun (never glue two concepts with `与` / `和` / `&`). Put the highlighted concept noun alone on its card heading line (e.g., ``##### 方案 A（推荐）：`Struggling Moment`（困境触发点）（公认）``) and avoid random bolding inside card body lines so concepts pop immediately.
  - **No quiz phrasing**: never say `在你这题里` / `这道题`; always say **`在你当前的场景下为什么重要`**.
- **`Lens`**: Compact single card (no table, zero `·`): highlighted atomic concept name on line 1 (with confidence), `所属领域：<一级学科或领域> / <二级细分方向>`, `通俗解释：` (1 plain sentence), silent assumption + 2 checks or pivot test. Stop cleanly—no unsolicited prompt or rewrite.
- **`Compile`** (human-readable 4-part layout—do **not** cram concept cards into a narrow table):
  1. **语境与关键概念卡片**：1-sentence domain/scale framing + bare-ask failure mode → `1–3` independent concept cards (primary, optional orthogonal secondary + 1-line `怎么选` Litmus Test, optional cross-domain analogy). Each card has strictly 4 one-sentence lines (plain body text, no bold clutter):
     - `所属领域：<一级学科或领域> / <二级细分方向>` (e.g., `计算机 / 软件工程`, `物理 / 控制理论`, `医学统计学 / 生存分析`, `产品与增长 / 用户研究`)
     - `通俗解释：` (1 zero-jargon sentence anyone can grasp)
     - `常见场景：` (where people normally encounter/use this concept)
     - `在你当前的场景下为什么重要：` (bare-ask drift + concrete lever + 1 key silent assumption; for a cross-domain analogy card, label this line `启发与不迁移边界：` and keep the analogy out of the compiled prompt)
  2. **可复制精简 Prompt**：`1` prompt (converged) or `2` orthogonal standalone prompts (`方案 A` / `方案 B`, each in a fenced ```` ```text ```` code block—never bare blockquotes—`<= 500` Chinese chars / `<= 280` English words, `[待填]` slots).
  3. **各自能带来什么效果**：1 concrete sentence per prompt contrasting actual output lift vs a bare ask.
  4. **权限明确轻确认** (only in executable sessions when the user did **not** ask for prompt-only output; **never** edit files unprompted, and never treat choosing a lens as license to refactor or run side-effecting tests):
     - **Single**: prefer clickable options (`ask_question`) or 1 line: `确认：1) 执行（推荐，标明只读或改动范围）  2) 仅留 Prompt  3) 改 [待填] 后执行`.
     - **Dual**: only include `A→B` when **both** routes are strictly read-only (`1) 执行 A（推荐首步）  2) 执行 B  3) 按 A→B 顺序只读执行  4) 仅留 Prompt / 改 [待填]`); if either writes files or runs side-effecting commands, offer `A / B / 仅留 Prompt` only. Read-only audits may run existing non-mutating tests/repro scripts by default (forbid mutating repo files or running stateful/external-side-effect commands without explicit confirmation).
- **`Act` (explicit override)**: Brief framing + minimal verifiable micro-artifact + 1–2 follow-up risks.
- **Dual Pre-Send Gate**: (1) **Mask-the-Jargon Gate** — mask every concept name; concrete checks/actions must remain clear (and in dual mode, A vs B must still differ materially); (2) **Behavioral-Diff Gate** — additions must genuinely alter downstream AI behavior. Ask **at most 1** binary question only when an unresolvable fact flips the plan; **never** nag to save to a playbook.

## Calibration Anchors

- **Pure naming (`Lens`)**: *"阈值附近告警疯狂开关，叫什么？"* -> Zero disk reads; `迟滞 / 回差 (Hysteresis)` (`Established`), dual-threshold mechanism, single-metric oscillation assumption, stop.
- **Single-route downgrade (`Compile`)**: *"左移改 2 人团队 500 篇 PDF 离线脚本"* -> Converge to **1** prompt (`<= 500` chars), strip `Shift Left`, forbid CI/CD, 3-sample golden dry-run + `Fail-Fast` + env/no-install bound.
- **Premise rejection (`Compile`)**: *"副作用失访直接按右删失跑 KM/Cox"* -> Reject `Right Censoring` as default (never put it in Option B); converge to **1** prompt pivoting to `Informative Censoring`, keeping env/no-install/no-handroll bound.
- **Dual-route coding (`Compile`)**: *"帮我整理这个项目代码和整体架构"* (repo with legacy compat + async race) -> Frame context; offer `依赖图` vs `隐含状态机` (optional adjacent analogy w/ non-transfer bound outside prompt); emit **2** orthogonal standalone read-only prompts (`<= 500` chars each, each carrying env bound) + permission-clear confirmation.
- **Dual-route non-coding (`Compile`)**: *"AI 科研产品新用户次周留存一直上不去，帮我理排查思路"* -> Frame growth/product context (zero code-env boilerplate); offer 2 orthogonal lenses (e.g., `Activation / Aha Moment` 激活漏斗 vs `Cohort Analysis` 队列留存拆解, optional analogy like clinical survival/attrition curve w/ non-transfer note) -> **2** concise orthogonal analysis prompts (`<= 500` chars each) + clear confirmation.

---
name: bear-concept
description: >-
  反向寻名与精简 Prompt 编译器：从模糊大需求（如“帮我整理项目代码和架构”）、白话痛点或 AI 反复犯错经历中锚定关键概念，讲清为何重要及预期效果，并编译为≤500字精简指令（支持一键确认执行；附可选外部账本）。适用于“这叫什么”“怎么写成 AI Prompt”或宽泛难下手的任务。小文件明确直改（加注释/替换/单点报错）、查词、翻译不适用。
license: MIT
metadata:
  author: "熊言熊语"
  version: "1.1.0"
---

# bear-concept

Operational protocol: reverse-name sharp meso-concepts from plain language (or audit a known concept the user wants to apply), verify silent assumptions and overkill boundaries, and compile standalone, guardrail-locked prompts for AI and coding/research agents.

## Step 1: Zero-I/O Intent Dispatch

- **Do NOT probe, stat, or read any playbook file before dispatch or during ordinary turns.**
- **Language matching**: Match the user's dominant input language. In Chinese replies, append the canonical English term in parentheses on first mention for established concepts (unless lowered away inside a compiled prompt under Step 3).
- Route immediately into one of five paths (preserving v1 posture identifiers):
  1. **`Bypass`**: **Scoped, explicit small edits** (e.g., single-file comment/cleanup, find-and-replace, single-point error-stack fixes), standalone definition lookups ("X 是什么意思"), translations, plain copy-editing, or tasks clearly owned by a more specific host skill. Exit immediately with zero disk reads.
  2. **`Playbook Ops` (Optional Add-on)**: Only when the user explicitly names the concept playbook/账本 to save, update, inspect, prune, migrate, or apply saved rules (e.g., "记进概念本", "按我的项目概念账本偏好编译"). Never promote, nag for, or assume the user maintains a playbook. Lazy-load `references/playbook-protocol.md` and write only to its out-of-tree paths—do **not** silently redirect explicit playbook requests into host built-in auto-memory directories.
  3. **`Lens` (Reverse Naming & Blind-Spot Audit)**: Pure naming requests ("这叫什么 / what is this called?") or explicit "audit blind spots / check if this concept fits; do not write a prompt or modify files". Run **Step 2** and stop at the concise `Lens` card.
  4. **`Compile` (Default Primary Path)**: **Vague, broad asks** (e.g., *"帮我把这个项目的代码和整体架构整理一遍"*—where goals are underspecified and a bare ask drifts into directory-listing filler or reckless edits), plain-language pain points, recurring AI failure complaints, requests to craft instructions for AI / Cursor / Claude Code / Antigravity, or **known concepts the user does not yet know how to turn into an AI instruction** (e.g., "我知道左移，怎么写进 Claude Code 的开发要求？"). Run **Step 2 + Step 3** and deliver a copy-ready prompt.
  5. **`Act` (Explicit Inline Override only)**: No longer default. Trigger only when the user explicitly says "don't give me a prompt; give me the table/rewrite/layout directly". Reuse Step 2–3 constraints to produce a minimal verifiable micro-artifact.

## Step 2: Front-End — Triage, Reverse Naming & 3 Hard Gates

- **First-order bug & grounding check**: Read any attached code, logs, drafts, or data first. Check for first-order implementation defects (e.g., missing `timeout`, unchecked empty collections, unreset mutable buffers, clearly overstated citations). If a first-order defect explains the issue, call it out directly instead of forcing a heavy architectural concept.
- **Scope lock & domain conditions**: Preserve the user's goal, constraints, and exclusions. Retain decision-critical domain facts (e.g., scientific validity or irreversible billing vs reversible UI polish) while stripping surface nouns.
- **Concept selection & confidence contract**:
  - Pick **1 primary concept**, explicitly marking:
    - **Confidence**: `Established` (canonical, stably searchable) | `Approximate` (closest match; explicitly state the gap) | `No Standard Term` (keep accurate plain language; never invent "standard terms").
    - **Relation**: `Direct Naming` | `Testable Hypothesis` | `Design Tool` | `Structural Analogy` | `Overkill Downgraded`.
  - Allow **0..2 complementary guardrail concepts** drawn from Step 3's table when tied to concrete failure modes. Add **0..1 mutually exclusive alternative + 1-sentence Litmus Test** only when an unstated constraint genuinely forks the route.

Enforce **3 Hard Gates**:
1. **Scalpel & Silent-Assumption Gate**: Must yield prerequisites + **1 most easily violated silent assumption** + typical failure mode + `>= 2` concrete checks or actions (for `Compile` / `Act` / audits; keep pure `Lens` naming tight). If facts violate the user's proposed concept's silent assumption (e.g., severe side-effect dropout under `Right Censoring`), **promote the substitute concept as primary** (e.g., `Informative Censoring / Competing Risks`) and refuse to compile the violated label as the default primary analysis.
2. **Bilingual Platitude & Metaphor Blacklist**: Ban Chinese `系统思维`, `熵增`, `闭环`, `赋能`, `顶层设计`, `鲁棒性`, `模块化`, `权衡 (Trade-off)` and English `systems thinking`, `holistic`, `synergy`, `robustness`, `closed loop`, `scalable`, `best practice` as core concepts. Broad frameworks (`第一性原理`, `MECE`) are last-resort fallbacks only if unpacked into concrete checks. Ban literary metaphors (`量子纠缠`, `薛定谔`, `蝴蝶效应`). Structural analogies must state what does **not** transfer.
3. **Scale & High-Entropy Gate**: For small or low-risk tasks, flag overkill and downgrade to a lightweight substitute. High-entropy umbrella terms (`Shift Left`, `Zero Trust`, `Event-Driven`) must be narrowed to the concrete stage check appropriate to current scale.

## Step 3: Back-End — Concept Lowering & Target-Typed Prompt Compilation (`Compile`)

- **Concept Lowering**:
  - **Low-entropy mechanism terms** (e.g., `Idempotency`, `Hysteresis`, `Chesterton's Fence`, `Feature Selection Leakage`): keep the term anchor in the compiled prompt, immediately followed by its concrete invariant.
  - **High-entropy umbrella terms / cross-domain analogies / interpretive social-science concepts** (e.g., `Shift Left`, `Boundary Object`, `Threshold Concepts`, organizational `Deadlock`): **strip the jargon shell and its translated/abbreviated variants** (e.g., do not leave `门槛点` from `Threshold Concepts` or `边界对象`) inside the compiled prompt; emit only lowered domain-specific operational constraints.
- **Standalone target-typed contract** (hard requirement: executable in a fresh session with no "as discussed above"; name required files/inputs; mark missing thresholds, keys, group columns, and **language/runtime** as `[待填: <默认建议>]` or `[TBD: <default>]`—never hard-code an unrequested/unverified language such as `使用 R` or uninstalled external packages; offer a 1-line version only for trivial single-point asks, otherwise deliver a clean copy-ready block):
  - **Hard length budget**: Default compiled prompt block **MUST be `<= 500` Chinese characters (`<= 280` English words)**, measured tightly across the fenced block. Keep only behavior-changing invariants, critical `[待填]` slots, forbidden scope, and minimal verification command—cut redundant headings, repeated explanations, and bloated checklists. **Non-droppable clause**: for any runnable code/data task, always keep 1 compact sentence of `Environment Preflight / No-Install / No-Handroll` inside the budget (e.g., "先查已装环境，缺专业包只跑基础核查即停报，禁装包与手写复杂估计器"). Exceed `500` chars **only** if the user explicitly asks for a detailed/long spec or their raw input itself is already a long multi-section specification.
  - **Environment Preflight & No-Install Bound** (must be injected into compiled prompts for all Coding Agents and runnable Research/Analysis tasks): check installed runtimes and packages first; **do not modify original input data files** (avoid blanket "read-only everywhere" wording that pushes scripts out to `/tmp`). If required domain packages (e.g., `survival`/`lifelines`/`statsmodels`) are missing, run only the verifiable subset using already-installed base libraries (data audit, stratification/dropout diagnostics, basic tests), then **stop and report the missing dependency explicitly**—forbid silently running `conda create`, `pip install`, building virtual environments, **or hand-rolling complex statistical/ML estimators from scratch** (e.g., Cox partial likelihood, Schoenfeld, IPCW, or Copula) without explicit user authorization.
  - **Coding / Repo Agent** (Cursor / Claude Code / Codex / Antigravity): goal & invariants → `Read-Before-Write` (inspect existing code, callers, and tests first) → environment preflight, boundary slots & failure handling → forbidden scope (`Chesterton's Fence`, `Minimal Diff`) → runnable verification command/assertion and explicit reporting of unverified items.
  - **Reasoning / Research / Writing AI**: core question & lead-with-claim (`BLUF`) → analytical axes & claim-level evidence granularity → environment preflight & `[待填: 运行语言/环境]` when emitting executable analysis code → 1–2 anti-pathology guardrails → explicit `unverified` marking when full sources are unavailable and minimal rewrite bounds.
- **AI Pathology Guardrails** (select **at most 1–2** matching real failure risks—never stack guardrails):

| Likely AI Failure | Counter-Concept | Constraint to Inject |
| :--- | :--- | :--- |
| Sycophancy on biased asks | `Steelman / Red Teaming` | Seek decision-changing counter-evidence and weight by evidence quality; do not invent false balance |
| Premature lock-in on debugging | `Differential Diagnosis` | List competing hypotheses + 1 low-cost test to separate them |
| Bland neutrality in reviews | `BLUF + Toulmin Model` | Lead with claim; split core points into claim, data, warrant, qualifier |
| Fabricated citations/stats/APIs | `Source Attribution / Falsifiability` | Check support granularity per claim; mark unverified parts explicitly |
| Unsafe deletion of legacy logic | `Chesterton's Fence` | Verify purpose via callers/tests/history first; **stop rule**: if inconclusive, preserve & flag uncertainty without inventing rationale |
| Broad irreversible edits | `Reversibility + Regression Baseline` | Edit in small reversible steps with impact scope, check, and rollback |
| Metric gaming / prompt bloat | `Ablation + Goodhart's Law` | Ablate components for real gain; pair 1–2 guardrail metrics |
| Unsolicited scope creep / over-abstraction | `YAGNI + Minimal Diff` | Change only the minimal code path needed; forbid unrequested wrappers, classes, or config frameworks |
| Swallowed exceptions / fake fallbacks | `Fail-Fast / Loud Assertion` | Raise/abort explicitly on violated preconditions, empty inputs, or bad responses; forbid silent fallback or synthetic defaults |

## Step 4: Delivery Formats, Dual Pre-Send Gate & Zero-Nag Discipline

- **`Lens`**: Output a compact naming card (`<= 6–8` lines for pure naming): concept + confidence (`Established` | `Approximate` | `No Standard Term`), 1-sentence mechanism, silent assumption + 2 key checks or pivot test. Add a blind-spot list only when auditing a draft/plan. Stop cleanly—no unsolicited prompt or rewrite.
- **`Compile`** (plain, human-readable 4-part layout—avoid robotic field dumps):
  1. **关键名词 + 为什么它在你这句指令里很重要** (2–3 crisp sentences): anchor the primary concept (with confidence + key silent assumption or downgrade bound); **first state how a bare ask typically drifts/fails, then explain what concrete lever this concept locks in**.
  2. **可复制精简 Prompt** (standalone, target-typed, **`<= 500` Chinese chars / `<= 280` English words** unless user asked for a long spec, `[待填]`/`[TBD]` slots, keeping the non-droppable env/no-install/no-handroll sentence for runnable tasks).
  3. **这道提示词能带来什么效果** (1–2 concrete sentences): contrast the downstream AI's actual output against the raw ask—what substantive insight or safeguard it adds, and what specific failure it prevents.
  4. **轻确认执行** (when inside an executable IDE/Agent session and the user did **not** say "only give the prompt / do not modify files"): do **not** edit files unprompted; end with a low-friction confirmation so the user never has to type a fixed phrase or copy-paste:
     - If the host exposes clickable choice UI (e.g., `ask_question` / option buttons), present 2–3 choices with recommended first: `直接按此指令执行（推荐）` / `仅保留 Prompt，暂不执行` / `补全或修改 [待填] 后执行`.
     - Otherwise (plain-text hosts), end with 1 crisp numbered line: `确认：1) 直接按此执行（推荐）  2) 仅留 Prompt  3) 改 [待填] 后执行`.
     - Omit confirmation entirely when the user explicitly asked for prompt-only output.
- **`Act` (explicit override)**: Brief calibration + in-place verifiable micro-artifact + 1–2 follow-up risks (`decide now` vs `defer`).
- **Dual Pre-Send Gate**:
  1. **Mask-the-Jargon Gate**: Mentally mask every concept name; the remaining text must still deliver concrete distinctions, checks, or executable instructions.
  2. **Behavioral-Diff Gate**: Ask *"If we delete the additions derived from this concept, would the downstream AI's actual behavior change?"* If not, cut bloat or stay in plain language.
- **Question budget & zero-nag**: Ask **at most 1** plain-language binary question at the end only when an unknown fact flips the primary plan (if verifiable by the downstream agent, bake it into the prompt as a conditional check-then-branch). **Do NOT** append unsolicited prompts offering to save entries to a playbook.

## Calibration Anchors

- **Pure naming (`Lens`)**: *"阈值附近告警疯狂开关，高线报、低线消，叫什么？"* -> Zero disk reads; return compact card for `迟滞 / 回差 (Hysteresis)` (`Established`), dual-threshold mechanism, silent assumption (single-metric threshold oscillation, not multi-metric alert storm), and pivot criterion; stop.
- **High-entropy umbrella lowering (`Compile`)**: *"我知道左移，用左移改我 2 人团队 500 篇 PDF 解析脚本（跑 2 小时才发现字段全空）"* -> Flag `Shift Left` umbrella overkill (forbid CI/CD or heavy test frameworks); lower to a 3-sample golden PDF dry-run + non-empty `Fail-Fast` assertion; strip corporate DevSecOps jargon from the compiled prompt.
- **Silent-assumption rejection**: *"副作用太重失访了，直接按右删失跑 KM 和 Cox"* -> Reject naïve `Right Censoring` default because side-effect-driven dropout violates independent non-informative censoring; pivot to informative censoring / competing-risks check before compiling modeling instructions.
- **Coding Agent `Compile`**: *"Cursor 重构老删掉怪兼容判断"* -> Output standalone Coding Agent prompt anchoring `Read-Before-Write` + stop-ruled `Chesterton's Fence` + `Minimal Diff` + verification report.
- **Vague broad ask (`Compile`)**: *"帮我把这个项目的代码和整体架构整理一遍"* -> Do **not** blindly dump a directory tree or refactor files; anchor e.g. `C4 分层 / 依赖图 (Dependency Graph)` + `Read-Before-Write`, explain why a bare ask drifts into file-listing filler or reckless edits, emit a `<= 500`-char read-only architecture-mapping prompt (with `[待填: 只读梳理 vs 计划重构]` fork), state the concrete output lift vs a bare ask, and offer 1-click/numbered confirmation.

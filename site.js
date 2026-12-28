(function () {
  "use strict";

  var CASES = {
    growth: {
      id: "growth",
      tabId: "tab-growth",
      mode: "dual",
      query: "AI 科研产品新用户次周留存一直上不去，怎么排查？",
      limitNote: "最多 2 条正交路线",
      confirm: "只读分析确认：可单选 A 或 B，或按 B 到 A 顺序梳理，不修改任何文件。",
      routes: [
        {
          label: "方案 A",
          atom: "Activation",
          zh: "用户激活 / Aha Moment",
          conf: "公认",
          domain: "产品与增长 / 用户留存",
          plain: "找到新用户第一次真正体验到产品核心价值的那个动作，而不是把注册或点击等同于激活。",
          scenes: "新用户转化断崖、首次体验路径优化、次周留存诊断与低成本产品实验。",
          why: "把“首次来有没有拿到真价值”与“拿完后为什么再回来”拆开，避免盲目加提醒或发免费额度。",
          promptMeta: "编译后精简 Prompt（272 字，零代码环境废话）",
          prompt: [
            "你是一名熟悉 AI 科研产品的增长产品经理。我们的新用户注册后次周留存长期停滞，请从用户激活角度诊断。",
            "",
            "产品及核心功能：[待填：产品介绍]",
            "现有材料：[待填：新用户行为漏斗、用户反馈、典型使用路径]",
            "",
            "从用户真实科研任务出发，拆解注册到首次获得可用科研成果的完整路径。提出3至5个候选激活事件，区分功能使用、结果生成、结果可信和成果实际采用。",
            "",
            "分析各环节可能存在的操作成本、等待成本、信任障碍和价值感知问题，说明如何验证候选事件与后续留存的关系，避免将相关性直接解释为因果。",
            "",
            "输出激活漏斗、关键障碍、待验证假设，以及优先级最高的3个低成本产品实验。每个实验明确目标人群、改动、主指标、护栏指标和判定条件。证据不足处标注待验证，不虚构数据。"
          ].join("\n"),
          effect: "相比裸问容易堆砌新手引导建议，本指令强制区分功能使用与成果采用，并补齐主指标、护栏指标与判定条件。"
        },
        {
          label: "方案 B",
          atom: "Cohort Analysis",
          zh: "同期群分析",
          conf: "公认",
          domain: "产品与增长 / 数据分析",
          plain: "把用户按注册批次、来源或任务类型拆成小组分别看留存，避免整体平均值掩盖结构变化。",
          scenes: "留存率停滞诊断、获客渠道质量对比、区分用户构成变化与产品本身变化。",
          why: "即使各组留存都在改善，低频需求用户占比上升也会拉平总留存；需先确认科研任务是否按周复发。",
          promptMeta: "编译后精简 Prompt（262 字，零代码环境废话）",
          prompt: [
            "你是一名熟悉 AI 科研产品的用户增长分析师。我们的新用户注册后次周留存长期停滞，请从同期群分析角度制定诊断方案。",
            "",
            "现有材料：[待填：留存报表、渠道构成、用户画像、科研任务类型]",
            "留存口径：[待填：建议先核对注册后第7至13天的有效活跃]",
            "",
            "首先检查分母、有效活跃定义、观察窗口完整性及统计口径变化。然后按注册批次、获客渠道、科研身份、任务类型和使用频率拆解留存，区分用户构成变化与同类用户留存变化。",
            "",
            "结合科研工作周期，判断次周留存是否适合衡量不同场景的持续价值，并设计更长周期的辅助指标。",
            "",
            "输出留存拆解表结构、竞争性原因假设、各自的验证方法，以及最值得优先调查的人群和对应改进策略。明确样本量限制，不虚构结论。"
          ].join("\n"),
          effect: "相比笼统讨论留存，先锁住口径与分母，区分人群结构漂移与同类用户流失，并核查留存周期是否匹配真实科研频率。"
        }
      ]
    },

    architecture: {
      id: "architecture",
      tabId: "tab-architecture",
      mode: "dual",
      query: "帮我把这个项目的代码和整体架构整理一遍。",
      limitNote: "最多 2 条正交路线",
      confirm: "只读分析确认：可单选 A 或 B，或按 A 到 B 顺序只读执行，不修改源码及数据。",
      routes: [
        {
          label: "方案 A",
          atom: "Dependency Graph",
          zh: "依赖图",
          conf: "公认",
          domain: "计算机 / 软件架构",
          plain: "画出模块之间谁调用谁、谁依赖谁的关系网，判断改动一处会影响哪些下游。",
          scenes: "接手陌生代码库、整理目录边界、排查历史兼容逻辑是否还有真实调用方。",
          why: "裸问容易只抄目录树或把看似过时的兼容代码直接当废代码删除；依赖图先锁定可安全清理与必须保留的边界。",
          promptMeta: "编译后精简 Prompt（253 字，含环境预检底线）",
          prompt: [
            "作为资深软件架构师，只读分析当前项目。先阅读 README、router、runner、调用方及测试，梳理目录结构、模块职责、入口、依赖关系、数据流和对外接口，明确实际存在与尚未实现的连接。",
            "",
            "逐项识别重复逻辑、无效变量、职责混杂和历史兼容分支。结合调用方、测试及可用提交历史，区分可安全清理、必须保留、证据不足三类，重点核查 uid、compat_x7 和审计回调，禁止仅凭命名或未发现引用判定可删除。",
            "",
            "输出当前架构说明、依赖关系、问题优先级、建议目录结构和分阶段重构方案，每项注明文件位置、影响范围、验证及回滚方法。避免过度抽象。",
            "",
            "先核对现有运行环境与依赖，仅做静态检查，不安装依赖、不运行测试、不修改源码及原始数据。缺失条件明确标注，不自行补造实现。"
          ].join("\n"),
          effect: "产出一份按证据分级（可清理、必保留、证据不足）的架构说明与重构顺序，避免误删历史兼容分支。"
        },
        {
          label: "方案 B",
          atom: "Implicit State Machine",
          zh: "隐含状态机",
          conf: "公认",
          domain: "计算机 / 并发与系统设计",
          plain: "把散落在多个布尔标记里的业务状态变化整理成一张明确的状态转换表，看清哪些组合本来不该出现。",
          scenes: "异步任务生命周期、取消与重试竞态、回调乱序覆盖与状态卡死排查。",
          why: "发出取消请求不代表旧任务已经停止；只理目录结构找不到布尔变量之间的并发覆盖漏洞。",
          promptMeta: "编译后精简 Prompt（259 字，含环境预检底线）",
          prompt: [
            "作为异步系统架构师，只读分析 runner/agent_runner.py、repro_race.py 及相关说明，重建任务从启动、运行、取消、重试到成功或失败的完整生命周期。",
            "",
            "列出各状态、触发事件、允许的转换及必须始终成立的条件。逐步推演取消后立即重启、旧任务延迟返回、重试等待期间取消等场景，定位共享状态写入、结果覆盖和审计事件错乱的可能路径，区分源码事实与待验证假设。",
            "",
            "输出状态转换表、关键并发时序、根因分析、最小改造方案和回归测试矩阵。评估显式状态机与执行代次标识的必要性，保留现有公开接口和审计回调契约，避免引入不必要的框架。",
            "",
            "先核对现有运行环境与依赖，仅做静态检查，不安装依赖、不运行测试、不修改源码及原始数据。缺失条件明确报告，不自行补造实现。"
          ].join("\n"),
          effect: "把隐藏在异步调用和布尔标志里的运行规则显式化，直接输出状态转换表、并发竞态路径与回归矩阵。"
        }
      ]
    },

    censoring: {
      id: "censoring",
      tabId: "tab-censoring",
      mode: "guard_single",
      query: "副作用严重失访，想直接按普通右删失跑 KM 和 Cox。",
      guardBanner: "前提违背已拦截：严重不良反应同时影响失访概率与后续预后，违背常规 KM 与 Cox 的独立删失假设。已拒绝沿用原标签，严格收敛为 1 条主概念指令。",
      confirm: "只读核查与可复现脚本确认：缺失专业包时仅完成基础库可验证部分并停报缺口。",
      routes: [
        {
          label: "主概念（已转向）",
          atom: "Informative Censoring",
          zh: "信息性删失",
          conf: "公认",
          domain: "医学统计学 / 生存分析",
          plain: "退出随访并不是随机发生，而是和患者本身病情或不良反应相关，继续按常规算法会把疗效估计偏掉。",
          scenes: "临床毒性失访评估、观测性队列偏倚检查、敏感性分析与逆删失概率加权可行性判断。",
          why: "实验组与对照组失访率若严重失衡（示例中为 41.7% 对比 3.3%），直接报 KM 获益可能掩盖高风险患者提前退出的偏倚。",
          promptMeta: "编译后精简 Prompt（342 字，含禁装包与禁手写底线）",
          prompt: [
            "读取当前目录 README.md 和 cohort.csv，以进展或死亡为终点，对两组开展考虑信息性删失（Informative Censoring）的生存分析。",
            "",
            "1. 核查数据完整性、事件编码及随访时间，区分研究结束行政删失与严重不良反应失访，比较各组失访比例、时间分布及基线特征，评估独立删失假设的可信度。",
            "2. 绘制常规 KM 曲线及风险人数表，拟合调整年龄和基线 ECOG 的 Cox 模型，检验比例风险假设，报告 HR 和 95% CI，仅作为未经删失偏倚校正的参考结果。",
            "3. 评估 IPCW 的可行性。若满足条件，实施加权生存分析并检查权重分布和极端权重。grade3_ae 缺少发生时间，不得直接作为基线变量或虚构时间顺序。",
            "4. 针对失访者后续事件风险设置不同情景开展敏感性分析，比较结论变化。若无法可靠校正，明确识别限制和需补充的数据，不得宣称已消除偏倚。",
            "",
            "先检查已安装的运行环境和统计包，不修改原始文件。缺少必要专业包时只完成基础库可验证的部分并停止报告缺口，禁止自行安装依赖或手写复杂估计器。输出可复现代码、图表和中文统计解读。"
          ].join("\n"),
          effect: "阻断盲目输出偏倚结论和擅自装包超时，迫使模型先核查失访机制、标记缺失时间变量限制，并在缺包时守规停报。"
        }
      ]
    },

    hysteresis: {
      id: "hysteresis",
      tabId: "tab-hysteresis",
      mode: "lens_only",
      query: "80 度阈值附近监控疯狂开关报警，这叫什么？",
      atom: "Hysteresis",
      zh: "迟滞 / 回差",
      conf: "公认",
      domain: "控制工程 / 监控与告警",
      plain: "触发和解除不使用同一个数值，而是设高低两条阈值，中间保持上一刻状态，防止信号小幅抖动时反复翻转。",
      scenes: "温控继电器、指标告警防抖动、自动扩缩容阈值振荡抑制。",
      why: "仅靠单阈值加延时往往治标不治本；先确认属于单一指标阈值抖动（而非多指标风暴或控制环自身振荡），即可精准选型。",
      checks: [
        "回差宽度需大于最大噪声幅度，并小于允许的控制或告警误差。",
        "若开关动作本身引起被控对象周期性波动（极限环振荡），应优先调控制增益或周期。"
      ],
      stopNote: "纯反向寻名模式（Lens）：零读盘秒回公认概念与两项前提检查后即止，不硬塞 500 字长 Prompt。"
    }
  };

  var CASE_ORDER = ["growth", "architecture", "censoring", "hysteresis"];
  var HASH_PREFIX = "#case=";

  var stage = document.getElementById("wb-stage");
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll(".wb-tab"));
  var liveStatus = document.getElementById("live-status");

  var state = {
    caseId: "growth",
    routeIndex: 0
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightSlots(text) {
    return escapeHtml(text).replace(
      /(\[待填：[^\]]+\])/g,
      '<mark class="slot-mark">$1</mark>'
    );
  }

  function announce(msg) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    window.setTimeout(function () {
      liveStatus.textContent = msg;
    }, 20);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function selectElementText(el) {
    if (!el || !window.getSelection) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function handleCopy(btn, text, fallbackSelectEl) {
    var defaultLabel = btn.getAttribute("data-default-label") || "复制";
    var copiedLabel = btn.getAttribute("data-copied-label") || "已复制";

    function markSuccess() {
      btn.classList.remove("is-error");
      btn.classList.add("is-copied");
      btn.textContent = copiedLabel;
      announce("已复制到剪贴板");
      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(function () {
        btn.classList.remove("is-copied");
        btn.textContent = defaultLabel;
      }, 1700);
    }

    function markFail() {
      btn.classList.add("is-error");
      btn.textContent = "请手动复制";
      if (fallbackSelectEl) selectElementText(fallbackSelectEl);
      announce("剪贴板权限受限，已选中文本，请手动复制");
      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(function () {
        btn.classList.remove("is-error");
        btn.textContent = defaultLabel;
      }, 2400);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(markSuccess, function () {
        if (fallbackCopy(text)) markSuccess();
        else markFail();
      });
    } else if (fallbackCopy(text)) {
      markSuccess();
    } else {
      markFail();
    }
  }

  function bindGlobalCopyButtons() {
    var buttons = document.querySelectorAll(".copy-btn[data-copy]");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy") || "";
        var container = btn.closest(".install-card, .starter-bar");
        var codeEl = container ? container.querySelector("code") : null;
        handleCopy(btn, text, codeEl);
      });
    });
  }

  function renderStage(skipAnim) {
    var data = CASES[state.caseId];
    if (!data || !stage) return;

    tabButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-case") === state.caseId;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });
    stage.setAttribute("aria-labelledby", data.tabId);

    var html = "";
    html += '<div class="wb-input-bar">';
    html += '<span class="wb-label">用户输入</span>';
    html += '<p class="wb-query">' + escapeHtml(data.query) + "</p>";
    html += "</div>";

    if (data.mode === "lens_only") {
      html += '<article class="concept-card">';
      html += '<h3 class="concept-heading">';
      html += '<code class="concept-atom">' + escapeHtml(data.atom) + "</code>";
      html += '<span class="concept-zh">' + escapeHtml(data.zh) + "</span>";
      html += '<span class="concept-conf">' + escapeHtml(data.conf) + "</span>";
      html += "</h3>";
      html += '<dl class="concept-meta">';
      html += '<div><dt>所属领域</dt><dd>' + escapeHtml(data.domain) + "</dd></div>";
      html += '<div><dt>通俗解释</dt><dd>' + escapeHtml(data.plain) + "</dd></div>";
      html += '<div><dt>常见场景</dt><dd>' + escapeHtml(data.scenes) + "</dd></div>";
      html += '<div><dt>在你当前的场景下为什么重要</dt><dd>' + escapeHtml(data.why) + "</dd></div>";
      html += "</dl>";
      html += '<ul class="lens-checks">';
      data.checks.forEach(function (line) {
        html += "<li>" + escapeHtml(line) + "</li>";
      });
      html += "</ul>";
      html += "</article>";

      html += '<div class="lens-stop-note">';
      html += "<strong>到此为止：</strong>" + escapeHtml(data.stopNote);
      html += "</div>";

      html += '<div class="lens-actions">';
      html += '<span class="wb-confirm">无需复制长指令，直接记住概念名即可定向追问。</span>';
      html += '<button type="button" class="copy-chip js-copy-lens" data-default-label="复制概念名" data-copied-label="已复制">复制概念名</button>';
      html += "</div>";
    } else {
      var route = data.routes[state.routeIndex] || data.routes[0];
      var isGuard = data.mode === "guard_single";

      if (isGuard && data.guardBanner) {
        html += '<div class="wb-guard-banner" role="note">' + escapeHtml(data.guardBanner) + "</div>";
      } else if (data.routes.length === 2) {
        html += '<div class="wb-route-head">';
        html += '<div class="wb-route-tabs" role="group" aria-label="选择正交视角">';
        data.routes.forEach(function (r, idx) {
          var isAct = idx === state.routeIndex;
          html += '<button type="button" class="route-pill' + (isAct ? " is-active" : "") + '" data-route="' + idx + '" aria-pressed="' + (isAct ? "true" : "false") + '">';
          html += '<span class="route-tag">' + escapeHtml(r.label) + "</span>";
          html += '<span class="route-title">' + escapeHtml(r.atom) + "</span>";
          html += "</button>";
        });
        html += "</div>";
        html += '<span class="wb-limit-note" title="只拆相互正交的主矛盾路线，避免硬凑第 3 条同义改写">' + escapeHtml(data.limitNote) + "</span>";
        html += "</div>";
      }

      html += '<article class="concept-card' + (isGuard ? " is-guard" : "") + '">';
      html += '<h3 class="concept-heading">';
      html += '<code class="concept-atom">' + escapeHtml(route.atom) + "</code>";
      html += '<span class="concept-zh">' + escapeHtml(route.zh) + "</span>";
      html += '<span class="concept-conf">' + escapeHtml(route.conf) + "</span>";
      html += "</h3>";
      html += '<dl class="concept-meta">';
      html += '<div><dt>所属领域</dt><dd>' + escapeHtml(route.domain) + "</dd></div>";
      html += '<div><dt>通俗解释</dt><dd>' + escapeHtml(route.plain) + "</dd></div>";
      html += '<div><dt>常见场景</dt><dd>' + escapeHtml(route.scenes) + "</dd></div>";
      html += '<div><dt>在你当前的场景下为什么重要</dt><dd>' + escapeHtml(route.why) + "</dd></div>";
      html += "</dl>";
      html += "</article>";

      html += '<div class="prompt-box">';
      html += '<div class="prompt-bar">';
      html += '<span class="prompt-meta">' + escapeHtml(route.promptMeta) + "</span>";
      html += '<div class="prompt-actions">';
      html += '<button type="button" class="text-btn toggle-prompt-btn" aria-expanded="false">展开全文</button>';
      html += '<button type="button" class="copy-chip js-copy-prompt" data-default-label="复制" data-copied-label="已复制">复制</button>';
      html += "</div>";
      html += "</div>";
      html += '<pre class="prompt-pre is-collapsed"><code class="prompt-code">' + highlightSlots(route.prompt) + "</code></pre>";
      html += "</div>";

      html += '<div class="wb-foot">';
      html += '<p class="wb-effect"><strong>预期效果：</strong>' + escapeHtml(route.effect) + "</p>";
      html += '<p class="wb-confirm">' + escapeHtml(data.confirm) + "</p>";
      html += "</div>";
    }

    function applyDom() {
      stage.innerHTML = html;
      bindStageHandlers(data);
      stage.classList.remove("is-switching");
    }

    if (skipAnim || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyDom();
    } else {
      stage.classList.add("is-switching");
      window.setTimeout(applyDom, 80);
    }
  }

  function bindStageHandlers(data) {
    var routeBtns = stage.querySelectorAll(".route-pill");
    Array.prototype.forEach.call(routeBtns, function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-route"));
        if (!Number.isNaN(idx) && idx !== state.routeIndex) {
          state.routeIndex = idx;
          renderStage(false);
        }
      });
    });

    var toggleBtn = stage.querySelector(".toggle-prompt-btn");
    var preEl = stage.querySelector(".prompt-pre");
    if (toggleBtn && preEl) {
      toggleBtn.addEventListener("click", function () {
        var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
        toggleBtn.textContent = expanded ? "展开全文" : "收起";
        preEl.classList.toggle("is-collapsed", expanded);
      });
    }

    var copyPromptBtn = stage.querySelector(".js-copy-prompt");
    if (copyPromptBtn && data.routes) {
      var route = data.routes[state.routeIndex] || data.routes[0];
      copyPromptBtn.addEventListener("click", function () {
        handleCopy(copyPromptBtn, route.prompt, stage.querySelector(".prompt-code"));
      });
    }

    var copyLensBtn = stage.querySelector(".js-copy-lens");
    if (copyLensBtn) {
      var lensText = data.atom + " (" + data.zh + ")";
      copyLensBtn.addEventListener("click", function () {
        handleCopy(copyLensBtn, lensText, stage.querySelector(".concept-atom"));
      });
    }
  }

  function selectCase(caseId, updateHash) {
    if (!CASES[caseId]) return;
    state.caseId = caseId;
    state.routeIndex = 0;
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", HASH_PREFIX + caseId);
    }
    renderStage(false);
  }

  function readCaseFromHash() {
    var h = window.location.hash || "";
    if (h.indexOf(HASH_PREFIX) === 0) {
      var id = h.slice(HASH_PREFIX.length);
      if (CASES[id]) return id;
    }
    return null;
  }

  tabButtons.forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-case");
      if (id !== state.caseId) selectCase(id, true);
    });

    btn.addEventListener("keydown", function (e) {
      var nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabButtons.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabButtons.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        var nextBtn = tabButtons[nextIdx];
        nextBtn.focus();
        selectCase(CASE_ORDER[nextIdx], true);
      }
    });
  });

  window.addEventListener("hashchange", function () {
    var fromHash = readCaseFromHash();
    if (fromHash && fromHash !== state.caseId) {
      state.caseId = fromHash;
      state.routeIndex = 0;
      renderStage(false);
    }
  });

  bindGlobalCopyButtons();

  var initial = readCaseFromHash();
  if (initial) {
    state.caseId = initial;
    renderStage(true);
  } else {
    bindStageHandlers(CASES.growth);
  }
})();

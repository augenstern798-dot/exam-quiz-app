(() => {
  const DATA_PREFIX = "xidian_personal_v6::";
  const OLD_V3_PREFIX = "xidian_exam_v3::default::";
  const OLD_V2_KEY = "xidian_db_quiz_data_v2::default";
  const THEME_KEY = "xidian_db_quiz_theme_v2";

  const TYPE_MAP = {
    worked: { label: "例题精讲", short: "例题精讲" },
    followup: { label: "变式追问", short: "变式追问" },
    single: { label: "选择题", short: "单选" },
    fill: { label: "填空题", short: "填空" },
    judge: { label: "判断题", short: "判断" },
    big: { label: "计算分录大题", short: "大题(65分)" },
    journal: { label: "会计分录", short: "分录" },
    calc: { label: "计算题", short: "计算" },
    case: { label: "综合案例", short: "案例" },
    ra: { label: "关系代数", short: "关系代数" },
    sql: { label: "SQL 编写", short: "SQL" },
    short: { label: "简答题", short: "简答" },
    design: { label: "数据库设计", short: "设计" }
  };

  const DIFF_MAP = {
    easy: { label: "简单", cls: "tag-easy" },
    medium: { label: "中档", cls: "tag-medium" },
    hard: { label: "挑战", cls: "tag-hard" }
  };

  const LETTERS = ["A", "B", "C", "D"];
  const isSubjective = (q) => !["single", "judge"].includes(q.type);

  function emptyCourseData() {
    return {
      answers: {},      // { qid: { choice?, text?, submitted, selfOk? } }
      mistakes: [],     // [qid]
      examHistory: {}   // { paperId: { objCorrect, objTotal, subTotal } }
    };
  }

  function loadCourseData(courseId) {
    try {
      const raw = localStorage.getItem(DATA_PREFIX + courseId);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          answers: p.answers || {},
          mistakes: Array.isArray(p.mistakes) ? p.mistakes : [],
          examHistory: p.examHistory || {}
        };
      }
      // Seamless migration from earlier versions
      const oldRaw = localStorage.getItem(OLD_V3_PREFIX + courseId) || (courseId === "db" ? localStorage.getItem(OLD_V2_KEY) : null);
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        const migrated = {
          answers: old.topicAnswers || {},
          mistakes: Array.isArray(old.mistakes) ? old.mistakes : [],
          examHistory: old.examHistory || {}
        };
        localStorage.setItem(DATA_PREFIX + courseId, JSON.stringify(migrated));
        return migrated;
      }
    } catch (_) {}
    return emptyCourseData();
  }

  function saveCourseData() {
    if (!activeCourse) return;
    try { localStorage.setItem(DATA_PREFIX + activeCourse.id, JSON.stringify(state)); } catch (_) {}
  }

  function loadTheme() {
    try { return localStorage.getItem(THEME_KEY) || "light"; } catch (_) { return "light"; }
  }

  let activeCourse = null;
  let state = emptyCourseData();
  let theme = loadTheme();

  // Runtime UI state
  let view = "courses";
  let currentTopic = "all";
  let currentType = "all";
  let currentDiff = "all";
  let currentQIdx = 0;

  // Exam state
  let activePaper = null;
  const findQuestion = id => activeCourse.questions.find(q => q.id === id)
    || activeCourse.quizQuestions?.find(q => q.id === id);
  let examAnswers = {};   // { qid: number | string }
  let examSelfGrade = {}; // { qid: boolean }
  let examSubmitted = false;
  let examQIdx = 0;
  let examFilterWrong = false;
  let examTimer = null;
  let examSecondsLeft = 0;

  // Mistakes state
  let mistakeIdx = 0;
  let mistakeSession = {};

  const $app = document.getElementById("app");
  const $badge = document.getElementById("mistakeBadge");
  const $mobileBadge = document.getElementById("mobileMistakeBadge");
  const $headerTitle = document.getElementById("headerTitle");
  const $headerSub = document.getElementById("headerSub");
  const $themeBtn = document.getElementById("themeToggle");

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    $themeBtn.textContent = theme === "dark" ? "☀" : "☾";
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatModelHtml(str) {
    return escapeHtml(str).replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, "<u>$1</u>");
  }

  // Only the small, trusted set of formatting marks used by the lesson data.
  // Always escape the text before applying markup, including table cells.
  function renderSolution(text) {
    const inline = value => escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return text.split(/\n\n+/).map(block => {
      if (!block.startsWith("|")) return `<p>${inline(block)}</p>`;
      const rows = block.split("\n").map(line => line.slice(1, -1).split("|").map(s => inline(s.trim())));
      const [head, , ...body] = rows;
      return `<div class="solution-table" tabindex="0" role="region" aria-label="解析表格，可横向滚动">
        <table><thead><tr>${head.map(cell => `<th scope="col">${cell}</th>`).join("")}</tr></thead>
        <tbody>${body.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table>
      </div>`;
    }).join("");
  }

  function renderStem(stem) {
    const str = String(stem || "");
    if (!/(^|\n)\|/.test(str)) return escapeHtml(str);
    return renderSolution(str);
  }

  function renderExplanation(q) {
    if (!q.section) return `<div style="margin-top:10px;"><strong>解析：</strong>${escapeHtml(q.explain)}</div>`;
    return `<div class="worked-solution">
      <strong>逐步解析</strong>
      ${renderSolution(q.explain)}
      ${q.related ? `<details><summary>回看本节例题 ${escapeHtml(q.section)}</summary>
        ${renderSolution(q.related)}</details>` : ""}
    </div>`;
  }

  function updateHeader() {
    if (activeCourse) {
      $headerTitle.textContent = activeCourse.title;
      $headerSub.textContent = activeCourse.subtitle;
      const cnt = state.mistakes.length;
      $badge.textContent = cnt;
      $badge.style.display = cnt ? "inline-block" : "none";
      $mobileBadge.textContent = cnt;
      $mobileBadge.style.display = cnt ? "inline-block" : "none";
    } else {
      $headerTitle.textContent = "期末刷题宝";
      $headerSub.textContent = "个人专属 · 多科全题型 · 离线可用";
      $badge.style.display = "none";
      $mobileBadge.style.display = "none";
    }
    document.querySelectorAll("[data-course-only]").forEach(el => { el.hidden = !activeCourse; });
  }

  function setActiveTab(name) {
    document.querySelectorAll(".nav-tab, .bnav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === name);
    });
  }

  function stopTimer() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
  }

  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  function isAnsweredCorrect(q, rec) {
    if (!rec || !rec.submitted) return null;
    if (isSubjective(q)) return rec.selfOk === undefined ? null : !!rec.selfOk;
    return rec.choice === q.answer;
  }

  function setMistake(qid, ok) {
    const idx = state.mistakes.indexOf(qid);
    if (ok === false && idx === -1) state.mistakes.push(qid);
    if (ok === true && idx !== -1) state.mistakes.splice(idx, 1);
    updateHeader();
    saveCourseData();
  }

  function openCourse(courseId, initialView = "home", initialType = "all") {
    const found = COURSES.find(c => c.id === courseId);
    if (!found) return;
    stopTimer();
    activeCourse = found;
    state = loadCourseData(courseId);
    currentTopic = "all";
    currentType = initialType;
    currentDiff = "all";
    currentQIdx = 0;
    activePaper = null;
    examAnswers = {};
    examSelfGrade = {};
    examSubmitted = false;
    mistakeIdx = 0;
    mistakeSession = {};
    navigate(initialView);
  }

  function navigate(target) {
    if (target === "courses") {
      stopTimer();
      activeCourse = null;
      view = "courses";
    } else {
      if (!activeCourse) return navigate("courses");
      if (["exam", "quiz"].includes(view) && activePaper && target !== view) {
        if (!examSubmitted && !confirm("离开将结束本次答题，确定继续吗？")) return;
        stopTimer();
        activePaper = null;
      }
      view = target;
    }
    setActiveTab(view);
    updateHeader();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    updateHeader();
    if (view === "courses") renderCourses();
    else if (view === "home") renderHome();
    else if (view === "topic") renderTopic();
    else if (view === "exam" || view === "quiz") renderExam();
    else if (view === "mistakes") renderMistakes();
  }

  // ==================== COURSES ====================
  function renderCourses() {
    const cards = COURSES.map(c => {
      const d = loadCourseData(c.id);
      const total = c.questions.length;
      const done = c.questions.filter(q => d.answers[q.id]?.submitted).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return `
        <div class="card clickable" data-enter-course="${c.id}">
          <div class="row-between">
            <div class="course-monogram">${escapeHtml(c.icon)}</div>
            <span class="tag tag-type">${total} 题 · ${c.examPapers.length} 套模拟卷${c.quizPapers ? ` + ${c.quizPapers.length} 套小测` : ""}</span>
          </div>
          <div class="course-title">${escapeHtml(c.title)}</div>
          <div class="course-sub">${escapeHtml(c.subtitle)}</div>
          <div class="course-desc">${escapeHtml(c.desc)}</div>
          <div class="progress-track" style="margin-bottom:8px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="row-between">
            <span class="muted">已练 ${done}/${total} · 错题 ${d.mistakes.length}</span>
            <span style="font-size:13.5px;font-weight:700;color:var(--accent);">进入复习 →</span>
          </div>
        </div>
      `;
    }).join("");

    $app.innerHTML = `
      <div class="page-header">
        <h1>选择复习科目</h1>
        <p>本地个人专属题库，完整覆盖各科期末真实题型，手机与电脑自适应阅读。</p>
      </div>
      <div class="grid-2">${cards}</div>
      <div class="add-course-box">
        <strong>新增下一科</strong>
        <div class="muted" style="margin-top:4px;">把新科目的课件或复习资料发给我生成题库文件，注册进 <code>courses.js</code> 后推送，App 打开即可自动同步出新科目。</div>
      </div>
    `;

    document.querySelectorAll("[data-enter-course]").forEach(el => {
      el.onclick = () => openCourse(el.dataset.enterCourse, "home");
    });
  }

  // ==================== COURSE HOME ====================
  function renderHome() {
    const qsAll = activeCourse.questions;
    const total = qsAll.length;
    const done = qsAll.filter(q => state.answers[q.id]?.submitted).length;
    const ok = qsAll.filter(q => isAnsweredCorrect(q, state.answers[q.id]) === true).length;
    const acc = done ? Math.round((ok / done) * 100) : 0;

    const topicCards = activeCourse.topics.map(t => {
      const qs = qsAll.filter(q => q.topic === t.id);
      const tDone = qs.filter(q => state.answers[q.id]?.submitted).length;
      const pct = qs.length ? Math.round((tDone / qs.length) * 100) : 0;
      const typeSet = [...new Set(qs.map(x => TYPE_MAP[x.type].short))].join(" / ");
      return `
        <div class="card clickable" data-open-topic="${t.id}">
          <div class="row-between">
            <span class="tag tag-type">第 ${t.id} 章</span>
            <span class="muted">${tDone}/${qs.length}</span>
          </div>
          <div style="font-size:15.5px;font-weight:700;margin-top:8px;">${escapeHtml(t.title)}</div>
          <div class="muted" style="margin:4px 0 10px;">含：${typeSet}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    $app.innerHTML = `
      <div class="toolbar">
        <button class="btn" id="backToCourses">← 科目列表</button>
      </div>
      <div class="page-header">
        <h1>${escapeHtml(activeCourse.title)}</h1>
        <p>${escapeHtml(activeCourse.desc)}</p>
      </div>
      <div class="stats-strip">
        <div class="stat-box"><div class="stat-val">${total}</div><div class="stat-label">专题题量</div></div>
        <div class="stat-box"><div class="stat-val">${done}</div><div class="stat-label">已练习</div></div>
        <div class="stat-box"><div class="stat-val">${acc}%</div><div class="stat-label">掌握率</div></div>
        <div class="stat-box"><div class="stat-val" style="color:var(--bad);">${state.mistakes.length}</div><div class="stat-label">待复习错题</div></div>
      </div>
      <div class="grid-2">
        <div class="card clickable" id="startTopicMode">
          <div style="font-size:17px;font-weight:700;">专题练习</div>
          <div class="muted" style="margin-top:6px;">按章节、题型与难度自由筛选，每题提交即看解析与踩分点。</div>
        </div>
        <div class="card clickable" id="startExamMode">
          <div style="font-size:17px;font-weight:700;">整套模考</div>
          <div class="muted" style="margin-top:6px;">按套练习六类题型，作答过程不显示答案，交卷后统一出分与复盘。</div>
        </div>
      </div>
      ${activeCourse.id === "fa" ? `
        <div class="practice-links">
          <button class="btn btn-primary" data-practice="big">🔥 65分主观大题 · 15 题</button>
          <button class="btn" data-practice="fill">📝 高频填空 · 15 题</button>
          <button class="btn" data-practice="single">单选专练 · 30 题</button>
          <button class="btn" data-practice="worked">例题精讲 · 42 题</button>
          <button class="btn" data-practice="followup">变式追问 · 70 题</button>
        </div>` : ""}
      ${activeCourse.id === "bdg" ? `
        <div class="practice-links">
          <button class="btn btn-primary" data-practice="case">🏆 20分脏表案例 · 8 套</button>
          <button class="btn" data-practice="fill">✏️ 30分高频填空 · 45 空</button>
          <button class="btn" data-practice="short">✍️ 30分必背简答 · 15 题</button>
          <button class="btn" data-practice="single">📝 20分单选专练 · 50 题</button>
        </div>` : ""}
      ${activeCourse.quizPapers ? `
        <button class="card clickable quiz-entry" id="startQuizMode">
          <span class="tag tag-type">${escapeHtml(activeCourse.quizMeta?.tag || "第 4 章 · 长期负债")}</span>
          <strong>${escapeHtml(activeCourse.quizMeta?.title || "第四章专项计时小测（中文版） →")}</strong>
          <span class="muted">${escapeHtml(activeCourse.quizMeta?.subtitle || "5 套独立卷 · 每套 5 道选择 + 10 道判断")} · 已完成 ${activeCourse.quizPapers.filter(p => state.examHistory[p.id]).length}/${activeCourse.quizPapers.length}</span>
        </button>` : ""}
      <div class="section-title">按章节专题进入</div>
      <div class="grid-3">${topicCards}</div>
    `;

    document.getElementById("backToCourses").onclick = () => navigate("courses");
    document.getElementById("startTopicMode").onclick = () => navigate("topic");
    document.getElementById("startQuizMode")?.addEventListener("click", () => navigate("quiz"));
    document.getElementById("startExamMode").onclick = () => navigate("exam");
    document.querySelectorAll("[data-practice]").forEach(btn => {
      btn.onclick = () => openCourse(activeCourse.id, "topic", btn.dataset.practice);
    });
    document.querySelectorAll("[data-open-topic]").forEach(el => {
      el.onclick = () => {
        currentTopic = el.dataset.openTopic;
        currentType = "all";
        currentDiff = "all";
        currentQIdx = 0;
        navigate("topic");
      };
    });
  }

  // ==================== TOPIC PRACTICE ====================
  function getFilteredTopicQuestions() {
    return activeCourse.questions.filter(q => {
      const okTopic = currentTopic === "all" || q.topic === currentTopic;
      const okType = currentType === "all" || q.type === currentType;
      const okDiff = currentDiff === "all" || q.diff === currentDiff;
      return okTopic && okType && okDiff;
    });
  }

  function renderQuestionBody(q, rec, modePrefix) {
    const submitted = !!rec.submitted;
    if (!isSubjective(q)) {
      const opts = q.options.map((opt, i) => {
        let cls = "option";
        if (submitted) {
          if (i === q.answer) cls += " correct";
          else if (i === rec.choice && rec.choice !== q.answer) cls += " wrong";
        } else if (i === rec.choice) cls += " selected";
        const keyLabel = q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i];
        return `<button class="${cls}" data-${modePrefix}pick="${i}" ${submitted ? "disabled" : ""}><span class="opt-key">${keyLabel}</span><span>${escapeHtml(opt)}</span></button>`;
      }).join("");

      const exp = submitted ? `
        <div class="explain-box ${rec.choice === q.answer ? "ok" : "bad"}">
          <div class="explain-title">${rec.choice === q.answer ? "回答正确" : `回答错误 · 正确答案：${q.type === "judge" ? q.options[q.answer] : LETTERS[q.answer]}`}</div>
          <div>${escapeHtml(q.explain)}</div>
          <div class="muted" style="margin-top:6px;">来源：${escapeHtml(q.source)}</div>
        </div>
      ` : "";
      return `<div class="options">${opts}</div>${exp}`;
    }

    // Subjective question (ra, sql, short, design)
    const isMono = q.type === "ra" || q.type === "sql";
    const textVal = rec.text || "";
    const placeholder = q.section ? "先写出你的思路或计算过程，再提交核对。"
      : q.type === "fill" ? "在此填写空格答案（支持中文或拼写准确的英文术语）..."
      : q.type === "big" ? "在此写出完整计算过程与借贷会计分录（提交后对照标准答案与踩分点自评）..."
      : q.type === "case" ? "请按【① 逐项识别质量问题及对应维度 → ② 逐类阐述治理基本思路 → ③ 根因分析与源头防控】作答..."
      : q.type === "ra" ? "在此输入你的关系代数表达式（如 π_{Sno}(σ_{Cno='2'}(SC))）..."
      : q.type === "sql" ? "在此编写 SQL 语句..."
      : q.type === "design" ? "在此写出关系模式、主码（加下划线说明）及外码..."
      : "在此输入答案、分录或计算过程...";

    const reveal = submitted ? `
      <div class="explain-box ${rec.selfOk === true ? "ok" : rec.selfOk === false ? "bad" : ""}">
        <div class="explain-title">参考答案与踩分点</div>
        <div class="model-answer ${isMono ? "mono" : ""}">${formatModelHtml(q.modelAnswer)}</div>
        ${Array.isArray(q.keywords) && q.keywords.length ? `<div class="kw-list">${q.keywords.map(k => `<span class="kw-chip">${escapeHtml(k)}</span>`).join("")}</div>` : ""}
        ${renderExplanation(q)}
        <div class="muted" style="margin-top:6px;">来源：${escapeHtml(q.source)}</div>
        <div class="self-grade-row">
          <button class="btn ${rec.selfOk === true ? "btn-ok" : ""}" data-${modePrefix}grade="1">我写对了</button>
          <button class="btn ${rec.selfOk === false ? "btn-bad" : ""}" data-${modePrefix}grade="0">写错了（加入错题本）</button>
        </div>
      </div>
    ` : "";

    return `
      <textarea class="answer-textarea ${isMono ? "mono" : ""}" id="${modePrefix}TextInput" placeholder="${placeholder}" ${submitted ? "readonly" : ""}>${escapeHtml(textVal)}</textarea>
      ${reveal}
    `;
  }

  function renderTopic() {
    const list = getFilteredTopicQuestions();
    if (currentQIdx >= list.length) currentQIdx = 0;
    const q = list[currentQIdx];

    const chapterOptions = [
      `<option value="all" ${currentTopic === "all" ? "selected" : ""}>全部章节（${activeCourse.questions.length} 题）</option>`,
      ...activeCourse.topics.map(t => {
        const qs = activeCourse.questions.filter(x => x.topic === t.id);
        const done = qs.filter(x => state.answers[x.id]?.submitted).length;
        return `<option value="${t.id}" ${currentTopic === t.id ? "selected" : ""}>${t.id} ${escapeHtml(t.title)}（${done}/${qs.length}）</option>`;
      })
    ].join("");

    const typeSeg = [
      ["all", "全部题型"],
      ...Object.entries(TYPE_MAP)
        .filter(([type]) => activeCourse.questions.some(q => q.type === type))
        .map(([type, info]) => [type, info.short])
    ].map(([v, l]) => `<button class="seg-btn ${currentType === v ? "active" : ""}" data-type="${v}">${l}</button>`).join("");

    const diffSeg = [
      ["all", "全部难度"], ["easy", "简单"], ["medium", "中档"], ["hard", "挑战"]
    ].map(([v, l]) => `<button class="seg-btn ${currentDiff === v ? "active" : ""}" data-diff="${v}">${l}</button>`).join("");

    let bodyHtml = "";
    if (!q) {
      bodyHtml = `<div class="card" style="text-align:center;padding:36px 20px;color:var(--muted);">当前筛选条件下暂无题目，请切换其他章节、题型或难度。</div>`;
    } else {
      const rec = state.answers[q.id] || {};
      const submitted = !!rec.submitted;
      const doneInList = list.filter(item => state.answers[item.id]?.submitted).length;
      const pct = list.length ? Math.round((doneInList / list.length) * 100) : 0;

      const sheetHtml = list.map((item, idx) => {
        const r = state.answers[item.id];
        const ok = isAnsweredCorrect(item, r);
        let cls = "sheet-num";
        if (idx === currentQIdx) cls += " current";
        if (ok === true) cls += " ok";
        else if (ok === false) cls += " bad";
        else if (r?.submitted) cls += " answered";
        return `<button class="${cls}" data-jump="${idx}">${idx + 1}</button>`;
      }).join("");

      bodyHtml = `
        <div class="quiz-layout">
          <div class="card q-card">
            <div>
              <div class="row-between muted" style="font-size:12px;margin-bottom:5px;">
                <span>本组进度 ${doneInList} / ${list.length}</span><span>${pct}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="q-meta">
              <span class="tag tag-type">${TYPE_MAP[q.type].label}${q.section ? " · " + escapeHtml(q.section) : ""}</span>
              <span class="tag ${DIFF_MAP[q.diff].cls}">${DIFF_MAP[q.diff].label}</span>
              <span>第 ${currentQIdx + 1} / ${list.length} 题</span>
            </div>
            <div class="q-stem">${renderStem(q.stem)}</div>
            ${renderQuestionBody(q, rec, "t")}
            <div class="actions">
              <div style="display:flex;gap:8px;">
                <button class="btn" id="prevQ" ${currentQIdx === 0 ? "disabled" : ""}>上一题</button>
                <button class="btn" id="nextQ" ${currentQIdx === list.length - 1 ? "disabled" : ""}>下一题</button>
              </div>
              <div style="display:flex;gap:8px;">
                ${submitted
                  ? `<button class="btn" id="redoQ">重做本题</button>`
                  : `<button class="btn btn-primary" id="submitQ" ${!isSubjective(q) && rec.choice === undefined ? "disabled" : ""}>${isSubjective(q) ? "提交并对照答案" : "提交本题"}</button>`
                }
              </div>
            </div>
          </div>

          <aside class="card">
            <div style="font-weight:700;font-size:13.5px;">答题卡</div>
            <div class="sheet-grid">${sheetHtml}</div>
            <button class="btn" id="resetTopic" style="width:100%;margin-top:6px;">重置当前筛选记录</button>
          </aside>
        </div>
      `;
    }

    $app.innerHTML = `
      <div class="card filter-panel">
        <select class="chapter-select" id="chapterSelect" aria-label="选择章节">${chapterOptions}</select>
        <div class="filter-row">
          <div class="seg-scroll" aria-label="筛选题型">${typeSeg}</div>
          <div class="seg-scroll" aria-label="筛选难度">${diffSeg}</div>
        </div>
      </div>
      ${bodyHtml}
    `;

    document.getElementById("chapterSelect").onchange = (e) => { currentTopic = e.target.value; currentQIdx = 0; renderTopic(); };
    document.querySelectorAll("[data-type]").forEach(b => { b.onclick = () => { currentType = b.dataset.type; currentQIdx = 0; renderTopic(); }; });
    document.querySelectorAll("[data-diff]").forEach(b => { b.onclick = () => { currentDiff = b.dataset.diff; currentQIdx = 0; renderTopic(); }; });
    if (!q) return;

    document.querySelectorAll("[data-tpick]").forEach(b => {
      b.onclick = () => { state.answers[q.id] = { choice: Number(b.dataset.tpick), submitted: false }; saveCourseData(); renderTopic(); };
    });
    const tInput = document.getElementById("tTextInput");
    if (tInput) {
      tInput.oninput = () => { state.answers[q.id] = { text: tInput.value, submitted: false }; saveCourseData(); };
    }
    document.querySelectorAll("[data-tgrade]").forEach(b => {
      b.onclick = () => {
        const ok = b.dataset.tgrade === "1";
        state.answers[q.id] = { ...(state.answers[q.id] || {}), submitted: true, selfOk: ok };
        setMistake(q.id, ok);
        renderTopic();
      };
    });
    const subBtn = document.getElementById("submitQ");
    if (subBtn) {
      subBtn.onclick = () => {
        const rec = state.answers[q.id] || {};
        if (!isSubjective(q) && rec.choice === undefined) return;
        rec.submitted = true;
        state.answers[q.id] = rec;
        saveCourseData();
        if (!isSubjective(q)) setMistake(q.id, rec.choice === q.answer);
        renderTopic();
      };
    }
    const redoBtn = document.getElementById("redoQ");
    if (redoBtn) redoBtn.onclick = () => { delete state.answers[q.id]; saveCourseData(); renderTopic(); };
    function goToPracticeQuestion(index) {
      currentQIdx = index;
      renderTopic();
      document.querySelector(".q-card")?.scrollIntoView?.({ block: "start" });
    }
    document.getElementById("prevQ").onclick = () => { if (currentQIdx > 0) { goToPracticeQuestion(currentQIdx - 1); } };
    document.getElementById("nextQ").onclick = () => { if (currentQIdx < list.length - 1) { goToPracticeQuestion(currentQIdx + 1); } };
    document.querySelectorAll("[data-jump]").forEach(b => { b.onclick = () => { goToPracticeQuestion(Number(b.dataset.jump)); }; });
    document.getElementById("resetTopic").onclick = () => {
      if (!confirm("确定清空当前筛选范围内的做题记录吗？")) return;
      list.forEach(item => delete state.answers[item.id]);
      saveCourseData();
      currentQIdx = 0;
      renderTopic();
    };
  }

  // ==================== FULL MOCK EXAM (6 TYPES) ====================
  function startPaper(paper) {
    stopTimer();
    activePaper = paper;
    examAnswers = {};
    examSelfGrade = {};
    examSubmitted = false;
    examQIdx = 0;
    examFilterWrong = false;
    examSecondsLeft = paper.minutes * 60;
    examTimer = setInterval(() => {
      if (examSecondsLeft > 0) {
        examSecondsLeft--;
        const t = document.getElementById("examTimer");
        if (t) t.textContent = formatTime(examSecondsLeft);
      } else stopTimer();
    }, 1000);
    renderExam();
  }

  function submitExam() {
    const qs = activePaper.questionIds.map(findQuestion).filter(Boolean);
    const unanswered = qs.filter(q => examAnswers[q.id] === undefined || examAnswers[q.id] === "").length;
    if (unanswered > 0 && !confirm(`还有 ${unanswered} 题未作答，确定交卷并查看全部答案与解析吗？`)) return;
    stopTimer();
    examSubmitted = true;

    let objCorrect = 0, objTotal = 0, subTotal = 0;
    qs.forEach(q => {
      if (isSubjective(q)) subTotal++;
      else {
        objTotal++;
        if (examAnswers[q.id] === q.answer) objCorrect++;
        else setMistake(q.id, false);
      }
    });
    state.examHistory[activePaper.id] = { objCorrect, objTotal, subTotal };
    saveCourseData();
    renderExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExam() {
    if (!activePaper) {
      const papers = view === "quiz" ? activeCourse.quizPapers : activeCourse.examPapers;
      const cards = papers.map(p => {
        const hist = state.examHistory[p.id];
        return `
          <div class="card clickable" data-paper="${p.id}">
            <div class="row-between">
              <span class="tag tag-type">${escapeHtml(p.badge)}</span>
              <span class="muted">${hist ? `上次客观题 ${hist.objCorrect}/${hist.objTotal}` : "未作答"}</span>
            </div>
            <div class="course-title">${escapeHtml(p.title)}</div>
            <div class="course-sub">${escapeHtml(p.subtitle)}</div>
            <div class="course-desc">${escapeHtml(p.desc)}</div>
            <button class="btn btn-primary" style="width:100%;">开始模考</button>
          </div>
        `;
      }).join("");
      $app.innerHTML = `
        <div class="page-header">
          <h1>${view === "quiz" ? escapeHtml((activeCourse.quizMeta?.title || "第四章专项计时小测（中文版）").replace(/\s*→$/, "")) : "整套全真模考"}</h1>
          <p>${view === "quiz" ? "每套 15 题限时自测，交卷后自动判分并查看逐题解析。" : "严格对照期末卷面结构：交卷后客观题自动判分，填空与主观大题对照标准答案与踩分点自评。"}</p>
        </div>
        <div class="grid-3">${cards}</div>
      `;
      document.querySelectorAll("[data-paper]").forEach(el => {
        el.onclick = () => startPaper(papers.find(p => p.id === el.dataset.paper));
      });
      return;
    }

    const qs = activePaper.questionIds.map(findQuestion).filter(Boolean);

    if (examSubmitted) {
      let objCorrect = 0, objTotal = 0;
      qs.forEach(q => {
        if (!isSubjective(q)) {
          objTotal++;
          if (examAnswers[q.id] === q.answer) objCorrect++;
        }
      });
      const shown = examFilterWrong ? qs.filter(q => isSubjective(q) ? examSelfGrade[q.id] === false : examAnswers[q.id] !== q.answer) : qs;
      const reviewHtml = shown.length ? shown.map(q => {
        const origIdx = qs.indexOf(q);
        const isSub = isSubjective(q);
        const userAns = examAnswers[q.id];
        const ok = isSub ? examSelfGrade[q.id] : userAns === q.answer;
        const inner = isSub ? `
          <div class="muted"><strong>你的作答：</strong>${userAns ? escapeHtml(userAns) : "（未作答）"}</div>
          <div class="explain-box ${ok === true ? "ok" : ok === false ? "bad" : ""}">
            <div class="explain-title">参考答案与踩分点</div>
            <div class="model-answer ${q.type === "ra" || q.type === "sql" ? "mono" : ""}">${formatModelHtml(q.modelAnswer)}</div>
            <div class="kw-list">${(q.keywords || []).map(k => `<span class="kw-chip">${escapeHtml(k)}</span>`).join("")}</div>
            <div style="margin-top:8px;"><strong>解析：</strong>${escapeHtml(q.explain)}</div>
            <div class="self-grade-row">
              <button class="btn ${ok === true ? "btn-ok" : ""}" data-egrade="${q.id}:1">自评：写对了</button>
              <button class="btn ${ok === false ? "btn-bad" : ""}" data-egrade="${q.id}:0">自评：写错了（入错题本）</button>
            </div>
          </div>
        ` : `
          <div class="options">${q.options.map((opt, i) => {
            let cls = "option";
            if (i === q.answer) cls += " correct";
            else if (i === userAns && userAns !== q.answer) cls += " wrong";
            return `<div class="${cls}" style="cursor:default;"><span class="opt-key">${q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i]}</span><span>${escapeHtml(opt)}</span></div>`;
          }).join("")}</div>
          <div class="explain-box ${ok ? "ok" : "bad"}">
            <div class="explain-title">正确答案：${q.type === "judge" ? q.options[q.answer] : LETTERS[q.answer]}</div>
            <div>${escapeHtml(q.explain)}</div>
          </div>
        `;
        return `
          <div class="card q-card" style="margin-bottom:12px;">
            <div class="q-meta">
              <strong>第 ${origIdx + 1} 题</strong>
              <span class="tag tag-type">${TYPE_MAP[q.type].label}${q.section ? " · " + escapeHtml(q.section) : ""}</span>
              <span class="tag ${DIFF_MAP[q.diff].cls}">${DIFF_MAP[q.diff].label}</span>
              ${ok === true ? '<span class="tag tag-easy">正确</span>' : ok === false ? '<span class="tag tag-hard">错误</span>' : '<span class="tag tag-medium">待自评</span>'}
            </div>
            <div class="q-stem">${renderStem(q.stem)}</div>
            ${inner}
          </div>
        `;
      }).join("") : `<div class="card muted" style="text-align:center;padding:30px;">当前筛选下没有错题。</div>`;

      $app.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div class="row-between" style="flex-wrap:wrap;gap:12px;">
            <div>
              <div class="muted">${escapeHtml(activePaper.title)} · 交卷复盘</div>
              <div class="score-big">${objTotal ? Math.round((objCorrect / objTotal) * 100) : 0}<span style="font-size:16px;color:var(--muted);font-weight:600;">% 客观题正确率</span></div>
              <div class="muted" style="margin-top:4px;">客观题答对 ${objCorrect}/${objTotal}${qs.length > objTotal ? ` · 主观题共 ${qs.length - objTotal} 题（请在下方对照标准答案自评）` : ""}</div>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn" id="backPapers">返回选卷</button>
              <button class="btn btn-primary" id="retakePaper">重考</button>
            </div>
          </div>
        </div>
        <div class="toolbar">
          <div class="seg-scroll">
            <button class="seg-btn ${!examFilterWrong ? "active" : ""}" id="showAllRev">全部题目 (${qs.length})</button>
            <button class="seg-btn ${examFilterWrong ? "active" : ""}" id="showWrongRev">只看错题</button>
          </div>
        </div>
        ${reviewHtml}
      `;
      document.getElementById("showAllRev").onclick = () => { examFilterWrong = false; renderExam(); };
      document.getElementById("showWrongRev").onclick = () => { examFilterWrong = true; renderExam(); };
      document.getElementById("backPapers").onclick = () => { activePaper = null; renderExam(); };
      document.getElementById("retakePaper").onclick = () => startPaper(activePaper);
      document.querySelectorAll("[data-egrade]").forEach(b => {
        b.onclick = () => {
          const [qid, val] = b.dataset.egrade.split(":");
          const ok = val === "1";
          examSelfGrade[qid] = ok;
          setMistake(qid, ok);
          renderExam();
        };
      });
      return;
    }

    const q = qs[examQIdx];
    const d = DIFF_MAP[q.diff];
    const answeredNum = qs.filter(item => examAnswers[item.id] !== undefined && examAnswers[item.id] !== "").length;
    const inputHtml = isSubjective(q)
      ? `<textarea class="answer-textarea ${q.type === "ra" || q.type === "sql" ? "mono" : ""}" id="eTextInput" placeholder="输入你的答案（交卷后对照参考答案自评）...">${escapeHtml(examAnswers[q.id] || "")}</textarea>`
      : `<div class="options">${q.options.map((opt, i) => `
          <button class="option ${examAnswers[q.id] === i ? "selected" : ""}" data-epick="${i}">
            <span class="opt-key">${q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join("")}</div>`;

    const sheetHtml = qs.map((item, idx) => `<button class="sheet-num ${idx === examQIdx ? "current" : ""} ${(examAnswers[item.id] !== undefined && examAnswers[item.id] !== "") ? "answered" : ""}" data-ejump="${idx}">${idx + 1}</button>`).join("");

    $app.innerHTML = `
      <div class="toolbar">
        <div><strong>${escapeHtml(activePaper.title)}</strong> <span class="muted">已答 ${answeredNum}/${qs.length}</span></div>
        <button class="btn" id="exitPaper">退出</button>
      </div>
      <div class="quiz-layout">
        <div class="card q-card">
          <div class="q-meta">
            <span class="tag tag-type">${TYPE_MAP[q.type].label}${q.section ? " · " + escapeHtml(q.section) : ""}</span>
            <span class="tag ${d.cls}">${d.label}</span>
            <span>第 ${examQIdx + 1} / ${qs.length} 题</span>
          </div>
          <div class="q-stem">${renderStem(q.stem)}</div>
          ${inputHtml}
          <div class="actions">
            <div style="display:flex;gap:8px;">
              <button class="btn" id="ePrev" ${examQIdx === 0 ? "disabled" : ""}>上一题</button>
              <button class="btn" id="eNext" ${examQIdx === qs.length - 1 ? "disabled" : ""}>下一题</button>
            </div>
            <button class="btn btn-primary" id="submitExamBtn">交卷并查看解析</button>
          </div>
        </div>
        <aside class="card">
          <div class="timer" id="examTimer">${formatTime(examSecondsLeft)}</div>
          <div class="sheet-grid">${sheetHtml}</div>
          <button class="btn btn-primary" id="submitExamSide" style="width:100%;">交卷并出分</button>
        </aside>
      </div>
    `;
    document.querySelectorAll("[data-epick]").forEach(b => { b.onclick = () => { examAnswers[q.id] = Number(b.dataset.epick); renderExam(); }; });
    const eInput = document.getElementById("eTextInput");
    if (eInput) eInput.oninput = () => { examAnswers[q.id] = eInput.value; };
    document.getElementById("ePrev").onclick = () => { if (examQIdx > 0) { examQIdx--; renderExam(); } };
    document.getElementById("eNext").onclick = () => { if (examQIdx < qs.length - 1) { examQIdx++; renderExam(); } };
    document.querySelectorAll("[data-ejump]").forEach(b => { b.onclick = () => { examQIdx = Number(b.dataset.ejump); renderExam(); }; });
    document.getElementById("submitExamBtn").onclick = submitExam;
    document.getElementById("submitExamSide").onclick = submitExam;
    document.getElementById("exitPaper").onclick = () => { if (confirm("确定放弃本次模考吗？")) { stopTimer(); activePaper = null; renderExam(); } };
  }

  // ==================== MISTAKES ====================
  function renderMistakes() {
    const qs = state.mistakes.map(findQuestion).filter(Boolean);
    if (!qs.length) {
      $app.innerHTML = `
        <div class="card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:17px;font-weight:700;">目前没有错题</div>
          <div class="muted" style="margin-top:6px;">在专题练习或整套模考中做错或自评为错的题目会自动收入这里。</div>
          <button class="btn btn-primary" id="goTopicFromEmpty" style="margin-top:16px;">去专题练习</button>
        </div>
      `;
      document.getElementById("goTopicFromEmpty").onclick = () => navigate("topic");
      return;
    }

    if (mistakeIdx >= qs.length) mistakeIdx = 0;
    const q = qs[mistakeIdx];
    const rec = mistakeSession[q.id] || {};
    const submitted = !!rec.submitted;

    $app.innerHTML = `
      <div class="toolbar">
        <strong>错题本（${qs.length} 题）</strong>
        <button class="btn btn-bad" id="clearMistakes">清空</button>
      </div>
      <div class="card q-card">
        <div class="q-meta">
          <span class="tag tag-type">${TYPE_MAP[q.type].label}${q.section ? " · " + escapeHtml(q.section) : ""}</span>
          <span class="tag ${DIFF_MAP[q.diff].cls}">${DIFF_MAP[q.diff].label}</span>
          <span>第 ${mistakeIdx + 1} / ${qs.length} 题</span>
        </div>
        <div class="q-stem">${renderStem(q.stem)}</div>
        ${renderQuestionBody(q, rec, "m")}
        <div class="actions">
          <div style="display:flex;gap:8px;">
            <button class="btn" id="mPrev" ${mistakeIdx === 0 ? "disabled" : ""}>上一题</button>
            <button class="btn" id="mNext" ${mistakeIdx === qs.length - 1 ? "disabled" : ""}>下一题</button>
          </div>
          ${submitted
            ? `<button class="btn" id="mRemove">已掌握，移出</button>`
            : `<button class="btn btn-primary" id="mSubmit" ${!isSubjective(q) && rec.choice === undefined ? "disabled" : ""}>${isSubjective(q) ? "对照标准答案" : "提交核对"}</button>`
          }
        </div>
      </div>
    `;

    document.querySelectorAll("[data-mpick]").forEach(b => { b.onclick = () => { mistakeSession[q.id] = { choice: Number(b.dataset.mpick), submitted: false }; renderMistakes(); }; });
    const mInput = document.getElementById("mTextInput");
    if (mInput) mInput.oninput = () => { mistakeSession[q.id] = { text: mInput.value, submitted: false }; };
    document.querySelectorAll("[data-mgrade]").forEach(b => {
      b.onclick = () => {
        const ok = b.dataset.mgrade === "1";
        mistakeSession[q.id] = { ...(mistakeSession[q.id] || {}), submitted: true, selfOk: ok };
        if (ok) { state.mistakes = state.mistakes.filter(id => id !== q.id); delete mistakeSession[q.id]; saveCourseData(); }
        renderMistakes();
      };
    });
    const mSub = document.getElementById("mSubmit");
    if (mSub) mSub.onclick = () => { mistakeSession[q.id] = { ...(mistakeSession[q.id] || {}), submitted: true }; renderMistakes(); };
    const mRem = document.getElementById("mRemove");
    if (mRem) mRem.onclick = () => { state.mistakes = state.mistakes.filter(id => id !== q.id); delete mistakeSession[q.id]; saveCourseData(); renderMistakes(); };
    document.getElementById("mPrev").onclick = () => { if (mistakeIdx > 0) { mistakeIdx--; renderMistakes(); } };
    document.getElementById("mNext").onclick = () => { if (mistakeIdx < qs.length - 1) { mistakeIdx++; renderMistakes(); } };
    document.getElementById("clearMistakes").onclick = () => {
      if (!confirm("确定清空所有错题吗？")) return;
      state.mistakes = []; mistakeSession = {}; saveCourseData(); renderMistakes();
    };
  }

  // ==================== INIT ====================
  document.querySelectorAll(".nav-tab, .bnav-btn").forEach(btn => { btn.onclick = () => navigate(btn.dataset.view); });
  document.getElementById("goCourses").onclick = () => navigate("courses");
  $themeBtn.onclick = () => {
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    applyTheme();
  };

  applyTheme();
  if (location.hash === "#fa-module-4") openCourse("fa", "quiz");
  else if (location.hash === "#fa-worked") openCourse("fa", "topic", "worked");
  else if (location.hash === "#fa-followup") openCourse("fa", "topic", "followup");
  else if (location.hash === "#bdg") openCourse("bdg", "home");
  else if (location.hash === "#bdg-cases") openCourse("bdg", "topic", "case");
  else if (location.hash === "#bdg-quiz") openCourse("bdg", "quiz");
  else render();
})();

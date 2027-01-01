(() => {
  "use strict";

  // Keep the v6 keys so both installed WebViews and the PWA retain existing work.
  const DATA_PREFIX = "xidian_personal_v6::";
  const THEME_KEY = "xidian_db_quiz_theme_v2";
  const FONT_KEY = "xidian_quiz_reading_size";
  const FONT_SIZES = { normal: "标准", large: "大号", larger: "特大" };
  const TYPES = {
    single: "单选题", multi: "多选题", judge: "判断题", fill: "填空题", big: "计算分录大题",
    journal: "会计分录", calc: "计算题", case: "综合案例", ra: "关系代数",
    sql: "SQL 编写", short: "简答题", design: "数据库设计",
    worked: "例题精讲", followup: "变式追问"
  };
  const DIFF = { easy: "简单", medium: "中档", hard: "挑战" };
  const LABELS = { courses: "科目列表", home: "科目概览", topic: "专题练习", recite: "主观背题",
    reciteCard: "主观背题", exam: "整套模考", quiz: "计时小测", mistakes: "错题本", retry: "错题重练", paper: "作答" };
  const MAIN_TABS = ["home", "recite", "exam", "quiz", "mistakes"];
  const ALL = { topic: "all", type: "all", diff: "all" };
  const ROOT = { page: "courses" };
  const $ = id => document.getElementById(id);
  const $app = $("app");
  const $panel = $("panel");
  const $nav = $("courseNav");
  const $title = $("headerTitle");
  const $theme = $("themeToggle");
  const $webAction = $("webAction");
  const offline = window.QuizOffline;
  // An installed v10 WebView may still have the old HTML while it receives the
  // new script. Load the matching document once, keeping the current hash.
  if (!$panel || !$("backBtn")) {
    const url = new URL(location.href);
    if (!url.searchParams.has("ui")) {
      url.searchParams.set("ui", "13");
      location.replace(url);
    }
    return;
  }
  const cap = window.Capacitor;
  const nativeApp = cap?.isPluginAvailable?.("App") ? cap.Plugins.App : null;
  const history = window.history;
  const courseById = id => COURSES.find(c => c.id === id);
  const isMulti = q => q.type === "multi";
  const isObjective = q => ["single", "judge", "multi"].includes(q.type);
  const isSubjective = q => !isObjective(q);
  const isCode = q => ["sql", "ra"].includes(q.type);
  const normChoice = (q, value) => isMulti(q)
    ? (Array.isArray(value) ? [...new Set(value.filter(i => Number.isInteger(i) && i >= 0 && i < q.options.length))].sort((a, b) => a - b) : [])
    : value;
  const isMatch = (q, value) => {
    if (!isMulti(q)) return value === q.answer;
    const picked = normChoice(q, value);
    const target = normChoice(q, q.answer);
    return picked.length === target.length && picked.every((v, i) => v === target[i]);
  };
  const answered = value => Array.isArray(value) ? value.length > 0 : (typeof value === "number" || !!value?.trim?.());
  const esc = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="ui.svg#${name}"/></svg>`;
  function percent(a, b) {
    const value = b ? a * 100 / b : 0;
    return value < 1 || value > 99 ? Math.round(value * 10) / 10 : Math.round(value);
  }
  const progress = (value, max) => `<span class="track" aria-hidden="true"><span style="width:${percent(value, max)}%;min-width:${value ? 4 : 0}px"></span></span>`;
  const clockText = ms => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return [Math.floor(s / 60), s % 60].map(n => String(n).padStart(2, "0")).join(":");
  };
  const homeOf = id => ({ page: "home", course: id });
  const listOf = (c, page) => page === "quiz" ? c.quizPapers : c.examPapers;
  const filterKey = f => [f.topic, f.type, f.diff].join("/");
  const filterQuestions = (c, f) => c.questions.filter(q =>
    ["topic", "type", "diff"].every(k => f[k] === "all" || f[k] === q[k]));
  const typeLabel = (c, t) => c.id === "bdg" && t === "case" ? "脏表案例" : TYPES[t];
  const topicTitle = (c, id) => c.topics.find(t => t.id === id)?.title || "全部章节";
  const questionsById = new Map(COURSES.map(c => [
    c.id, new Map([...c.questions, ...(c.quizQuestions || [])].map(q => [q.id, q]))
  ]));

  let route = ROOT;
  let course;
  let data;
  let paper;
  let session;
  let paperQuestions;
  let current;
  let items;
  let reciteItems = [];
  let reciteSessionKey = "";
  let reciteMask = false;
  let reciteRevealed = false;
  let timer;
  let deadline;
  let pendingBack = false;
  let afterPanel;
  let toastTimeout;
  let panelTrigger;
  let theme = read(THEME_KEY) === "dark" ? "dark" : "light";
  let fontSize = read(FONT_KEY);
  if (!Object.prototype.hasOwnProperty.call(FONT_SIZES, fontSize)) fontSize = "normal";
  document.documentElement.setAttribute("data-reading-size", fontSize);

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function notify(text) {
    const bar = $("notice");
    bar.textContent = text;
    bar.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { bar.hidden = true; }, 2800);
  }

  function write(key, text) {
    try {
      localStorage.setItem(key, text);
      return true;
    } catch {
      notify("设备存储不足或不可用，进度暂时无法保存");
      return false;
    }
  }

  const records = new Map();
  function record(id) {
    if (records.has(id)) return records.get(id);
    const raw = read(DATA_PREFIX + id);
    const prior = raw || read("xidian_exam_v3::default::" + id)
      || (id === "db" && read("xidian_db_quiz_data_v2::default"));
    let source = {};
    try { if (prior) source = JSON.parse(prior) || {}; } catch { /* ignore malformed legacy data */ }
    const result = {
      answers: source.answers || source.topicAnswers || {},
      mistakes: Array.isArray(source.mistakes)
        ? [...new Set(source.mistakes)].filter(qid => questionsById.get(id).has(qid)) : [],
      examHistory: source.examHistory || {},
      sessions: source.sessions || {},
      retry: source.retry || {},
      retryPosition: source.retryPosition || null,
      positions: source.positions || {},
      recited: source.recited || {},
      recitePositions: source.recitePositions || {},
      last: source.last || null
    };
    if (!raw && prior) write(DATA_PREFIX + id, JSON.stringify(result));
    records.set(id, result);
    return result;
  }

  function save() {
    return write(DATA_PREFIX + course.id, JSON.stringify(data));
  }

  function markMistake(id, wrong) {
    if (wrong) {
      if (!data.mistakes.includes(id)) data.mistakes.push(id);
    } else {
      data.mistakes = data.mistakes.filter(qid => qid !== id);
      delete data.retry[id];
    }
  }

  function grade(q, answer) {
    if (!answer?.submitted) return null;
    return isSubjective(q) ? (answer.selfOk ?? null) : isMatch(q, answer.choice);
  }

  function stats(c) {
    const r = record(c.id);
    const total = c.questions.length;
    const done = c.questions.filter(q => r.answers[q.id]?.submitted).length;
    const graded = c.questions.map(q => grade(q, r.answers[q.id])).filter(g => g !== null);
    const ok = graded.filter(Boolean).length;
    const reciteTotal = (c.reciteItems || []).length;
    const recited = (c.reciteItems || []).filter(item => r.recited?.[item.id]).length;
    return { total, done, ok, graded: graded.length, mistakes: r.mistakes.length,
      reciteTotal, recited,
      exams: c.examPapers.filter(p => r.examHistory[p.id]).length,
      quizzes: (c.quizPapers || []).filter(p => r.examHistory[p.id]).length };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const dark = theme === "dark";
    $theme.innerHTML = icon(dark ? "sun" : "moon");
    $theme.title = dark ? "切换浅色模式" : "切换深色模式";
    $theme.setAttribute("aria-label", $theme.title);
    const color = dark ? "#101522" : "#f6f8fd";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
    if (cap?.isPluginAvailable?.("StatusBar")) {
      cap.Plugins.StatusBar.setStyle({ style: dark ? "DARK" : "LIGHT" }).catch(() => {});
      cap.Plugins.StatusBar.setBackgroundColor({ color }).catch(() => {});
    }
  }

  // One history entry per level. Picking answers, paging, grading and changing
  // filters replace the current entry. They are never steps on the way back.
  function routeHash(r) {
    if (!r.course) return "";
    let path = "#" + r.course;
    if (r.page === "home") return path;
    if (r.page === "paper") return path + "/" + r.list + "/" + r.paper;
    if (r.page === "topic") return path + "/topic/" + filterKey(r);
    if (r.page === "reciteCard") return path + "/recite/" + (r.group || "all");
    return path + "/" + r.page;
  }

  function parseRoute(hash) {
    const aliases = {
      "#fa-module-4": "fa/quiz", "#fa-worked": "fa/topic/all/worked/all",
      "#fa-followup": "fa/topic/all/followup/all", "#bdg-cases": "bdg/topic/all/case/all",
      "#bdg-quiz": "bdg/quiz", "#db-ra-sql": "db/topic/10/all/all", "#db-quiz": "db/quiz",
      "#marx-recite": "marx/recite"
    };
    const [id, page, a, b, d] = (aliases[hash] || hash.slice(1)).split("/");
    const c = courseById(id);
    if (!c) return ROOT;
    if (page === "topic") return {
      course: id, page,
      topic: c.topics.some(t => t.id === a) ? a : "all",
      type: c.questions.some(q => q.type === b) ? b : "all",
      diff: Object.prototype.hasOwnProperty.call(DIFF, d) ? d : "all"
    };
    if (page === "recite" && c.reciteItems?.length) {
      if (a) {
        const valid = a === "all" || a === "unmastered" || (c.reciteGroups || []).some(g => g.id === a);
        return { course: id, page: "reciteCard", group: valid ? a : "all" };
      }
      return { course: id, page: "recite" };
    }
    if (page === "exam" || (page === "quiz" && c.quizPapers)) {
      if (listOf(c, page).some(p => p.id === a)) return { course: id, page: "paper", list: page, paper: a };
      return { course: id, page };
    }
    if (["mistakes", "retry"].includes(page)) return { course: id, page };
    return homeOf(id);
  }

  function parent(r) {
    if (r.page === "courses") return null;
    if (r.page === "home") return ROOT;
    if (r.page === "paper") return { course: r.course, page: r.list };
    if (r.page === "reciteCard") return r.fromHome ? homeOf(r.course) : { course: r.course, page: "recite" };
    if (r.page === "retry" || r.fromMistakes) return { course: r.course, page: "mistakes" };
    if (r.page === "topic" && r.type !== "all" && r.topic === "all") return { ...homeOf(r.course), group: "types" };
    return homeOf(r.course);
  }

  function setEntry(r, replace = false, panel = "") {
    if (!history) return;
    const url = location.pathname + location.search + routeHash(r);
    history[replace ? "replaceState" : "pushState"]({ quiz: 1, route: r, panel }, "", url);
  }

  function rememberScroll() {
    route = { ...route, scroll: window.scrollY || 0 };
    setEntry(route, true);
  }

  function patchRoute(fields) {
    route = { ...route, ...fields };
    setEntry(route, true);
  }

  function go(r, replace = false) {
    if (pendingBack) return;
    if (!replace) rememberScroll();
    setEntry(r, replace);
    show(r);
  }

  function goBack() {
    if (pendingBack) return;
    if (!parent(route) && !$panel.open) {
      nativeApp?.minimizeApp();
      return;
    }
    if (history?.state?.quiz && history.length > 1) {
      pendingBack = true;
      history.back();
    } else if ($panel.open) {
      hidePanel();
    } else {
      go(parent(route), true);
    }
  }

  function startAt(target, fromLibrary = false) {
    // Incoming links and one-tap resume need the same ancestors as normal taps.
    const chain = [];
    for (let r = target; r; r = parent(r)) chain.unshift(r);
    if (fromLibrary) {
      rememberScroll();
      chain.shift();
      if (target.page === "paper") chain[chain.length - 2].reveal = target.paper;
    }
    chain.forEach((r, i) => setEntry(r, !fromLibrary && i === 0));
    show(target);
  }

  function onHistory(event) {
    pendingBack = false;
    const entry = event.state;
    const closing = $panel.open;
    if (closing) {
      const samePage = entry?.quiz && routeHash(entry.route) === routeHash(route);
      hidePanel(samePage);
      if (samePage && !entry.panel) return;
    }
    if (!entry?.quiz) return startAt(parseRoute(location.hash));
    show(entry.route);
    if (entry.panel) restorePanel(entry.panel);
  }

  function show(next) {
    const leavingPaper = session?.submitted ? null : session;
    pauseClock();
    route = next;
    course = courseById(next.course);
    data = course ? record(course.id) : null;
    paper = session = paperQuestions = null;
    if (route.page === "paper") setupPaper();
    render();
    window.scrollTo({ top: next.scroll || 0, behavior: "instant" });
    if (next.reveal) {
      $app.querySelector(`[data-paper="${next.reveal}"]`)?.closest(".paper-card").scrollIntoView({ block: "nearest" });
      patchRoute({ reveal: undefined });
    }
    $title.focus?.({ preventScroll: true });
    if (leavingPaper && !session) notify(leavingPaper.remaining
      ? "已暂停，剩余 " + clockText(leavingPaper.remaining) : "计时已结束，可以继续检查作答");
  }

  const offlineLabels = {
    checking: ["save", "准备离线题库", "正在保存题库和页面，请保持联网。"],
    ready: ["cloud-check", "离线已就绪", "所有科目都已保存，断网也能练习、模考和查看解析。"],
    failed: ["refresh", "离线未就绪", "有文件未能保存。请检查网络和设备剩余空间，然后重试。"],
    unsupported: ["phone", "仅在线可用", "当前环境不支持离线存储，请使用新版 Safari 添加到主屏幕。"]
  };

  function renderWebAction() {
    if (!$webAction || !offline?.mode) return;
    $webAction.hidden = route.page !== "courses";
    const install = offline.mode === "install";
    const [symbol, label] = install ? ["share", "添加到主屏幕"] : offlineLabels[offline.state];
    $webAction.dataset.state = install ? "install" : offline.state;
    $webAction.innerHTML = icon(symbol) + label;
    if ($panel.open && $panel.dataset.kind === "offline") openPanel("offline", false);
  }

  function renderHeader() {
    const page = route.page;
    const focus = ["topic", "retry", "reciteCard"].includes(page) || (page === "paper" && !session.submitted);
    const atRoot = !course;
    const tabs = MAIN_TABS.includes(page);
    document.documentElement.setAttribute("data-screen", focus ? "answer" : atRoot ? "library" : tabs ? "course" : "review");
    $("brandMark").hidden = !atRoot;
    renderWebAction();
    $("backBtn").hidden = atRoot;
    if (!atRoot) $("backBtn").setAttribute("aria-label", "返回" + LABELS[parent(route).page]);
    $theme.hidden = focus;
    $("openSheet").hidden = !focus;
    $("openSheet").innerHTML = icon("grid") + (page === "reciteCard" ? "背题卡" : "答题卡");
    $title.textContent = atRoot ? "期末刷题宝"
      : page === "paper" ? (session.submitted ? "交卷复盘" : LABELS[route.list])
      : page === "reciteCard" ? "主观背题"
      : page === "retry" ? "错题重练" : course.title;
    document.title = atRoot ? "期末刷题宝" : `${page === "home" ? "" : LABELS[page] + " · "}${course.title} · 期末刷题宝`;
    $nav.hidden = !tabs;
    if (!tabs) return;
    const navIcons = { home: "book", recite: "cards", exam: "papers", quiz: "quiz", mistakes: "mistakes" };
    const indicator = key => {
      if (key === "mistakes" && data.mistakes.length) return `<b>${data.mistakes.length}</b>`;
      if (key !== "exam" && key !== "quiz") return "";
      const paused = listOf(course, key).filter(p => data.sessions[p.id]?.submitted === false);
      return paused.length ? `<span class="pause-dot"><span class="sr-only">有 ${paused.length} 套未交卷</span></span>` : "";
    };
    $nav.innerHTML = MAIN_TABS.filter(key =>
      (key !== "quiz" || course.quizPapers) && (key !== "recite" || course.reciteItems?.length)
    ).map(key =>
      `<button data-view="${key}" ${page === key ? 'aria-current="page"' : ""}>
        <span class="nav-icon">${icon(navIcons[key])}${indicator(key)}</span>
        ${key === "home" ? "概览" : key === "recite" ? "背题" : LABELS[key]}</button>`
    ).join("");
  }

  function render() {
    renderHeader();
    const pages = { courses: renderCourses, home: renderHome, topic: renderPractice,
      recite: renderReciteHome, reciteCard: renderReciteCard,
      exam: renderPapers, quiz: renderPapers, paper: renderPaper, mistakes: renderMistakes, retry: renderPractice };
    pages[route.page]();
  }

  // ---------- Course library and overview ----------
  function latestActivity(c) {
    const { last, sessions } = record(c.id);
    let latest = last && {
      at: last.at, index: last.index, title: "继续练习", detail: c.title,
      route: { course: c.id, page: "topic", topic: last.topic, type: last.type, diff: last.diff }
    };
    for (const list of ["exam", "quiz"]) {
      for (const p of listOf(c, list) || []) {
        const saved = sessions[p.id];
        if (!saved || saved.submitted || (latest && latest.at > (saved.at || 0))) continue;
        latest = {
          at: saved.at || 0, index: saved.index, title: list === "quiz" ? "继续小测" : "继续模考",
          detail: c.title + " · " + p.title.split("｜")[0],
          route: { course: c.id, page: "paper", list, paper: p.id }
        };
      }
    }
    return latest;
  }

  function renderCourses() {
    const all = COURSES.map(c => ({ c, s: stats(c), last: latestActivity(c) }));
    const sum = key => all.reduce((n, row) => n + row.s[key], 0);
    const done = sum("done"), total = sum("total");
    const latest = all.filter(row => row.last).sort((a, b) => b.last.at - a.last.at)[0];
    const cards = all.map(({ c, s }) => `
      <button class="course-card surface" data-enter-course="${c.id}">
        <span class="course-icon">${icon(["db", "fa", "bdg", "marx"].includes(c.id) ? c.id : "book")}</span>
        <span class="course-text">
          <strong>${esc(c.title)}</strong>
          <span class="muted">${c.topics.length} 章<span class="sep">·</span>${c.examPapers.length} 套模考${c.quizPapers ? `<span class="sep">·</span>${c.quizPapers.length} 套小测` : ""}${c.reciteItems?.length ? `<span class="sep">·</span>${c.reciteItems.length} 道背题` : ""}</span>
        </span>
        ${icon("right")}
        <span class="course-progress">${progress(s.done, s.total)}<span>已练 ${s.done} / ${s.total} 题</span></span>
      </button>`).join("");
    $app.innerHTML = `
      <section class="overview library-hero">
        <div class="hero-content">
          <h2>${icon("bars")}总体练习进度</h2>
          <div class="hero-count"><strong>${done}</strong> / ${total} 题</div>
          ${progress(done, total)}
          <div class="hero-note">已完成 ${sum("exams")} 套模考<span class="sep">·</span>${sum("quizzes")} 套小测</div>
        </div>
        <img src="books.webp" alt="" width="212" height="170" />
      </section>
      ${latest ? `<button class="resume surface" data-resume="${latest.c.id}">
        <span class="resume-icon">${icon(latest.last.route.page === "paper" ? "clock" : "play")}</span>
        <span><strong>${latest.last.title} · 第 ${latest.last.index + 1} 题</strong><span class="muted">${esc(latest.last.detail)}</span></span>
        ${icon("right")}
      </button>` : ""}
      <div class="section-heading"><h2>我的科目</h2><span class="muted">共 ${all.length} 门</span></div>
      <div class="course-grid">${cards}</div>
      <footer>${icon("shield")}记录仅保存在本机<button class="text-btn" id="backup">备份与恢复</button></footer>`;
  }

  function ring(pct, label) {
    return `<div class="ring" role="img" aria-label="${label} ${pct}%">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" />
        <circle cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${pct} 100" ${pct ? "" : 'opacity="0"'}/>
      </svg>
      <span><strong>${pct}<small>%</small></strong>${label}</span>
    </div>`;
  }

  function renderHome() {
    const s = stats(course);
    const byType = route.group === "types";
    const groups = byType
      ? [...new Set(course.questions.map(q => q.type))].map(id => ({
        id, title: typeLabel(course, id), questions: course.questions.filter(q => q.type === id)
      }))
      : course.topics.map(t => ({ ...t, questions: course.questions.filter(q => q.topic === t.id) }));
    const lines = groups.map(({ id, title, questions }, i) => {
      const done = questions.filter(q => data.answers[q.id]?.submitted).length;
      const complete = done === questions.length;
      const last = data.positions[filterKey({ ...ALL, [byType ? "type" : "topic"]: id })];
      return `<button class="chapter" data-${byType ? "practice" : "open-topic"}="${id}">
        <span class="chapter-num ${complete ? "complete" : ""}">${complete ? icon("check") : String(i + 1).padStart(2, "0")}</span>
        <span class="chapter-content">
          <strong>${esc(title)}</strong>
          <span class="chapter-progress">${progress(done, questions.length)}${done} / ${questions.length} 题</span>
        </span>
        ${last && !complete ? '<span class="continue-label">继续</span>' : ""}${icon("right")}
      </button>`;
    }).join("");
    $app.innerHTML = `
      <section class="overview subject-hero">
        <div class="hero-content">
          <div class="completed">已练 <strong>${s.done}</strong> / ${s.total} 题</div>
          <div class="hero-note">正确率 ${s.graded ? percent(s.ok, s.graded) + "%" : "—"}<span class="sep">·</span>错题 ${s.mistakes} 道</div>
          <button class="btn primary" id="startTopicMode">${data.last ? "继续练习" : "开始练习"}${icon("arrow")}</button>
        </div>
        ${ring(percent(s.done, s.total), "练习进度")}
      </section>
      ${s.reciteTotal ? `<button class="recite-banner surface" data-open-recite="home">
        <span class="resume-icon">${icon("cards")}</span>
        <span><strong>主观题翻卡背诵 · 已背熟 ${s.recited} / ${s.reciteTotal} 题</strong><span class="muted">简答模板 + 材料分析核心句 · 逐卡速背</span></span>
        ${icon("right")}
      </button>` : ""}
      <div class="section-heading">
        <h2>专题练习</h2>
        <button class="text-btn" id="openFilters">${icon("filter")}自选练习</button>
      </div>
      <div class="segments" aria-label="练习分组">
        <button data-group="chapters" aria-pressed="${!byType}">按章节</button>
        <button data-group="types" aria-pressed="${byType}">按题型</button>
      </div>
      <div class="surface chapters">${lines}</div>`;
  }

  function openPractice(filter, fromMistakes = false) {
    const { topic, type, diff } = { ...ALL, ...filter };
    go({ course: course.id, page: "topic", topic, type, diff, fromMistakes });
  }

  function resumeFromLibrary(id) {
    const last = latestActivity(courseById(id));
    if (!last) return go(homeOf(id));
    startAt(last.route, true);
  }

  function rememberPractice() {
    const { topic, type, diff, index } = route;
    data.positions[filterKey(route)] = current.id;
    data.last = { topic, type, diff, index, at: Date.now() };
    save();
  }

  // ---------- Question content shared by practice, retries and paper review ----------
  // Only format the small subset of markup used by the question banks.
  function renderSolution(text, stem = false) {
    const inline = value => esc(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, "<u>$1</u>");
    const input = String(text || "");
    if (!/(^|\n)\|/.test(input)) return inline(input);
    return input.split(/\n\n+/).map(block => {
      if (!block.startsWith("|")) return `<p>${inline(block)}</p>`;
      const rows = block.split("\n").map(line => line.slice(1, -1).split("|").map(s => inline(s.trim())));
      const [head, , ...body] = rows;
      const tools = stem && head.length >= 5 && body.length
        ? `<div class="table-tools"><span>${body.length} 条记录 · ${head.length} 列</span>
          <button class="text-btn" data-read-rows>${icon("phone")}逐条查看</button></div>` : "";
      return `<div class="table-block">${tools}<div class="solution-table" tabindex="0" role="region" aria-label="表格，可横向滚动">
        <table><thead><tr>${head.map(cell => `<th scope="col">${cell}</th>`).join("")}</tr></thead>
        <tbody>${body.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table>
      </div><small class="scroll-tip">${icon("wide")}左右滑动查看完整表格</small></div>`;
    }).join("");
  }

  function questionStem(q, focusable = false) {
    const long = q.stem.length > 110;
    const title = long && q.stem.match(/^(【[^】\n]+】)\s*/);
    const heading = title ? `<strong class="stem-heading">${esc(title[1])}</strong>` : "";
    const text = title ? q.stem.slice(title[0].length) : q.stem;
    return `<div class="q-stem${long ? " long" : ""}"${focusable ? ' tabindex="-1"' : ""}>${heading}${renderSolution(text, true)}</div>`;
  }

  function meta(q, index, total) {
    return `<div class="q-meta">
      <div class="q-index"><strong>${index + 1}</strong> / ${total}</div>
      <span class="tag">${typeLabel(course, q.type)}${q.section ? " · " + esc(q.section) : ""}</span>
      <span class="difficulty ${q.diff}">${DIFF[q.diff]}</span>
    </div>`;
  }

  function optionLetter(q, i) {
    return q.type === "judge" ? (i ? "×" : "√") : String.fromCharCode(65 + i);
  }

  function options(q, value, revealed = false) {
    if (isMulti(q)) {
      const picked = normChoice(q, value);
      const right = new Set(q.answer);
      const hint = revealed ? "" : '<div class="multi-hint">多选题 · 选出全部正确项（少选、多选或错选均不得分）</div>';
      return `${hint}<div class="options multi">${q.options.map((label, i) => {
        const chosen = picked.includes(i);
        const isRight = right.has(i);
        const status = revealed
          ? (isRight ? (chosen ? "correct" : "missed") : (chosen ? "wrong" : ""))
          : (chosen ? "selected" : "");
        const note = status === "correct" ? "选对" : status === "missed" ? "漏选，正确答案" : status === "wrong" ? "错选" : "";
        return `<button class="option ${status}" data-pick="${i}" aria-pressed="${chosen}" ${revealed ? "disabled" : ""}>
          <span class="opt-key">${optionLetter(q, i)}</span>
          <span class="opt-text">${esc(label)}</span>
          ${status === "missed" ? '<span class="opt-badge">漏选</span>' : ""}
          ${note ? `<span class="sr-only">${note}</span>${status === "missed" ? "" : icon(status === "wrong" ? "error" : "success")}` : ""}
        </button>`;
      }).join("")}</div>`;
    }
    return `<div class="options">${q.options.map((label, i) => {
      const chosen = i === value;
      const status = revealed ? (i === q.answer ? "correct" : chosen ? "wrong" : "") : chosen ? "selected" : "";
      const note = status === "correct" ? "正确答案" : status === "wrong" ? "你的答案，错误" : "";
      return `<button class="option ${status}" data-pick="${i}" aria-pressed="${chosen}" ${revealed ? "disabled" : ""}>
        <span class="opt-key">${optionLetter(q, i)}</span>
        <span class="opt-text">${esc(label)}</span>
        ${note ? `<span class="sr-only">${note}</span>${icon(status === "wrong" ? "error" : "success")}` : ""}
      </button>`;
    }).join("")}</div>`;
  }

  function inputBox(q, readonly = false) {
    const placeholder = {
      fill: "填写你的答案", sql: "在此编写 SQL 语句", ra: "写出关系代数表达式",
      design: "写出关系模式、主码和外码", big: "写出计算过程和会计分录",
      case: course.id === "bdg" ? "逐项说明质量问题、治理思路和根因防控措施" : "写出分析思路和答案"
    };
    return `<label class="answer-label" for="answerText">我的答案</label>
      <textarea id="answerText" class="answer-textarea ${isCode(q) ? "mono" : ""}" rows="${q.type === "fill" ? 2 : 5}"
        placeholder="${readonly ? "未作答" : placeholder[q.type] || "写下你的思路或解题过程"}"
        ${readonly ? "readonly" : ""}></textarea>`;
  }

  function solution(q, answer, review = false) {
    const ok = grade(q, answer);
    const objective = !isSubjective(q);
    const status = ok === null ? "" : ok ? "ok" : "bad";
    const correct = !objective ? ""
      : isMulti(q) ? normChoice(q, q.answer).map(i => optionLetter(q, i)).join("")
      : q.type === "judge" ? q.options[q.answer] : optionLetter(q, q.answer);
    const picked = isMulti(q) ? normChoice(q, answer.choice) : answer.choice;
    const chosen = !answered(picked) ? "未作答"
      : isMulti(q) ? `回答错误（已选 ${picked.map(i => optionLetter(q, i)).join("")}）` : "回答错误";
    return `<section class="explain-box ${status}" tabindex="-1">
      ${objective ? `<div class="explain-title">${icon(ok ? "success" : "error")}
        ${ok ? "回答正确" : `${chosen}，正确答案为 ${esc(correct)}`}
      </div>` : `
        <h3>参考答案与踩分点</h3>
        <div class="model-answer ${isCode(q) ? "mono" : ""}">${renderSolution(q.modelAnswer)}</div>
        ${q.keywords?.length ? `<div class="keywords">${q.keywords.map(k => `<span>${esc(k)}</span>`).join("")}</div>` : ""}
        <h3>${q.section ? "逐步解析" : "解析"}</h3>`}
      <div class="explanation">${renderSolution(q.explain)}</div>
      ${q.related ? `<details><summary>回看本节例题 ${esc(q.section)}</summary>${renderSolution(q.related)}</details>` : ""}
      ${q.source ? `<div class="source">来源 · ${esc(q.source)}</div>` : ""}
      ${objective ? "" : `<div class="self-grade">
        <button class="btn" data-grade="0" data-qid="${q.id}" aria-pressed="${ok === false}">${icon("close")}${route.page === "retry" ? "还需复习" : "加入错题本"}</button>
        <button class="btn" data-grade="1" data-qid="${q.id}" aria-pressed="${ok === true}">${icon("check")}${route.page === "retry" ? "已掌握" : review ? "自评正确" : "我答对了"}</button>
      </div>`}
    </section>`;
  }

  // ---------- Answer workspace ----------
  function practiceRecord() {
    return route.page === "retry" ? data.retry : data.answers;
  }

  function questionHeader() {
    if (session) {
      return `<div class="context-line paper-status"><span class="ellipsis">${esc(paper.title.split("｜")[0])}</span>
        <span class="timer" role="timer" data-urgent="${session.remaining <= 60000}">${icon("clock")}<span id="examTimer">${session.remaining ? clockText(session.remaining) : "计时结束"}</span></span></div>`;
    }
    if (route.page === "retry") {
      return `<div class="context-line"><span class="ellipsis">第 ${esc(current.topic)} 章 · ${esc(topicTitle(course, current.topic))}</span>
        ${data.retry[current.id]?.submitted ? `<button class="text-btn" id="redoQ">${icon("refresh")}再练一次</button>` : ""}</div>`;
    }
    const filters = [topicTitle(course, route.topic)];
    if (route.type !== "all") filters.push(typeLabel(course, route.type));
    if (route.diff !== "all") filters.push(DIFF[route.diff]);
    return `<button class="context-line" id="openFilters">
      <span class="ellipsis">${esc(filters.join(" · "))}</span>
      <span class="filter-link">${icon("filter")}筛选</span>
    </button>`;
  }

  function renderPractice() {
    const retry = route.page === "retry";
    items = retry ? data.mistakes.map(id => questionsById.get(course.id).get(id)) : filterQuestions(course, route);
    if (!items.length) {
      current = null;
      $("openSheet").hidden = true;
      $theme.hidden = false;
      $app.innerHTML = retry
        ? emptyState("success", "本轮错题已复习完", "已经掌握的题目已移出错题本。", "finishRetry", "返回错题本")
        : questionHeader() + emptyState("filter", "没有符合条件的题目", "可以换个章节，或扩大题型和难度范围。", "allFilters", "练习全部题目");
      return;
    }
    const previous = retry ? data.retryPosition : data.positions[filterKey(route)];
    const savedIndex = items.findIndex(q => q.id === previous);
    const index = route.index ?? Math.max(0, savedIndex);
    if (index !== route.index || index >= items.length) patchRoute({ index: Math.min(index, items.length - 1) });
    current = items[route.index];
    if (retry) {
      data.retryPosition = current.id;
      save();
    } else {
      rememberPractice();
    }
    renderQuestion();
  }

  function countDone() {
    return items.filter(q => session ? answered(session.answers[q.id]) : practiceRecord()[q.id]?.submitted).length;
  }

  function renderQuestion() {
    const q = current;
    const index = session ? session.index : route.index;
    const record = session ? {} : practiceRecord()[q.id] || {};
    const answer = session ? session.answers[q.id] : isSubjective(q) ? record.text : record.choice;
    const submitted = !!record.submitted;
    const last = index === items.length - 1;
    const retry = route.page === "retry";
    const done = countDone();
    const input = isSubjective(q) ? inputBox(q, submitted) : options(q, answer, submitted);
    const next = last ? (session ? "交卷" : submitted ? "完成" : "下一题") : "下一题";
    const nextPrimary = session || submitted;
    let action;
    if (session) {
      action = last ? `<button class="btn secondary" id="sheetBottom">${icon("grid")}答题卡</button>`
        : `<button class="btn secondary" id="submitExamBtn">交卷</button>`;
    } else if (submitted) {
      action = retry
        ? `<button class="btn secondary" id="removeMistake">${icon("check")}已掌握</button>`
        : `<button class="btn secondary" id="redoQ">${icon("refresh")}重做</button>`;
    } else {
      action = `<button class="btn primary" id="submitQ" ${!isSubjective(q) && !answered(answer) ? "disabled" : ""}>${isSubjective(q) ? "对照答案" : "提交本题"}</button>`;
    }
    $app.innerHTML = `
      <div class="workspace">
        ${questionHeader()}
        <article class="q-card surface">
          <div class="q-progress">
            ${progress(done, items.length)}<span id="answeredCount">${session ? "已答" : "已练"} ${done} / ${items.length}</span>
          </div>
          ${meta(q, index, items.length)}
          <h2 class="sr-only">第 ${index + 1} 题</h2>
          ${questionStem(q, true)}
          ${input}
          ${submitted ? solution(q, record) : ""}
        </article>
        <div class="action-bar">
          <div class="actions">
            <button class="btn step" id="prevQ" ${index === 0 ? "disabled" : ""}>${icon("left")}上一题</button>
            ${action}
            <button class="btn ${nextPrimary ? "primary" : "step"}" id="nextQ" ${last && !nextPrimary ? "disabled" : ""}>${next}${last && nextPrimary ? "" : icon("right")}</button>
          </div>
        </div>
      </div>`;
    // Restore the exact draft, including leading newlines and SQL comparison signs.
    if (isSubjective(q)) $("answerText").value = answer || "";
  }

  function goToQuestion(index) {
    if (index < 0 || index >= items.length) return;
    if (session) {
      session.index = index;
      current = items[index];
      savePaper();
      renderQuestion();
    } else {
      patchRoute({ index, scroll: 0 });
      renderPractice();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector(".q-stem")?.focus?.({ preventScroll: true });
  }

  function editAnswer(value) {
    if (session) {
      session.answers[current.id] = value;
      savePaper();
      const done = countDone();
      $("answeredCount").textContent = `已答 ${done} / ${items.length}`;
      const bar = document.querySelector(".q-progress .track span");
      bar.style.width = percent(done, items.length) + "%";
      bar.style.minWidth = done ? "4px" : "0";
    } else {
      practiceRecord()[current.id] = isSubjective(current)
        ? { text: value, submitted: false } : { choice: value, submitted: false };
      save();
      $("submitQ").disabled = !isSubjective(current) && !answered(value);
    }
  }

  function submitQuestion() {
    const q = current;
    const answers = practiceRecord();
    const answer = answers[q.id] || {};
    if (answer.submitted || (!isSubjective(q) && !answered(answer.choice))) return;
    answer.submitted = true;
    answers[q.id] = answer;
    if (route.page === "topic" && !isSubjective(q)) markMistake(q.id, !isMatch(q, answer.choice));
    save();
    renderQuestion();
    const feedback = document.querySelector(".explain-box");
    feedback.focus({ preventScroll: true });
    feedback.scrollIntoView({ block: "nearest" });
  }

  function selfGrade(qid, ok) {
    if (session) {
      session.grades[qid] = ok;
      markMistake(qid, !ok);
      save();
      renderReview();
    } else {
      if (ok && route.page === "retry") return removeMistake();
      practiceRecord()[qid].selfOk = ok;
      if (route.page === "topic") markMistake(qid, !ok);
      save();
      // Do not collapse an open worked example when grading.
      const panel = document.querySelector(".explain-box");
      panel.classList.toggle("ok", ok);
      panel.classList.toggle("bad", !ok);
      panel.querySelectorAll("[data-grade]").forEach(b =>
        b.setAttribute("aria-pressed", String((b.dataset.grade === "1") === ok)));
    }
    notify(ok ? "已标记为正确" : route.page === "retry" ? "已保留在错题本" : "已加入错题本");
  }

  function resetGroup() {
    const key = filterKey(route);
    for (const q of items) delete data.answers[q.id];
    delete data.positions[key];
    save();
    goToQuestion(0);
    notify("本组练习进度已重置");
  }

  // ---------- Subjective recitation cards ----------
  function reciteGroupTitle(group) {
    if (group === "unmastered") return "仅背未掌握";
    if (group === "all") return "全部背题";
    return (course.reciteGroups || []).find(g => g.id === group)?.title || "主观背题";
  }

  function recitePool(group) {
    const all = course.reciteItems || [];
    if (group === "all") return all;
    if (group === "unmastered") return all.filter(item => !data.recited?.[item.id]);
    return all.filter(item => item.group === group);
  }

  function renderReciteHome() {
    reciteSessionKey = "";
    const all = course.reciteItems || [];
    const done = all.filter(item => data.recited?.[item.id]).length;
    const unmastered = all.length - done;
    const groups = (course.reciteGroups || []).map((g, i) => {
      const list = all.filter(item => item.group === g.id);
      const count = list.filter(item => data.recited?.[item.id]).length;
      const complete = list.length > 0 && count === list.length;
      const saved = data.recitePositions?.[g.id];
      return `<button class="chapter" data-recite-group="${g.id}">
        <span class="chapter-num ${complete ? "complete" : ""}">${complete ? icon("check") : String(i + 1).padStart(2, "0")}</span>
        <span class="chapter-content">
          <strong>${esc(g.title)}</strong>
          <span class="chapter-progress">${progress(count, list.length)}已背熟 ${count} / ${list.length} 题</span>
        </span>
        ${saved && !complete ? '<span class="continue-label">继续</span>' : ""}${icon("right")}
      </button>`;
    }).join("");
    $app.innerHTML = `
      <section class="overview subject-hero recite-hero">
        <div class="hero-content">
          <div class="completed">已背熟 <strong>${done}</strong> / ${all.length} 题</div>
          <div class="hero-note">逐题翻卡 · 只放得分核心句 · 支持遮罩默背</div>
          <div class="hero-actions">
            <button class="btn primary" data-recite-group="all">${data.recitePositions?.all ? "继续背题" : "开始背题"}${icon("arrow")}</button>
            ${unmastered > 0 && done > 0 ? `<button class="btn secondary" data-recite-group="unmastered">只背未熟 (${unmastered})</button>` : ""}
          </div>
        </div>
        ${ring(percent(done, all.length), "背诵进度")}
      </section>
      <div class="section-heading"><h2>按模块背诵</h2><span class="muted">共 ${all.length} 张卡</span></div>
      <div class="surface chapters">${groups}</div>`;
  }

  function renderReciteCard() {
    const group = route.group || "all";
    const key = course.id + ":" + group;
    if (reciteSessionKey !== key) {
      reciteItems = recitePool(group);
      reciteSessionKey = key;
      reciteRevealed = false;
    }
    if (!reciteItems.length) {
      $("openSheet").hidden = true;
      $theme.hidden = false;
      $app.innerHTML = emptyState("success", "已全部背熟", "当前范围内的背诵卡都已标为已背熟，可以重温全部卡片。", "openReciteAll", "重温全部背题");
      return;
    }
    const prevId = data.recitePositions?.[group];
    const savedIdx = reciteItems.findIndex(item => item.id === prevId);
    const index = route.index ?? Math.max(0, savedIdx);
    const safeIndex = Math.min(Math.max(0, index), reciteItems.length - 1);
    if (safeIndex !== route.index) patchRoute({ index: safeIndex });
    const item = reciteItems[safeIndex];
    data.recitePositions[group] = item.id;
    save();
    const mastered = !!data.recited?.[item.id];
    const masteredCount = reciteItems.filter(x => data.recited?.[x.id]).length;
    const last = safeIndex === reciteItems.length - 1;
    const hidden = reciteMask && !reciteRevealed;
    $app.innerHTML = `
      <div class="workspace">
        <div class="context-line">
          <span class="ellipsis">${esc(reciteGroupTitle(group))}</span>
          <button class="text-btn" id="toggleReciteMask">${icon(reciteMask ? "eye" : "eye-off")}${reciteMask ? "关闭遮罩" : "遮罩默背"}</button>
        </div>
        <article class="q-card surface">
          <div class="q-progress">
            ${progress(masteredCount, reciteItems.length)}<span>已背熟 ${masteredCount} / ${reciteItems.length}</span>
          </div>
          <div class="q-meta">
            <div class="q-index"><strong>${safeIndex + 1}</strong> / ${reciteItems.length}</div>
            <span class="tag">${esc(item.tag || reciteGroupTitle(item.group))}</span>
            ${mastered ? '<span class="tag mastered-pill">已背熟</span>' : ""}
          </div>
          <h2 class="sr-only">第 ${safeIndex + 1} 题</h2>
          ${item.material ? `<div class="recite-material"><strong>材料摘要</strong>${esc(item.material)}</div>` : ""}
          <div class="q-stem" tabindex="-1">${esc(item.stem)}</div>
          <section class="recite-box">
            <div class="recite-box-head">
              <h3>必背核心句（${item.points.length} 条）</h3>
              <button class="text-btn" id="peekRecite">${icon(hidden ? "eye" : "eye-off")}${hidden ? "显示答案" : "遮住答案"}</button>
            </div>
            ${hidden ? `<button class="recite-cover" id="revealRecite">${icon("eye")}点击此处核对必背核心句<span>共 ${item.points.length} 条得分点</span></button>`
              : `<ol class="recite-points">${item.points.map((pt, i) => `<li><span class="recite-num">${i + 1}</span><span>${esc(pt)}</span></li>`).join("")}</ol>
                ${item.source ? `<div class="source">出处 · ${esc(item.source)}</div>` : ""}`}
          </section>
        </article>
        <div class="action-bar">
          <div class="actions">
            <button class="btn step" id="prevRecite" ${safeIndex === 0 ? "disabled" : ""}>${icon("left")}上一题</button>
            <button class="btn ${mastered ? "mastered" : "primary"}" id="toggleMastered" aria-pressed="${mastered}">${icon("check")}${mastered ? "已背熟" : "标为已背熟"}</button>
            <button class="btn ${last ? "primary" : "step"}" id="nextRecite">${last ? "完成" : `下一题${icon("right")}`}</button>
          </div>
        </div>
      </div>`;
  }

  function goToRecite(index) {
    if (index < 0 || index >= reciteItems.length) return;
    reciteRevealed = false;
    patchRoute({ index, scroll: 0 });
    renderReciteCard();
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector(".q-stem")?.focus?.({ preventScroll: true });
  }

  function toggleMastered() {
    const item = reciteItems[route.index || 0];
    if (!item) return;
    const next = !data.recited[item.id];
    if (next) data.recited[item.id] = true;
    else delete data.recited[item.id];
    save();
    renderReciteCard();
    notify(next ? "已标为背熟" : "已取消背熟标记");
  }

  function resetReciteGroup() {
    for (const item of reciteItems) delete data.recited[item.id];
    delete data.recitePositions[route.group || "all"];
    save();
    goToRecite(0);
    notify("本组背诵进度已重置");
  }

  // ---------- Mistake notebook ----------
  function emptyState(symbol, title, desc, id, label) {
    return `<section class="empty surface">
      <span class="empty-icon">${icon(symbol)}</span><h2>${title}</h2>
      <p class="muted">${desc}</p>
      <button id="${id}" class="btn primary">${label}${icon("arrow")}</button>
    </section>`;
  }

  function renderMistakes() {
    const mistakes = data.mistakes.map(id => questionsById.get(course.id).get(id));
    if (!mistakes.length) {
      $app.innerHTML = emptyState("success", "暂时没有错题", "答错的题目和自评需复习的主观题会收在这里。", "practiceFromEmpty", "去专题练习");
      return;
    }
    $app.innerHTML = `
      <div class="section-heading first">
        <h2>错题本 <small>${mistakes.length} 题</small></h2>
        <button class="text-btn danger" id="clearMistakes">${icon("trash")}清空</button>
      </div>
      <button class="btn primary wide" id="startRetry">${icon("refresh")}${data.retryPosition ? "继续重练" : "开始重练"}</button>
      <div class="chapters surface mistake-list">${mistakes.map((q, i) => `
        <button class="mistake-row" data-retry="${i}">
          <span class="mistake-info">
            <span class="muted">${typeLabel(course, q.type)}<span class="sep">·</span>第 ${esc(q.topic)} 章</span>
            <span class="summary">${esc(q.stem.split("\n\n|")[0])}</span>
          </span>${icon("right")}
        </button>`).join("")}</div>`;
  }

  function removeMistake() {
    markMistake(current.id, false);
    data.retryPosition = null;
    save();
    if (data.mistakes.length) {
      patchRoute({ index: Math.min(route.index, data.mistakes.length - 1) });
      renderPractice();
      window.scrollTo({ top: 0 });
    } else goBack();
    notify("已移出错题本");
  }

  // ---------- Timed papers ----------
  function renderPapers() {
    const quiz = route.page === "quiz";
    const papers = listOf(course, route.page);
    const heading = quiz ? (course.quizMeta?.title || "第四章专项计时小测（中文版）").replace(/\s*→$/, "") : "整套模考";
    const completed = papers.filter(p => data.examHistory[p.id]).length;
    $app.innerHTML = `
      <div class="section-heading first"><h2>${esc(heading)}</h2></div>
      <p class="page-note">已完成 ${completed} / ${papers.length} 套<span class="sep">·</span>返回时自动暂停并保存</p>
      <div class="paper-grid">${papers.map((p, i) => {
        const result = data.examHistory[p.id];
        const saved = data.sessions[p.id];
        const paused = saved && !saved.submitted;
        const count = p.questionIds.length;
        const n = saved ? p.questionIds.filter(qid => answered(saved.answers[qid])).length : 0;
        const subDone = saved ? Object.keys(saved.grades || {}).length : 0;
        const score = !result ? "未作答"
          : result.objTotal ? `上次客观题 ${result.objCorrect} / ${result.objTotal}`
          : `已交卷 · 自评 ${subDone} / ${result.subTotal}`;
        const status = paused ? `${saved.remaining ? "已暂停" : "待交卷"} · 已答 ${n} / ${count}` : score;
        const duration = paused ? (saved.remaining ? "剩余 " + clockText(saved.remaining) : "计时结束") : p.minutes + " 分钟";
        const [title, sub] = p.title.split("｜");
        return `<section class="paper-card surface ${paused ? "paused" : ""}">
          <div class="paper-kicker">
            <span class="tag">${esc(p.badge)}</span>
            <span class="muted">${icon("clock")}${duration}</span>
          </div>
          <h3>${esc(title)}${sub ? `<span>${esc(sub)}</span>` : ""}</h3>
          <p class="muted">${esc(p.subtitle)}</p>
          <details><summary>试卷说明${icon("down")}</summary><p>${esc(p.desc)}</p></details>
          ${paused ? progress(n, count) : ""}
          <div class="paper-action"><span class="muted">${status}</span>
          <button class="btn ${paused || (!saved && i === 0) ? "primary" : "secondary"}" data-paper="${p.id}">
            ${paused ? "继续作答" : saved ? "查看复盘" : quiz ? "开始小测" : "开始模考"}${icon("arrow")}
          </button></div>
        </section>`;
      }).join("")}</div>`;
  }

  function setupPaper(reset = false) {
    paper = listOf(course, route.list).find(p => p.id === route.paper);
    paperQuestions = paper.questionIds.map(id => questionsById.get(course.id).get(id)).filter(Boolean);
    if (reset || !data.sessions[paper.id]) {
      data.sessions[paper.id] = { answers: {}, grades: {}, submitted: false, index: 0, remaining: paper.minutes * 60000 };
    }
    session = data.sessions[paper.id];
    session.index = Math.min(session.index, paperQuestions.length - 1);
    if (!session.submitted) {
      session.at = Date.now();
      save();
      resumeClock();
    }
  }

  function savePaper() {
    if (timer) session.remaining = Math.max(0, deadline - Date.now());
    session.at = Date.now();
    save();
  }

  function pauseClock() {
    if (!timer) return;
    clearInterval(timer);
    savePaper();
    timer = null;
  }

  function resumeClock() {
    if (timer || !session || session.submitted || !session.remaining || document.hidden) return;
    deadline = Date.now() + session.remaining;
    let lastSave = Date.now();
    timer = setInterval(() => {
      const now = Date.now();
      session.remaining = Math.max(0, deadline - now);
      const time = $("examTimer");
      if (time) {
        const next = session.remaining ? clockText(session.remaining) : "计时结束";
        if (time.textContent !== next) time.textContent = next;
        if (session.remaining <= 60000 && time.parentElement.dataset.urgent !== "true") {
          time.parentElement.dataset.urgent = "true";
        }
      }
      if (!session.remaining) {
        pauseClock();
        notify("计时结束，请检查作答并交卷");
      } else if (now - lastSave >= 5000) {
        savePaper();
        lastSave = now;
      }
    }, 500);
  }

  function renderPaper() {
    if (session.submitted) return renderReview();
    items = paperQuestions;
    current = items[session.index];
    renderQuestion();
  }

  function submitExam() {
    if (!session || session.submitted) return;
    pauseClock();
    session.submitted = true;
    const obj = paperQuestions.filter(q => !isSubjective(q));
    const wrong = obj.filter(q => !isMatch(q, session.answers[q.id]));
    wrong.forEach(q => markMistake(q.id, true));
    data.examHistory[paper.id] = {
      objCorrect: obj.length - wrong.length, objTotal: obj.length, subTotal: paperQuestions.length - obj.length
    };
    save();
    patchRoute({ review: "all", scroll: 0 });
    render();
    window.scrollTo({ top: 0 });
  }

  function renderReview() {
    const score = data.examHistory[paper.id];
    const rows = paperQuestions.map((q, index) => {
      const value = session.answers[q.id];
      const answer = { submitted: true, text: value, choice: value, selfOk: session.grades[q.id] };
      return { q, index, answer, ok: grade(q, answer) };
    });
    const wrong = rows.filter(row => row.ok === false);
    const pending = rows.filter(row => row.ok === null);
    const filter = route.review || "all";
    const shown = filter === "wrong" ? wrong : filter === "pending" ? pending : rows;
    const subGraded = score.subTotal - pending.length;
    const subOk = rows.filter(row => isSubjective(row.q) && row.ok === true).length;
    const modes = [["all", "全部", rows], ["wrong", "错题", wrong]];
    if (score.subTotal) modes.push(["pending", "待自评", pending]);
    $app.innerHTML = `
      <div class="overview result-hero">
        <div class="hero-content">
          <h2>${esc(paper.title)}</h2>
          ${score.objTotal ? `<p>客观题答对 ${score.objCorrect} / ${score.objTotal} 题</p>` : `<p>专题代码/简答题共 ${score.subTotal} 题</p>`}
          ${score.subTotal ? `<p>主观题已自评 ${subGraded} / ${score.subTotal} 题${!score.objTotal && subGraded ? `（掌握 ${subOk} 题）` : ""}</p>` : ""}
        </div>
        ${score.objTotal ? ring(percent(score.objCorrect, score.objTotal), "客观正确率") : ring(percent(subGraded, score.subTotal), "自评进度")}
      </div>
      <div class="review-actions">
        <button class="btn secondary" id="backPapers">${icon("back")}返回选卷</button>
        <button class="btn primary" id="retakePaper">${icon("refresh")}重新作答</button>
      </div>
      <div class="segments review-filter">${modes.map(([key, name, list]) =>
        `<button data-review="${key}" aria-pressed="${filter === key}">${name} ${list.length}</button>`
      ).join("")}</div>
      ${shown.map(({ q, index, answer }) => `
        <article class="q-card surface" id="review-${q.id}">
          ${meta(q, index, rows.length)}
          ${questionStem(q)}
          ${isSubjective(q) ? `<div class="your-answer"><strong>我的答案</strong>${esc(answer.text || "未作答")}</div>` : options(q, answer.choice, true)}
          ${solution(q, answer, true)}
        </article>`).join("") || `<p class="empty surface">${filter === "pending" ? "主观题已全部自评" : "目前没有错题"}</p>`}`;
  }

  // ---------- Sheets and confirmations ----------
  function installBody() {
    return `<div class="panel-body web-guide">
      <ol>
        <li><strong>在 Safari 中点“共享” ${icon("share")}</strong><p>如果工具栏上没有共享图标，先点页面菜单再选“共享”。</p></li>
        <li><strong>选择“添加到主屏幕”</strong><p>如果有“作为网页 App 打开”开关，请保持开启，再点“添加”。</p></li>
        <li><strong>从主屏幕打开“期末刷题宝”</strong><p>首次打开请保持联网，等首页出现“离线已就绪”后再断网。</p></li>
      </ol>
      <p class="web-note">已有答题记录？先在当前首页备份，再从主屏幕打开应用恢复记录。</p>
    </div><div class="panel-actions"><button class="btn primary" data-close>知道了</button></div>`;
  }

  function offlineBody() {
    const [symbol, label, description] = offlineLabels[offline.state];
    return `<div class="panel-body web-guide">
      <div class="cache-summary" data-state="${offline.state}" role="status">
        <strong>${icon(symbol)}${label}</strong><p>${description}</p>
      </div>
      ${offline.state === "ready" ? COURSES.map(c =>
        `<div class="cached-course"><strong>${esc(c.title)}</strong>
          <span>${c.questions.length} 题${c.reciteItems?.length ? ` + ${c.reciteItems.length} 背题` : ""} · ${c.examPapers.length + (c.quizPapers?.length || 0)} 套卷</span></div>`
      ).join("") : ""}
      <p class="web-note">答题记录保存在这台设备上。清理网站数据或移除应用前，请先备份。</p>
    </div><div class="panel-actions">
      ${offline.state === "failed" ? '<button class="btn primary" id="retryOffline">重新保存</button>'
        : '<button class="btn primary" data-close>知道了</button>'}
    </div>`;
  }

  // Reuse the displayed cells so identifiers, spaces and intentionally invalid
  // values stay exactly as shown in the case. Reading never alters the answer.
  let rowView;

  function openRows(table) {
    const [head, ...rows] = [...table.querySelectorAll("tr")].map(tr =>
      [...tr.children].map(cell => cell.textContent));
    rowView = { head, rows, index: 0 };
    openPanel("rows");
    displayRow(0);
  }

  function displayRow(index) {
    const { rows, head } = rowView;
    if (!rows[index]) return;
    rowView.index = index;
    $("rowPosition").textContent = `第 ${index + 1} / ${rows.length} 条`;
    $("rowData").innerHTML = head.map((name, i) =>
      `<div><dt>${esc(name)}</dt><dd>${esc(rows[index][i])}</dd></div>`).join("");
    $("rowData").scrollTop = 0;
    $("prevRow").disabled = index === 0;
    $("nextRow").disabled = index === rows.length - 1;
  }

  let transfer;
  function backupBody() {
    return `<div class="panel-body backup-body">
      <p>更换设备或重装前，请把备份保存到应用外。备份包含各科答案、错题和试卷进度。</p>
      <div class="backup-actions">
        <button class="btn secondary" id="copyBackup">复制备份</button>
        ${cap?.isNativePlatform?.() ? "" : '<button class="btn secondary" id="downloadBackup">下载文件</button>'}
      </div>
      <p id="copyResult" role="status"></p>
      <textarea class="answer-textarea" aria-label="手动复制备份" id="exportText" rows="2" readonly hidden></textarea>
      <h3>恢复记录</h3>
      <p>粘贴备份或选择本地文件。只补充缺少的记录，保留本机已有作答。</p>
      <textarea class="answer-textarea" aria-label="粘贴备份" id="importText" rows="3" placeholder="在这里粘贴备份内容"></textarea>
      <input type="file" id="importFile" accept=".json,application/json" aria-label="选择备份文件" />
      <p id="importResult" role="status"></p>
    </div><div class="panel-actions"><button class="btn primary" id="previewBackup">预览恢复内容</button></div>`;
  }

  async function exportRecords(copy) {
    const text = QuizBackup.create(COURSES, record);
    const result = $("copyResult");
    if (!copy) {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      link.download = "刷题宝备份-" + new Date().toISOString().slice(0, 10) + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      result.textContent = "已复制，请粘贴到自己的笔记或文件中保存。";
    } catch {
      const box = $("exportText");
      if (!box) return;
      result.textContent = "请长按下方内容，全选并复制。";
      box.hidden = false;
      box.value = text;
      box.select();
    }
  }

  async function previewBackup() {
    const message = $("importResult");
    try {
      const file = $("importFile").files?.[0];
      if (file?.size > 10 * 1024 * 1024) throw new Error("size");
      const text = file ? await file.text() : $("importText").value;
      if (!$panel.open || $("importResult") !== message) return;
      transfer = QuizBackup.parse(text, COURSES, record);
      if (!transfer.output.size) {
        message.textContent = "没有可补充的记录，本机数据未改动。";
        return;
      }
      openPanel("restore");
    } catch {
      message.textContent = "无法识别，请使用刷题宝导出的完整备份。";
    }
  }

  function restoreRecords() {
    for (const [id, value] of transfer.output) {
      if (!write(DATA_PREFIX + id, JSON.stringify(value))) return;
      records.set(id, value);
    }
    renderCourses();
    notify("已恢复备份，保留了本机已有记录");
  }

  let draft;
  function filterBody() {
    const { topic = "all", type = "all", diff = "all" } = route;
    draft = { topic, type, diff };
    const types = [...new Set(course.questions.map(q => q.type))];
    const chips = (key, values) => values.map(([id, label]) =>
      `<button class="chip" data-filter="${key}" data-value="${id}" aria-pressed="${draft[key] === id}">${label}</button>`
    ).join("");
    return `<div class="panel-body">
      <label for="chapterSelect">章节</label>
      <div class="select-wrap">
        <select id="chapterSelect">
          <option value="all">全部章节</option>
          ${course.topics.map(t => `<option value="${t.id}" ${topic === t.id ? "selected" : ""}>${esc(t.id)} · ${esc(t.title)}</option>`).join("")}
        </select>${icon("down")}
      </div>
      <h3>题型</h3>
      <div class="chips">${chips("type", [["all", "全部"], ...types.map(t => [t, typeLabel(course, t)])])}</div>
      <h3>难度</h3>
      <div class="chips">${chips("diff", [["all", "全部"], ...Object.entries(DIFF)])}</div>
    </div>
    <div class="panel-actions">
      <button class="btn secondary" id="resetFilters">重置筛选</button>
      <button class="btn primary" id="applyFilters"></button>
    </div>`;
  }

  function updateFilters() {
    $("chapterSelect").value = draft.topic;
    $panel.querySelectorAll("[data-filter]").forEach(b => {
      b.setAttribute("aria-pressed", String(draft[b.dataset.filter] === b.dataset.value));
    });
    const count = filterQuestions(course, draft).length;
    $("applyFilters").disabled = count === 0;
    $("applyFilters").textContent = count ? `开始练习（${count} 题）` : "暂无匹配题目";
  }

  function applyFilters() {
    if (route.page === "home") return openPractice(draft);
    if (filterKey(route) === filterKey(draft)) return;
    go({ ...route, ...draft, index: undefined, scroll: 0 }, true);
  }

  function sheetStatus(q) {
    if (session) return answered(session.answers[q.id]) ? "answered" : "blank";
    const rec = practiceRecord()[q.id];
    if (!rec?.submitted) return answered(rec?.choice ?? rec?.text) ? "draft" : "blank";
    const ok = grade(q, rec);
    return ok === null ? "answered" : ok ? "ok" : "bad";
  }

  function filterSheet(filter) {
    $panel.querySelectorAll("[data-status]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(filter === btn.dataset.status));
    });
    $panel.querySelectorAll("[data-jump]").forEach(btn => {
      btn.hidden = filter !== "all" && !btn.classList.contains(filter);
    });
    $panel.querySelector(".panel-body").scrollTop = 0;
  }

  function sheetBody() {
    if (route.page === "reciteCard") {
      const labels = { all: "全部", blank: "未背熟", ok: "已背熟" };
      const counts = { all: reciteItems.length, blank: 0, ok: 0 };
      const currentIdx = route.index || 0;
      const numbers = reciteItems.map((item, index) => {
        const status = data.recited?.[item.id] ? "ok" : "blank";
        counts[status]++;
        return `<button class="sheet-num ${status}" data-jump="${index}"
          aria-label="第 ${index + 1} 题，${labels[status]}" ${index === currentIdx ? 'aria-current="step"' : ""}>${index + 1}</button>`;
      }).join("");
      const sizes = Object.entries(FONT_SIZES).map(([key, label]) =>
        `<button data-size="${key}" aria-pressed="${key === fontSize}">${label}</button>`).join("");
      return `<div class="reading-size" id="sizeChoices" hidden>
          题目字号<div class="segments" role="group" aria-label="题目字号">${sizes}</div>
        </div>
        <div class="legend" role="group" aria-label="按背诵状态筛选">
          ${Object.entries(labels).map(([k, label]) => `<button class="${k}" data-status="${k}" aria-pressed="${k === "all"}"
            ${counts[k] ? "" : "disabled"}>${label}<strong>${counts[k] || 0}</strong></button>`).join("")}
        </div>
        <div class="panel-body"><div class="sheet-grid">${numbers}</div></div>
        <div class="panel-actions">
          <button class="text-btn danger" id="resetReciteBtn">${icon("refresh")}重置本组背诵</button>
          <button class="btn secondary" data-close>继续背诵</button>
        </div>`;
    }
    const labels = session ? { all: "全部", blank: "未答", answered: "已答" }
      : { all: "全部", blank: "未答", draft: "草稿", bad: "错误", answered: "待自评", ok: "正确" };
    const counts = { all: items.length };
    const numbers = items.map((q, index) => {
      const status = sheetStatus(q);
      counts[status] = (counts[status] || 0) + 1;
      return `<button class="sheet-num ${status}" data-jump="${index}"
        aria-label="第 ${index + 1} 题，${labels[status]}" ${q === current ? 'aria-current="step"' : ""}>${index + 1}</button>`;
    }).join("");
    const sizes = Object.entries(FONT_SIZES).map(([key, label]) =>
      `<button data-size="${key}" aria-pressed="${key === fontSize}">${label}</button>`).join("");
    return `<div class="reading-size" id="sizeChoices" hidden>
        题目字号<div class="segments" role="group" aria-label="题目字号">${sizes}</div>
      </div>
      <div class="legend" role="group" aria-label="按作答状态筛选">
        ${Object.entries(labels).filter(([k]) => !["draft", "answered"].includes(k) || session || counts[k])
          .map(([k, label]) => `<button class="${k}" data-status="${k}" aria-pressed="${k === "all"}"
            ${counts[k] ? "" : "disabled"}>${label}<strong>${counts[k] || 0}</strong></button>`).join("")}
      </div>
      <div class="panel-body"><div class="sheet-grid">${numbers}</div></div>
      <div class="panel-actions">
        ${route.page === "topic" ? `<button class="text-btn danger" id="resetTopic">${icon("refresh")}重置本组记录</button>` : ""}
        ${session ? `<button class="text-btn danger" id="restartPaper">${icon("refresh")}重新作答</button>
          <button class="btn primary" id="submitExamSide">交卷</button>` : '<button class="btn secondary" data-close>继续练习</button>'}
      </div>`;
  }

  function confirmBody(description, label, danger = false, reviewBlanks = false) {
    return `<p class="panel-body">${esc(description)}</p>
      <div class="panel-actions">
        ${reviewBlanks ? '<button class="btn primary" id="checkBlanks">检查未答题</button>'
          : '<button class="btn secondary" data-close>取消</button>'}
        <button class="btn ${danger ? "destructive" : reviewBlanks ? "secondary" : "primary"}" id="confirmAction">${label}</button>
      </div>`;
  }

  function panelContent(key) {
    if (key === "install") return ["添加到主屏幕", installBody()];
    if (key === "offline") return ["离线刷题", offlineBody()];
    if (key === "rows") return ["逐条查看", `
      <dl id="rowData" class="panel-body" tabindex="0" aria-label="当前记录"></dl>
      <div class="panel-actions row-controls">
        <button class="btn secondary" id="prevRow">${icon("left")}上一条</button>
        <span id="rowPosition" role="status"></span>
        <button class="btn primary" id="nextRow">下一条${icon("right")}</button>
      </div>`];
    if (key === "backup" || (key === "restore" && !transfer)) return ["备份与恢复", backupBody()];
    if (key === "restore") return ["确认恢复记录？",
      confirmBody(`将补充 ${transfer.output.size} 门科目的进度，包括 ${transfer.answers} 条作答、${transfer.mistakes} 道错题和 ${transfer.papers} 套试卷。本机已有作答不会被覆盖。`, "确认恢复")];
    if (key === "filter") return ["自选练习", filterBody()];
    if (key === "sheet") {
      if (route.page === "reciteCard") {
        const done = reciteItems.filter(item => data.recited?.[item.id]).length;
        return [`背题卡 · 已背熟 ${done} / ${reciteItems.length}`, sheetBody()];
      }
      return [`答题卡 · ${countDone()} / ${items.length}`, sheetBody()];
    }
    if (key === "resetRecite") return ["重置本组背诵？",
      confirmBody(`将清除当前模块 ${reciteItems.length} 张背题卡的「已背熟」标记。`, "重置背诵", true)];
    if (key === "submit") {
      const left = items.length - countDone();
      return [left ? `还有 ${left} 题未作答` : "确认交卷？",
        confirmBody("交卷后将显示答案与解析，本次作答将无法修改。", "确认交卷", false, left > 0)];
    }
    if (key === "reset") return ["重置本组练习？",
      confirmBody(`将清除当前筛选范围内 ${items.length} 道题的答案和草稿。错题本和模考记录会保留。`, "重置记录", true)];
    if (key === "retake") return ["重新作答？",
      confirmBody("本卷将重新计时，原有答案和自评会被清除。已加入错题本的题目会保留。", "重新作答", true)];
    if (key === "clear") return ["清空本科错题？",
      confirmBody(`将移除${course.title}的 ${data.mistakes.length} 道错题和重练草稿，其他科目不受影响。`, "清空错题", true)];
  }

  // Forward navigation can revisit a sheet after a paper was submitted, or a
  // confirmation whose temporary state no longer exists. Never replay it.
  function restorePanel(key) {
    if ((key === "install" || key === "offline") && key === offline?.mode) return openPanel(key, false);
    if (key === "backup" || key === "restore") return openPanel("backup", false);
    if ((key === "sheet" || key === "resetRecite") && route.page === "reciteCard" && reciteItems.length) return openPanel("sheet", false);
    if ((key === "sheet" || key === "reset") && items?.length && !session?.submitted) return openPanel("sheet", false);
    if (key === "filter") return openPanel(key, false);
    goBack();
  }

  function openPanel(key, push = true) {
    if (pendingBack) return;
    if (!$panel.open) {
      panelTrigger = document.activeElement;
      if (push) rememberScroll();
    }
    if (push) setEntry(route, $panel.open, key);
    const [title, body] = panelContent(key);
    $panel.dataset.kind = key;
    $panel.innerHTML = `
      <div class="panel-head"><h2 id="panelTitle">${title}</h2>
        ${key === "sheet" ? `<button class="icon-btn" id="sheetSize" aria-label="调整题目字号" aria-controls="sizeChoices" aria-expanded="false">字号</button>
          <button class="icon-btn" id="sheetTheme" aria-label="${$theme.title}">${$theme.innerHTML}</button>` : ""}
        <button class="icon-btn" data-close aria-label="关闭">${icon("close")}</button>
      </div>${body}`;
    if (!$panel.open) $panel.showModal();
    if (key === "filter") updateFilters();
    if (key === "sheet") $panel.querySelector('[aria-current="step"]')?.scrollIntoView({ block: "nearest" });
  }

  function closePanel(callback) {
    if (pendingBack) return;
    afterPanel = callback;
    goBack();
  }

  function hidePanel(run = true) {
    const action = afterPanel;
    afterPanel = null;
    $panel.close();
    $panel.innerHTML = "";
    panelTrigger?.focus?.({ preventScroll: true });
    if (run) action?.();
    transfer = null;
    rowView = null;
  }

  function confirmPanel() {
    switch ($panel.dataset.kind) {
      case "restore": return closePanel(restoreRecords);
      case "submit": return closePanel(submitExam);
      case "reset": return closePanel(resetGroup);
      case "resetRecite": return closePanel(resetReciteGroup);
      case "clear": return closePanel(() => {
        data.mistakes = [];
        data.retry = {};
        data.retryPosition = null;
        save();
        render();
      });
      case "retake": return closePanel(() => {
        pauseClock();
        setupPaper(true);
        patchRoute({ review: "all", scroll: 0 });
        render();
        window.scrollTo({ top: 0 });
      });
    }
  }

  // ---------- Events ----------
  $panel.addEventListener("cancel", e => {
    e.preventDefault();
    closePanel();
  });
  $panel.addEventListener("click", e => {
    if (e.target === $panel) {
      const rect = $panel.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom || e.clientX < rect.left || e.clientX > rect.right) closePanel();
      return;
    }
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    const attrs = btn.dataset;
    if ("close" in attrs) return closePanel();
    if ("jump" in attrs) return closePanel(() => route.page === "reciteCard" ? goToRecite(Number(attrs.jump)) : goToQuestion(Number(attrs.jump)));
    if (attrs.status) return filterSheet(attrs.status);
    if (attrs.size) {
      fontSize = attrs.size;
      document.documentElement.setAttribute("data-reading-size", fontSize);
      write(FONT_KEY, fontSize);
      $panel.querySelectorAll("[data-size]").forEach(b =>
        b.setAttribute("aria-pressed", String(b.dataset.size === fontSize)));
      return;
    }
    if (attrs.filter) {
      draft[attrs.filter] = attrs.value;
      return updateFilters();
    }
    switch (btn.id) {
      case "prevRow": return displayRow(rowView.index - 1);
      case "retryOffline": return offline.retry();
      case "nextRow": return displayRow(rowView.index + 1);
      case "copyBackup": return exportRecords(true);
      case "downloadBackup": return exportRecords(false);
      case "previewBackup": return previewBackup();
      case "checkBlanks":
        openPanel("sheet");
        return filterSheet("blank");
      case "sheetSize":
        $("sizeChoices").hidden = !$("sizeChoices").hidden;
        btn.setAttribute("aria-expanded", String(!$("sizeChoices").hidden));
        return;
      case "sheetTheme":
        $theme.onclick();
        btn.innerHTML = $theme.innerHTML;
        btn.setAttribute("aria-label", $theme.title);
        return;
      case "restartPaper": return openPanel("retake");
      case "resetFilters": draft = { ...ALL }; return updateFilters();
      case "applyFilters": return closePanel(applyFilters);
      case "resetTopic": return openPanel("reset");
      case "resetReciteBtn": return openPanel("resetRecite");
      case "submitExamSide": return openPanel("submit");
      case "confirmAction": return confirmPanel();
    }
  });
  $panel.addEventListener("change", e => {
    if (e.target.id === "importFile" && e.target.files[0]) $("importText").value = "";
    if (e.target.id === "chapterSelect") {
      draft.topic = e.target.value;
      updateFilters();
    }
  });
  $panel.addEventListener("input", e => {
    if (e.target.id === "importText") $("importFile").value = "";
  });

  $nav.addEventListener("click", e => {
    const target = e.target.closest("button")?.dataset.view;
    if (!target || pendingBack) return;
    if (target === route.page) return window.scrollTo({ top: 0 });
    if (target === "home") return goBack();
    go({ course: course.id, page: target }, route.page !== "home");
  });

  $app.addEventListener("input", e => {
    if (e.target.id === "answerText" && !e.target.readOnly) editAnswer(e.target.value);
  });

  $app.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn || btn.disabled || pendingBack) return;
    const a = btn.dataset;
    if (a.enterCourse) return go(homeOf(a.enterCourse));
    if (a.resume) return resumeFromLibrary(a.resume);
    if ("readRows" in a) return openRows(btn.closest(".table-block").querySelector("table"));
    if (a.group) {
      patchRoute({ group: a.group });
      renderHome();
      $app.querySelector(`[data-group="${a.group}"]`).focus({ preventScroll: true });
      return;
    }
    if (a.openTopic) return openPractice({ topic: a.openTopic });
    if (a.openRecite) return go({ course: course.id, page: "recite" });
    if (a.reciteGroup) return go({ course: course.id, page: "reciteCard", group: a.reciteGroup });
    if (a.practice) return openPractice({ type: a.practice });
    if (a.paper) return go({ course: course.id, page: "paper", list: route.page, paper: a.paper });
    if (a.review) {
      patchRoute({ review: a.review });
      renderReview();
      $app.querySelector(`[data-review="${a.review}"]`).focus({ preventScroll: true });
      return;
    }
    if ("retry" in a) return go({ course: course.id, page: "retry", index: Number(a.retry) });
    if ("pick" in a) {
      const idx = Number(a.pick);
      if (isMulti(current)) {
        const prev = session ? session.answers[current.id] : practiceRecord()[current.id]?.choice;
        const set = new Set(normChoice(current, prev));
        if (set.has(idx)) set.delete(idx);
        else set.add(idx);
        const next = [...set].sort((x, y) => x - y);
        editAnswer(next);
        btn.classList.toggle("selected", set.has(idx));
        btn.setAttribute("aria-pressed", String(set.has(idx)));
      } else {
        editAnswer(idx);
        $app.querySelectorAll("[data-pick]").forEach(b => {
          b.classList.toggle("selected", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
      }
      return;
    }
    if ("grade" in a) return selfGrade(a.qid, a.grade === "1");

    const index = session?.index ?? route.index;
    switch (btn.id) {
      case "backup": return openPanel("backup");
      case "startTopicMode": return openPractice(data.last || ALL);
      case "openFilters": return openPanel("filter");
      case "allFilters": draft = { ...ALL }; return applyFilters();
      case "practiceFromEmpty": return openPractice(ALL, true);
      case "openReciteAll": return go({ course: course.id, page: "reciteCard", group: "all" }, true);
      case "toggleReciteMask":
        reciteMask = !reciteMask;
        reciteRevealed = false;
        return renderReciteCard();
      case "peekRecite":
        if (reciteMask && !reciteRevealed) {
          reciteRevealed = true;
        } else if (reciteMask && reciteRevealed) {
          reciteRevealed = false;
        } else {
          reciteMask = true;
          reciteRevealed = false;
        }
        return renderReciteCard();
      case "revealRecite":
        reciteRevealed = true;
        return renderReciteCard();
      case "toggleMastered": return toggleMastered();
      case "prevRecite": return goToRecite((route.index || 0) - 1);
      case "nextRecite":
        if ((route.index || 0) < reciteItems.length - 1) return goToRecite((route.index || 0) + 1);
        return goBack();
      case "startRetry": return go({ course: course.id, page: "retry" });
      case "clearMistakes": return openPanel("clear");
      case "removeMistake": return removeMistake();
      case "submitQ": return submitQuestion();
      case "redoQ":
        delete practiceRecord()[current.id];
        save();
        return goToQuestion(index);
      case "prevQ": return goToQuestion(index - 1);
      case "nextQ":
        if (index < items.length - 1) return goToQuestion(index + 1);
        return session ? openPanel("submit") : goBack();
      case "sheetBottom": return openPanel("sheet");
      case "submitExamBtn": return openPanel("submit");
      case "retakePaper": return openPanel("retake");
      case "finishRetry":
      case "backPapers": return goBack();
    }
  });

  $("backBtn").onclick = goBack;
  if ($webAction && offline?.mode) {
    $webAction.onclick = () => openPanel(offline.mode);
    offline.onchange = renderWebAction;
  }
  $("openSheet").onclick = () => openPanel("sheet");
  $theme.onclick = () => {
    theme = theme === "dark" ? "light" : "dark";
    write(THEME_KEY, theme);
    applyTheme();
  };

  if (history) history.scrollRestoration = "manual";
  window.addEventListener?.("popstate", onHistory);
  window.addEventListener?.("pagehide", pauseClock);
  window.addEventListener?.("pageshow", resumeClock);
  document.addEventListener?.("visibilitychange", () => document.hidden ? pauseClock() : resumeClock());
  nativeApp?.addListener("backButton", goBack);
  applyTheme();
  if (history?.state?.quiz) {
    show(history.state.route);
    if (history.state.panel) restorePanel(history.state.panel);
  } else {
    startAt(parseRoute(location.hash));
  }
})();

(() => {
  const LEGACY_V1_KEY = "xidian_db_quiz_state_v1";
  const PROFILES_KEY = "xidian_db_quiz_profiles_v2";
  const THEME_KEY = "xidian_db_quiz_theme_v2";
  const OLD_DATA_PREFIX = "xidian_db_quiz_data_v2::";
  const COURSE_DATA_PREFIX = "xidian_exam_v3::";

  const DIFF_MAP = {
    easy: { label: "简单", cls: "tag-easy" },
    medium: { label: "中档", cls: "tag-medium" },
    hard: { label: "挑战", cls: "tag-hard" }
  };

  const LETTERS = ["A", "B", "C", "D"];

  function emptyCourseData() {
    return {
      topicAnswers: {},
      mistakes: [],
      examHistory: {}
    };
  }

  function genId() {
    return "u_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function loadProfileRegistry() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.profiles) && parsed.profiles.length && parsed.activeId) {
          return parsed;
        }
      }
    } catch (_) {}

    const defaultId = "default";
    const registry = {
      activeId: defaultId,
      profiles: [{ id: defaultId, name: "默认档案", createdAt: Date.now() }]
    };
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(registry));
      const oldRaw = localStorage.getItem(LEGACY_V1_KEY);
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        localStorage.setItem(
          COURSE_DATA_PREFIX + defaultId + "::db",
          JSON.stringify({
            topicAnswers: old.topicAnswers || {},
            mistakes: Array.isArray(old.mistakes) ? old.mistakes : [],
            examHistory: old.examHistory || {}
          })
        );
        if (old.theme) localStorage.setItem(THEME_KEY, old.theme);
      }
    } catch (_) {}
    return registry;
  }

  function saveRegistry() {
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(registry)); } catch (_) {}
  }

  function storageKey(profileId, courseId) {
    return COURSE_DATA_PREFIX + profileId + "::" + courseId;
  }

  function loadCourseData(profileId, courseId) {
    try {
      const raw = localStorage.getItem(storageKey(profileId, courseId));
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          topicAnswers: parsed.topicAnswers || {},
          mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
          examHistory: parsed.examHistory || {}
        };
      }
      // Seamless migration from v2 single-course data into "db"
      if (courseId === "db") {
        const oldRaw = localStorage.getItem(OLD_DATA_PREFIX + profileId);
        if (oldRaw) {
          const old = JSON.parse(oldRaw);
          const migrated = {
            topicAnswers: old.topicAnswers || {},
            mistakes: Array.isArray(old.mistakes) ? old.mistakes : [],
            examHistory: old.examHistory || {}
          };
          localStorage.setItem(storageKey(profileId, "db"), JSON.stringify(migrated));
          return migrated;
        }
      }
    } catch (_) {}
    return emptyCourseData();
  }

  function saveCourseData() {
    if (!activeCourse) return;
    try {
      localStorage.setItem(storageKey(registry.activeId, activeCourse.id), JSON.stringify(state));
    } catch (_) {}
  }

  function getActiveProfile() {
    return registry.profiles.find(p => p.id === registry.activeId) || registry.profiles[0];
  }

  function loadTheme() {
    try { return localStorage.getItem(THEME_KEY) || "light"; } catch (_) { return "light"; }
  }

  let registry = loadProfileRegistry();
  let activeCourse = null; // null when on courses list
  let state = emptyCourseData();
  let theme = loadTheme();

  // Runtime UI state
  let view = "courses"; // courses | home | topic | exam | mistakes
  let currentTopic = "01";
  let currentDiff = "all";
  let currentType = "all"; // all | single | judge
  let currentQIdx = 0;

  // Gamification state (per profile, stored cleanly in localStorage)
  const META_PREFIX = "xidian_exam_meta_v5::";
  const DAILY_GOAL = 20;
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }
  function loadMeta(profileId) {
    try {
      const raw = localStorage.getItem(META_PREFIX + profileId);
      if (raw) {
        const m = JSON.parse(raw);
        if (m.date !== todayKey()) { m.date = todayKey(); m.todayCount = 0; }
        return m;
      }
    } catch (_) {}
    return { date: todayKey(), todayCount: 0, streak: 0, bestStreak: 0 };
  }
  function saveMeta() {
    try { localStorage.setItem(META_PREFIX + registry.activeId, JSON.stringify(meta)); } catch (_) {}
  }
  let meta = loadMeta(registry.activeId);
  function recordAnswerStats(isCorrect) {
    if (meta.date !== todayKey()) { meta.date = todayKey(); meta.todayCount = 0; }
    meta.todayCount += 1;
    if (isCorrect) {
      meta.streak += 1;
      if (meta.streak > meta.bestStreak) meta.bestStreak = meta.streak;
    } else {
      meta.streak = 0;
    }
    saveMeta();
  }

  // Exam runtime
  let activePaper = null;
  let examAnswers = {};
  let examSubmitted = false;
  let examQIdx = 0;
  let examFilterWrong = false;
  let examTimer = null;
  let examSecondsLeft = 0;

  // Mistakes runtime
  let mistakeIdx = 0;
  let mistakeSession = {};

  const $app = document.getElementById("app");
  const $badge = document.getElementById("mistakeBadge");
  const $mobileBadge = document.getElementById("mobileMistakeBadge");
  const $headerTitle = document.getElementById("headerTitle");
  const $headerSub = document.getElementById("headerSub");
  const $themeBtn = document.getElementById("themeToggle");
  const $profileBtn = document.getElementById("profileBtn");
  const $profileNameLabel = document.getElementById("profileNameLabel");
  const $profileModal = document.getElementById("profileModal");
  const $profileList = document.getElementById("profileList");

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    $themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function updateHeaderIndicators() {
    const prof = getActiveProfile();
    $profileNameLabel.textContent = prof ? prof.name : "默认档案";

    if (activeCourse) {
      $headerTitle.textContent = activeCourse.title;
      $headerSub.textContent = activeCourse.subtitle;
      const cnt = state.mistakes.length;
      $badge.textContent = cnt;
      $badge.style.display = cnt ? "inline-block" : "none";
      $mobileBadge.textContent = cnt;
      $mobileBadge.style.display = cnt ? "inline-block" : "none";
    } else {
      $headerTitle.textContent = "期末全科刷题宝";
      $headerSub.textContent = "多科目 · 独立错题本 · 手机舒适自适应";
      $badge.style.display = "none";
      $mobileBadge.style.display = "none";
    }

    document.querySelectorAll("[data-course-only]").forEach(el => {
      el.hidden = !activeCourse;
    });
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

  function openCourse(courseId, initialView = "home") {
    const found = COURSES.find(c => c.id === courseId);
    if (!found) return;
    stopTimer();
    activeCourse = found;
    state = loadCourseData(registry.activeId, courseId);
    currentTopic = found.topics[0]?.id || "all";
    currentDiff = "all";
    currentQIdx = 0;
    activePaper = null;
    examAnswers = {};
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
      if (view === "exam" && activePaper && !examSubmitted && target !== "exam") stopTimer();
      view = target;
    }
    setActiveTab(view);
    updateHeaderIndicators();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function recordMistake(qid, isCorrect) {
    if (!isCorrect && !state.mistakes.includes(qid)) {
      state.mistakes.push(qid);
    }
    updateHeaderIndicators();
    saveCourseData();
  }

  // ==================== PROFILES ====================
  function switchProfile(profileId) {
    if (profileId === registry.activeId) { closeProfileModal(); return; }
    stopTimer();
    registry.activeId = profileId;
    saveRegistry();
    meta = loadMeta(profileId);
    if (activeCourse) state = loadCourseData(profileId, activeCourse.id);
    activePaper = null;
    examAnswers = {};
    examSubmitted = false;
    mistakeSession = {};
    mistakeIdx = 0;
    currentQIdx = 0;
    updateHeaderIndicators();
    closeProfileModal();
    render();
  }

  function renderProfileList() {
    $profileList.innerHTML = registry.profiles.map(p => {
      let totalDone = 0;
      let totalMistakes = 0;
      COURSES.forEach(c => {
        const d = (p.id === registry.activeId && activeCourse && activeCourse.id === c.id)
          ? state
          : loadCourseData(p.id, c.id);
        totalDone += Object.values(d.topicAnswers).filter(x => x?.submitted).length;
        totalMistakes += d.mistakes.length;
      });
      const isAct = p.id === registry.activeId;
      return `
        <div class="profile-item ${isAct ? "active" : ""}">
          <div class="profile-item-info">
            <div class="profile-item-name">${escapeHtml(p.name)} ${isAct ? '<span class="tag tag-type" style="margin-left:4px;">当前使用</span>' : ""}</div>
            <div class="profile-item-meta">全科累计已刷 ${totalDone} 题 · 错题 ${totalMistakes} 道</div>
          </div>
          <div class="profile-item-actions">
            ${isAct ? "" : `<button class="btn btn-primary" data-switch-prof="${p.id}" style="padding:5px 10px;font-size:12.5px;">切换</button>`}
            ${registry.profiles.length > 1 ? `<button class="btn" data-del-prof="${p.id}" style="padding:5px 9px;font-size:12.5px;">删除</button>` : ""}
          </div>
        </div>
      `;
    }).join("");

    $profileList.querySelectorAll("[data-switch-prof]").forEach(btn => {
      btn.onclick = () => switchProfile(btn.dataset.switchProf);
    });
    $profileList.querySelectorAll("[data-del-prof]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.delProf;
        const target = registry.profiles.find(p => p.id === id);
        if (!target || !confirm(`确定删除档案「${target.name}」及其全部科目的错题本与进度吗？`)) return;
        registry.profiles = registry.profiles.filter(p => p.id !== id);
        COURSES.forEach(c => { try { localStorage.removeItem(storageKey(id, c.id)); } catch (_) {} });
        if (registry.activeId === id) {
          registry.activeId = registry.profiles[0].id;
          if (activeCourse) state = loadCourseData(registry.activeId, activeCourse.id);
        }
        saveRegistry();
        updateHeaderIndicators();
        renderProfileList();
        render();
      };
    });
  }

  function openProfileModal() { renderProfileList(); $profileModal.hidden = false; }
  function closeProfileModal() { $profileModal.hidden = true; }

  function exportCurrentProfile() {
    const prof = getActiveProfile();
    const allCoursesData = {};
    COURSES.forEach(c => {
      allCoursesData[c.id] = (activeCourse && activeCourse.id === c.id)
        ? state
        : loadCourseData(prof.id, c.id);
    });
    const payload = {
      app: "xidian_exam_quiz_multi",
      version: 3,
      profileName: prof.name,
      exportedAt: new Date().toISOString(),
      courses: allCoursesData
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `期末刷题宝备份_${prof.name}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importProfileFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const newId = genId();
        const safeName = (parsed.profileName || "导入档案").slice(0, 20);
        if (parsed.courses && typeof parsed.courses === "object") {
          Object.entries(parsed.courses).forEach(([cid, cdata]) => {
            localStorage.setItem(storageKey(newId, cid), JSON.stringify({
              topicAnswers: cdata.topicAnswers || {},
              mistakes: Array.isArray(cdata.mistakes) ? cdata.mistakes : [],
              examHistory: cdata.examHistory || {}
            }));
          });
        } else if (parsed.data && typeof parsed.data === "object") {
          localStorage.setItem(storageKey(newId, "db"), JSON.stringify({
            topicAnswers: parsed.data.topicAnswers || {},
            mistakes: Array.isArray(parsed.data.mistakes) ? parsed.data.mistakes : [],
            examHistory: parsed.data.examHistory || {}
          }));
        } else {
          throw new Error("invalid");
        }
        registry.profiles.push({ id: newId, name: safeName, createdAt: Date.now() });
        saveRegistry();
        switchProfile(newId);
        alert(`已成功导入档案「${safeName}」并切换为当前使用！`);
      } catch (_) {
        alert("导入失败：请选择本 App 导出的 .json 备份文件。");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  // ==================== RENDER DISPATCH ====================
  function render() {
    updateHeaderIndicators();
    if (view === "courses") renderCourses();
    else if (view === "home") renderHome();
    else if (view === "topic") renderTopic();
    else if (view === "exam") renderExam();
    else if (view === "mistakes") renderMistakes();
  }

  // ==================== COURSES LIST (APP LANDING PAGE) ====================
  function renderCourses() {
    const prof = getActiveProfile();
    const cards = COURSES.map(c => {
      const d = loadCourseData(prof.id, c.id);
      const total = c.questions.length;
      const done = c.questions.filter(q => d.topicAnswers[q.id]?.submitted).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return `
        <div class="card course-card" data-enter-course="${c.id}">
          <div class="course-card-head">
            <div class="course-icon">${c.icon}</div>
            <span class="tag tag-type">${total} 题 · ${c.examPapers.length} 套模考</span>
          </div>
          <div class="course-title">${escapeHtml(c.title)}</div>
          <div style="font-size:13px;font-weight:600;color:var(--primary);">${escapeHtml(c.subtitle)}</div>
          <div class="mode-desc">${escapeHtml(c.desc)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="topic-head">
            <span class="topic-meta">已刷 ${done}/${total} 题 · 错题 ${d.mistakes.length} 道</span>
            <span style="font-size:13.5px;font-weight:700;color:var(--primary);">进入刷题 →</span>
          </div>
        </div>
      `;
    }).join("");

    const dailyPct = Math.min(100, Math.round((meta.todayCount / DAILY_GOAL) * 100));
    const dailyDone = meta.todayCount >= DAILY_GOAL;

    $app.innerHTML = `
      <section class="hero">
        <h1>📚 期末全科刷题宝</h1>
        <p>当前档案：<strong>「${escapeHtml(prof.name)}」</strong>（每科拥有独立错题本与进度，与其他用户完全隔离）。点击下方科目直接开始刷题！</p>
      </section>

      <div class="card daily-card">
        <div class="daily-info">
          <div class="daily-title">
            <span>🎯 今日刷题目标：${meta.todayCount} / ${DAILY_GOAL} 题</span>
            <span class="${dailyDone ? "daily-goal-done" : "topic-meta"}">${dailyDone ? "已达成 🎉" : `还差 ${DAILY_GOAL - meta.todayCount} 题`}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${dailyPct}%"></div></div>
        </div>
        <div class="streak-pill ${meta.streak >= 3 ? "hot" : ""}">
          🔥 连对 ${meta.streak}
        </div>
      </div>

      <h2 class="section-title" style="margin-top:4px;">选择复习科目</h2>
      <div class="grid-2">
        ${cards}
      </div>

      <div class="course-add-card" style="margin-top:16px;">
        <strong>➕ 如何新增下一科？</strong>
        <div class="topic-meta">
          以后每复习一门新课，只需把新科目的课件或复习重点发给助手，生成对应题库文件并在 <code>courses.js</code> 里追加一行注册，重新打包/同步后，首页这里就会自动多出新科目卡片！
        </div>
      </div>
    `;

    document.querySelectorAll("[data-enter-course]").forEach(el => {
      el.onclick = () => openCourse(el.dataset.enterCourse, "home");
    });
  }

  // ==================== COURSE HOME ====================
  function renderHome() {
    const qsAll = activeCourse.questions;
    const topicsAll = activeCourse.topics;
    const totalQ = qsAll.length;
    const answeredCount = qsAll.filter(q => state.topicAnswers[q.id]?.submitted).length;
    const correctCount = qsAll.filter(
      q => state.topicAnswers[q.id]?.submitted && state.topicAnswers[q.id]?.choice === q.answer
    ).length;
    const acc = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;

    const easyCnt = qsAll.filter(q => q.diff === "easy").length;
    const medCnt = qsAll.filter(q => q.diff === "medium").length;
    const hardCnt = qsAll.filter(q => q.diff === "hard").length;

    const topicCards = topicsAll.map(t => {
      const qs = qsAll.filter(q => q.topic === t.id);
      const done = qs.filter(q => state.topicAnswers[q.id]?.submitted).length;
      const ok = qs.filter(q => state.topicAnswers[q.id]?.submitted && state.topicAnswers[q.id]?.choice === q.answer).length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      return `
        <div class="card topic-card" data-open-topic="${t.id}">
          <div class="topic-head">
            <span class="topic-code">第 ${t.id} 章</span>
            <span class="topic-meta">${done}/${qs.length} 题${done ? ` · 对 ${ok}` : ""}</span>
          </div>
          <div class="topic-name">${escapeHtml(t.title)}</div>
          <div class="topic-meta">${escapeHtml(t.desc)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    $app.innerHTML = `
      <div class="toolbar" style="margin-bottom:12px;">
        <button class="btn" id="backToCourses">← 返回科目列表</button>
      </div>

      <section class="hero">
        <h1>${activeCourse.icon} ${escapeHtml(activeCourse.title)}</h1>
        <p>${escapeHtml(activeCourse.desc)}</p>
        <div class="hero-stats">
          <span class="stat-pill">共 ${totalQ} 题（🟢${easyCnt} · 🟡${medCnt} · 🔴${hardCnt}）</span>
          <span class="stat-pill">已刷 ${answeredCount}/${totalQ}</span>
          <span class="stat-pill">正确率 ${acc}%</span>
          <span class="stat-pill">本科错题 ${state.mistakes.length}</span>
        </div>
      </section>

      <div class="grid-2">
        <div class="card mode-card" id="startTopicMode">
          <div class="mode-title">🎯 专题练习（即时反馈）</div>
          <div class="mode-desc">按章节或难度自由刷题，<strong>每提交一题立刻出正误与详细解析</strong>。</div>
        </div>
        <div class="card mode-card" id="startExamMode">
          <div class="mode-title">📝 整套模考（交卷出分）</div>
          <div class="mode-desc">${activeCourse.examPapers.length} 套梯度仿真卷，<strong>交卷后统一出总分与逐题复盘</strong>。</div>
        </div>
      </div>

      <h2 class="section-title">📚 章节专题直达</h2>
      <div class="grid-3">${topicCards}</div>
    `;

    document.getElementById("backToCourses").onclick = () => navigate("courses");
    document.getElementById("startTopicMode").onclick = () => navigate("topic");
    document.getElementById("startExamMode").onclick = () => navigate("exam");
    document.querySelectorAll("[data-open-topic]").forEach(el => {
      el.onclick = () => {
        currentTopic = el.dataset.openTopic;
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
      const okDiff = currentDiff === "all" || q.diff === currentDiff;
      const okType = currentType === "all" || q.type === currentType;
      return okTopic && okDiff && okType;
    });
  }

  function renderTopic() {
    const list = getFilteredTopicQuestions();
    if (currentQIdx >= list.length) currentQIdx = 0;
    const q = list[currentQIdx];

    const chapterOptions = [
      `<option value="all" ${currentTopic === "all" ? "selected" : ""}>全部章节（共 ${activeCourse.questions.length} 题）</option>`,
      ...activeCourse.topics.map(t => {
        const qs = activeCourse.questions.filter(x => x.topic === t.id);
        const done = qs.filter(x => state.topicAnswers[x.id]?.submitted).length;
        return `<option value="${t.id}" ${currentTopic === t.id ? "selected" : ""}>${t.id} ${escapeHtml(t.title)}（${done}/${qs.length}）</option>`;
      })
    ].join("");

    const typeSeg = [
      ["all", "全部题型"],
      ["single", "单选"],
      ["judge", "判断"]
    ].map(([val, label]) => `<button class="seg-btn ${currentType === val ? "active" : ""}" data-type="${val}">${label}</button>`).join("");

    const diffSeg = [
      ["all", "全部难度", ""],
      ["easy", "简单", "diff-easy"],
      ["medium", "中档", "diff-medium"],
      ["hard", "挑战", "diff-hard"]
    ].map(([val, label, cls]) => `<button class="seg-btn ${currentDiff === val ? `active ${cls}` : ""}" data-diff="${val}">${label}</button>`).join("");

    const doneInList = list.filter(item => state.topicAnswers[item.id]?.submitted).length;
    const progressPct = list.length ? Math.round((doneInList / list.length) * 100) : 0;

    let bodyHtml = "";
    if (!q) {
      bodyHtml = `<div class="card" style="text-align:center;padding:36px 20px;">当前筛选条件下暂无题目，请切换其他章节、题型或难度。</div>`;
    } else {
      const rec = state.topicAnswers[q.id] || {};
      const submitted = !!rec.submitted;
      const choice = rec.choice;
      const isCorrect = submitted && choice === q.answer;
      const d = DIFF_MAP[q.diff];

      const optionsHtml = q.options.map((opt, i) => {
        let cls = "option";
        if (submitted) {
          if (i === q.answer) cls += " correct";
          else if (i === choice && choice !== q.answer) cls += " wrong";
        } else if (i === choice) cls += " selected";
        const keyLabel = q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i];
        return `<button class="${cls}" data-pick="${i}" ${submitted ? "disabled" : ""}><span class="opt-key">${keyLabel}</span><span>${escapeHtml(opt)}</span></button>`;
      }).join("");

      const explainHtml = submitted ? `
        <div class="explain-box ${isCorrect ? "ok" : "bad"}">
          <div class="explain-title">${isCorrect ? "🎉 回答正确！太棒了！" : `❌ 回答错误，正确答案：${q.type === "judge" ? q.options[q.answer] : LETTERS[q.answer]}`}</div>
          <div><strong>详细解析：</strong>${escapeHtml(q.explain)}</div>
          <div style="margin-top:6px;font-size:12.5px;color:var(--muted);">📌 对应位置：${escapeHtml(q.source)}</div>
        </div>
      ` : "";

      const sheetHtml = list.map((item, idx) => {
        const r = state.topicAnswers[item.id];
        let cls = "sheet-num";
        if (idx === currentQIdx) cls += " current";
        if (r?.submitted) cls += r.choice === item.answer ? " ok" : " bad";
        return `<button class="${cls}" data-jump="${idx}">${idx + 1}</button>`;
      }).join("");

      bodyHtml = `
        <div class="quiz-layout">
          <div class="card q-card">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:5px;">
                <span>本组进度 ${doneInList} / ${list.length} 题</span>
                <span>${progressPct}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>
            </div>
            <div class="q-meta" style="justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="tag tag-type">${q.type === "judge" ? "判断题" : "单选题"}</span>
                <span class="tag ${d.cls}">${d.label}</span>
                <span>第 ${currentQIdx + 1} / ${list.length} 题</span>
              </div>
              <span class="streak-pill ${meta.streak >= 3 ? "hot" : ""}" style="padding:2px 10px;font-size:12px;">🔥 ${meta.streak}</span>
            </div>
            <div class="q-stem">${escapeHtml(q.stem)}</div>
            <div class="options">${optionsHtml}</div>
            ${explainHtml}
            <div class="actions">
              <div style="display:flex;gap:8px;">
                <button class="btn" id="prevQ" ${currentQIdx === 0 ? "disabled" : ""}>← 上一题</button>
                <button class="btn" id="nextQ" ${currentQIdx === list.length - 1 ? "disabled" : ""}>下一题 →</button>
              </div>
              <div style="display:flex;gap:8px;">
                ${submitted
                  ? `<button class="btn" id="redoQ">重做本题</button>`
                  : `<button class="btn btn-success" id="submitQ" ${choice === undefined ? "disabled" : ""}>提交本题 ✓</button>`
                }
              </div>
            </div>
          </div>

          <aside class="card">
            <div style="font-weight:800;font-size:14px;">答题卡（绿对 / 红错）</div>
            <div class="sheet-grid">${sheetHtml}</div>
            <button class="btn" id="resetTopic" style="width:100%;margin-top:6px;">重置当前筛选记录</button>
          </aside>
        </div>
      `;
    }

    $app.innerHTML = `
      <div class="card filter-panel">
        <div class="chapter-picker">
          <select class="chapter-select" id="chapterSelect" aria-label="选择章节">${chapterOptions}</select>
        </div>
        <div class="seg-wrap">
          <div class="seg-group" aria-label="筛选题型">${typeSeg}</div>
          <div class="seg-group" aria-label="筛选难度">${diffSeg}</div>
        </div>
      </div>
      ${bodyHtml}
    `;

    document.getElementById("chapterSelect").onchange = (e) => {
      currentTopic = e.target.value;
      currentQIdx = 0;
      renderTopic();
    };
    document.querySelectorAll("[data-type]").forEach(b => {
      b.onclick = () => { currentType = b.dataset.type; currentQIdx = 0; renderTopic(); };
    });
    document.querySelectorAll("[data-diff]").forEach(b => {
      b.onclick = () => { currentDiff = b.dataset.diff; currentQIdx = 0; renderTopic(); };
    });
    if (!q) return;

    document.querySelectorAll("[data-pick]").forEach(b => {
      b.onclick = () => {
        state.topicAnswers[q.id] = { choice: Number(b.dataset.pick), submitted: false };
        saveCourseData();
        renderTopic();
      };
    });
    const submitBtn = document.getElementById("submitQ");
    if (submitBtn) {
      submitBtn.onclick = () => {
        const rec = state.topicAnswers[q.id];
        if (!rec || rec.choice === undefined) return;
        rec.submitted = true;
        saveCourseData();
        const isOk = rec.choice === q.answer;
        recordMistake(q.id, isOk);
        recordAnswerStats(isOk);
        renderTopic();
      };
    }
    const redoBtn = document.getElementById("redoQ");
    if (redoBtn) {
      redoBtn.onclick = () => { delete state.topicAnswers[q.id]; saveCourseData(); renderTopic(); };
    }
    document.getElementById("prevQ").onclick = () => { if (currentQIdx > 0) { currentQIdx--; renderTopic(); } };
    document.getElementById("nextQ").onclick = () => { if (currentQIdx < list.length - 1) { currentQIdx++; renderTopic(); } };
    document.querySelectorAll("[data-jump]").forEach(b => {
      b.onclick = () => { currentQIdx = Number(b.dataset.jump); renderTopic(); };
    });
    document.getElementById("resetTopic").onclick = () => {
      if (!confirm("确定清空当前档案在此筛选范围下的做题记录吗？")) return;
      list.forEach(item => delete state.topicAnswers[item.id]);
      saveCourseData();
      currentQIdx = 0;
      renderTopic();
    };
  }

  // ==================== FULL MOCK EXAM ====================
  function startPaper(paper) {
    stopTimer();
    activePaper = paper;
    examAnswers = {};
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
    const qs = activePaper.questionIds.map(id => activeCourse.questions.find(q => q.id === id)).filter(Boolean);
    const unanswered = qs.filter(q => examAnswers[q.id] === undefined).length;
    if (unanswered > 0 && !confirm(`还有 ${unanswered} 题未答，确定交卷并查看解析吗？`)) return;
    stopTimer();
    examSubmitted = true;

    let correct = 0;
    qs.forEach(q => {
      if (examAnswers[q.id] === q.answer) correct++;
      else recordMistake(q.id, false);
    });
    state.examHistory[activePaper.id] = { score: Math.round((correct / qs.length) * 100), correct, total: qs.length };
    saveCourseData();
    renderExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExam() {
    if (!activePaper) {
      const cards = activeCourse.examPapers.map(p => {
        const hist = state.examHistory[p.id];
        return `
          <div class="card mode-card" data-paper="${p.id}">
            <div class="topic-head">
              <span class="tag ${p.id === "paper_a" ? "tag-easy" : p.id === "paper_b" ? "tag-medium" : "tag-hard"}">${p.badge}</span>
              <span class="topic-meta">${hist ? `上次 ${hist.score} 分` : "尚未作答"}</span>
            </div>
            <div class="mode-title">${escapeHtml(p.title)}</div>
            <div style="font-size:13px;font-weight:600;color:var(--primary);">${escapeHtml(p.subtitle)}</div>
            <div class="mode-desc">${escapeHtml(p.desc)}</div>
            <button class="btn btn-primary" style="margin-top:8px;">开始模考 →</button>
          </div>
        `;
      }).join("");
      $app.innerHTML = `
        <h2 class="section-title" style="margin-top:0;">📝 ${escapeHtml(activeCourse.title)} · 整套模考</h2>
        <p class="topic-meta" style="margin-bottom:14px;">作答过程不显示正误与解析，整套交卷后统一出总分与逐题复盘！</p>
        <div class="grid-3">${cards}</div>
      `;
      document.querySelectorAll("[data-paper]").forEach(el => {
        el.onclick = () => startPaper(activeCourse.examPapers.find(p => p.id === el.dataset.paper));
      });
      return;
    }

    const qs = activePaper.questionIds.map(id => activeCourse.questions.find(q => q.id === id)).filter(Boolean);

    if (examSubmitted) {
      let correct = 0;
      const diffStats = { easy: [0, 0], medium: [0, 0], hard: [0, 0] };
      const topicMiss = {};
      qs.forEach(q => {
        diffStats[q.diff][1]++;
        if (examAnswers[q.id] === q.answer) { correct++; diffStats[q.diff][0]++; }
        else topicMiss[q.topic] = (topicMiss[q.topic] || 0) + 1;
      });
      const score = Math.round((correct / qs.length) * 100);
      const weak = Object.entries(topicMiss).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([tid, cnt]) => {
        const t = activeCourse.topics.find(x => x.id === tid);
        return `第${tid}章${t ? t.short : ""}(错${cnt})`;
      }).join("、");
      const shown = examFilterWrong ? qs.filter(q => examAnswers[q.id] !== q.answer) : qs;
      const reviewHtml = shown.length ? shown.map(q => {
        const origIdx = qs.indexOf(q);
        const userAns = examAnswers[q.id];
        const ok = userAns === q.answer;
        const d = DIFF_MAP[q.diff];
        const opts = q.options.map((opt, i) => {
          let cls = "option";
          if (i === q.answer) cls += " correct";
          else if (i === userAns && userAns !== q.answer) cls += " wrong";
          return `<div class="${cls}" style="cursor:default;"><span class="opt-key">${q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i]}</span><span>${escapeHtml(opt)}</span></div>`;
        }).join("");
        return `
          <div class="card q-card" style="margin-bottom:12px;">
            <div class="q-meta">
              <strong>第 ${origIdx + 1} 题</strong>
              <span class="tag ${d.cls}">${d.label}</span>
              <span class="tag ${ok ? "tag-easy" : "tag-hard"}">${ok ? "✅ 正确" : userAns === undefined ? "⚪ 未答" : "❌ 错误"}</span>
            </div>
            <div class="q-stem">${escapeHtml(q.stem)}</div>
            <div class="options">${opts}</div>
            <div class="explain-box ${ok ? "ok" : "bad"}">
              <div class="explain-title">正确答案：${q.type === "judge" ? q.options[q.answer] : LETTERS[q.answer]}</div>
              <div><strong>解析：</strong>${escapeHtml(q.explain)}</div>
            </div>
          </div>
        `;
      }).join("") : `<div class="card">🎉 全部答对，没有错题！</div>`;

      $app.innerHTML = `
        <div class="card score-banner">
          <div>
            <div class="topic-meta">${escapeHtml(activePaper.title)} · 成绩报告</div>
            <div class="score-big">${score} <span style="font-size:18px;font-weight:600;color:var(--muted);">/ 100</span></div>
            <div class="topic-meta" style="margin-top:6px;">对 ${correct}/${qs.length}${weak ? ` · 薄弱：${escapeHtml(weak)}` : ""}</div>
          </div>
          <div class="breakdown">
            <div class="bd-item">🟢 ${diffStats.easy[0]}/${diffStats.easy[1]}</div>
            <div class="bd-item">🟡 ${diffStats.medium[0]}/${diffStats.medium[1]}</div>
            <div class="bd-item">🔴 ${diffStats.hard[0]}/${diffStats.hard[1]}</div>
          </div>
        </div>
        <div class="toolbar">
          <div class="filter-group">
            <button class="pill-btn ${!examFilterWrong ? "active" : ""}" id="showAllRev">全部 (${qs.length})</button>
            <button class="pill-btn ${examFilterWrong ? "active" : ""}" id="showWrongRev">错题 (${qs.length - correct})</button>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn" id="backPapers">选卷</button>
            <button class="btn btn-primary" id="retakePaper">重考</button>
          </div>
        </div>
        ${reviewHtml}
      `;
      document.getElementById("showAllRev").onclick = () => { examFilterWrong = false; renderExam(); };
      document.getElementById("showWrongRev").onclick = () => { examFilterWrong = true; renderExam(); };
      document.getElementById("backPapers").onclick = () => { activePaper = null; renderExam(); };
      document.getElementById("retakePaper").onclick = () => startPaper(activePaper);
      return;
    }

    const q = qs[examQIdx];
    const picked = examAnswers[q.id];
    const d = DIFF_MAP[q.diff];
    const answeredNum = qs.filter(item => examAnswers[item.id] !== undefined).length;
    const optionsHtml = q.options.map((opt, i) => `
      <button class="option ${picked === i ? "selected" : ""}" data-epick="${i}">
        <span class="opt-key">${q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `).join("");
    const sheetHtml = qs.map((item, idx) => `<button class="sheet-num ${idx === examQIdx ? "current" : ""} ${examAnswers[item.id] !== undefined ? "answered" : ""}" data-ejump="${idx}">${idx + 1}</button>`).join("");

    $app.innerHTML = `
      <div class="toolbar">
        <div><strong>${escapeHtml(activePaper.title)}</strong> <span class="topic-meta">已答 ${answeredNum}/${qs.length}</span></div>
        <button class="btn" id="exitPaper">放弃返回</button>
      </div>
      <div class="quiz-layout">
        <div class="card q-card">
          <div class="q-meta">
            <span class="tag tag-type">${q.type === "judge" ? "判断题" : "单选题"}</span>
            <span class="tag ${d.cls}">${d.label}</span>
            <span>第 ${examQIdx + 1} / ${qs.length} 题</span>
          </div>
          <div class="q-stem">${escapeHtml(q.stem)}</div>
          <div class="options">${optionsHtml}</div>
          <div class="actions">
            <div style="display:flex;gap:8px;">
              <button class="btn" id="ePrev" ${examQIdx === 0 ? "disabled" : ""}>← 上一题</button>
              <button class="btn" id="eNext" ${examQIdx === qs.length - 1 ? "disabled" : ""}>下一题 →</button>
            </div>
            <button class="btn btn-primary" id="submitExamBtn">交卷看解析</button>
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
    document.getElementById("ePrev").onclick = () => { if (examQIdx > 0) { examQIdx--; renderExam(); } };
    document.getElementById("eNext").onclick = () => { if (examQIdx < qs.length - 1) { examQIdx++; renderExam(); } };
    document.querySelectorAll("[data-ejump]").forEach(b => { b.onclick = () => { examQIdx = Number(b.dataset.ejump); renderExam(); }; });
    document.getElementById("submitExamBtn").onclick = submitExam;
    document.getElementById("submitExamSide").onclick = submitExam;
    document.getElementById("exitPaper").onclick = () => { if (confirm("确定放弃本次模考吗？")) { stopTimer(); activePaper = null; renderExam(); } };
  }

  // ==================== MISTAKES ====================
  function renderMistakes() {
    const prof = getActiveProfile();
    const qs = state.mistakes.map(id => activeCourse.questions.find(q => q.id === id)).filter(Boolean);
    if (!qs.length) {
      $app.innerHTML = `
        <div class="card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:38px;margin-bottom:8px;">🎉</div>
          <div style="font-size:17px;font-weight:700;">「${escapeHtml(prof.name)}」在《${escapeHtml(activeCourse.title)}》暂无错题！</div>
          <div class="topic-meta" style="margin-top:6px;">每科错题本按个人档案完全隔离，互不干扰。</div>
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
    const ok = submitted && rec.choice === q.answer;
    const d = DIFF_MAP[q.diff];
    const opts = q.options.map((opt, i) => {
      let cls = "option";
      if (submitted) {
        if (i === q.answer) cls += " correct";
        else if (i === rec.choice && rec.choice !== q.answer) cls += " wrong";
      } else if (i === rec.choice) cls += " selected";
      return `<button class="${cls}" data-mpick="${i}" ${submitted ? "disabled" : ""}><span class="opt-key">${q.type === "judge" ? (i === 0 ? "√" : "×") : LETTERS[i]}</span><span>${escapeHtml(opt)}</span></button>`;
    }).join("");

    $app.innerHTML = `
      <div class="toolbar">
        <div>
          <strong>📕 ${escapeHtml(prof.name)} · 本科错题（${qs.length} 题）</strong>
        </div>
        <button class="btn btn-danger" id="clearMistakes">清空本科错题</button>
      </div>
      <div class="card q-card">
        <div class="q-meta">
          <span class="tag tag-type">${q.type === "judge" ? "判断题" : "单选题"}</span>
          <span class="tag ${d.cls}">${d.label}</span>
          <span>第 ${mistakeIdx + 1} / ${qs.length} 题</span>
        </div>
        <div class="q-stem">${escapeHtml(q.stem)}</div>
        <div class="options">${opts}</div>
        ${submitted ? `
          <div class="explain-box ${ok ? "ok" : "bad"}">
            <div class="explain-title">${ok ? "✅ 答对了！可移出错题本" : `❌ 正确答案：${q.type === "judge" ? q.options[q.answer] : LETTERS[q.answer]}`}</div>
            <div><strong>解析：</strong>${escapeHtml(q.explain)}</div>
          </div>
        ` : ""}
        <div class="actions">
          <div style="display:flex;gap:8px;">
            <button class="btn" id="mPrev" ${mistakeIdx === 0 ? "disabled" : ""}>← 上一题</button>
            <button class="btn" id="mNext" ${mistakeIdx === qs.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          ${submitted
            ? `<button class="btn" id="mRemove">已掌握，移出</button>`
            : `<button class="btn btn-primary" id="mSubmit" ${rec.choice === undefined ? "disabled" : ""}>提交核对</button>`
          }
        </div>
      </div>
    `;
    document.querySelectorAll("[data-mpick]").forEach(b => { b.onclick = () => { mistakeSession[q.id] = { choice: Number(b.dataset.mpick), submitted: false }; renderMistakes(); }; });
    const mSub = document.getElementById("mSubmit");
    if (mSub) mSub.onclick = () => { mistakeSession[q.id].submitted = true; renderMistakes(); };
    const mRem = document.getElementById("mRemove");
    if (mRem) mRem.onclick = () => { state.mistakes = state.mistakes.filter(id => id !== q.id); delete mistakeSession[q.id]; saveCourseData(); renderMistakes(); };
    document.getElementById("mPrev").onclick = () => { if (mistakeIdx > 0) { mistakeIdx--; renderMistakes(); } };
    document.getElementById("mNext").onclick = () => { if (mistakeIdx < qs.length - 1) { mistakeIdx++; renderMistakes(); } };
    document.getElementById("clearMistakes").onclick = () => {
      if (!confirm(`确定清空「${prof.name}」在《${activeCourse.title}》的错题吗？`)) return;
      state.mistakes = []; mistakeSession = {}; saveCourseData(); renderMistakes();
    };
  }

  // ==================== INIT ====================
  document.querySelectorAll(".nav-tab, .bnav-btn").forEach(btn => {
    btn.onclick = () => navigate(btn.dataset.view);
  });
  document.getElementById("goCourses").onclick = () => navigate("courses");
  $themeBtn.onclick = () => {
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    applyTheme();
  };
  $profileBtn.onclick = openProfileModal;
  document.getElementById("closeProfileModal").onclick = closeProfileModal;
  $profileModal.onclick = (e) => { if (e.target === $profileModal) closeProfileModal(); };
  document.getElementById("createProfileForm").onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById("newProfileInput");
    const name = input.value.trim();
    if (!name) return;
    const newId = genId();
    registry.profiles.push({ id: newId, name, createdAt: Date.now() });
    saveRegistry();
    input.value = "";
    switchProfile(newId);
  };
  document.getElementById("exportDataBtn").onclick = exportCurrentProfile;
  document.getElementById("importDataInput").onchange = (e) => {
    const file = e.target.files?.[0];
    if (file) importProfileFile(file);
    e.target.value = "";
  };

  applyTheme();
  render();
})();

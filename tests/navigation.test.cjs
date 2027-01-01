// Run the real markup, app event handlers and all question banks with a controlled
// browser history and clock. No internet, device, or real learner data required.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { Script } = require("node:vm");
const { parseHTML } = require("linkedom");

const read = file => readFileSync(join(__dirname, "..", file), "utf8");
const html = read("index.html");
const files = [...html.matchAll(/<script src="(.*?)"/g)].map(m => m[1].split("?")[0]);
const script = new Script(files.map(read).join("\n"), { filename: "app-bundle.js" });
const key = id => "xidian_personal_v6::" + id;

function launch({ hash = "", storage = new Map(), native = true, navigator } = {}) {
  const { document, Event } = parseHTML(html);
  const $ = selector => document.querySelector(selector);
  const panel = $("#panel");
  panel.showModal = () => { panel.open = true; };
  panel.close = () => { panel.open = false; };
  const proto = Object.getPrototypeOf(document.createElement("article"));
  proto.scrollIntoView = () => {};
  // linkedom implements only the getter for the native select element.
  Object.defineProperty(Object.getPrototypeOf(document.createElement("select")), "value", {
    configurable: true, set(value) { this.choice = value; }, get() { return this.choice; }
  });
  const timers = new Map();
  let now = 10000, timerId = 0, minimized = 0;
  const handlers = {};
  const entries = [null];
  const location = { pathname: "/exam-quiz-app/", hash, search: "" };
  const history = {
    get length() { return entries.length; },
    get state() { return entries.at(-1); },
    replaceState(entry, _, url) {
      entries[entries.length - 1] = structuredClone(entry);
      location.hash = new URL(url, "https://local.test").hash;
    },
    pushState(entry, unused, url) {
      entries.push(null);
      this.replaceState(entry, unused, url);
    },
    back() {
      assert.ok(entries.length > 1, "must not navigate out of the app");
      entries.pop();
      handlers.popstate({ state: structuredClone(this.state) });
    }
  };
  const window = {
    history, navigator, scrollY: 0,
    scrollTo({ top }) { this.scrollY = top; },
    addEventListener(event, fn) { handlers[event] = fn; },
    Capacitor: native ? {
      isNativePlatform: () => true,
      isPluginAvailable: name => name === "App",
      Plugins: { App: {
        addListener(name, fn) { handlers[name] = fn; },
        minimizeApp() { minimized++; }
      } }
    } : undefined
  };
  const localStorage = {
    getItem: k => storage.get(k) ?? null,
    setItem: (k, value) => storage.set(k, String(value))
  };
  script.runInNewContext({
    window, location, document, localStorage, console,
    Date: { now: () => now },
    setInterval(fn) { timers.set(++timerId, fn); return timerId; },
    clearInterval(id) { timers.delete(id); },
    setTimeout() {}, clearTimeout() {}
  });
  function get(selector) {
    const el = $(selector);
    assert.ok(el, `missing ${selector} on ${history.state.route.page}`);
    return el;
  }
  return {
    window, document, history, storage, panel, $, get,
    load: () => handlers.load?.(),
    get page() { return history.state.route.page; },
    get minimized() { return minimized; },
    get timerCount() { return timers.size; },
    get hash() { return location.hash; },
    saved: id => JSON.parse(storage.get(key(id))),
    click(selector) {
      const element = get(selector);
      assert.ok(!element.disabled && !element.hidden, `${selector} is unavailable`);
      element.click();
    },
    input(value) {
      const box = get("#answerText");
      box.value = value;
      box.dispatchEvent(new Event("input", { bubbles: true }));
    },
    tick(ms) {
      now += ms;
      for (const fn of timers.values()) fn();
    },
    systemBack: () => handlers.backButton(),
    setHidden(hidden) {
      document.hidden = hidden;
      document.dispatchEvent(new Event("visibilitychange"));
    }
  };
}

test("Safari shows Home Screen instructions only on the library, never inside the APK", () => {
  const navigator = { userAgent: "iPhone", standalone: false };
  const app = launch({ native: false, navigator });
  assert.match(app.get("#webAction").textContent, /添加到主屏幕/);
  app.click("#webAction");
  assert.match(app.panel.textContent, /离线已就绪/);
  app.history.back();
  assert.equal(app.panel.open, false);
  app.click('[data-enter-course="fa"]');
  assert.equal(app.get("#webAction").hidden, true);
  assert.equal(launch({ navigator }).get("#webAction").hidden, true);
  assert.equal(launch({ native: false, navigator: { userAgent: "Desktop" } }).get("#webAction").hidden, true);
});

test("Home Screen waits for a fresh cache check, offers a retry and lists the saved subjects", async () => {
  const events = {};
  let last;
  const controller = { postMessage(message) { last = message; } };
  const serviceWorker = {
    controller, register: async () => ({}),
    addEventListener(name, handler) { events[name] = handler; }
  };
  const app = launch({ native: false, navigator: { standalone: true, userAgent: "iPhone", serviceWorker } });
  await app.load();
  assert.equal(last.type, "quiz:check");
  const reply = (ready, request = last.request) => events.message({
    source: controller, data: { type: "quiz:status", request, ready }
  });
  app.click("#webAction");
  assert.equal(app.$(".cached-course"), null);
  const first = last.request;
  reply(false);
  assert.match(app.panel.textContent, /离线未就绪/);
  app.click("#retryOffline");
  reply(true, first);
  assert.match(app.get("#webAction").textContent, /准备离线题库/);
  reply(true);
  assert.match(app.get("#webAction").textContent, /离线已就绪/);
  assert.equal(app.panel.querySelectorAll(".cached-course").length, 4);
  app.history.back();
  assert.equal(app.panel.open, false);
  assert.equal(app.history.length, 1);
});

test("When iOS blocks offline storage, the app still opens and never claims readiness", () => {
  const app = launch({ native: false, navigator: {
    standalone: true, userAgent: "iPhone",
    get serviceWorker() { throw new Error("restricted"); }
  } });
  assert.match(app.get("#webAction").textContent, /仅在线可用/);
  app.click('[data-enter-course="fa"]');
  assert.equal(app.page, "home");
});

test("Back pops one real level, keeps the chapter/type list and scroll, and never steps through questions", () => {
  const app = launch();
  assert.equal(app.get("#backBtn").hidden, true);
  app.click('[data-enter-course="fa"]');
  app.click('[data-group="types"]');
  app.window.scrollY = 318;
  app.click('[data-practice="worked"]');
  app.click("#nextQ");
  app.click("#openSheet");
  app.click('[data-jump="27"]');
  app.input("先计算利息，保留 <草稿> 和 &");
  assert.equal(app.history.length, 3);
  app.click("#backBtn");
  assert.equal(app.page, "home");
  assert.equal(app.window.scrollY, 318);
  assert.equal(app.get('[data-group="types"]').getAttribute("aria-pressed"), "true");
  app.click("#startTopicMode");
  assert.equal(app.get(".q-index strong").textContent, "28");
  assert.equal(app.get("#answerText").value, "先计算利息，保留 <草稿> 和 &");
  app.systemBack();
  app.systemBack();
  assert.equal(app.page, "courses");
  app.systemBack();
  assert.equal(app.minimized, 1);
  app.click("[data-resume]");
  assert.equal(app.page, "topic");
  app.systemBack();
  assert.equal(app.page, "home");
});

test("direct links create a parent even with no previous history, and sheets dismiss first", () => {
  for (const [hash, page] of [["#bdg-cases", "topic"], ["#fa-worked", "topic"],
    ["#fa-followup", "topic"], ["#fa-module-4", "quiz"], ["#bdg-quiz", "quiz"],
    ["#db-ra-sql", "topic"], ["#db-quiz", "quiz"], ["#marx-recite", "recite"]]) {
    const app = launch({ hash, native: false });
    assert.equal(app.page, page);
    if (page === "topic") {
      app.click("#openSheet");
      assert.ok(app.panel.open);
      app.history.back();
      assert.equal(app.panel.open, false);
      assert.equal(app.page, "topic");
    }
    app.click("#backBtn");
    assert.equal(app.page, "home");
    app.history.back();
    assert.equal(app.page, "courses");
  }
});

test("changing a filter updates one route, preserves other filters' drafts, and reset requires confirmation", () => {
  const app = launch({ hash: "#fa" });
  app.click("#openFilters");
  app.click('[data-value="fill"]');
  app.click("#applyFilters");
  app.input("留存收益");
  app.click("#openFilters");
  app.click('[data-value="single"]');
  app.click("#applyFilters");
  assert.equal(app.hash, "#fa/topic/all/single/all");
  app.click('[data-pick="0"]');
  app.click("#submitQ");
  assert.equal(app.saved("fa").mistakes.length, 1);
  app.click("#openSheet");
  app.click("#resetTopic");
  app.systemBack();
  assert.ok(app.$(".explain-box"));
  app.click("#openSheet");
  app.click("#resetTopic");
  app.click("#confirmAction");
  assert.equal(app.$(".explain-box"), null);
  assert.equal(app.saved("fa").mistakes.length, 1);
  app.click("#openFilters");
  app.click('[data-value="fill"]');
  app.click("#applyFilters");
  assert.equal(app.get("#answerText").value, "留存收益");
  app.systemBack();
  assert.equal(app.page, "home");
});

test("a paper pauses on Back, freezes offscreen, then resumes at the saved answer after relaunch", () => {
  const storage = new Map();
  const app = launch({ hash: "#fa/exam", storage });
  app.click('[data-paper="fa_final_1"]');
  app.click('[data-pick="0"]');
  app.click("#openSheet");
  app.click('[data-jump="12"]');
  app.input("应付票据");
  app.tick(8000);
  assert.equal(app.get("#examTimer").textContent, "89:52");
  app.setHidden(true);
  app.tick(70000);
  app.setHidden(false);
  app.click("#submitExamBtn");
  app.systemBack();
  assert.equal(app.page, "paper");
  assert.equal(app.timerCount, 1);
  app.click("#backBtn");
  assert.equal(app.page, "exam");
  assert.equal(app.timerCount, 0);
  app.tick(180000);
  assert.match(app.get(".paused").textContent, /89:52/);
  const next = launch({ hash: "#fa/exam", storage });
  next.click('[data-paper="fa_final_2"]');
  next.tick(5000);
  next.systemBack();
  next.click('[data-paper="fa_final_1"]');
  assert.equal(next.get("#answerText").value, "应付票据");
  assert.equal(next.get(".q-index strong").textContent, "13");
  assert.equal(next.get("#examTimer").textContent, "89:52");
  next.click("#openSheet");
  next.click('[data-jump="0"]');
  assert.equal(next.get(".option.selected").dataset.pick, "0");
  next.tick(1000);
  assert.equal(next.get("#examTimer").textContent, "89:51");
  next.systemBack();
  next.systemBack();
  assert.equal(next.page, "home");
});

test("quiz submission, review and retake share one history level with a separate session", () => {
  const app = launch({ hash: "#bdg-quiz" });
  app.click("[data-paper]");
  app.click('[data-pick="2"]');
  app.tick(15600);
  app.systemBack();
  assert.equal(app.page, "quiz");
  app.click("[data-paper]");
  app.click("#submitExamBtn");
  assert.match(app.panel.textContent, /14 题未作答/);
  app.click("#confirmAction");
  assert.equal(app.timerCount, 0);
  assert.equal(app.saved("bdg").examHistory.bdg_quiz_1.objTotal, 15);
  app.click('[data-review="wrong"]');
  app.click("#backPapers");
  assert.equal(app.page, "quiz");
  app.click("[data-paper]");
  assert.ok(app.$("#retakePaper"));
  app.click("#retakePaper");
  app.click("#confirmAction");
  assert.equal(app.get("#examTimer").textContent, "10:00");
  assert.equal(app.$(".option.selected"), null);
  app.systemBack();
  app.systemBack();
  assert.equal(app.page, "home");
});

test("mistake retries preserve the course, remove mastered questions, and isolate course state", () => {
  const app = launch({ hash: "#fa" });
  app.click("#startTopicMode");
  app.click('[data-pick="0"]');
  app.click("#submitQ");
  assert.ok(app.$(".wrong"));
  app.systemBack();
  app.click('[data-view="mistakes"]');
  app.click("#startRetry");
  app.click('[data-pick="2"]');
  app.click("#submitQ");
  app.click("#removeMistake");
  assert.equal(app.page, "mistakes");
  assert.equal(app.saved("fa").mistakes.length, 0);
  app.click("#practiceFromEmpty");
  app.click("#backBtn");
  assert.equal(app.page, "mistakes");
  app.systemBack();
  app.systemBack();
  app.click('[data-enter-course="db"]');
  app.click('[data-view="mistakes"]');
  assert.ok(app.$("#practiceFromEmpty"));
});

test("legacy records, ungraded subjective answers and dark mode survive migration", () => {
  const storage = new Map([
    ["xidian_exam_v3::default::fa", JSON.stringify({
      topicAnswers: { fa_single_1: { choice: 2, submitted: true } },
      examHistory: { fa_final_1: { objCorrect: 9, objTotal: 10, subTotal: 20 } }
    })],
    ["xidian_db_quiz_theme_v2", "dark"]
  ]);
  const app = launch({ hash: "#fa-worked", storage });
  app.input("未判分的答案");
  app.click("#submitQ");
  app.systemBack();
  assert.equal(app.document.documentElement.dataset.theme, "dark");
  assert.match(app.get(".subject-hero").textContent, /正确率 100%/);
  assert.equal(app.saved("fa").answers.fa_single_1.choice, 2);
  app.click('[data-view="exam"]');
  assert.match(app.get(".paper-action").textContent, /9 \/ 10/);
});

test("every paper opens, renders each unique question and returns to its own paper list", () => {
  let count = 0;
  for (const id of ["db", "fa", "bdg", "marx"]) {
    const app = launch({ hash: "#" + id });
    for (const page of ["exam", "quiz"]) {
      if (!app.$(`[data-view="${page}"]`)) continue;
      app.click(`[data-view="${page}"]`);
      const ids = [...app.document.querySelectorAll("[data-paper]")].map(btn => btn.dataset.paper);
      for (const paper of ids) {
        app.click(`[data-paper="${paper}"]`);
        const length = Number(app.get(".q-index").textContent.split("/")[1]);
        for (let i = 1; i <= length; i++) {
          assert.equal(app.get(".q-index strong").textContent, String(i));
          assert.ok(app.get(".q-stem").textContent.trim());
          assert.ok(app.$(".option") || app.$("#answerText"));
          if (i < length) app.click("#nextQ");
        }
        app.systemBack();
        assert.equal(app.page, page);
        count++;
      }
    }
  }
  assert.equal(count, 30);
});

test("all 1164 practice questions reveal clean explanations, including after moving by chapter", () => {
  let count = 0;
  for (const id of ["db", "fa", "bdg", "marx"]) {
    const app = launch({ hash: "#" + id });
    const topics = [...app.document.querySelectorAll("[data-open-topic]")].map(b => b.dataset.openTopic);
    for (const topic of topics) {
      app.click(`[data-open-topic="${topic}"]`);
      const length = Number(app.get(".q-index").textContent.split("/")[1]);
      for (let i = 0; i < length; i++) {
        const q = app.get(".q-stem");
        assert.ok(q.textContent.trim());
        if (app.$(".option")) app.click('[data-pick="0"]');
        else app.input("\n' <a> & 测试");
        app.click("#submitQ");
        assert.ok(app.get(".explanation").textContent.trim());
        assert.doesNotMatch(app.get(".explain-box").innerHTML, /<script>|<a>|undefined/);
        if (app.$("#answerText")) {
          assert.equal(app.get("#answerText").value, "\n' <a> & 测试");
          app.click('[data-grade="1"]');
        }
        count++;
        app.click("#nextQ");
      }
      assert.equal(app.page, "home");
    }
  }
  assert.equal(count, 1164);
});

test("transfer preview does not mutate local records and restore never overwrites a newer local answer", () => {
  const app = launch({ hash: "#fa" });
  app.click("#startTopicMode");
  app.click('[data-pick="2"]');
  app.systemBack();
  app.systemBack();
  const backup = JSON.stringify({
    kind: "xidian-exam-quiz/1",
    courses: {
      fa: {
        answers: { fa_single_1: { choice: 0, submitted: true }, fa_single_2: { choice: 1, submitted: true },
          arbitrary: { text: "unknown" } },
        mistakes: ["fa_single_2", "arbitrary"],
        sessions: { fa_final_1: { index: 12, remaining: 51000, answers: { fa_single_1: 2 } } }
      }
    }
  });
  app.click("#backup");
  app.get("#importText").value = backup;
  app.click("#previewBackup");
  assert.ok(app.$("#confirmAction"));
  assert.equal(app.saved("fa").answers.fa_single_2, undefined);
  app.systemBack();
  assert.equal(app.saved("fa").answers.fa_single_2, undefined);
  app.click("#backup");
  app.get("#importText").value = backup;
  app.click("#previewBackup");
  app.click("#confirmAction");
  const saved = app.saved("fa");
  assert.equal(saved.answers.fa_single_1.choice, 2);
  assert.equal(saved.answers.fa_single_2.choice, 1);
  assert.equal(saved.answers.arbitrary, undefined);
  assert.deepEqual(saved.mistakes, ["fa_single_2"]);
  assert.equal(saved.sessions.fa_final_1.index, 12);
  app.click("#backup");
  app.get("#importText").value = backup;
  app.click("#previewBackup");
  assert.match(app.get("#importResult").textContent, /没有可补充/);
  app.get("#importText").value = "bad";
  app.click("#previewBackup");
  assert.match(app.get("#importResult").textContent, /无法识别/);
});

test("the library resumes the latest paper through its own list, across courses and relaunches", () => {
  const storage = new Map();
  const app = launch({ hash: "#fa/exam", storage });
  app.click('[data-paper="fa_final_3"]');
  app.click('[data-pick="0"]');
  app.tick(10000);
  app.systemBack();
  app.systemBack();
  assert.ok(app.$('[data-view="exam"] .pause-dot'));
  app.systemBack();
  assert.match(app.get("[data-resume]").textContent, /继续模考.*第 1 题/s);
  app.click('[data-enter-course="bdg"]');
  app.click('[data-view="quiz"]');
  app.click('[data-paper="bdg_quiz_2"]');
  app.tick(15000);
  app.click("#nextQ");
  app.click('[data-pick="1"]');
  app.systemBack();
  app.systemBack();
  app.systemBack();

  const next = launch({ storage });
  assert.match(next.get("[data-resume]").textContent, /继续小测.*第 2 题.*大数据治理/s);
  next.window.scrollY = 124;
  next.click("[data-resume]");
  assert.equal(next.hash, "#bdg/quiz/bdg_quiz_2");
  assert.equal(next.get("#examTimer").textContent, "09:45");
  assert.equal(next.get(".option.selected").dataset.pick, "1");
  next.systemBack();
  assert.equal(next.page, "quiz");
  assert.equal(next.timerCount, 0);
  next.click('[data-paper="bdg_quiz_2"]');
  next.click("#submitExamBtn");
  next.click("#confirmAction");
  next.systemBack();
  next.systemBack();
  next.systemBack();
  assert.equal(next.window.scrollY, 124);
  assert.match(next.get("[data-resume]").textContent, /继续模考.*财务会计/s);
  next.click("[data-resume]");
  assert.equal(next.hash, "#fa/exam/fa_final_3");
  assert.equal(next.get(".option.selected").dataset.pick, "0");
  assert.equal(next.get("#examTimer").textContent, "89:50");
});

test("a filtered sheet distinguishes drafts, ungraded answers, and blanks without losing work or adding Back steps", () => {
  const storage = new Map();
  const app = launch({ hash: "#fa/topic/all/fill/all", storage });
  app.input("第一题，待自评");
  app.click("#submitQ");
  app.click("#nextQ");
  app.input("第二题，草稿");
  app.click("#openSheet");
  app.click("#sheetSize");
  app.click('[data-size="larger"]');
  assert.equal(app.document.documentElement.getAttribute("data-reading-size"), "larger");
  app.click('[data-status="answered"]');
  assert.equal(app.get('[data-jump="0"]').hidden, false);
  assert.equal(app.get('[data-jump="1"]').hidden, true);
  app.click('[data-status="blank"]');
  assert.equal(app.get('[data-jump="0"]').hidden, true);
  assert.equal(app.get('[data-jump="1"]').hidden, true);
  assert.equal(app.get('[data-jump="2"]').hidden, false);
  app.click('[data-status="draft"]');
  assert.equal(app.get('[data-jump="1"]').hidden, false);
  assert.equal(app.get('[data-jump="2"]').hidden, true);
  app.systemBack();
  assert.equal(app.page, "topic");
  assert.equal(app.panel.open, false);
  assert.equal(app.get("#answerText").value, "第二题，草稿");
  const next = launch({ storage });
  assert.equal(next.document.documentElement.getAttribute("data-reading-size"), "larger");
  next.click("[data-resume]");
  assert.equal(next.get("#answerText").value, "第二题，草稿");
  next.systemBack();
  assert.equal(next.page, "home");
});

test("check unanswered items from submission, then jump to a blank without changing the running clock", () => {
  const app = launch({ hash: "#fa/exam/fa_final_1" });
  app.click('[data-pick="0"]');
  app.tick(12000);
  app.click("#submitExamBtn");
  app.click("#checkBlanks");
  assert.equal(app.panel.dataset.kind, "sheet");
  assert.equal(app.get('[data-jump="0"]').hidden, true);
  assert.equal(app.get('[data-jump="1"]').hidden, false);
  app.click('[data-jump="12"]');
  assert.equal(app.get(".q-index strong").textContent, "13");
  assert.equal(app.get("#examTimer").textContent, "89:48");
  assert.equal(app.timerCount, 1);
  app.input("    ");
  app.click("#openSheet");
  assert.ok(app.$('[data-jump="12"].blank'));
  app.click("#submitExamSide");
  app.click("#checkBlanks");
  app.systemBack();
  assert.equal(app.panel.open, false);
  assert.equal(app.page, "paper");
  app.systemBack();
  assert.equal(app.page, "exam");
  assert.equal(app.timerCount, 0);
  assert.equal(app.saved("fa").sessions.fa_final_1.submitted, false);
});

test("all case cells match the bank and Back closes the viewer regardless of how many rows were read", () => {
  const app = launch({ hash: "#bdg-cases" });
  const source = new Script(read("bdg.js") + '\nBDG_QUESTIONS.filter(q => q.type === "case").map(q => q.stem)').runInNewContext();
  let values = 0, records = 0;
  const text = el => el.textContent;
  for (const [i, stem] of source.entries()) {
    const raw = stem.split("\n").filter(line => line.startsWith("|"))
      .filter((_, n) => n !== 1).map(line => line.split("|").slice(1, -1).map(s => s.trim()));
    const rows = [...app.get(".q-stem table").querySelectorAll("tr")].map(row => [...row.children].map(text));
    assert.deepEqual(rows, raw);
    const head = rows.shift();
    app.input("草稿 " + (i + 1));
    app.click("[data-read-rows]");
    assert.equal(app.panel.open, true);
    assert.equal(app.get("#prevRow").disabled, true);
    for (const [n, row] of rows.entries()) {
      if (n) app.click("#nextRow");
      assert.deepEqual([...app.get("#rowData").querySelectorAll("dt")].map(text), head);
      assert.deepEqual([...app.get("#rowData").querySelectorAll("dd")].map(text), row);
      values += row.length;
      records++;
    }
    assert.equal(app.get("#nextRow").disabled, true);
    app.click("#prevRow");
    assert.deepEqual([...app.get("#rowData").querySelectorAll("dd")].map(text), rows.at(-2));
    app.systemBack();
    assert.equal(app.panel.open, false);
    assert.equal(app.page, "topic");
    assert.equal(app.get("#answerText").value, "草稿 " + (i + 1));
    if (i < source.length - 1) app.click("#nextQ");
  }
  assert.equal(records, 46);
  assert.equal(values, 430);
  app.systemBack();
  assert.equal(app.page, "home");
});

test("the last minute is visible and expiration never loses or silently submits an answer", () => {
  const app = launch({ hash: "#bdg/quiz/bdg_quiz_1" });
  app.click('[data-pick="1"]');
  app.tick(540000);
  assert.equal(app.get("#examTimer").textContent, "01:00");
  assert.equal(app.get(".timer").dataset.urgent, "true");
  app.tick(60100);
  assert.equal(app.get("#examTimer").textContent, "计时结束");
  assert.equal(app.timerCount, 0);
  app.systemBack();
  assert.match(app.get(".paused").textContent, /待交卷/);
  app.click('[data-paper="bdg_quiz_1"]');
  assert.equal(app.get(".option.selected").dataset.pick, "1");
  assert.equal(app.get("#examTimer").textContent, "计时结束");
  assert.equal(app.timerCount, 0);
  app.click("#submitExamBtn");
  app.click("#confirmAction");
  assert.ok(app.$(".result-hero"));
});

test("multi-choice toggles options, enforces strict all-or-nothing grading, highlights missed options, and backs up cleanly", () => {
  const storage = new Map();
  const app = launch({ hash: "#marx/topic/all/multi/all", storage });
  assert.ok(app.$(".options.multi"));
  assert.equal(app.get("#submitQ").disabled, true);
  // Select and deselect option 0 -> submit must disable again
  app.click('[data-pick="0"]');
  assert.equal(app.get("#submitQ").disabled, false);
  app.click('[data-pick="0"]');
  assert.equal(app.get("#submitQ").disabled, true);
  // Pick only 1 option on a multi-choice question -> strictly wrong, shows missed badge, adds to mistakes
  app.click('[data-pick="0"]');
  app.click("#submitQ");
  assert.ok(app.$(".explain-box.bad"));
  assert.ok(app.$(".option.missed"));
  assert.equal(app.saved("marx").mistakes.length, 1);

  // Redo and pick the exact correct answer -> passes and clears mistake
  const firstMulti = new Script(read("marx.js") + '\nMARX_COURSE.questions.filter(q => q.type === "multi")[0]').runInNewContext();
  app.click("#redoQ");
  for (const idx of firstMulti.answer) app.click(`[data-pick="${idx}"]`);
  app.click("#submitQ");
  assert.ok(app.$(".explain-box.ok"));
  assert.equal(app.saved("marx").mistakes.length, 0);

  // Test backup/restore of multi-choice array answer and recited progress
  const exported = new Script(read("marx.js") + "\n" + read("backup.js") + `
    QuizBackup.create([MARX_COURSE], () => ({
      answers: { ${JSON.stringify(firstMulti.id)}: { choice: ${JSON.stringify(firstMulti.answer)}, submitted: true } },
      mistakes: [], examHistory: {}, sessions: {}, retry: {}, retryPosition: null, positions: {},
      recited: { mx_r_01: true, unknown_r: true }, recitePositions: {}
    }))
  `).runInNewContext();
  const fresh = launch({ native: false });
  fresh.click("#backup");
  fresh.get("#importText").value = exported;
  fresh.click("#previewBackup");
  fresh.click("#confirmAction");
  assert.deepEqual(Array.from(fresh.saved("marx").answers[firstMulti.id].choice), Array.from(firstMulti.answer));
  assert.equal(fresh.saved("marx").recited.mx_r_01, true);
  assert.equal(fresh.saved("marx").recited.unknown_r, undefined);
});

test("Marxism subjective recitation renders bulleted key sentences without textareas, masks/reveals, persists mastery, and steps back cleanly", () => {
  const storage = new Map();
  const app = launch({ hash: "#marx", storage });
  // Only Marxism shows the recite tab; db does not
  assert.ok(app.$('[data-view="recite"]'));
  app.click('[data-view="recite"]');
  assert.equal(app.page, "recite");
  assert.match(app.get(".recite-hero").textContent, /0 \/ 42 题/);
  app.click('[data-recite-group="all"]');
  assert.equal(app.page, "reciteCard");
  assert.equal(app.$("#answerText"), null);
  assert.ok(app.document.querySelectorAll(".recite-points li").length >= 3);

  // Mask & reveal for active recall
  app.click("#peekRecite");
  assert.ok(app.$("#revealRecite"));
  assert.equal(app.$(".recite-points"), null);
  app.click("#revealRecite");
  assert.ok(app.$(".recite-points"));

  // Mark mastered & flip to next card (auto re-masked because reciteMask is on)
  app.click("#toggleMastered");
  assert.ok(app.$(".mastered-pill"));
  assert.equal(app.saved("marx").recited.mx_r_01, true);
  app.click("#nextRecite");
  assert.equal(app.get(".q-index strong").textContent, "2");
  assert.ok(app.$("#revealRecite"));
  app.click("#toggleReciteMask");
  assert.ok(app.$(".recite-points"));

  // Open recitation sheet, filter, jump, and return cleanly
  app.click("#openSheet");
  assert.equal(app.panel.open, true);
  app.click('[data-status="ok"]');
  assert.equal(app.get('[data-jump="0"]').hidden, false);
  assert.equal(app.get('[data-jump="1"]').hidden, true);
  app.click('[data-jump="0"]');
  assert.equal(app.get(".q-index strong").textContent, "1");

  // Back pops cleanly: reciteCard -> recite -> home -> courses
  app.systemBack();
  assert.equal(app.page, "recite");
  assert.match(app.get(".recite-hero").textContent, /1 \/ 42 题/);
  app.systemBack();
  assert.equal(app.page, "home");
  app.systemBack();
  assert.equal(app.page, "courses");

  // Mastery persists on relaunch
  const next = launch({ hash: "#marx/recite", storage });
  assert.match(next.get(".recite-hero").textContent, /1 \/ 42 题/);
});

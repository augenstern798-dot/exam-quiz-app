// Run with: node --test tests/bdg.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const rootDir = path.join(__dirname, '..');
const loadFiles = (files, expr) => {
  const code = files.map(f => fs.readFileSync(path.join(rootDir, f), 'utf8')).join('\n');
  return vm.runInNewContext(`${code}\n${expr}`);
};

const bdg = loadFiles(['bdg.js'], 'BDG_COURSE');

test('Big Data Governance question bank structure, uniqueness, and zero out-of-scope tags', () => {
  assert.equal(bdg.id, 'bdg');
  assert.equal(bdg.topics.length, 6);
  assert.equal(bdg.questions.length, 118);
  assert.equal(bdg.quizQuestions.length, 30);

  const singles = bdg.questions.filter(q => q.type === 'single');
  const fills = bdg.questions.filter(q => q.type === 'fill');
  const shorts = bdg.questions.filter(q => q.type === 'short');
  const cases = bdg.questions.filter(q => q.type === 'case');

  assert.equal(singles.length, 50);
  assert.equal(fills.length, 45);
  assert.equal(shorts.length, 15);
  assert.equal(cases.length, 8);

  const all = [...bdg.questions, ...bdg.quizQuestions];
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  assert.equal(new Set(all.map(q => q.stem)).size, all.length);

  for (const q of all) {
    assert.ok(q.stem && q.explain && q.source, q.id);
    assert.ok(bdg.topics.some(t => t.id === q.topic), q.id);
    assert.ok(['easy', 'medium', 'hard'].includes(q.diff), q.id);
    assert.doesNotMatch(q.stem + q.explain + (q.modelAnswer || ''), /<toggle|<callout|undefined/);
    if (q.type === 'single') {
      assert.equal(q.options.length, 4, q.id);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    } else {
      assert.ok(q.modelAnswer && q.modelAnswer.length > 0, q.id);
      assert.ok(Array.isArray(q.keywords) && q.keywords.length >= 1, q.id);
    }
    if (q.type === 'fill') {
      const blanks = q.stem.match(/______/g) || [];
      assert.equal(blanks.length, 1, `Fill question ${q.id} must have exactly 1 blank`);
    }
  }
});

test('all 8 dirty-table case questions contain valid pipe tables and structured 20-pt answers', () => {
  const cases = bdg.questions.filter(q => q.type === 'case');
  assert.equal(cases.length, 8);
  for (const q of cases) {
    const tableBlocks = q.stem.split(/\n\n+/).filter(block => block.startsWith('|'));
    assert.equal(tableBlocks.length, 1, `${q.id} should contain 1 formatted dirty data table`);
    const lines = tableBlocks[0].split('\n');
    assert.ok(lines.length >= 6, `${q.id} table should have header + separator + >=4 data rows`);
    assert.ok(lines[1].includes('---'), `${q.id} table must have markdown separator row`);
    const colCount = lines[0].split('|').length;
    assert.ok(lines.every(line => line.split('|').length === colCount), `${q.id} table column count mismatch`);
    assert.ok(q.modelAnswer.length > 200, `${q.id} model answer should be thorough`);
  }
});

test('3 full 100-pt mock finals strictly match 10 MCQ + 15 fill + 5 short + 1 case with zero overlap', () => {
  assert.equal(bdg.examPapers.length, 3);
  const allPaperSingleIds = [];
  const allPaperFillIds = [];
  const allPaperShortIds = [];
  const allPaperCaseIds = [];

  for (const paper of bdg.examPapers) {
    const qs = paper.questionIds.map(id => bdg.questions.find(q => q.id === id));
    assert.ok(qs.every(Boolean), `${paper.id} contains unknown question ID`);
    assert.equal(qs.length, 31, `${paper.id} must have 31 questions`);
    assert.equal(new Set(paper.questionIds).size, 31, `${paper.id} has duplicate question IDs`);
    assert.equal(qs.filter(q => q.type === 'single').length, 10);
    assert.equal(qs.filter(q => q.type === 'fill').length, 15);
    assert.equal(qs.filter(q => q.type === 'short').length, 5);
    assert.equal(qs.filter(q => q.type === 'case').length, 1);

    allPaperSingleIds.push(...qs.filter(q => q.type === 'single').map(q => q.id));
    allPaperFillIds.push(...qs.filter(q => q.type === 'fill').map(q => q.id));
    allPaperShortIds.push(...qs.filter(q => q.type === 'short').map(q => q.id));
    allPaperCaseIds.push(...qs.filter(q => q.type === 'case').map(q => q.id));
  }

  assert.equal(new Set(allPaperSingleIds).size, 30);
  assert.equal(new Set(allPaperFillIds).size, 45);
  assert.equal(new Set(allPaperShortIds).size, 15);
  assert.equal(new Set(allPaperCaseIds).size, 3);
});

test('2 timed speed-drill quizzes each have 15 unique objective MCQs', () => {
  assert.equal(bdg.quizPapers.length, 2);
  for (const p of bdg.quizPapers) {
    assert.equal(p.questionIds.length, 15);
    p.questionIds.forEach(id => {
      const q = bdg.quizQuestions.find(x => x.id === id);
      assert.ok(q, id);
      assert.equal(q.type, 'single');
      assert.equal(q.options.length, 4);
    });
  }
});

test('full app script bundle loads cleanly with all 4 courses (db, fa, bdg, marx) and valid SW/HTML references', () => {
  const courses = loadFiles([
    'questions.js',
    'questions_extra.js',
    'db_mocks.js',
    'db_ra_sql.js',
    'accounting_practice.js',
    'accounting.js',
    'bdg.js',
    'marx.js',
    'courses.js'
  ], 'COURSES');

  assert.deepEqual(Array.from(courses, c => c.id), ['db', 'fa', 'bdg', 'marx']);

  const allGlobalIds = courses.flatMap(c => [...c.questions, ...(c.quizQuestions || [])].map(q => q.id));
  assert.equal(new Set(allGlobalIds).size, allGlobalIds.length, 'Global question IDs must not collide across courses');

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
  const workflow = fs.readFileSync(path.join(rootDir, '.github/workflows/build-apk.yml'), 'utf8');
  assert.match(html, /<script src="bdg\.js"><\/script>/);
  assert.match(sw, /"\.\/bdg\.js"/);
  assert.match(workflow, /\bbdg\.js\b/);
});

test('app.js renders BDG course cards, dirty-table HTML stems, and speed-drill quizzes cleanly', () => {
  const runApp = (hash) => {
    const store = new Map();
    const makeEl = () => ({
      innerHTML: '', textContent: '', value: '', hidden: false,
      style: {}, dataset: {},
      classList: { toggle() {} },
      setAttribute() {}, addEventListener() {}, scrollIntoView() {}
    });
    const elements = {
      app: makeEl(), mistakeBadge: makeEl(), mobileMistakeBadge: makeEl(),
      headerTitle: makeEl(), headerSub: makeEl(), themeToggle: makeEl(),
      goCourses: makeEl(), chapterSelect: makeEl(), prevQ: makeEl(), nextQ: makeEl(), resetTopic: makeEl()
    };
    const sandbox = {
      console,
      localStorage: {
        getItem: k => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v))
      },
      location: { hash },
      confirm: () => true,
      setInterval: () => 1,
      clearInterval: () => {},
      window: { scrollTo() {} },
      document: {
        documentElement: { setAttribute() {} },
        getElementById: id => elements[id] || makeEl(),
        querySelector: () => makeEl(),
        querySelectorAll: () => []
      }
    };
    const files = ['questions.js', 'questions_extra.js', 'db_mocks.js', 'db_ra_sql.js', 'accounting_practice.js', 'accounting.js', 'bdg.js', 'marx.js', 'courses.js', 'app.js'];
    const code = files.map(f => fs.readFileSync(path.join(rootDir, f), 'utf8')).join('\n');
    vm.runInNewContext(code, sandbox);
    return elements;
  };

  const coursesView = runApp('');
  assert.match(coursesView.app.innerHTML, /数据库原理及应用/);
  assert.match(coursesView.app.innerHTML, /财务会计/);
  assert.match(coursesView.app.innerHTML, /大数据治理/);

  const bdgCases = runApp('#bdg-cases');
  assert.match(bdgCases.app.innerHTML, /<div class="solution-table"/);
  assert.match(bdgCases.app.innerHTML, /<table><thead><tr><th scope="col">记录号<\/th>/);
  assert.doesNotMatch(bdgCases.app.innerHTML, /\| --- \|/);

  const bdgQuiz = runApp('#bdg-quiz');
  assert.match(bdgQuiz.app.innerHTML, /高频陷阱专项计时速测/);
  assert.match(bdgQuiz.app.innerHTML, /元数据三分类/);
  assert.match(bdgQuiz.app.innerHTML, /语法\/语义异构/);

  const faQuiz = runApp('#fa-module-4');
  assert.match(faQuiz.app.innerHTML, /第四章专项计时小测（中文版）/);
});

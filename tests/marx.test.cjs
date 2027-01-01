// Run with: node --test tests/marx.test.cjs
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

const marx = loadFiles(['marx.js'], 'MARX_COURSE');

test('Marxism objective bank has 300 unique Chinese questions (180 single + 120 multi) across 6 topics', () => {
  assert.equal(marx.id, 'marx');
  assert.equal(marx.topics.length, 6);
  assert.equal(marx.questions.length, 300);

  const singles = marx.questions.filter(q => q.type === 'single');
  const multis = marx.questions.filter(q => q.type === 'multi');
  assert.equal(singles.length, 180);
  assert.equal(multis.length, 120);

  assert.equal(new Set(marx.questions.map(q => q.id)).size, 300);
  assert.equal(new Set(marx.questions.map(q => q.stem)).size, 300);

  for (const q of marx.questions) {
    assert.ok(q.stem && q.explain && q.source, q.id);
    assert.match(q.stem, /\p{Script=Han}/u, q.id);
    assert.ok(marx.topics.some(t => t.id === q.topic), q.id);
    assert.ok(['easy', 'medium', 'hard'].includes(q.diff), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, `Duplicate options in ${q.id}`);
    assert.doesNotMatch(q.stem + q.explain, /<script>|<a>|undefined|\[\[HL:/, q.id);
    if (q.type === 'single') {
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    } else {
      assert.ok(Array.isArray(q.answer) && q.answer.length >= 2 && q.answer.length <= 4, q.id);
      const sorted = [...new Set(q.answer)].sort((a, b) => a - b);
      assert.deepEqual(Array.from(q.answer), sorted, q.id);
      assert.ok(q.answer.every(i => Number.isInteger(i) && i >= 0 && i < 4), q.id);
    }
  }
});

test('5 pure-objective timed mock papers each have 20 single + 10 multi with zero overlap across all 150 questions', () => {
  assert.equal(marx.examPapers.length, 5);
  const usedIds = [];
  for (const paper of marx.examPapers) {
    assert.equal(paper.questionIds.length, 30, paper.id);
    assert.equal(new Set(paper.questionIds).size, 30, paper.id);
    const qs = paper.questionIds.map(id => marx.questions.find(q => q.id === id));
    assert.ok(qs.every(Boolean), `${paper.id} contains unknown question ID`);
    assert.equal(qs.filter(q => q.type === 'single').length, 20, paper.id);
    assert.equal(qs.filter(q => q.type === 'multi').length, 10, paper.id);
    usedIds.push(...paper.questionIds);
  }
  assert.equal(new Set(usedIds).size, 150);
});

test('42 subjective recitation cards (34 short-answer + 8 material templates) have concise bulleted key sentences', () => {
  assert.equal(marx.reciteGroups.length, 6);
  assert.equal(marx.reciteItems.length, 42);
  assert.equal(new Set(marx.reciteItems.map(r => r.id)).size, 42);
  assert.equal(new Set(marx.reciteItems.map(r => r.stem)).size, 42);

  const shortCards = marx.reciteItems.filter(r => r.group !== 'r6');
  const matCards = marx.reciteItems.filter(r => r.group === 'r6');
  assert.equal(shortCards.length, 34);
  assert.equal(matCards.length, 8);

  for (const r of marx.reciteItems) {
    assert.ok(marx.reciteGroups.some(g => g.id === r.group), r.id);
    assert.ok(r.stem && r.source, r.id);
    assert.ok(Array.isArray(r.points) && r.points.length >= 3 && r.points.length <= 5, r.id);
    for (const pt of r.points) {
      assert.ok(pt.trim().length > 0 && pt.length <= 95, `${r.id} point too long: ${pt}`);
      assert.doesNotMatch(pt, /<script>|\[\[HL:|undefined/, r.id);
    }
  }
  for (const m of matCards) {
    assert.ok(m.material && m.material.trim().length > 10, m.id);
  }
});

test('global courses bundle, HTML, SW, and CI workflow register marx.js cleanly', () => {
  const courses = loadFiles([
    'questions.js', 'questions_extra.js', 'db_mocks.js', 'db_ra_sql.js',
    'accounting_practice.js', 'accounting.js', 'bdg.js', 'marx.js', 'courses.js'
  ], 'COURSES');
  assert.deepEqual(Array.from(courses, c => c.id), ['db', 'fa', 'bdg', 'marx']);

  const allGlobalIds = courses.flatMap(c => [
    ...c.questions.map(q => q.id),
    ...(c.quizQuestions || []).map(q => q.id),
    ...(c.reciteItems || []).map(r => r.id)
  ]);
  assert.equal(new Set(allGlobalIds).size, allGlobalIds.length);

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
  const workflow = fs.readFileSync(path.join(rootDir, '.github/workflows/build-apk.yml'), 'utf8');
  assert.match(html, /<script src="marx\.js"><\/script>/);
  assert.match(sw, /"\.\/marx\.js"/);
  assert.match(workflow, /\bmarx\.js\b/);
});

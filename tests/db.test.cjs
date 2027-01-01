// Run with: node --test tests/db.test.cjs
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

const db = courses.find(c => c.id === 'db');

test('Database course question bank has 519 unique Chinese items across 10 chapters', () => {
  assert.ok(db);
  assert.equal(db.topics.length, 10);
  assert.equal(db.topics.at(-1).id, '10');
  assert.equal(db.questions.length, 519);

  assert.equal(new Set(db.questions.map(q => q.id)).size, 519);
  assert.equal(new Set(db.questions.map(q => q.stem)).size, 519);

  for (const q of db.questions) {
    assert.ok(q.stem && q.explain && q.source, q.id);
    assert.match(q.stem, /\p{Script=Han}/u, `Stem must be Chinese: ${q.id}`);
    assert.ok(db.topics.some(t => t.id === q.topic), q.id);
    assert.ok(['easy', 'medium', 'hard'].includes(q.diff), q.id);
    assert.doesNotMatch(q.stem + q.explain + (q.modelAnswer || ''), /<script>|<a>|undefined/, q.id);
    if (q.type === 'single' || q.type === 'judge') {
      const expected = q.type === 'single' ? 4 : 2;
      assert.equal(q.options.length, expected, q.id);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < expected, q.id);
    } else {
      assert.ok(q.modelAnswer && q.modelAnswer.length > 0, q.id);
      assert.ok(Array.isArray(q.keywords) && q.keywords.length >= 2, q.id);
    }
  }
});

test('5 brand-new Chinese mock finals strictly match 15 single + 15 judge + 5 ra + 5 sql + 2 short + 1 design with zero overlap', () => {
  assert.equal(db.examPapers.length, 8);
  const mocks = db.examPapers.filter(p => p.id.startsWith('db_mock_'));
  assert.equal(mocks.length, 5);

  const usedIds = [];
  for (const paper of mocks) {
    assert.equal(paper.minutes, 90, paper.id);
    const qs = paper.questionIds.map(id => db.questions.find(q => q.id === id));
    assert.ok(qs.every(Boolean), `${paper.id} contains unknown question ID`);
    assert.equal(qs.length, 43, `${paper.id} must have 43 questions`);
    assert.equal(new Set(paper.questionIds).size, 43, `${paper.id} has duplicate IDs`);
    assert.equal(qs.filter(q => q.type === 'single').length, 15, paper.id);
    assert.equal(qs.filter(q => q.type === 'judge').length, 15, paper.id);
    assert.equal(qs.filter(q => q.type === 'ra').length, 5, paper.id);
    assert.equal(qs.filter(q => q.type === 'sql').length, 5, paper.id);
    assert.equal(qs.filter(q => q.type === 'short').length, 2, paper.id);
    assert.equal(qs.filter(q => q.type === 'design').length, 1, paper.id);
    usedIds.push(...paper.questionIds);
  }
  assert.equal(new Set(usedIds).size, 215, 'All 5 mock finals must be completely non-overlapping');

  // Legacy papers remain intact for backward compatibility
  for (const legacyId of ['paper_real_1', 'paper_real_2', 'paper_real_3']) {
    assert.ok(db.examPapers.some(p => p.id === legacyId), legacyId);
  }
});

test('Topic 10 RA & SQL coding short-answer bank has 100 diverse questions and 4 non-overlapping timed sets', () => {
  const drill = db.questions.filter(q => q.topic === '10');
  assert.equal(drill.length, 100);
  const ra = drill.filter(q => q.type === 'ra');
  const sql = drill.filter(q => q.type === 'sql');
  assert.equal(ra.length, 50);
  assert.equal(sql.length, 50);
  assert.ok(new Set(ra.map(q => q.section)).size >= 8, 'RA should cover all 8 sub-types');
  assert.ok(new Set(sql.map(q => q.section)).size >= 9, 'SQL should cover all 9 sub-types');

  assert.equal(db.quizPapers.length, 4);
  const quizIds = [];
  for (const p of db.quizPapers) {
    assert.equal(p.questionIds.length, 25, p.id);
    for (const id of p.questionIds) {
      const q = drill.find(x => x.id === id);
      assert.ok(q, `${p.id} references unknown drill question ${id}`);
    }
    quizIds.push(...p.questionIds);
  }
  assert.equal(new Set(quizIds).size, 100, 'All 4 timed sets should partition the 100 drill questions');
});

test('HTML, Service Worker, and CI workflow register db_mocks.js and db_ra_sql.js', () => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
  const workflow = fs.readFileSync(path.join(rootDir, '.github/workflows/build-apk.yml'), 'utf8');
  for (const file of ['db_mocks.js', 'db_ra_sql.js']) {
    assert.match(html, new RegExp(`<script src="${file}"><\\/script>`));
    assert.match(sw, new RegExp(`"\\./${file}"`));
    assert.match(workflow, new RegExp(`\\b${file}\\b`));
  }
});

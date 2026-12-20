// Run with node --test tests/accounting.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = ['accounting_practice.js', 'accounting.js']
  .map(file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')).join('\n');
const fa = vm.runInNewContext(source + '\nFA_COURSE');

test('five English-only tests, each with 5 MCQs and 10 true/false items', () => {
  assert.equal(fa.quizPapers.length, 5);
  assert.equal(fa.quizQuestions.length, 75);
  assert.equal(new Set(fa.quizQuestions.map(q => q.stem)).size, 75);
  for (const p of fa.quizPapers) {
    assert.equal(p.questionIds.length, 15);
    p.questionIds.forEach((id, i) => {
      const q = fa.quizQuestions.find(x => x.id === id);
      assert.equal(q.topic, '04');
      assert.equal(q.type, i < 5 ? 'single' : 'judge');
      assert.equal(q.options.length, i < 5 ? 4 : 2);
      assert.doesNotMatch(JSON.stringify(q), /\p{Script=Han}/u);
    });
  }
});

test('all questions have distinct IDs and valid answers, and preserve the original paper pools', () => {
  const all = [...fa.questions, ...fa.quizQuestions];
  assert.equal(fa.questions.length, 182);
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  for (const q of all) {
    assert.ok(q.stem && q.explain && q.source, q.id);
    assert.ok(q.options ? q.options[q.answer] : q.modelAnswer, q.id);
    assert.ok(fa.topics.some(t => t.id === q.topic));
  }
  for (const [papers, bank] of [[fa.examPapers, fa.questions.filter(q => !q.section)], [fa.quizPapers, fa.quizQuestions]]) {
    const ids = papers.flatMap(p => [...p.questionIds]);
    assert.equal(ids.length, bank.length);
    assert.deepEqual(new Set(ids), new Set(bank.map(q => q.id)));
  }
  assert.equal(fa.examPapers.length, 3);
  for (const paper of fa.examPapers) {
    const questions = fa.questions.filter(q => paper.questionIds.includes(q.id));
    assert.equal(new Set(questions.map(q => q.type)).size, 6);
    assert.equal(new Set(questions.map(q => q.topic)).size, 5);
  }
});

test('new chapter exercises are self-contained and include the original explanations', () => {
  const practice = fa.questions.filter(q => q.section);
  assert.equal(practice.length, 112);
  assert.equal(new Set(practice.map(q => q.stem)).size, 112);
  [[8,12], [7,14], [8,14], [10,14], [9,16]].forEach(([cases, variations], i) => {
    const group = practice.filter(q => Number(q.topic) === i + 1);
    const worked = group.filter(q => q.type === 'worked');
    assert.equal(worked.length, cases);
    assert.equal(group.filter(q => q.type === 'followup').length, variations);
    for (const q of group) {
      assert.ok(q.explain.length > 75 && q.modelAnswer.length > 5, q.id);
      assert.doesNotMatch(q.explain + q.stem, /<toggle|<callout|undefined|§/);
      assert.ok(q.section.startsWith((i+1) + '.'));
      if (q.type === 'followup') {
        assert.equal(q.related, worked.find(item => item.section === q.section).explain);
      }
      for (const block of q.explain.split(/\n\n+/).filter(s => s.startsWith('|'))) {
        const lines = block.split('\n');
        assert.ok(lines.length >= 3 && lines[1].includes('---'), q.id);
        assert.ok(lines.every(line => line.split('|').length === lines[0].split('|').length), q.id);
      }
    }
  });
});

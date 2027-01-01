// Local, user-initiated transfer between WebView installations. Import only known
// questions and typed values. Never write a backup's raw object to localStorage.
const QuizBackup = (() => {
  const kind = "xidian-exam-quiz/1";

  function create(courses, read) {
    return JSON.stringify({
      kind, created: new Date().toISOString(),
      courses: Object.fromEntries(courses.map(c => [c.id, read(c.id)]))
    });
  }

  function parse(text, courses, read) {
    const source = JSON.parse(text);
    if (source?.kind !== kind || !source.courses) throw new Error("format");
    const output = new Map();
    let answers = 0, mistakes = 0, papers = 0;
    const validIndex = (i, max) => Number.isInteger(i) && i >= 0 && i < max;
    const normMulti = (v, max) => Array.isArray(v) && v.length > 0 && v.every(i => validIndex(i, max))
      ? [...new Set(v)].sort((a, b) => a - b) : null;
    const cleanAnswer = (v, q) => {
      if (q.type === "multi") return normMulti(v, q.options.length);
      if (q.options) return validIndex(v, q.options.length) ? v : null;
      return typeof v === "string" ? v : null;
    };
    const isMatch = (q, v) => {
      if (q.type === "multi") {
        const picked = normMulti(v, q.options.length);
        const target = normMulti(q.answer, q.options.length);
        return !!picked && !!target && picked.length === target.length && picked.every((x, i) => x === target[i]);
      }
      return v === q.answer;
    };

    for (const course of courses) {
      const incoming = source.courses[course.id];
      if (!incoming) continue;
      const local = read(course.id);
      const next = JSON.parse(JSON.stringify(local));
      const all = [...course.questions, ...(course.quizQuestions || [])];
      const byId = new Map(all.map(q => [q.id, q]));
      const wrong = new Set(next.mistakes);
      if (Array.isArray(incoming.mistakes)) {
        for (const id of incoming.mistakes) {
          if (!byId.has(id) || wrong.has(id)) continue;
          wrong.add(id);
          mistakes++;
        }
      }
      next.mistakes = [...wrong];
      for (const q of all) {
        for (const field of ["answers", "retry"]) {
          const old = incoming[field]?.[q.id];
          if (!old || next[field][q.id] || (field === "retry" && !wrong.has(q.id))) continue;
          const raw = q.options ? old.choice : old.text;
          const value = cleanAnswer(raw, q);
          if (value === null && !(old.submitted === true && !q.options && raw == null)) continue;
          const item = { submitted: old.submitted === true };
          if (q.options) item.choice = value;
          else item.text = value || "";
          if (!q.options && typeof old.selfOk === "boolean") item.selfOk = old.selfOk;
          next[field][q.id] = item;
          answers++;
        }
      }
      if (!next.retryPosition && wrong.has(incoming.retryPosition)) next.retryPosition = incoming.retryPosition;
      if (course.reciteItems?.length && incoming.recited && typeof incoming.recited === "object") {
        next.recited = next.recited || {};
        const reciteIds = new Set(course.reciteItems.map(item => item.id));
        for (const [rid, done] of Object.entries(incoming.recited)) {
          if (done === true && reciteIds.has(rid) && !next.recited[rid]) {
            next.recited[rid] = true;
            answers++;
          }
        }
      }
      for (const paper of [...course.examPapers, ...(course.quizPapers || [])]) {
        const id = paper.id;
        if (next.sessions[id] || next.examHistory[id]) continue;
        const old = incoming.sessions?.[id];
        const hist = incoming.examHistory?.[id];
        const total = paper.questionIds.length;
        const questions = paper.questionIds.map(qid => byId.get(qid));
        const objTotal = questions.filter(q => q.options).length;
        const subTotal = total - objTotal;
        if (old && validIndex(old.index, total) && Number.isFinite(old.remaining)) {
          const session = { index: old.index, remaining: Math.max(0, Math.min(paper.minutes * 60000, old.remaining)),
            answers: {}, grades: {}, submitted: old.submitted === true };
          if (Number.isFinite(old.at)) session.at = old.at;
          for (const q of questions) {
            const v = cleanAnswer(old.answers?.[q.id], q);
            if (v !== null) session.answers[q.id] = v;
            if (!q.options && typeof old.grades?.[q.id] === "boolean") session.grades[q.id] = old.grades[q.id];
          }
          next.sessions[id] = session;
          if (session.submitted) {
            const objCorrect = questions.filter(q => q.options && isMatch(q, session.answers[q.id])).length;
            next.examHistory[id] = { objCorrect, objTotal, subTotal };
          }
          papers++;
        } else if (hist && validIndex(hist.objCorrect, objTotal + 1) && hist.objTotal === objTotal) {
          next.examHistory[id] = { objCorrect: hist.objCorrect, objTotal, subTotal };
          papers++;
        }
      }
      for (const [key, qid] of Object.entries(incoming.positions || {})) {
        const q = byId.get(qid);
        const parts = key.split("/");
        if (next.positions[key] || !q || parts.length !== 3) continue;
        if (![q.topic, q.type, q.diff].every((v, i) => parts[i] === "all" || parts[i] === v)) continue;
        next.positions[key] = qid;
        const last = incoming.last;
        if (!local.last && last && [last.topic, last.type, last.diff].every((v, i) => v === parts[i])) {
          const group = course.questions.filter(item => [item.topic, item.type, item.diff].every((v, i) => parts[i] === "all" || parts[i] === v));
          const index = group.findIndex(item => item.id === qid);
          if (index >= 0) next.last = { topic: last.topic, type: last.type, diff: last.diff, index, at: Number.isFinite(last.at) ? last.at : 0 };
        }
      }
      if (JSON.stringify(local) !== JSON.stringify(next)) output.set(course.id, next);
    }
    return { output, answers, mistakes, papers };
  }

  return { create, parse };
})();

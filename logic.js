// All the maths lives here, with no page code, so it can be tested on its own.
(function (root) {
  const DEFAULT_RULES = {
    termMax: 50,    // points you can collect before the exam
    examMax: 50,    // points the exam is worth
    passTotal: 51,  // total needed to pass
    examMin: 17,    // lowest exam score that counts
    absenceLimit: 25 // % of class hours you may miss
  };

  const GRADES = [["A", 91], ["B", 81], ["C", 71], ["D", 61], ["E", 51]];

  // Lowest whole exam score that brings the total up to `target`.
  function examNeeded(term, target, rules) {
    return Math.max(rules.examMin, Math.ceil(target - term));
  }

  function absences(course, rules) {
    if (!course.hours) return { known: false, blocked: false, left: null };
    const allowed = Math.floor((course.hours * rules.absenceLimit) / 100);
    const left = allowed - course.missed;
    return { known: true, blocked: left < 0, left: left };
  }

  function analyse(course, rules) {
    const need = examNeeded(course.term, rules.passTotal, rules);
    const abs = absences(course, rules);
    let status;
    if (abs.blocked) status = "blocked";
    else if (need > rules.examMax) status = "impossible";
    else if (need / rules.examMax >= 0.6) status = "hard";
    else status = "ok";
    return { need: need, status: status, absences: abs, effort: need / rules.examMax };
  }

  function result(course, examScore, rules) {
    const total = course.term + examScore;
    return {
      total: total,
      passed: examScore >= rules.examMin && total >= rules.passTotal
    };
  }

  // The letter scale only makes sense for the standard 100-point / 51-pass setup.
  function gradeTargets(course, rules) {
    if (rules.termMax + rules.examMax !== 100 || rules.passTotal !== 51) return [];
    return GRADES
      .map(([grade, min]) => ({ grade: grade, need: examNeeded(course.term, min, rules) }))
      .filter((g) => g.need <= rules.examMax);
  }

  // Splits study hours in half-hour blocks. A course's weight is its effort
  // squared, so the hardest exams get clearly more time than the easy ones.
  function splitHours(courses, hours, rules) {
    const open = courses
      .map((c) => ({ id: c.id, a: analyse(c, rules) }))
      .filter((x) => x.a.status === "ok" || x.a.status === "hard");
    const blocks = Math.round(hours * 2);
    const sum = open.reduce((s, x) => s + x.a.effort ** 2, 0);
    if (!open.length || blocks <= 0 || sum === 0) return [];
    const parts = open.map((x) => {
      const exact = (blocks * x.a.effort ** 2) / sum;
      return { id: x.id, blocks: Math.floor(exact), rest: exact - Math.floor(exact) };
    });
    let spare = blocks - parts.reduce((s, p) => s + p.blocks, 0);
    [...parts].sort((a, b) => b.rest - a.rest).forEach((p) => {
      if (spare > 0) { p.blocks++; spare--; }
    });
    return parts
      .map((p) => ({ id: p.id, hours: p.blocks / 2 }))
      .sort((a, b) => b.hours - a.hours);
  }

  // Dates are plain "2027-01-15" strings, so time zones and clock changes can't shift them.
  function dayNumber(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return Date.UTC(y, m - 1, d) / 86400000;
  }
  function addDays(iso, n) {
    return new Date((dayNumber(iso) + n) * 86400000).toISOString().slice(0, 10);
  }
  // Whole days from today to the exam. Null when there is no date, negative when it is over.
  function daysLeft(course, today) {
    return course.exam ? dayNumber(course.exam) - dayNumber(today) : null;
  }

  // Plans every day from today to the last exam, in one-hour blocks.
  // Each day a course earns credit: effort squared, divided by the days left.
  // So a hard exam and a near exam both pull hours towards them, and every
  // block goes to the course with the most unused credit.
  // On the day before an exam, the first block goes to that exam.
  function dailyPlan(courses, hoursPerDay, rules, today) {
    const open = courses
      .map((c) => ({ id: c.id, left: daysLeft(c, today), a: analyse(c, rules), credit: 0 }))
      .filter((x) => x.left !== null && x.left >= 0 && (x.a.status === "ok" || x.a.status === "hard"));
    if (!open.length) return [];
    const perDay = Math.max(0, Math.round(hoursPerDay * 2)); // half hours
    const last = Math.max(...open.map((x) => x.left));
    const days = [];
    for (let d = 0; d <= last; d++) {
      const active = open.filter((x) => x.left > d);
      const spent = new Map();
      if (active.length) {
        const weight = (x) => x.a.effort ** 2 / (x.left - d);
        const sum = active.reduce((s, x) => s + weight(x), 0);
        active.forEach((x) => { x.credit += sum ? (perDay * weight(x)) / sum : perDay / active.length; });
        const tomorrow = active.filter((x) => x.left === d + 1);
        for (let free = perDay; free > 0;) {
          const block = Math.min(2, free);
          const next = tomorrow.shift() || active.reduce((best, x) => (x.credit > best.credit ? x : best));
          next.credit -= block;
          spent.set(next.id, (spent.get(next.id) || 0) + block);
          free -= block;
        }
      }
      days.push({
        date: addDays(today, d),
        study: [...spent].map(([id, n]) => ({ id, hours: n / 2 })).sort((a, b) => b.hours - a.hours),
        exams: open.filter((x) => x.left === d).map((x) => x.id)
      });
    }
    return days;
  }

  const api = { DEFAULT_RULES, examNeeded, absences, analyse, result, gradeTargets, splitHours, addDays, daysLeft, dailyPlan };
  if (typeof module !== "undefined") module.exports = api;
  else root.Passline = api;
})(typeof window !== "undefined" ? window : globalThis);

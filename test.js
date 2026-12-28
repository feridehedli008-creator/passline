// Run with: node test.js
const assert = require("assert");
const P = require("./logic.js");
const R = P.DEFAULT_RULES;
const course = (term, hours = 60, missed = 0, id = "x") => ({ id, term, hours, missed });

// The exam minimum applies even when the term score is high.
assert.strictEqual(P.analyse(course(45), R).need, 17);
assert.strictEqual(P.analyse(course(34), R).need, 17);
assert.strictEqual(P.analyse(course(33), R).need, 18);
// Half points round up, because 50.5 is not a pass.
assert.strictEqual(P.analyse(course(20.5), R).need, 31);
// Hard, and out of reach.
assert.strictEqual(P.analyse(course(21), R).status, "hard");
assert.strictEqual(P.analyse(course(1), R).status, "hard");
assert.strictEqual(P.analyse(course(0), R).status, "impossible");
// 25% of 60 hours is 15: missing 15 is allowed, 16 is not.
assert.strictEqual(P.analyse(course(40, 60, 15), R).status, "ok");
assert.strictEqual(P.analyse(course(40, 60, 16), R).status, "blocked");
// Passing needs both the total and the exam minimum.
assert.strictEqual(P.result(course(40), 16, R).passed, false);
assert.strictEqual(P.result(course(40), 17, R).passed, true);
assert.strictEqual(P.result(course(30), 20, R).passed, false);
// Grades that cannot be reached are left out.
assert.deepStrictEqual(P.gradeTargets(course(35), R).map((g) => g.grade), ["B", "C", "D", "E"]);
// Study hours always add up and the harder course gets more.
const split = P.splitHours([course(15, 60, 0, "hard"), course(40, 60, 0, "easy"), course(0, 60, 0, "out")], 20, R);
assert.strictEqual(split.reduce((s, x) => s + x.hours, 0), 20);
assert.strictEqual(split[0].id, "hard");
assert.strictEqual(split.length, 2);

// Dates: month and year ends, and no date at all.
const T = "2026-12-30";
const dated = (id, term, exam) => ({ ...course(term, 60, 0, id), exam });
assert.strictEqual(P.addDays(T, 3), "2027-01-02");
assert.strictEqual(P.daysLeft({ exam: "2027-01-02" }, T), 3);
assert.strictEqual(P.daysLeft({ exam: T }, T), 0);
assert.strictEqual(P.daysLeft({ exam: "2026-12-29" }, T), -1);
assert.strictEqual(P.daysLeft({}, T), null);

// The daily plan runs from today to the last exam and never studies for a finished one.
const list = [dated("near", 30, "2027-01-02"), dated("far", 18, "2027-01-10"), dated("over", 20, "2026-12-01"), dated("out", 0, "2027-01-20"), course(20, 60, 0, "nodate")];
const plan = P.dailyPlan(list, 2.5, R, T);
assert.strictEqual(plan.length, 12);
assert.strictEqual(plan[0].date, T);
assert.deepStrictEqual(plan[3].exams, ["near"]);
assert.deepStrictEqual(plan[11], { date: "2027-01-10", study: [], exams: ["far"] });
plan.slice(0, -1).forEach((d) => assert.strictEqual(d.study.reduce((s, x) => s + x.hours, 0), 2.5));
plan.slice(3).forEach((d) => assert.ok(!d.study.some((x) => x.id === "near")));
plan.forEach((d) => d.study.forEach((x) => assert.ok(["near", "far"].includes(x.id))));
// The day before an exam always includes that exam.
assert.ok(plan[2].study.some((x) => x.id === "near"));
// With the same date, the harder course gets more. With the same score, the nearer exam gets more today.
const total = (p, id) => p.flatMap((d) => d.study).filter((x) => x.id === id).reduce((s, x) => s + x.hours, 0);
const same = P.dailyPlan([dated("hard", 15, "2027-01-09"), dated("easy", 34, "2027-01-09")], 3, R, T);
assert.ok(total(same, "hard") > total(same, "easy") && total(same, "easy") > 0);
const today = P.dailyPlan([dated("b", 25, "2027-01-20"), dated("a", 25, "2027-01-02")], 4, R, T)[0];
assert.strictEqual(today.study[0].id, "a");
// Nothing to plan, an exam today, and no free hours.
assert.deepStrictEqual(P.dailyPlan([course(20)], 3, R, T), []);
assert.deepStrictEqual(P.dailyPlan([dated("x", 30, T)], 3, R, T), [{ date: T, study: [], exams: ["x"] }]);
assert.deepStrictEqual(P.dailyPlan([dated("x", 30, "2026-12-31")], 0, R, T)[0].study, []);
console.log("All tests passed");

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
console.log("All tests passed");

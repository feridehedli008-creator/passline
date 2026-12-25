const P = window.Passline;

const TEXT = {
  en: {
    other: "Azərbaycanca",
    title: "Passline: what do I need on the exam?",
    sampleNote: "These are sample courses, so you can see how it works.",
    clearSample: "Clear them and add mine",
    courses: "Your courses",
    legendTerm: "Points you have",
    legendNeed: "Points you still need from the exam",
    legendLine: (n) => `Pass line, ${n} points`,
    name: "Course name",
    term: (n) => `Term points so far (out of ${n})`,
    hours: "Class hours in the term",
    missed: "Hours you missed",
    hoursHint: "Hours are optional. Fill them in to check your absences.",
    addTitle: "Add a course", editTitle: "Edit course",
    add: "Add course", save: "Save changes", cancel: "Cancel", edit: "Edit", del: "Delete",
    planTitle: "Split your study time",
    planHours: "Hours you can study before exams",
    planHint: "Courses where you need a bigger exam score get more hours. It's a starting point, so adjust it to how well you know the material.",
    planEmpty: "Add a course you can still pass to see a split.",
    h: "h",
    rulesTitle: "Change the grading rules",
    rulesHint: "The defaults follow the 100-point system common at Azerbaijani universities. The absence limit is an assumption. Check your own university's numbers and change them here.",
    rTerm: "Term points, maximum", rExam: "Exam points, maximum", rPass: "Total needed to pass",
    rMin: "Lowest exam score that counts", rAbs: "Absence limit (%)",
    saveRules: "Save rules", resetRules: "Back to defaults",
    rulesBad: "The pass total and exam minimum must be reachable with the maximum points you entered.",
    privacy: "Your courses are saved only in this browser. Nothing is sent anywhere.",
    empty: "No courses yet. Add your first one below.",
    hEmpty: "What do you need on the exam?",
    aEmpty: "Add a course with your term points and Passline works out the rest.",
    hAll: (n) => n === 1 ? "You can still pass this course" : `You can still pass all ${n} courses`,
    hSome: (k, n) => `You can still pass ${k} of ${n} courses`,
    hNone: "None of these can be passed by the exam alone",
    aFirst: (c, n, m) => `Start with ${c}. You need ${n} out of ${m} on that exam, more than in any other course.`,
    aOne: (n, m) => `You need ${n} out of ${m} on the exam.`,
    aNone: "Ask your teacher or dean's office what options you have, and check the numbers you entered.",
    need: (n, m) => `You need ${n} out of ${m} on the exam`,
    needMin: "Your term points are strong. This is just the exam minimum.",
    impossible: (n, m) => `You would need ${n}, but the exam only gives ${m}`,
    blocked: (n) => `${n} h over the absence limit, so you may not be allowed to sit the exam`,
    left: (n) => n === 0 ? "You can't miss any more class hours." : `You can miss ${n} more class hours.`,
    grades: "For a higher grade: ",
    whatif: "If I score", total: (t) => `Total ${t}`, pass: "pass", fail: "fail",
    errTerm: (n) => `Term points must be between 0 and ${n}.`,
    errMissed: "Missed hours can't be more than the class hours.",
    errHours: "Enter the class hours too, so absences can be checked."
  },
  az: {
    other: "English",
    title: "Passline: imtahandan neçə bal lazımdır?",
    sampleNote: "Bunlar nümunə fənlərdir, saytın necə işlədiyini göstərir.",
    clearSample: "Sil, öz fənlərimi yazım",
    courses: "Fənlərin",
    legendTerm: "Yığdığın bal",
    legendNeed: "İmtahandan lazım olan bal",
    legendLine: (n) => `Keçid xətti, ${n} bal`,
    name: "Fənnin adı",
    term: (n) => `Semestr balın (maksimum ${n})`,
    hours: "Semestrdəki dərs saatı",
    missed: "Buraxdığın saat",
    hoursHint: "Saatları yazmaq vacib deyil. Yazsan, qayıblarını da yoxlayarıq.",
    addTitle: "Fənn əlavə et", editTitle: "Fənni dəyiş",
    add: "Fənni əlavə et", save: "Dəyişikliyi saxla", cancel: "Ləğv et", edit: "Dəyiş", del: "Sil",
    planTitle: "Oxumaq vaxtını böl",
    planHours: "İmtahanlara qədər neçə saat oxuya bilərsən?",
    planHint: "İmtahandan daha çox bal lazım olan fənnə daha çox saat düşür. Bu, sadəcə başlanğıcdır, mövzunu nə qədər bildiyinə görə özün dəyiş.",
    planEmpty: "Bölgünü görmək üçün hələ keçə biləcəyin bir fənn əlavə et.",
    h: "saat",
    rulesTitle: "Qiymətləndirmə qaydalarını dəyiş",
    rulesHint: "Standart rəqəmlər Azərbaycan universitetlərində geniş yayılmış 100 ballıq sistemə əsaslanır. Qayıb limiti təxminidir. Öz universitetinin rəqəmlərini yoxla və burada dəyiş.",
    rTerm: "Semestr üzrə maksimum bal", rExam: "İmtahan üzrə maksimum bal", rPass: "Keçid üçün ümumi bal",
    rMin: "İmtahandan minimum bal", rAbs: "Qayıb limiti (%)",
    saveRules: "Qaydaları saxla", resetRules: "Standart rəqəmlərə qayıt",
    rulesBad: "Keçid balı və imtahan minimumu yazdığın maksimum ballarla yığıla bilməlidir.",
    privacy: "Fənlərin yalnız bu brauzerdə saxlanılır. Heç yerə göndərilmir.",
    empty: "Hələ fənn yoxdur. Birincisini aşağıda əlavə et.",
    hEmpty: "İmtahandan neçə bal lazımdır?",
    aEmpty: "Fənni və semestr balını yaz, qalanını Passline hesablasın.",
    hAll: (n) => n === 1 ? "Bu fəndən hələ keçə bilərsən" : `${n} fənnin hamısından hələ keçə bilərsən`,
    hSome: (k, n) => `Hələ keçə biləcəyin fənlər: ${k} / ${n}`,
    hNone: "Bu fənlərdən təkcə imtahanla keçmək olmur",
    aFirst: (c, n, m) => `Bu fəndən başla: ${c}. İmtahandan ${m} baldan ${n} lazımdır, başqa heç bir fəndə bu qədər lazım deyil.`,
    aOne: (n, m) => `İmtahandan ${m} baldan ${n} lazımdır.`,
    aNone: "Yazdığın rəqəmləri yoxla və müəllimdən və ya dekanlıqdan hansı variantların olduğunu soruş.",
    need: (n, m) => `İmtahandan ${m} baldan ${n} lazımdır`,
    needMin: "Semestr balın yaxşıdır. Bu, sadəcə imtahan minimumudur.",
    impossible: (n, m) => `${n} bal lazımdır, imtahan isə cəmi ${m} bal verir`,
    blocked: (n) => `Qayıb limitini ${n} saat keçmisən, imtahana buraxılmaya bilərsən`,
    left: (n) => n === 0 ? "Daha dərs buraxa bilməzsən." : `Hələ ${n} saat dərs buraxa bilərsən.`,
    grades: "Daha yüksək qiymət üçün: ",
    whatif: "İmtahandan alsam", total: (t) => `Cəmi ${t}`, pass: "keçirsən", fail: "kəsilirsən",
    errTerm: (n) => `Semestr balı 0 ilə ${n} arasında olmalıdır.`,
    errMissed: "Buraxılan saat dərs saatından çox ola bilməz.",
    errHours: "Qayıbları yoxlamaq üçün dərs saatını da yaz."
  }
};

const SAMPLE = [
  { id: "s1", name: "Linear Algebra", term: 18, hours: 60, missed: 12 },
  { id: "s2", name: "Object-Oriented Programming", term: 41, hours: 75, missed: 4 },
  { id: "s3", name: "Statistics", term: 29, hours: 60, missed: 15 },
  { id: "s4", name: "Physics", term: 33, hours: 45, missed: 14 }
];

const KEY = "passline-v1";
const $ = (id) => document.getElementById(id);
let state = load();
let editing = null;
const guesses = {}; // what-if exam scores, kept only while the page is open

function load() {
  const fresh = { lang: "en", sample: true, courses: SAMPLE, rules: { ...P.DEFAULT_RULES }, planHours: 20 };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.courses) ? { ...fresh, ...saved } : fresh;
  } catch { return fresh; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep working */ }
}

// Text always goes in through textContent, so a course name can never run as code.
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function button(text, label, fn) {
  const b = el("button", "plain", text);
  b.type = "button";
  b.setAttribute("aria-label", `${text}: ${label}`);
  b.onclick = fn;
  return b;
}

function courseRow(c, t) {
  const r = state.rules;
  const a = P.analyse(c, r);
  const max = r.termMax + r.examMax;
  const pct = (n) => `${(n / max) * 100}%`;

  const row = el("article", "course");
  const head = el("header");
  head.append(el("h3", "", c.name));
  const actions = el("div", "actions");
  actions.append(button(t.edit, c.name, () => startEdit(c)), button(t.del, c.name, () => {
    state.courses = state.courses.filter((x) => x.id !== c.id);
    if (editing === c.id) stopEdit();
    save(); render();
  }));
  head.append(actions);

  const track = el("div", "track");
  track.setAttribute("aria-hidden", "true");
  const have = el("div", "term"); have.style.width = pct(c.term);
  const need = el("div", "need"); need.style.width = pct(Math.min(a.need, max - c.term));
  const line = el("div", "passline"); line.style.left = pct(r.passTotal);
  const you = el("div", "you");
  track.append(have, need, line, you);

  const detail = el("div", "detail");
  if (a.status === "blocked") detail.append(el("p", "big bad", t.blocked(-a.absences.left)));
  if (a.status === "impossible") detail.append(el("p", "big bad", t.impossible(a.need, r.examMax)));
  else detail.append(el("p", a.status === "blocked" ? "" : "big", t.need(a.need, r.examMax)));
  if (a.status === "ok" && a.need === r.examMin) detail.append(el("p", "", t.needMin));
  if (a.absences.known && !a.absences.blocked) detail.append(el("p", "", t.left(a.absences.left)));
  const grades = P.gradeTargets(c, r).filter((g) => g.grade !== "E" && g.need > a.need);
  if (grades.length) detail.append(el("p", "", t.grades + grades.reverse().map((g) => `${g.grade} ${g.need}`).join(", ")));

  const box = el("label", "whatif");
  const cap = el("span");
  const range = el("input");
  range.type = "range"; range.min = 0; range.max = r.examMax; range.step = 1;
  range.value = Math.min(guesses[c.id] ?? a.need, r.examMax);
  const out = el("output");
  const update = () => {
    const score = Number(range.value);
    const res = P.result(c, score, r);
    cap.textContent = `${t.whatif} ${score}`;
    out.textContent = `${t.total(res.total)}, ${res.passed ? t.pass : t.fail}`;
    out.className = res.passed ? "" : "bad";
    you.style.left = pct(res.total);
  };
  range.oninput = () => { guesses[c.id] = Number(range.value); update(); };
  update();
  box.append(cap, range, out);
  detail.append(box);

  row.append(head, track, detail);
  return row;
}

function renderPlan(t) {
  const list = $("plan");
  list.replaceChildren();
  const parts = P.splitHours(state.courses, state.planHours, state.rules);
  if (!parts.length) { list.append(el("li", "", t.planEmpty)); return; }
  parts.forEach((p) => {
    const li = el("li");
    li.append(el("span", "", state.courses.find((c) => c.id === p.id).name), el("b", "", `${p.hours} ${t.h}`));
    list.append(li);
  });
}

function renderVerdict(t) {
  const r = state.rules;
  const all = state.courses.map((c) => ({ c, a: P.analyse(c, r) }));
  const open = all.filter((x) => x.a.status === "ok" || x.a.status === "hard").sort((x, y) => y.a.need - x.a.need);
  let h, p;
  if (!all.length) { h = t.hEmpty; p = t.aEmpty; }
  else if (!open.length) { h = t.hNone; p = t.aNone; }
  else {
    h = open.length === all.length ? t.hAll(all.length) : t.hSome(open.length, all.length);
    const tie = open.length > 1 && open[0].a.need === open[1].a.need;
    p = open.length === 1 || tie ? `${open[0].c.name}: ${t.aOne(open[0].a.need, r.examMax)}` : t.aFirst(open[0].c.name, open[0].a.need, r.examMax);
  }
  $("headline").textContent = h;
  $("advice").textContent = p;
}

function render() {
  const t = TEXT[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.title;
  document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = t[n.dataset.t]; });
  $("lang").textContent = t.other;
  $("legendLine").textContent = t.legendLine(state.rules.passTotal);
  $("termLabel").textContent = t.term(state.rules.termMax);
  $("formTitle").textContent = editing ? t.editTitle : t.addTitle;
  $("saveCourse").textContent = editing ? t.save : t.add;
  $("cancelEdit").hidden = !editing;
  $("sampleNote").hidden = !state.sample;
  $("planHours").value = state.planHours;
  Object.keys(P.DEFAULT_RULES).forEach((k) => { $("rulesForm").elements[k].value = state.rules[k]; });

  const board = $("board");
  board.replaceChildren();
  if (!state.courses.length) board.append(el("p", "empty", t.empty));
  // Most urgent first: blocked and out of reach, then the biggest exam score needed.
  const rank = { blocked: 0, impossible: 0, hard: 1, ok: 1 };
  [...state.courses]
    .map((c) => ({ c, a: P.analyse(c, state.rules) }))
    .sort((x, y) => rank[x.a.status] - rank[y.a.status] || y.a.need - x.a.need)
    .forEach((x) => board.append(courseRow(x.c, t)));
  renderVerdict(t);
  renderPlan(t);
}

const form = $("courseForm");
function startEdit(c) {
  editing = c.id;
  form.elements.name.value = c.name;
  form.elements.term.value = c.term;
  form.elements.hours.value = c.hours || "";
  form.elements.missed.value = c.hours ? c.missed : "";
  $("formError").textContent = "";
  render();
  form.elements.name.focus();
}
function stopEdit() {
  editing = null;
  form.reset();
  $("formError").textContent = "";
}

form.onsubmit = (e) => {
  e.preventDefault();
  const t = TEXT[state.lang];
  const f = form.elements;
  const c = {
    id: editing || String(Date.now()),
    name: f.name.value.trim(),
    term: Number(f.term.value),
    hours: Number(f.hours.value) || 0,
    missed: Number(f.missed.value) || 0
  };
  let error = "";
  if (c.term < 0 || c.term > state.rules.termMax) error = t.errTerm(state.rules.termMax);
  else if (c.missed && !c.hours) error = t.errHours;
  else if (c.missed > c.hours) error = t.errMissed;
  $("formError").textContent = error;
  if (error || !c.name) return;

  if (editing) state.courses = state.courses.map((x) => (x.id === editing ? c : x));
  else if (state.sample) state.courses = [c]; // the first real course replaces the samples
  else state.courses = [...state.courses, c];
  state.sample = false;
  delete guesses[c.id];
  stopEdit(); save(); render();
};
$("cancelEdit").onclick = () => { stopEdit(); render(); };
$("clearSample").onclick = () => { state.courses = []; state.sample = false; stopEdit(); save(); render(); form.elements.name.focus(); };
$("lang").onclick = () => { state.lang = state.lang === "en" ? "az" : "en"; $("formError").textContent = ""; $("rulesError").textContent = ""; save(); render(); };
$("planHours").oninput = (e) => {
  state.planHours = Math.min(500, Math.max(0, Number(e.target.value) || 0));
  save(); renderPlan(TEXT[state.lang]);
};

$("rulesForm").onsubmit = (e) => {
  e.preventDefault();
  const r = {};
  Object.keys(P.DEFAULT_RULES).forEach((k) => { r[k] = Number(e.target.elements[k].value); });
  const highest = Math.max(0, ...state.courses.map((c) => c.term));
  const t = TEXT[state.lang];
  let error = "";
  if (r.passTotal > r.termMax + r.examMax || r.examMin > r.examMax) error = t.rulesBad;
  else if (highest > r.termMax) error = t.errTerm(r.termMax);
  $("rulesError").textContent = error;
  if (error) return;
  state.rules = r; save(); render();
};
$("resetRules").onclick = () => { state.rules = { ...P.DEFAULT_RULES }; $("rulesError").textContent = ""; save(); render(); };

render();

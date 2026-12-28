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
    exam: "Exam date",
    examHint: "The date is optional too. With dates you get a plan for each day.",
    examIn: (n, d) => n === 0 ? "The exam is today." : n === 1 ? `The exam is tomorrow, ${d}.` : `The exam is in ${n} days, ${d}.`,
    examOver: (d) => `The exam date, ${d}, has passed.`,
    dayTitle: "Your plan for each day",
    dayHours: "Hours you can study a day",
    dayHint: "Hard exams and near exams get more hours. The day before an exam always starts with that course. It's a starting point, so adjust it.",
    undated: (names) => `Not in the plan, because there is no exam date: ${names}.`,
    today: "Today",
    examOn: (names) => `Exam: ${names}`,
    free: "No study hours",
    allDays: (n) => `Show all ${n} days`, fewDays: "Show one week",
    aToday: (items) => `Study today: ${items}.`,
    aHard: (c, n, m) => `The hardest exam is ${c}, where you need ${n} out of ${m}.`,
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    hOver: "All your exam dates have passed",
    aOver: "Add your next courses, or change the dates.",
    planTitle: "Split your study time",
    planHours: "Hours you can study before exams",
    planHint: "Courses where you need a bigger exam score get more hours. Add exam dates to get a plan for each day.",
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
    passBlocked: "a pass only if you're allowed to sit the exam",
    errTerm: (n) => `Term points must be between 0 and ${n}.`,
    errMissed: "Missed hours can't be more than the class hours.",
    errHours: "Enter the class hours too, so absences can be checked.",
    errExam: "The exam date must be within the next year."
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
    exam: "İmtahan tarixi",
    examHint: "Tarixi də yazmaq vacib deyil. Yazsan, hər gün üçün plan alacaqsan.",
    examIn: (n, d) => n === 0 ? "İmtahan bu gündür." : n === 1 ? `İmtahan sabahdır, ${d}.` : `İmtahana ${n} gün qalıb, ${d}.`,
    examOver: (d) => `İmtahan tarixi keçib: ${d}.`,
    dayTitle: "Hər gün üçün planın",
    dayHours: "Gündə neçə saat oxuya bilərsən?",
    dayHint: "Çətin və yaxın imtahanlara daha çox saat düşür. İmtahandan əvvəlki gün həmişə həmin fənlə başlayır. Bu, sadəcə başlanğıcdır, özünə görə dəyiş.",
    undated: (names) => `İmtahan tarixi olmadığı üçün planda yoxdur: ${names}.`,
    today: "Bu gün",
    examOn: (names) => `İmtahan: ${names}`,
    free: "Oxumaq saatı yoxdur",
    allDays: (n) => `Bütün günləri göstər (${n})`, fewDays: "Bir həftəni göstər",
    aToday: (items) => `Bu gün oxu: ${items}.`,
    aHard: (c, n, m) => `Ən çətin imtahan: ${c}, ${m} baldan ${n} lazımdır.`,
    months: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"],
    weekdays: ["B.", "B.e.", "Ç.a.", "Ç.", "C.a.", "C.", "Ş."],
    hOver: "Bütün imtahan tarixlərin keçib",
    aOver: "Növbəti fənlərini əlavə et və ya tarixləri dəyiş.",
    planTitle: "Oxumaq vaxtını böl",
    planHours: "İmtahanlara qədər neçə saat oxuya bilərsən?",
    planHint: "İmtahandan daha çox bal lazım olan fənnə daha çox saat düşür. Hər gün üçün plan almaq istəsən, imtahan tarixlərini yaz.",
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
    passBlocked: "yalnız imtahana buraxılsan, keçirsən",
    errTerm: (n) => `Semestr balı 0 ilə ${n} arasında olmalıdır.`,
    errMissed: "Buraxılan saat dərs saatından çox ola bilməz.",
    errHours: "Qayıbları yoxlamaq üçün dərs saatını da yaz.",
    errExam: "İmtahan tarixi bir ildən uzaq ola bilməz."
  }
};

const SAMPLE = [
  { id: "s1", name: "Linear Algebra", term: 18, hours: 60, missed: 12, inDays: 11 },
  { id: "s2", name: "Object-Oriented Programming", term: 41, hours: 75, missed: 4, inDays: 5 },
  { id: "s3", name: "Statistics", term: 29, hours: 60, missed: 15, inDays: 15 },
  { id: "s4", name: "Physics", term: 33, hours: 45, missed: 14, inDays: 8 }
];

const KEY = "passline-v1";
const $ = (id) => document.getElementById(id);
let state = load();
let editing = null;
let showAllDays = false;
const guesses = {}; // what-if exam scores, kept only while the page is open

// Today in the student's own time zone.
function todayISO() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}
// Written out here because many browsers have no Azerbaijani date names.
function showDate(iso, weekday) {
  const t = TEXT[state.lang];
  const d = new Date(`${iso}T00:00:00Z`);
  const day = `${d.getUTCDate()} ${t.months[d.getUTCMonth()]}`;
  return weekday ? `${t.weekdays[d.getUTCDay()]}, ${day}` : day;
}
// Sample exam dates move with today, so the example never goes stale.
function dateSamples(courses) {
  return courses.map((c) => {
    const s = SAMPLE.find((x) => x.id === c.id);
    return s ? { ...c, exam: P.addDays(todayISO(), s.inDays) } : c;
  });
}
const isOver = (c) => P.daysLeft(c, todayISO()) < 0; // no date gives null, which is not below 0

function load() {
  const fresh = { lang: "en", sample: true, courses: dateSamples(SAMPLE), rules: { ...P.DEFAULT_RULES }, planHours: 20, dayHours: 3 };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved || !Array.isArray(saved.courses)) return fresh;
    const all = { ...fresh, ...saved };
    return all.sample ? { ...all, courses: dateSamples(all.courses) } : all;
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
  const left = P.daysLeft(c, todayISO());
  if (left !== null) detail.append(el("p", "", left < 0 ? t.examOver(showDate(c.exam)) : t.examIn(left, showDate(c.exam))));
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
    const blocked = a.status === "blocked";
    out.textContent = `${t.total(res.total)}, ${!res.passed ? t.fail : blocked ? t.passBlocked : t.pass}`;
    out.className = res.passed && !blocked ? "" : "bad";
    you.style.left = pct(res.total);
  };
  range.oninput = () => { guesses[c.id] = Number(range.value); update(); };
  update();
  box.append(cap, range, out);
  detail.append(box);

  row.append(head, track, detail);
  return row;
}

const WEEK = 7;
const nameOf = (id) => state.courses.find((c) => c.id === id).name;
const studyText = (study, t) => study.map((x) => `${nameOf(x.id)} ${x.hours}\u00a0${t.h}`).join(", ");

function renderPlan(t) {
  const list = $("plan");
  const days = P.dailyPlan(state.courses, state.dayHours, state.rules, todayISO());
  const daily = days.length > 0;
  const input = $("planHours");
  list.replaceChildren();
  $("planTitle").textContent = daily ? t.dayTitle : t.planTitle;
  $("planLabel").textContent = daily ? t.dayHours : t.planHours;
  input.min = daily ? 0.5 : 1; input.max = daily ? 16 : 500; input.step = daily ? 0.5 : 1;
  if (document.activeElement !== input) input.value = daily ? state.dayHours : state.planHours;
  $("allDays").hidden = days.length <= WEEK;
  $("allDays").textContent = showAllDays ? t.fewDays : t.allDays(days.length);
  if (daily) {
    days.slice(0, showAllDays ? days.length : WEEK).forEach((d, i) => {
      const li = el("li", i === 0 ? "day today" : "day");
      const time = el("time", "", i === 0 ? t.today : showDate(d.date, true));
      time.dateTime = d.date;
      const box = el("div");
      if (d.exams.length) box.append(el("p", "exam", t.examOn(d.exams.map(nameOf).join(", "))));
      d.study.forEach((x) => {
        const p = el("p", "part");
        p.append(el("span", "", nameOf(x.id)), el("b", "", `${x.hours} ${t.h}`));
        box.append(p);
      });
      if (!d.exams.length && !d.study.length) box.append(el("p", "", t.free));
      li.append(time, box);
      list.append(li);
    });
    const undated = state.courses.filter((c) => !c.exam && ["ok", "hard"].includes(P.analyse(c, state.rules).status));
    $("planHint").textContent = (undated.length ? t.undated(undated.map((c) => c.name).join(", ")) + " " : "") + t.dayHint;
    return;
  }
  $("planHint").textContent = t.planHint;
  const parts = P.splitHours(state.courses.filter((c) => !isOver(c)), state.planHours, state.rules);
  if (!parts.length) { list.append(el("li", "", t.planEmpty)); return; }
  parts.forEach((p) => {
    const li = el("li");
    li.append(el("span", "", nameOf(p.id)), el("b", "", `${p.hours} ${t.h}`));
    list.append(li);
  });
}

function renderVerdict(t) {
  const r = state.rules;
  const all = state.courses.filter((c) => !isOver(c)).map((c) => ({ c, a: P.analyse(c, r) }));
  const open = all.filter((x) => x.a.status === "ok" || x.a.status === "hard").sort((x, y) => y.a.need - x.a.need);
  let h, p;
  if (!state.courses.length) { h = t.hEmpty; p = t.aEmpty; }
  else if (!all.length) { h = t.hOver; p = t.aOver; }
  else if (!open.length) { h = t.hNone; p = t.aNone; }
  else {
    h = open.length === all.length ? t.hAll(all.length) : t.hSome(open.length, all.length);
    const tie = open.length > 1 && open[0].a.need === open[1].a.need;
    p = open.length === 1 || tie ? `${open[0].c.name}: ${t.aOne(open[0].a.need, r.examMax)}` : t.aFirst(open[0].c.name, open[0].a.need, r.examMax);
    const [today] = P.dailyPlan(state.courses, state.dayHours, r, todayISO());
    if (today && today.study.length) p = `${t.aToday(studyText(today.study, t))} ${tie || open.length === 1 ? p : t.aHard(open[0].c.name, open[0].a.need, r.examMax)}`;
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
  Object.keys(P.DEFAULT_RULES).forEach((k) => { $("rulesForm").elements[k].value = state.rules[k]; });

  const board = $("board");
  board.replaceChildren();
  if (!state.courses.length) board.append(el("p", "empty", t.empty));
  // Most urgent first: blocked and out of reach, then the biggest exam score needed. Finished exams go last.
  const rank = { blocked: 0, impossible: 0, hard: 1, ok: 1 };
  [...state.courses]
    .map((c) => ({ c, a: P.analyse(c, state.rules) }))
    .sort((x, y) => isOver(x.c) - isOver(y.c) || rank[x.a.status] - rank[y.a.status] || y.a.need - x.a.need)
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
  form.elements.exam.value = c.exam || "";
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
    missed: Number(f.missed.value) || 0,
    exam: f.exam.value // "" when there is no date
  };
  let error = "";
  if (c.term < 0 || c.term > state.rules.termMax) error = t.errTerm(state.rules.termMax);
  else if (c.missed && !c.hours) error = t.errHours;
  else if (c.missed > c.hours) error = t.errMissed;
  else if (P.daysLeft(c, todayISO()) > 366) error = t.errExam;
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
  const n = Math.max(0, Number(e.target.value) || 0);
  if (P.dailyPlan(state.courses, 1, state.rules, todayISO()).length) state.dayHours = Math.min(16, n);
  else state.planHours = Math.min(500, n);
  save(); renderPlan(TEXT[state.lang]); renderVerdict(TEXT[state.lang]);
};
$("allDays").onclick = () => { showAllDays = !showAllDays; renderPlan(TEXT[state.lang]); };
// If the page stays open past midnight, "today" must move on.
let shownDay = todayISO();
document.addEventListener("visibilitychange", () => { if (!document.hidden && shownDay !== todayISO()) { shownDay = todayISO(); render(); } });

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

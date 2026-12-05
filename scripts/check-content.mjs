// Checks all subject content in src/data/subjects: tests have the right shape for their subject's exam
// format, lessons and curricula are well formed, and every $formula$ renders in KaTeX.
// Run: `npm run check:content` (all subjects) or `npm run check:content -- toan` (one subject).
import { readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import katex from "katex";
import { EXAM_FORMATS, ESSAY_FORMATS } from "../src/data/examFormats.js";
import { parseShort } from "../src/utils/examScore.js";

const ROOT = resolve(import.meta.dirname, "../src/data/subjects");
const only = process.argv[2];
let errors = 0;
const fail = (where, msg) => {
  errors += 1;
  console.error(`${where}: ${msg}`);
};
const load = async (file) => (await import(pathToFileURL(file).href)).default;
const files = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".js")).sort() : []);

function checkMath(where, text) {
  const parts = text.split(/\$([^$]+)\$/);
  if (parts.length % 2 === 0 || parts.some((p, i) => i % 2 === 0 && p.includes("$"))) return fail(where, `unbalanced $ in "${text.slice(0, 50)}"`);
  parts.forEach((p, i) => {
    if (i % 2 === 0) return;
    try {
      // Vietnamese letters inside \text{} only raise a strictness warning; the page renders them fine.
      katex.renderToString(p, { throwOnError: true, strict: (code) => (code === "unicodeTextInMathMode" ? "ignore" : "error") });
    } catch (e) {
      fail(where, `KaTeX: ${e.message}`);
    }
  });
}

// Every string in the data is display text, except drawings (raw SVG) and ids.
function checkStrings(where, value, key) {
  if (key === "figure" || key === "svg" || key === "id" || key === "kind" || key === "type") {
    if ((key === "figure" || key === "svg") && typeof value === "string" && !/^\s*(<svg[\s>][\s\S]*viewBox|<pre class="code-block)/.test(value)) fail(where, "figure must be an <svg> with a viewBox, or a code block");
    return;
  }
  if (typeof value === "string") {
    if (!value.trim()) fail(where, `empty text (${key})`);
    else checkMath(where, value);
    // A backslash lost in a plain "..." string turns \mathrm{...} into the word "mathrm" on the page.
    const maths = value.split("$").filter((_, i) => i % 2).join(" ");
    if (/(^|[^\\a-zA-Z])(mathrm|text|frac|dfrac|sqrt|cdot|times)\{/.test(maths)) fail(where, "a LaTeX command lost its backslash");
  } else if (Array.isArray(value)) value.forEach((v) => checkStrings(where, v, key));
  else if (value && typeof value === "object") Object.entries(value).forEach(([k, v]) => checkStrings(where, v, k));
}

const solved = (where, item) => {
  if (!item.explain && !item.steps?.length) fail(where, "needs explain or steps");
};

function checkQuestion(where, q, kind, format) {
  if (typeof q.q !== "string") fail(where, "missing q");
  if (q.table && [q.table.head, ...q.table.rows].some((row) => row.length !== q.table.head.length)) fail(where, "table rows differ in length");
  if (kind === "choice") {
    if (q.options?.length !== 4 || new Set(q.options).size !== 4) fail(where, "needs 4 different options");
    if (![0, 1, 2, 3].includes(q.answer)) fail(where, "answer must be 0-3");
    solved(where, q);
  } else if (kind === "tf") {
    if (q.statements?.length !== (format?.part2.statements ?? 4)) fail(where, "needs 4 statements");
    q.statements?.forEach((s) => {
      if (typeof s.answer !== "boolean") fail(where, "statement answer must be true/false");
      solved(where, s);
    });
  } else if (kind === "short") {
    if (parseShort(q.answer) === null) fail(where, "answer is not a number");
    if (String(q.answer).length > 4) fail(where, "answer is longer than 4 characters");
    solved(where, q);
  } else fail(where, `unknown kind "${kind}"`);
}

// Essay papers (Ngữ văn): README.md, "Essay tests". Points are multiples of 0.25 and every guide adds up.
const countWords = (text) => text.trim().split(/\s+/).length;
const near = (a, b) => Math.abs(a - b) < 1e-9;
function checkPassage(where, p) {
  if (!Array.isArray(p?.text) || !p.text.length) fail(where, "passage needs text: [paragraphs]");
  if (!p?.source) fail(where, "passage needs a source line (author, work)");
}
function checkEssayItem(where, item, minOutline) {
  if (typeof item.q !== "string") fail(where, "missing q");
  if (!Array.isArray(item.guide) || !item.guide.length) return fail(where, "needs a marking guide");
  item.guide.forEach((g) => {
    if (typeof g.text !== "string" || !(g.points > 0) || !near((g.points * 4) % 1, 0)) fail(where, "each guide item needs text and points in steps of 0.25");
  });
  if (!near(item.guide.reduce((sum, g) => sum + g.points, 0), item.points)) fail(where, `guide points do not add up to ${item.points}`);
  if ((item.outline?.length ?? 0) < minOutline) fail(where, `outline needs at least ${minOutline} steps`);
  if (!item.sample) fail(where, "needs a sample answer");
  if (item.passage) checkPassage(where, item.passage);
}
function checkEssayExam(name, exam) {
  checkPassage(`${name} reading`, exam.reading?.passage);
  const questions = exam.reading?.questions ?? [];
  if (questions.length !== 5) fail(name, `reading has ${questions.length} questions, the format needs 5`);
  if (!near(questions.reduce((sum, q) => sum + q.points, 0), 4)) fail(name, "reading questions must add up to 4 points");
  questions.forEach((q, i) => checkEssayItem(`${name} reading #${i + 1}`, q, 2));
  const writing = exam.writing ?? [];
  if (writing.length !== 2) return fail(name, "writing needs 2 tasks: a paragraph and an essay");
  [
    { points: 2, words: 200, min: 170, max: 250 },
    { points: 4, words: 600, min: 520, max: 720 },
  ].forEach((want, i) => {
    const item = writing[i];
    const where = `${name} writing #${i + 1}`;
    if (item.points !== want.points || item.words !== want.words) fail(where, `must be ${want.points} points, about ${want.words} chữ`);
    checkEssayItem(where, item, 5);
    const n = countWords(item.sample ?? "");
    if (n < want.min || n > want.max) fail(where, `sample answer is ${n} chữ, expected ${want.min}-${want.max}`);
    else console.log(`${where}: sample ${n} chữ`);
  });
}

for (const subject of readdirSync(ROOT).sort()) {
  if (only && subject !== only) continue;
  const dir = join(ROOT, subject);
  const format = EXAM_FORMATS[subject];
  const lessonIds = new Set(files(join(dir, "lessons")).map((f) => f.slice(0, -3)));
  const counts = { lessons: lessonIds.size, practice: 0, mock: 0, planned: 0 };
  const hasCurriculum = existsSync(join(dir, "curriculum.js"));
  const trackIds = new Set(((hasCurriculum && (await load(join(dir, "curriculum.js"))).tracks) || []).map((t) => t.id));

  for (const file of files(join(dir, "exams"))) {
    const name = `${subject}/exams/${file}`;
    const named = /^(de|thi-thu)-(?:([a-z]+)-)?\d\d\.js$/.exec(file);
    if (!named) fail(name, "file must be named de-NN.js or thi-thu-NN.js (de-<track>-NN.js for an orientation)");
    else if (named[2] && !trackIds.has(named[2])) fail(name, `orientation "${named[2]}" is not in curriculum.tracks`);
    counts[file.startsWith("de-") ? "practice" : "mock"] += 1;
    const exam = await load(join(dir, "exams", file));
    checkStrings(name, exam);
    if (ESSAY_FORMATS[subject]) checkEssayExam(name, exam);
    if (!format) continue; // Essay subjects (Ngữ văn) have their own shape.
    const kinds = { part1: "choice", part2: "tf", part3: "short" };
    for (const [part, kind] of Object.entries(kinds)) {
      const want = format[part]?.count ?? 0;
      const got = exam[part]?.length ?? 0;
      if (got !== want) fail(name, `${part} has ${got} questions, the format needs ${want}`);
      exam[part]?.forEach((q, i) => checkQuestion(`${name} ${part} #${i + 1}`, q, kind, format));
    }
    if (format) console.log(`${name}: part I key ${exam.part1.map((q) => "ABCD"[q.answer]).join("")}`);
  }

  for (const id of lessonIds) {
    const name = `${subject}/lessons/${id}.js`;
    const lesson = await load(join(dir, "lessons", `${id}.js`));
    checkStrings(name, lesson);
    if (!lesson.title || !Array.isArray(lesson.blocks) || !lesson.blocks.length) fail(name, "needs title and blocks");
    const TYPES = ["heading", "text", "list", "key", "example", "figure", "table"];
    lesson.blocks?.forEach((b, i) => {
      if (!TYPES.includes(b.type)) fail(name, `block #${i + 1}: unknown type "${b.type}"`);
      if (b.type === "example" && !b.steps?.length) fail(name, `block #${i + 1}: example needs steps`);
    });
    lesson.practice?.forEach((q, i) => checkQuestion(`${name} practice #${i + 1}`, q, q.kind));
  }

  if (hasCurriculum) {
    const name = `${subject}/curriculum.js`;
    const curriculum = await load(join(dir, "curriculum.js"));
    checkStrings(name, curriculum);
    const seen = new Set();
    const listed = [
      ...Object.values(curriculum.grades ?? {}).flat().flatMap((c) => c.lessons ?? []),
    ];
    listed.forEach((l) => {
      if (!/^[a-z0-9-]+$/.test(l.id ?? "")) fail(name, `bad lesson id "${l.id}"`);
      if (seen.has(l.id)) fail(name, `lesson id "${l.id}" is listed twice`);
      seen.add(l.id);
    });
    (curriculum.examPrep?.stages ?? []).flatMap((s) => s.lessons ?? []).forEach((l) => seen.add(l.id));
    counts.planned = seen.size;
    // Orientations: chapters, stages and tracks.testsFrom may only name a declared track.
    const tracks = curriculum.tracks ?? [];
    tracks.forEach((t) => {
      if (!/^[a-z]+$/.test(t.id ?? "") || !t.title) fail(name, `track needs an id (a-z) and a title`);
      if (t.testsFrom && !trackIds.has(t.testsFrom)) fail(name, `track "${t.id}": testsFrom "${t.testsFrom}" is not a track`);
    });
    const tracked = [
      ...Object.entries(curriculum.grades ?? {}).flatMap(([g, cs]) => cs.map((c) => [`lớp ${g} "${c.title}"`, c.track])),
      ...(curriculum.examPrep?.stages ?? []).map((st) => [`stage "${st.title}"`, st.track]),
    ];
    tracked.forEach(([where, t]) => t !== undefined && !trackIds.has(t) && fail(name, `${where}: track "${t}" is not in curriculum.tracks`));
    lessonIds.forEach((id) => seen.has(id) || fail(name, `lesson file ${id}.js is not in the curriculum`));
  } else if (lessonIds.size) fail(subject, "has lessons but no curriculum.js");

  console.log(`${subject}: ${counts.lessons}/${counts.planned} lessons written, ${counts.practice} practice tests, ${counts.mock} mock tests`);
}

if (errors) {
  console.error(`\n${errors} problem(s).`);
  process.exit(1);
}

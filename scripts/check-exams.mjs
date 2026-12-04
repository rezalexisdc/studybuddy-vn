// Checks every practice test: right number of questions, sane answers, and every formula renders.
// Run with `npm run check:exams`.
import katex from "katex";
import { EXAMS, EXAM_FORMATS } from "../src/data/exams/index.js";
import { parseShort } from "../src/utils/examScore.js";

let errors = 0;
const fail = (where, msg) => {
  errors += 1;
  console.error(`${where}: ${msg}`);
};

function checkText(where, text) {
  if (typeof text !== "string" || !text.trim()) return fail(where, "missing text");
  const parts = text.split(/\$([^$]+)\$/);
  if (parts.length % 2 === 0 || parts.some((p, i) => i % 2 === 0 && p.includes("$"))) fail(where, "unbalanced $");
  parts.forEach((p, i) => {
    if (i % 2 === 0) return;
    try {
      katex.renderToString(p, { throwOnError: true, strict: "error" });
    } catch (e) {
      fail(where, `KaTeX: ${e.message}`);
    }
  });
}

function checkTable(where, table) {
  if (!table) return;
  [table.head, ...table.rows].forEach((row) => {
    if (row.length !== table.head.length) fail(where, "table rows differ in length");
    row.forEach((cell) => checkText(`${where} table`, cell));
  });
}

for (const meta of EXAMS) {
  const format = EXAM_FORMATS[meta.subject];
  const exam = (await meta.load()).default;
  const name = `${meta.subject}/${meta.id}`;
  if (exam.part1.length !== format.part1.count) fail(name, `part I has ${exam.part1.length} questions`);
  if (exam.part2.length !== format.part2.count) fail(name, `part II has ${exam.part2.length} questions`);
  if (exam.part3.length !== format.part3.count) fail(name, `part III has ${exam.part3.length} questions`);

  exam.part1.forEach((q, i) => {
    const where = `${name} I.${i + 1}`;
    checkText(where, q.q);
    checkText(where, q.explain);
    checkTable(where, q.table);
    if (q.options.length !== 4 || new Set(q.options).size !== 4) fail(where, "needs 4 different options");
    q.options.forEach((o) => checkText(where, o));
    if (![0, 1, 2, 3].includes(q.answer)) fail(where, "answer must be 0-3");
  });
  exam.part2.forEach((q, i) => {
    const where = `${name} II.${i + 1}`;
    checkText(where, q.q);
    checkTable(where, q.table);
    if (q.statements.length !== format.part2.statements) fail(where, "needs 4 statements");
    q.statements.forEach((s) => {
      checkText(where, s.text);
      checkText(where, s.explain);
      if (typeof s.answer !== "boolean") fail(where, "statement answer must be true/false");
    });
  });
  exam.part3.forEach((q, i) => {
    const where = `${name} III.${i + 1}`;
    checkText(where, q.q);
    checkText(where, q.explain);
    checkTable(where, q.table);
    if (parseShort(q.answer) === null) fail(where, "answer is not a number");
    if (String(q.answer).length > 4) fail(where, "answer is longer than 4 characters");
  });
  const letters = exam.part1.map((q) => "ABCD"[q.answer]).join("");
  console.log(`${name}: ok (part I key ${letters})`);
}

if (errors) {
  console.error(`\n${errors} problem(s).`);
  process.exit(1);
}

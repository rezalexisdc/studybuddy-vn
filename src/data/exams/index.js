// Practice tests for the THPT graduation exam ("đề luyện thi tốt nghiệp THPT").
//
// The format comes from Quyết định 764/QĐ-BGDĐT (8 Mar 2024), used from the 2025 exam on.
// Toán: 90 minutes, 22 questions, 10 points:
//   Part I   12 multiple-choice questions (4 options, 1 correct), 0.25 each           = 3 points
//   Part II   4 true/false questions with 4 statements each; a question scores
//             0.1 / 0.25 / 0.5 / 1 for 1 / 2 / 3 / 4 statements judged correctly      = 4 points
//   Part III  6 short-answer questions (a number of at most 4 characters), 0.5 each   = 3 points
//
// To add a test: write src/data/exams/<subject>-de-NN.js (copy toan-de-01.js), add it to EXAMS
// below, then run `npm run check:exams` (it checks the structure and that every formula renders).
// Text uses $...$ for maths (KaTeX). A question may carry `table: { head: [...], rows: [[...]] }`.
// Part III answers are strings as a student would write them ("1,15", "-2", "128").

export const EXAM_FORMATS = {
  toan: {
    minutes: 90,
    part1: { count: 12, each: 0.25 },
    part2: { count: 4, statements: 4, points: [0, 0.1, 0.25, 0.5, 1] },
    part3: { count: 6, each: 0.5 },
  },
};

export const EXAMS = [
  { subject: "toan", id: "de-01", title: "Đề luyện số 1", load: () => import("./toan-de-01.js") },
  { subject: "toan", id: "de-02", title: "Đề luyện số 2", load: () => import("./toan-de-02.js") },
  { subject: "toan", id: "de-03", title: "Đề luyện số 3", load: () => import("./toan-de-03.js") },
];

export const examsFor = (subject) => EXAMS.filter((e) => e.subject === subject);
export const findExam = (subject, id) => EXAMS.find((e) => e.subject === subject && e.id === id);

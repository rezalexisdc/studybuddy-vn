# Subject content: how to write it

Everything a subject teaches lives in `src/data/subjects/<slug>/` (slugs are in `src/data/subjects.js`).
The site finds files by name, so adding a file is all it takes. No list or router to edit.

```
subjects/<slug>/curriculum.js         road map: chapters and lessons per grade, exam preparation stages
subjects/<slug>/lessons/<id>.js       one lesson
subjects/<slug>/exams/de-NN.js        practice test ("đề luyện"): untimed, each question can be checked alone
subjects/<slug>/exams/thi-thu-NN.js   mock test ("đề thi thử"): timed, marked at the end
subjects/<slug>/exams/de-<track>-NN.js a test of one orientation (see "Two orientations" below)
```

`subjects/toan/` is the reference: copy its files as templates.
Check your work with `npm run check:content -- <slug>`, plus `npm run lint` and `npm run build`.

## Text
- Vietnamese, written for a 15 to 18 year old on a phone: short sentences, plain words.
- Maths, units with exponents and chemical formulas go in `$...$` (KaTeX; `mhchem` is not loaded, so write
  `$\mathrm{H_2SO_4}$`). Write strings as ``r`...` `` with `const r = String.raw;` so backslashes need no escaping.
  Never put `${` in such a string. Vietnamese decimals use a comma: `$0{,}25$`.
- A table: `table: { head: ["Nhóm", "$[0;2)$"], rows: [["Tần số", "3"]] }` (first column is the row label).
- Line breaks written in a string are kept on the page (poems, law articles, dialogue, passages), in questions,
  statements, `key` blocks, explanations and steps. Titles, headings, `key` titles and captions may hold `$maths$`.
- Code (Python, SQL, HTML, CSS): `import { code, output } from "../code.js"` (in `subjects/tin-hoc/`) and put
  `code(source)` or `output(text)` in a `figure` slot. It renders as a real code block: selectable, monospace,
  long lines scroll sideways. Copy `code.js` if another subject needs it.
- A drawing: `figure: "<svg viewBox=...>...</svg>"`. SVG only, drawn by you, with a `viewBox` and no fixed
  width/height; use `currentColor` for lines and text so it works in the dark theme. No photos, no images copied
  from books or the web.

## curriculum.js
```js
export default {
  grades: {
    10: [{ title: "Chương 1. ...", lessons: [{ id: "10-menh-de", title: "Mệnh đề" }] }],
    11: [...],
    12: [...],
  },
  examPrep: {
    intro: "...",
    stages: [{ title: "...", text: "...", lessons: [{ id, title }] }], // lessons optional
  },
};
```
### Two orientations (Tin học, Công nghệ)
A subject whose students follow one of two orientations declares them, and marks what belongs to only one:
```js
tracks: [{ id: "nn", title: "Nông nghiệp" }, { id: "cn", title: "Công nghiệp" }], // the first is the default
grades: { 10: [{ title: "Chương 1. ...", track: "nn", lessons: [...] }] },         // no track = common to all
examPrep: { stages: [{ title: "...", track: "cn", ... }] },
```
The subject page then shows a switch (remembered on the device) and hides the other orientation's chapters,
stages and tests. A test of one orientation has the track id in its file name: `de-nn-01.js`,
`thi-thu-nn-01.js`; the test page heading names the orientation. A track with no tests of its own can borrow
another's with `testsFrom: "ud", testsNote: "which parts still apply"`; without that, the page says its tests
are being written. Stage titles are numbered by the page ("Chặng 1."), so don't number them yourself.

Follow the 2018 curriculum (Chương trình GDPT 2018) chapter by chapter, in teaching order. List every lesson of
all three grades even before it is written: a listed lesson without a file shows as "Sắp có". Lesson ids are
lowercase `a-z0-9-`, start with the grade (`12-cuc-tri`), are unique in the subject, and equal the file name.
`examPrep` is the guided path to the graduation exam: stages in order, each pointing at the lessons to revise.

## lessons/<id>.js
```js
export default {
  title: "...",
  goals: ["..."],            // what the student can do afterwards
  blocks: [
    { type: "heading", text },
    { type: "text", text },
    { type: "list", items: [...] },
    { type: "key", title, text },                     // a definition, rule or formula to remember
    { type: "example", q, steps: [...], figure, table }, // worked example, shown step by step
    { type: "figure", svg, caption },
    { type: "table", table },
  ],
  practice: [                // 3 to 6 questions, each checked on its own
    { kind: "choice", q, options: [4 strings], answer: 0-3, explain / steps },
    { kind: "tf", q, statements: [{ text, answer: true/false, explain / steps } x4] },
    { kind: "short", q, answer: "1,25", explain / steps },
  ],
};
```
A lesson teaches one idea: explain it, show one or two worked examples, then let the student practise.

## exams/*.js
```js
export default { part1: [choice...], part2: [tf...], part3: [short...] };
```
Same question shapes as lesson practice, without `kind`. The number of questions per part must match the
subject's entry in `src/data/examFormats.js` (subjects without Part III leave `part3` out).
Short answers are numbers of at most 4 characters, as on the real answer sheet, so say how to round.

## Solutions: `explain` and `steps`
Every question (and every true/false statement) needs `explain` (one short paragraph), `steps`, or both.
`steps` is a list of strings, or `{ text, figure }`, played one at a time by the step-by-step player. Use it for
anything that is calculated or reasoned in several moves (Toán, Vật lí, Hóa học, Sinh học genetics, Địa lí
calculations...): one move per step, 3 to 7 steps, each step short enough to read at a glance, the last step
stating the answer. Recall questions only need `explain`.

## Rules
- **Original questions only.** Never copy from the ministry's papers, textbooks, or prep books. Follow the format
  and the level; write your own questions and numbers.
- **The answer key must be right.** Recompute every numeric answer with a separate script, and re-read every
  fact against a second source. One wrong key costs the site its trust.
- Balance the keys (A/B/C/D roughly even; true/false mixed).
- Stay inside your subject's folder. If the shared pages can't show something you need, don't edit them:
  write the need in `subjects/<slug>/NOTES.md` and carry on with what works.

## Essay tests (Ngữ văn)
Ngữ văn is an essay paper, so its tests have their own shape and their own page (`pages/EssayExam.jsx`, route
`/mon/ngu-van/de/:examId`). File names are the same (`de-NN.js` untimed, `thi-thu-NN.js` 120 minutes). Nothing is
marked automatically: after hand-in the student marks their own work against `guide`, one criterion at a time.

```js
export default {
  reading: {                       // Phần I. Đọc hiểu, 4 points
    passage: {
      lead: "Đọc văn bản sau:",    // optional
      title: "CHÂN QUÊ",           // optional
      verse: true,                 // poem: one array item per stanza, lines split with \n
      text: ["...", "..."],        // prose: one array item per paragraph
      source: "(Nguyễn Bính, 1936)",
      notes: ["..."],              // optional: about the author, old words
    },
    questions: [                   // exactly 5, adding up to 4 points (0.5 + 0.5 + 1 + 1 + 1)
      { q, points, guide: [{ text, points }], outline: ["step", ...], sample },
    ],
  },
  writing: [                       // Phần II. Viết, 6 points
    { q, points: 2, words: 200, guide, outline, sample },            // paragraph
    { q, points: 4, words: 600, passage, guide, outline, sample },   // essay; `passage` only when the task gives a text
  ],
};
```
- `guide` is the marking guide (đáp án và biểu điểm). Each item is one thing the marker gives points for; points
  are multiples of 0.25 and must add up to the question's `points`. Say inside the text how partial credit works.
- `outline` is shown by the step player: how to get to a good answer, one move per step (2+ steps for a reading
  question, 5+ for a writing task). `sample` is a model answer; for writing tasks it must be about the asked length
  (the checker counts: 170 to 250 and 520 to 720 chữ).
- Questions 1 and 2 are recall, 3 and 4 understanding, 5 application. A literary reading text goes with a literary
  paragraph and a social-issue essay; an argumentative or informational text goes with a social-issue paragraph
  and a literary essay (which then carries its own `passage`).
- Passages must be public-domain texts (author died more than 50 years ago), copied from a checked source, or
  short texts written for the test. No `$` in essay test strings.

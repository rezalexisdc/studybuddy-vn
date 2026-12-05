# Tin học: notes for the shared code and for the owner

## 1. The exam has two orientations; the pages can only show one
What the research found (web search only: this cloud environment could not open the Vietnamese sites
themselves, so facts come from search summaries of hoatieu.vn, thuvienphapluat.vn, giaoduc.net.vn,
giaoducthoidai.vn and others, cross-checked against each other):

- 50 minutes. Part I: 24 multiple-choice questions, 0.25 each (6 points). Part II: the paper **prints 6**
  true/false questions and a candidate **answers 4** (4 points): questions 1-2 are common, then the
  candidate picks questions 3-4 (Khoa học máy tính) **or** 5-6 (Tin học ứng dụng). No Part III.
- 2026 kept the 2025 structure (the ministry published no new sample paper). Candidates: 7,716 in 2025,
  18,691 in 2026. Teachers' remarks on 2026: more questions set in real situations, less plain recall.
- So `examFormats.js` (`"tin-hoc": social` = 24 + 4 true/false, 50 minutes) is right for what one candidate
  does. Nothing to fix there.

**Which orientation the tests are written for: Tin học ứng dụng.** I could not find a published figure for
how candidates split between the two. Tin học ứng dụng is the one most schools are reported to teach, so I
used it, but treat this choice as unverified. In every test, Part II questions 1-2 are the common questions
and questions 3-4 are the Tin học ứng dụng questions (they stand for questions 5-6 of the real paper).

**Done (5 Dec 2026):** the road map has a Tin học ứng dụng / Khoa học máy tính switch (remembered on the
device; Tin học ứng dụng is the default). Orientation chapters and the two "Phần riêng" stages carry `track`,
tests are named `de-ud-NN.js`, and Khoa học máy tính students are shown these tests with a note that Part I and
Part II questions 1-2 are common to them (`testsFrom` in `curriculum.tracks`). Still open: Khoa học máy tính
tests (`de-kh-NN.js`), and the per-question split below (one paper offering both groups).

What the shared pages would need to offer both orientations in one paper:
- `examFormats.js`: a way to say "Part II has a common group and one group per orientation", for example
  `part2: { ...TF, groups: { common: 2, pick: { "khmt": 2, "thud": 2 } } }`.
- Exam data: `part2` could stay a list if each question may carry `track: "khmt" | "thud"` (no `track` =
  common). The test page then asks the student to pick an orientation before starting (remember it in
  localStorage), shows the 2 common + 2 matching questions, numbers them as on the real paper (3-4 or 5-6),
  and scores only those. `check-content.mjs` would check 2 common + 2 per track.
- Road map (`Subject.jsx`): a filter "Khoa học máy tính / Tin học ứng dụng" that hides the other orientation's
  chapters. Today both are listed, told apart only by the "(Khoa học máy tính)" / "(Tin học ứng dụng)" suffix
  in the chapter title. A `track` field on a chapter would let the page do this properly.
- `examPrep` has two stages named "Chặng 5", one per orientation, for the same reason.
- Until then, Khoa học máy tính students get their true/false practice inside the `11-kh-*` and `12-kh-*`
  lessons.

## 2. Code blocks (needed by this subject on almost every page)
The pages render text through `MathText` only: no line breaks, no monospace, no indentation. Python, SQL,
HTML and CSS cannot be shown that way. Workaround used here, all inside this folder:

- `code.js` exports `code(source)` (numbered lines) and `output(text)` (no numbers). They draw the source as
  an SVG and it goes into the existing `figure` slot of a question, an example, a lesson block or a step.
  Lines are kept to 44 characters so the text stays readable on a phone.
- Inline code in a sentence is written as `$\texttt{...}$` (KaTeX). It only takes ASCII, and `_ % # { }` need a
  backslash. Single quotes come out curly, so inline code uses double quotes.

What would be better in the shared code:
- A real code block: `{ type: "code", lang, text }` as a lesson block, and a `code` field next to `figure`
  on questions and steps, rendered as `<pre><code>` with horizontal scroll. Text in an SVG cannot be
  selected and copied comfortably, wraps badly for screen readers, and shrinks when a line is long.
- Inline code: a backtick syntax in `MathText` (`` `print(x)` `` -> `<code>`), so Vietnamese text and
  quotes work inside it.
- A question can hold only one `figure` and one `table`. A question with two code blocks (HTML + CSS) puts
  both in one figure, separated by a comment line. Allowing a list of figures would fix it.
- A "result" block that shows what a piece of HTML/CSS looks like in the browser (a sandboxed iframe) would
  help the web lessons a lot. For now the result is described in words or drawn as a small SVG.

## 3. Curriculum choices
- Chapters follow the seven themes of the 2018 programme, in the teaching order most textbooks use. Lesson
  titles are my own (the three textbook series split and name lessons differently). Hands-on "thực hành"
  lessons are folded into the lesson that teaches the idea.
- Grade 10 is common to everybody. Grades 11 and 12 have common chapters first, then the chapters of each
  orientation. Lesson ids of the orientation chapters start with `11-kh-` / `12-kh-` (Khoa học máy tính) and
  `11-ud-` / `12-ud-` (Tin học ứng dụng).
- The practical database lessons use MySQL syntax; SQL in tests sticks to standard statements that also run
  in SQLite (every query in a question was run in SQLite before committing).

## 4. Checking
Every Python snippet in a question, example or step was run with Python 3, and every SQL statement with
SQLite, and the stated results compared with the real output.

## 5. More notes for the shared code (found while writing lessons and tests)
- Inline `$\texttt{...}$` fails `check:content` (KaTeX strict mode) on most Vietnamese letters (ọ, ể, ế...),
  though a few Latin-1 ones (ú, ý) pass. All inline code here is ASCII; SQL or HTML with Vietnamese text goes in a
  `code()` figure. A real inline-code syntax (see section 2) would remove this trap.
- A table header cell may not be empty (`empty text (head)`), so a corner cell gets a word such as "diem".
- Statements of a true/false question can carry `steps` but the shared code was not checked for a `figure` on a
  statement; code needed by a statement is put in the question's `figure` and numbered `-- (1)`, `-- (2)`.
- Mock tests (`thi-thu-*`) use the same Part II split as the practice tests: questions 1-2 common, 3-4 Tin học ứng dụng.

## 6. Content status (4 Dec 2026)
- Curriculum: all chapters and lessons of grades 10-12 (both orientations), `examPrep` in 7 stages.
- Tests: 3 practice tests (`de-ud-01..03`) and 3 mock tests (`thi-thu-ud-01..03`), all with step-by-step solutions for
  code, SQL, HTML/CSS and calculations. Every Python and SQL snippet was run (Python 3, SQLite).
- Lessons: all lessons listed in the curriculum are written.
- Counting conventions used in the sorting lessons: a "phép so sánh" is one comparison of two array values
  (`a[j] > key`, `a[j] < a[m]`, `a[j] > a[j + 1]`); loop-bound checks such as `j >= 0` are not counted.
- Facts written from memory and worth a check by a teacher: GIMP 2.10 menu and export wording (GIF animation,
  Fuzzy Select, Heal), Google Sites behaviour (publish again after edits, new pages added to the navigation),
  HeidiSQL menu names, Windows sharing menu names. The lessons say names can differ between versions.
- Luật An ninh mạng is named without a year: the 2018 law may have been replaced by a newer cyber-security law
  (passed late 2025, possibly in force from 2026). Not verified here; the lessons only state what such laws forbid.

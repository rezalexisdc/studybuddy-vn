# Sinh học: notes for the shared code and for whoever continues this subject

## Exam format (checked 4 Dec 2026)
`src/data/examFormats.js` is right for Sinh học: 50 minutes, Part I 18 multiple-choice (0.25 each), Part II 4
true/false questions of 4 statements (0.1 / 0.25 / 0.5 / 1), Part III 6 short answers (0.25 each). The 2025 and
2026 papers both used it. About 85-90% of the questions come from grade 12 (di truyền, tiến hoá, sinh thái); the
rest is grade 11 physiology, in Part I and Part II. Grade 10 is not examined directly. The tests here follow that
mix: 15 grade-12 + 3 grade-11 questions in Part I, one grade-11 experiment question in Part II.

## Curriculum
The 2018 programme fixes the topics, not the lesson list, and the three textbook series (Kết nối tri thức, Chân
trời sáng tạo, Cánh diều) cut the lessons differently. `curriculum.js` follows the programme's topics in teaching
order with our own lesson list (97 lessons), so lesson numbers will not match any one textbook. Terms follow the
2018 programme (DNA, gene, allele, nucleotide, amino acid, hormone...), not the pre-2018 spellings.
The optional "chuyên đề học tập" (3 per grade) are not included.

## Requests for the shared code
- Real Part III questions sometimes ask for an ordering ("sắp xếp các sự kiện 1-4") answered as a number such as
  `1342`. That already works with the numeric check. Answers with a leading zero or a fraction typed as `3/8` do
  not: `parseShort` only accepts plain decimals. We always ask for a decimal and state the rounding.
- `Figure` caps drawings at 520px wide; pedigrees and food webs are drawn to stay readable at phone width.
- A lesson block cannot show a figure next to a `text` block or a figure inside a `key` block; we use separate
  `figure` blocks. Fine as is.
- Lesson pages have no "related practice test question" links; examPrep stages only link lessons.

## Progress and review log
- All files from the earlier "work in progress" commits (mock tests 2-3, grade 12 lessons) were rechecked on
  4 Dec 2026 with separate scripts: no key errors, small wording fixes only.
- Commit 75f269e ("work in progress snapshot, grade 11 chapter 2") holds the finished chapter 2 lessons: their
  numbers were recomputed by a separate script and their figures checked rendered after that commit. They are
  reviewed, despite the commit message. The same holds for snapshot c3a165b (grade 11 chapter 4 plant lessons), bfa3ba6 (10-gioi-thieu-sinh-hoc), eba31f6 (grade 10 cell structure lessons)
  and 183a9a0 (grade 10 cell division lessons).
- 4 Dec 2026: all 97 lessons, 3 practice tests and 3 mock tests are written. Every numeric answer was recomputed
  by a separate script and every figure was looked at rendered. Mock test 3 had five questions that repeated mock
  test 2; they were replaced. Part III still reuses two calculation types across papers (mark-recapture density,
  birth/death rate of a deer population) with different numbers.
- Conventions: aerobic respiration "khoảng 30-32 ATP" (questions that need a number state 32 and the NADH/FADH2
  values); spelling "ti thể"; basic levels of organisation "tế bào, cơ thể, quần thể, quần xã, hệ sinh thái".
- KaTeX `\text{}` rejects Vietnamese letters with diacritics (strict mode); write the words outside the math.
- Possible next steps: more practice and mock tests; grade 10 is not examined, so its lessons are foundation only.

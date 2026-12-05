# Toán: notes for the shared code

Written by the Toán content session (branch `claude/content-toan`). Nothing here blocks the content; these
are things the shared pages could do better, plus one thing this folder adds.

## Added in this folder
- **`figures.js`**: drawing helpers used by the tests and many lessons (`plot` for graphs computed from the
  function, `bbt` for bảng biến thiên / bảng xét dấu, `solid` for solids from named points, `tree` for
  probability trees). Data files import it (`import { plot } from "../figures.js"`), so the SVG is built when
  the lesson or test chunk loads. `data/content.js` and `scripts/check-content.mjs` only look inside `lessons/`
  and `exams/`, so the file is invisible to them. Other subjects could reuse it if it moved to a shared place
  (e.g. `src/data/figures.js`); Vật lí would want `plot`.

## Requests for the shared pages
1. **Maths inside SVG.** KaTeX does not run in figures, so labels are plain Unicode (x², −∞, f′(x)). A
   complement bar (B̄) is unreliable across fonts, so the probability trees use words instead. An overlay
   that renders `$...$` labels on figures would fix both.
2. **Display maths.** Everything is inline `$...$`. Systems written with `\begin{cases}` (parametric lines,
   piecewise functions) sit in the middle of a sentence and are cramped on a phone. A way to mark a formula
   as its own centred line (for example `$$...$$`) would help; `MathText` and `check-content` would both need
   to know about it.
3. **Bảng biến thiên as a block.** Toán uses dozens of them. They are SVG from `figures.js` now, which scales
   down with the screen; a real HTML block (data: x values, signs, values) would stay readable on a phone
   and could be read by a screen reader.
4. **`key` titles and headings are plain text** (not passed through `MathText`), so they can't hold a
   formula. Fine as a rule, but the README should say so.
5. **README gaps.** Questions (lesson practice and tests) accept `figure` and `table`, and the pages render
   them, but the README only shows them on examples. True/false statements cannot carry their own figure or
   table (only the question can); that was enough so far.
6. **Tables.** The first column is styled as a row label, which looks odd for a two-column formula table
   (bảng nguyên hàm, bảng đạo hàm). An option like `table.plain: true` would do. `check-content` also rejects
   an empty top-left cell, so 2×2 tables carry a label there.
7. **Long formulas in table cells** (a `\dfrac` in a narrow column) can be tight at 360px; the table scrolls
   sideways, which works but hides content.
8. **Road map and exam stages.** `examPrep.stages[].lessons` only links lessons; a stage cannot point at a
   specific test ("làm đề luyện số 2 sau chặng này"). A `tests: ["de-02"]` field would make the path to the
   exam more concrete.
9. **Helpers inside `lessons/`.** Every `.js` file in `lessons/` is loaded as a lesson, so a helper shared by
   several lessons (the vector `arrow()`, the 3D projection `fig()`) is copied into each file that needs it.
   `figures.js` sits next to `lessons/` for that reason.
10. **Probability trees with word labels.** `tree()` in `figures.js` draws the middle labels over the branch
   lines when they are words ("Trúng"/"Trượt"); `11-cong-thuc-nhan-xac-suat` shrinks them with a `.replace()`.
   Fine for now; a font-size option in `tree()` would be cleaner.
11. **Grade 10 bảng biến thiên** have only the x and y rows, but `bbt()` always draws an f′ row, so
   `10-ham-so-bac-hai` has its own small `bbt2`. `tree()` also cuts off long leaf labels, so the outfit tree in
   `10-quy-tac-dem` is hand-drawn. Both would go away with options in `figures.js` (or the HTML block in item 3).
12. **Progress** is per device (localStorage), as CLAUDE.md says; nothing needed from Toán.

## Content decisions worth knowing
- The road map follows the 2018 programme's content, in the order most schools teach it. The three textbook
  series order some chapters differently (for example thống kê lớp 10, or where tích có hướng appears), so a
  student's class may be a chapter ahead or behind.
- Integration by substitution and by parts are not taught: the 2018 programme does not require them.
- Tích có hướng is taught as a tool (finding a normal vector) in `12-bieu-thuc-toa-do`.
- Every numeric answer was recomputed by a separate script (sympy / brute force) before it was committed.
  The scripts are not in the repo.

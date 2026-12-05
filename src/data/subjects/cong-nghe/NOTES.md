# Công nghệ: notes for the shared code

## Two orientations, two exam papers
Công nghệ is the only subject where a student sits one of two different papers:

| | Nông nghiệp | Công nghiệp |
|---|---|---|
| Lớp 10 | Công nghệ trồng trọt | Thiết kế và công nghệ |
| Lớp 11 | Công nghệ chăn nuôi | Công nghệ cơ khí |
| Lớp 12 | Lâm nghiệp – Thuỷ sản | Công nghệ điện – điện tử |
| Candidates 2025 | about 22 000 | 2 290 |
| Candidates 2026 | 31 079 | 7 209 |

(Figures from the ministry's statistics as reported by VOV and Giáo dục Việt Nam, July 2026.)
Both papers have the same format: 50 minutes, 24 multiple-choice + 4 true/false questions, no Part III.
`examFormats.js` (`"cong-nghe": social`) is right for both.

**All six tests here (`de-nn-01..03`, `thi-thu-nn-01..03`) are Công nghệ – Nông nghiệp papers**, the orientation about
four times more candidates choose. Topic split follows the ministry's 2025 reference paper: Part I = 4 trồng trọt
(lớp 10) + 4 chăn nuôi (lớp 11) + 6 lâm nghiệp + 10 thuỷ sản (lớp 12); Part II = 1 lâm nghiệp + 3 thuỷ sản.

The curriculum covers both orientations. Chapter titles start with "Nông nghiệp –" or "Công nghiệp –", and lesson
ids carry the same mark: `12-nn-...` / `12-cn-...`.

### Done (5 Dec 2026): orientation switch
The subject page now has a Nông nghiệp / Công nghiệp switch (remembered on the device). `curriculum.tracks`
declares both, every chapter and `examPrep` stage has a `track`, chapter titles lost their "Nông nghiệp –"
prefix, tests are named `de-nn-NN.js`, and `examPrep` has a separate Công nghiệp path. A Công nghiệp student is
told the tests for their paper are being written. **Next: write Công nghiệp tests as `de-cn-NN.js` and
`thi-thu-cn-NN.js`** (they show up on their own). The list below was the original request, kept for reference.

### What the shared pages would need to offer both properly (original request)
1. **An orientation switch on the subject page** (Nông nghiệp / Công nghiệp, remembered in localStorage). Today
   each grade tab shows both orientations' chapters in one long list (up to 19 chapters for lớp 12); with a
   switch it would show only the student's own. Suggested data shape, optional so other subjects are unaffected:
   `curriculum.tracks = [{ id: "nn", title: "Nông nghiệp" }, { id: "cn", title: "Công nghiệp" }]` and a `track`
   field on each chapter and each `examPrep` stage. I did not add these fields because nothing reads them yet;
   the chapter title prefix and the id infix (`-nn-` / `-cn-`) carry the same information and can be used to
   derive `track` mechanically.
2. **Tests per orientation.** Test files are found by name (`de-NN.js`, `thi-thu-NN.js`) and listed as "Đề 1,
   Đề 2…". To add Công nghiệp papers the list needs either a `track`/`title` export on an exam file that the list
   shows and filters by, or a second name pattern (e.g. `de-cn-01.js`); `check-content.mjs` currently rejects any
   other file name. Until then the subject page should say that the tests are the Nông nghiệp paper; right now
   only the `examPrep.intro` text says so.
3. **`examPrep` per orientation.** The path is written for Nông nghiệp, with one last stage pointing Công nghiệp
   students at their chapters. With the switch in (1) there should be two paths.

## Textbooks
Schools use different textbook series (Kết nối tri thức, Cánh Diều) whose lesson lists differ. Chapters here follow
the content strands of the 2018 programme, which all series share; the split into lessons is ours. Practical
("thực hành") and project lessons are folded into the theory lesson they belong to. Where the series give
different examples (e.g. which fish or shrimp species the farming lesson uses), lessons stick to what the
programme requires and avoid series-specific figures.

## Research limits
The session's network policy blocked direct page fetches of Vietnamese education sites, so the exam structure
was established from web search results (the ministry's 2025 reference paper as described by secondary sources),
not from reading the papers themselves. Worth one check by a person against the official đề tham khảo.

## Status (4 Dec 2026)
- Tests: 3 practice tests and 3 mock tests, all Nông nghiệp paper, keys balanced (6 A/B/C/D in Part I of each
  mock test) and every Part II number recomputed by script.
- Lessons: every lesson listed in `curriculum.js` for both orientations and all three grades has a file. Each has
  explanation, `key` blocks, worked examples with `steps`, and 4 to 6 practice questions; all numbers were
  recomputed by separate scripts before committing.
- Figures that vary in practice (doses, prices, thresholds) are stated inside the question as assumptions ("giả
  sử", "theo nhãn") rather than as norms. No national statistics except "độ che phủ rừng khoảng hơn 40%".

## For the shared check script
- `check-content.mjs` cannot see a backslash lost in a plain `"..."` string: `"\mathrm{P_2O_5}"` becomes
  `"mathrm{P_2O_5}"`, which is still valid KaTeX text, so the student sees "mathrm". oxlint caught it here (bad
  escape). A check that flags `mathrm`/`frac`/`dfrac` not preceded by a backslash would catch it in every subject.

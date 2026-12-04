# Lịch sử: notes for the owner and for shared code

Written in session `claude/content-lich-su`, December 2026.

## What is here
- `curriculum.js`: the 2018 curriculum's core topics for grades 10, 11 and 12 (54 lessons; the optional
  "chuyên đề học tập" are not included), split by the curriculum's topics so it fits all three textbook sets
  (Kết nối tri thức, Chân trời sáng tạo, Cánh diều). `examPrep` has 7 stages: world after 1945 and ASEAN,
  Việt Nam 1945-1975, Việt Nam since 1975, foreign relations and Hồ Chí Minh, grade 11 topics that show up in
  the exam, untimed practice, timed mock tests.
- `exams/de-01..03.js` (practice) and `exams/thi-thu-01..03.js` (mock): 24 multiple choice + 4 source-based
  true/false each, mostly grade 12 with 3 grade 11 questions per test. All passages are written by StudyBuddy
  (marked "Tư liệu do StudyBuddy biên soạn"); only a few short, verified quotations of Hồ Chí Minh appear.
- `lessons/`: all 54 lessons, each with goals, explanation, tables, one worked example and 4-6 practice questions.
  Every lesson and test has been through an independent review.

## How the content was checked
Every test and lesson was written by one agent and then checked by a second one that answered every question
before looking at the key and re-checked dates and names by web search. No answer key was found wrong in the
six tests or the 54 lessons; reviewers made wording and date fixes.
Limits: the textbook pages themselves could not be opened from the session (vietjack.com and loigiaihay.com were
not reachable), so checks rely on search results from news, government and study sites plus model knowledge.
A teacher's read-through against the textbook in use would still be worth doing.

## The exam format
`examFormats.js` has Lịch sử as 50 minutes, 24 × 0,25 + 4 true/false questions, no Part III. This matches the
2025 and 2026 papers (Quyết định 764/QĐ-BGDĐT); no change needed.

## Requests for shared code
- **`example` blocks have no `options` field.** Worked examples that are multiple-choice questions put the four
  options inside the `q` string. An optional `options` array (shown as A-D, no answer input) would read better.
- **Long table cells.** Some lesson tables have 2-3 columns with sentence-length cells; on a phone they need
  horizontal scrolling. Fine for now, but a stacked "card" layout for tables at phone width would help History.

## Facts deliberately left vague (textbook sets disagree or sources conflict)
- ASEAN has 11 members since Ti-mo Lét-xtê joined on 26-10-2025; textbooks printed earlier say 10. Lessons
  mention this; no question depends on 10 vs 11.
- Stage boundaries (Hồ Chí Minh's life, ASEAN's development, Southeast Asian independence struggle, the bipolar
  order) differ between textbook sets: lessons show one division, no question tests the boundaries.
- Counts that differ between sets are not stated as exact numbers: the UN's principles, the trends after the Cold
  War, the "bài học" of the resistance wars, ASEAN chairmanships (1998 is counted by some sources).
- Start dates of the March 1975 campaigns (Tây Nguyên, Huế - Đà Nẵng), the Chỉ thị Toàn dân kháng chiến
  (12-12 or 22-12-1946, written "tháng 12-1946"), troop and casualty figures, Hồ Chí Minh's detention in
  China 1942-1943: left out or given only to the month.
- Hoàng Sa and Trường Sa are described as belonging to Đà Nẵng and Khánh Hoà without naming the unit type:
  textbooks say "huyện đảo", the units became "đặc khu" in 2025.
- Place names follow the province merger of July 2025 where it matters (e.g. Mỹ Sơn "nay thuộc Đà Nẵng, trước
  thuộc Quảng Nam"); textbooks printed earlier use the old provinces. No question depends on a province name
  that changed.
- Quotations are kept only where the exact wording was confirmed: "Chúng ta thà hy sinh tất cả, chứ nhất định
  không chịu mất nước, nhất định không chịu làm nô lệ" (19-12-1946), "Không có gì quý hơn độc lập, tự do"
  (1966), "Đem sức ta mà tự giải phóng cho ta" (1945). The Tuyên ngôn Độc lập is paraphrased, not quoted.

## Style
Spelling follows `curriculum.js`: hoà, hoá, uỷ, thoả, nguỵ (old-style tone placement), except "hy sinh" inside
the 1946 quotation, which keeps the original spelling.

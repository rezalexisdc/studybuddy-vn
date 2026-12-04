# Ngữ văn: notes for whoever merges or continues this

## Shared code touched (allowed for this subject only)
- New `src/pages/EssayExam.jsx` + `EssayExam.css`: the essay test page.
- `src/App.jsx`: one extra route, `/mon/ngu-van/de/:examId`, placed before the generic test route.
- `src/data/examFormats.js`: new export `ESSAY_FORMATS` (Ngữ văn: 120 minutes). `EXAM_FORMATS` is unchanged.
- `src/pages/Subject.jsx`: the two intro sentences above the test lists have an essay wording, and a handed-in
  essay test that has not been self-marked shows "Đã nộp, chờ bạn tự chấm". Other subjects read as before.
- `src/components/StepPlayer.jsx`: optional `title` prop (default is the old heading).
- `scripts/check-content.mjs`: checks essay tests; "planned" lessons now also count lessons that are listed only
  in `examPrep`.
- `src/data/README.md`: new last section "Essay tests (Ngữ văn)".

## Content decisions
- Lesson ids of exam-skill lessons start with `on-` (they belong to no grade) and are listed only in `examPrep`.
- Marking guides follow the shape reported for the 2026 exam (content / skill / form and language: 1.25 + 0.5 +
  0.25 for the paragraph, 2.5 + 0.75 + 0.75 for the essay), with the content part split into ideas so a student
  can mark it. Those numbers come from press reports; the ministry's own guide could not be opened from the cloud
  session (network policy). Reading questions use the usual 0.5 / 0.5 / 1 / 1 / 1 split.
- Paragraph and essay guides: "content" in the reported split (1.25 / 2.5) already includes 0.25 for naming the issue,
  so the guides read 0.25 issue + 1 ideas + 0.5 skill + 0.25 form, and 0.25 + 2.25 + 0.75 + 0.75.
- Lessons use no `table` blocks: the shared lesson table is built for short numeric cells and overflows at phone
  width with sentences in it. Lists are used instead. (If the table style is ever made to wrap text, lists can stay.)
- Practice questions in lessons are `choice` and `tf` only; open questions live in the essay tests.

## Texts and sources
- Reading passages are either public-domain poems (Nguyễn Bính "Chân quê", Nguyễn Khuyến "Thu vịnh", Hàn Mặc Tử
  "Mùa xuân chín", Tú Xương "Thương vợ", Hồ Xuân Hương "Bánh trôi nước", Bùi Kỷ's translation of the opening of
  "Bình Ngô đại cáo") or texts written for the site and labelled so. In-copyright authors appear only as one-line
  quotations with attribution.
- The cloud session could not open full texts online (network policy, and web search returns only fragments), so the
  public-domain poems were written from well-known versions and checked against search snippets only. **Before
  launch, proofread them once against a printed edition**, especially "Mùa xuân chín" (punctuation) and "Thu vịnh"
  (line 2 ends in "hiu", as in the common versions).

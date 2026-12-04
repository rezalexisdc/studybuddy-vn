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

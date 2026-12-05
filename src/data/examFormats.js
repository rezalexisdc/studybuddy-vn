// THPT graduation exam formats from 2025 (Quyết định 764/QĐ-BGDĐT, 8 Mar 2024).
// Part I   multiple choice (4 options, 1 correct).
// Part II  true/false: 4 statements per question; a question scores 0.1 / 0.25 / 0.5 / 1
//          for 1 / 2 / 3 / 4 statements judged correctly.
// Part III short answer (a number of at most 4 characters). Not every subject has it.
// Ngữ văn is an essay paper (120 minutes) and has no entry in EXAM_FORMATS: see ESSAY_FORMATS at the bottom.
const TF = { count: 4, statements: 4, points: [0, 0.1, 0.25, 0.5, 1] };
const science = { minutes: 50, part1: { count: 18, each: 0.25 }, part2: TF, part3: { count: 6, each: 0.25 } };
const social = { minutes: 50, part1: { count: 24, each: 0.25 }, part2: TF };

export const EXAM_FORMATS = {
  toan: { minutes: 90, part1: { count: 12, each: 0.25 }, part2: TF, part3: { count: 6, each: 0.5 } },
  "vat-li": science,
  "hoa-hoc": science,
  "sinh-hoc": science,
  "dia-li": science,
  "lich-su": social,
  gdktpl: social,
  "tin-hoc": social,
  "cong-nghe": social,
};

// Essay papers (pages/EssayExam.jsx). Ngữ văn: Đọc hiểu 4 points (5 questions), Viết 6 points
// (a paragraph of about 200 chữ for 2 points, an essay of about 600 chữ for 4 points).
export const ESSAY_FORMATS = {
  "ngu-van": { minutes: 120 },
};

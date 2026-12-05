// Scoring for the practice and mock tests (rules in data/examFormats.js). A subject may have no Part III.
// Answers are one flat object: "1.<i>" -> option index, "2.<i>.<j>" -> true/false, "3.<i>" -> typed text.

/** "1,15" / "1.15" / " -2 " -> number; anything that isn't a plain number -> null. */
export function parseShort(text) {
  if (text == null) return null;
  const t = String(text).trim().replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}

export function shortIsCorrect(typed, answer) {
  const a = parseShort(typed);
  return a !== null && Math.abs(a - parseShort(answer)) < 1e-9;
}

export function scoreExam(exam, format, answers) {
  const p1 = exam.part1.map((q, i) => answers[`1.${i}`] === q.answer);
  const p2 = exam.part2.map((q, i) => q.statements.filter((s, j) => answers[`2.${i}.${j}`] === s.answer).length);
  const p3 = (exam.part3 ?? []).map((q, i) => shortIsCorrect(answers[`3.${i}`], q.answer));

  const points1 = p1.filter(Boolean).length * format.part1.each;
  const points2 = p2.reduce((sum, n) => sum + format.part2.points[n], 0);
  const points3 = p3.filter(Boolean).length * (format.part3?.each ?? 0);
  const round = (n) => Math.round(n * 100) / 100;

  return {
    part1: { correct: p1, points: round(points1), max: format.part1.count * format.part1.each },
    part2: { correct: p2, points: round(points2), max: format.part2.count * format.part2.points.at(-1) },
    part3: { correct: p3, points: round(points3), max: (format.part3?.count ?? 0) * (format.part3?.each ?? 0) },
    total: round(points1 + points2 + points3),
  };
}

/** Which questions have an answer (a true/false question needs all its statements judged). */
export function answeredMap(exam, answers) {
  return {
    part1: exam.part1.map((_, i) => answers[`1.${i}`] !== undefined),
    part2: exam.part2.map((q, i) => q.statements.every((_, j) => answers[`2.${i}.${j}`] !== undefined)),
    part3: (exam.part3 ?? []).map((_, i) => String(answers[`3.${i}`] ?? "").trim() !== ""),
  };
}

export const formatPoints = (n) => n.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

/** Has the student answered it (every statement, for true/false)? */
export function isAnswered(q, kind, name, answers) {
  if (kind === "tf") return q.statements.every((_, j) => answers[`${name}.${j}`] !== undefined);
  if (kind === "short") return String(answers[name] ?? "").trim() !== "";
  return answers[name] !== undefined;
}

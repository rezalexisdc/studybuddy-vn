// Finds every subject's content by file name, so adding a file is all it takes (no list to edit).
// Layout and formats: src/data/README.md.
//   subjects/<slug>/curriculum.js       the road map: chapters and lessons per grade, exam preparation stages
//   subjects/<slug>/lessons/<id>.js     one lesson
//   subjects/<slug>/exams/de-NN.js      practice test (untimed, answers can be checked one by one)
//   subjects/<slug>/exams/thi-thu-NN.js mock test (timed, marked at the end)
// A subject with two orientations (curriculum.tracks) puts the track id in a test's name: de-nn-01.js.
const curricula = import.meta.glob("./subjects/*/curriculum.js");
const lessons = import.meta.glob("./subjects/*/lessons/*.js");
const exams = import.meta.glob("./subjects/*/exams/*.js");

const EXAM_KINDS = [
  { prefix: "de-", kind: "practice", label: "Đề luyện số" },
  { prefix: "thi-thu-", kind: "mock", label: "Đề thi thử số" },
];

const EXAM_LIST = Object.entries(exams)
  .map(([path, load]) => {
    const [, subject, id] = /subjects\/([^/]+)\/exams\/([^/]+)\.js$/.exec(path);
    const type = EXAM_KINDS.find((k) => id.startsWith(k.prefix));
    if (!type) return null;
    const [, track, number] = /^(?:([a-z]+)-)?(.+)$/.exec(id.slice(type.prefix.length));
    return { subject, id, kind: type.kind, track, title: `${type.label} ${Number(number) || number}`, load };
  })
  .filter(Boolean)
  .sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));

export const examsFor = (subject) => EXAM_LIST.filter((e) => e.subject === subject);
export const findExam = (subject, id) => EXAM_LIST.find((e) => e.subject === subject && e.id === id);

/** Resolves to the subject's curriculum, or null when it has none yet. */
export function loadCurriculum(subject) {
  const load = curricula[`./subjects/${subject}/curriculum.js`];
  return load ? load().then((m) => m.default) : Promise.resolve(null);
}

export const hasLesson = (subject, id) => `./subjects/${subject}/lessons/${id}.js` in lessons;

/** Resolves to the lesson, or null when the file doesn't exist. */
export function loadLesson(subject, id) {
  const load = lessons[`./subjects/${subject}/lessons/${id}.js`];
  return load ? load().then((m) => m.default) : Promise.resolve(null);
}

// Which lessons a student has finished, kept in localStorage (not synced to the account yet).
const key = (subject, id) => `sb.lesson.${subject}.${id}`;

export function isLessonDone(subject, id) {
  try {
    return localStorage.getItem(key(subject, id)) === "1";
  } catch {
    return false;
  }
}

export function setLessonDone(subject, id, done) {
  try {
    if (done) localStorage.setItem(key(subject, id), "1");
    else localStorage.removeItem(key(subject, id));
  } catch {
    // Storage blocked: nothing to do.
  }
}

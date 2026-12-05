// One attempt per test, kept in localStorage so a refresh or a closed tab doesn't lose the work:
// { startedAt, answers, submittedAt?, score? }. Not synced to the account yet.
const key = (subject, id) => `sb.exam.${subject}.${id}`;

export function loadAttempt(subject, id) {
  try {
    return JSON.parse(localStorage.getItem(key(subject, id))) || null;
  } catch {
    return null;
  }
}

export function saveAttempt(subject, id, attempt) {
  try {
    if (attempt) localStorage.setItem(key(subject, id), JSON.stringify(attempt));
    else localStorage.removeItem(key(subject, id));
  } catch {
    // Storage full or blocked (private mode): the test still works, it just isn't kept.
  }
}

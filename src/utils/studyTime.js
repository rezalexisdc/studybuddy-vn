// Daily study-time record behind the Home page's streak and calendar (copied from EnglishTalk.vn).
//   Signed in: users/{uid}/progress/studyTime = { "YYYY-MM-DD": seconds }
//   Guest:     localStorage "study-time-v1"   = same shape
// Day keys use the student's local date, so "today" means their today, not UTC's.
// Nothing calls addStudySeconds yet: lessons will, once there are lessons.
import { doc, setDoc, onSnapshot, increment } from "firebase/firestore";
import { db, firebaseEnabled } from "../firebase.js";

const LOCAL_KEY = "study-time-v1";
const LOCAL_EVENT = "study-time-changed";
const FEATURE = "studyTime";

export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function loadLocalStudyTime() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}");
  } catch {
    return {};
  }
}

export function clearLocalStudyTime() {
  try {
    localStorage.removeItem(LOCAL_KEY);
  } catch {
    // storage unavailable
  }
}

export async function addStudySeconds(uid, seconds) {
  if (seconds <= 0) return;
  const key = dayKey();
  if (uid && firebaseEnabled) {
    await setDoc(doc(db, "users", uid, "progress", FEATURE), { [key]: increment(seconds) }, { merge: true });
    return;
  }
  const all = loadLocalStudyTime();
  all[key] = (all[key] ?? 0) + seconds;
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(all));
  } catch {
    // storage full or blocked: the time just isn't counted
  }
  window.dispatchEvent(new Event(LOCAL_EVENT));
}

// Calls `callback(daysMap)` now and whenever the record changes.
export function subscribeStudyTime(uid, callback) {
  if (uid && firebaseEnabled) {
    return onSnapshot(
      doc(db, "users", uid, "progress", FEATURE),
      (snap) => callback(snap.exists() ? snap.data() : {}),
      () => callback({})
    );
  }
  const emit = () => callback(loadLocalStudyTime());
  emit();
  window.addEventListener(LOCAL_EVENT, emit);
  window.addEventListener("storage", emit);
  return () => {
    window.removeEventListener(LOCAL_EVENT, emit);
    window.removeEventListener("storage", emit);
  };
}

// On sign-in, the guest's time moves into the account. Resolves true once it has been written.
export async function mergeLocalStudyTimeIntoAccount(uid, localDays) {
  if (!firebaseEnabled || !uid) return false;
  const entries = Object.entries(localDays || {}).filter(([, s]) => s > 0);
  if (entries.length === 0) return false;
  const update = {};
  for (const [key, seconds] of entries) update[key] = increment(seconds);
  await setDoc(doc(db, "users", uid, "progress", FEATURE), update, { merge: true });
  return true;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

// Weeks run Monday to Sunday, the way Vietnamese school timetables (Thứ 2 → Chủ nhật) do.
export function weekStart(date = new Date()) {
  const d = startOfDay(date);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

// Consecutive days meeting the goal, ending today. If today's goal isn't met yet, the streak still counts
// through yesterday. One missed day per week is forgiven (a "frozen" day) if the day before it was met;
// it keeps the streak alive without adding to it.
export function computeStreak(days, goalSeconds, today = new Date()) {
  const met = (date) => (days[dayKey(date)] ?? 0) >= goalSeconds;
  const cursor = startOfDay(today);
  if (!met(cursor)) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  const frozen = [];
  const weeksFrozen = new Set();
  for (;;) {
    if (met(cursor)) {
      streak += 1;
    } else {
      const before = new Date(cursor);
      before.setDate(before.getDate() - 1);
      const week = dayKey(weekStart(cursor));
      if (weeksFrozen.has(week) || !met(before)) break;
      weeksFrozen.add(week);
      frozen.push(dayKey(cursor));
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return { streak, frozen: streak > 0 ? frozen : [] };
}

export function secondsThisWeek(days, today = new Date()) {
  const cursor = weekStart(today);
  let total = 0;
  for (let i = 0; i < 7; i++) {
    total += days[dayKey(cursor)] ?? 0;
    cursor.setDate(cursor.getDate() + 1);
  }
  return total;
}

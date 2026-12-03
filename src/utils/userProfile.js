import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, firebaseEnabled } from "../firebase.js";

// users/{uid} = { name, email, photoURL, createdAt, isTeacher? }. Written on every sign-in so the admin's
// user list (pages/AdminUsers.jsx) knows who has signed up. `isTeacher` is set only by the admin (firestore.rules).
export async function ensureUserProfile(user) {
  if (!firebaseEnabled || !user) return;
  const ref = doc(db, "users", user.uid);
  const base = { name: user.displayName || "", email: user.email || "", photoURL: user.photoURL || "" };
  const snap = await getDoc(ref);
  await setDoc(ref, snap.exists() ? base : { ...base, createdAt: serverTimestamp() }, { merge: true });
}

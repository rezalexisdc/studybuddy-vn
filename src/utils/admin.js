// One hardcoded admin, same as EnglishTalk.vn: there is no roles/allow-list system yet.
// Keep in sync with isAdmin() in firestore.rules if this ever changes.
export const ADMIN_EMAIL = "rezalexisdc@gmail.com";

export function isAdmin(user) {
  return user?.email === ADMIN_EMAIL;
}

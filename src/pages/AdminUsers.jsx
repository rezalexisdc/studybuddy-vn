import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase.js";
import { isAdmin } from "../utils/admin.js";
import "./Admin.css";

function formatDate(timestamp) {
  if (!timestamp?.toDate) return "—";
  return timestamp.toDate().toLocaleDateString("vi-VN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

// Copied from EnglishTalk.vn's /admin/users, minus the per-program access columns (StudyBuddy has no paid programs).
export default function AdminUsers() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getDocs(collection(db, "users"))
      .then((snap) => {
        if (cancelled) return;
        const list = snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
        // Newest first; a doc without createdAt sorts last instead of being dropped (as a Firestore orderBy would).
        list.sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
        setUsers(list);
      })
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  async function setTeacher(uid, value) {
    try {
      await updateDoc(doc(db, "users", uid), { isTeacher: value });
      setUsers((list) => list.map((u) => (u.uid === uid ? { ...u, isTeacher: value } : u)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="admin">
      <Link to="/admin" className="back">
        Quản trị
      </Link>
      <h1 className="admin-title">Người dùng</h1>
      <p className="admin-sub">{users ? `${users.length} người đã đăng ký` : error ? " " : "Đang tải…"}</p>

      {error && (
        <p className="admin-error">
          Không tải được danh sách: {error}. Kiểm tra rằng quy tắc trong <code>firestore.rules</code> đã được xuất
          bản trên Firebase Console (Firestore → Rules → Publish).
        </p>
      )}

      {users && users.length === 0 && <p className="admin-sub">Chưa có ai đăng ký.</p>}

      {users && users.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Họ tên</th>
                <th>Email</th>
                <th>Ngày đăng ký</th>
                <th>Vai trò</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.uid}>
                  <td>{u.name || "—"}</td>
                  <td>{u.email || "—"}</td>
                  <td>{formatDate(u.createdAt)}</td>
                  <td>
                    {isAdmin(u) ? (
                      "Quản trị"
                    ) : (
                      <label className="admin-toggle">
                        <input
                          type="checkbox"
                          checked={u.isTeacher === true}
                          onChange={(e) => setTeacher(u.uid, e.target.checked)}
                        />
                        <span>{u.isTeacher ? "Giáo viên" : "Học sinh"}</span>
                      </label>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

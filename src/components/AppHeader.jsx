import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { isAdmin } from "../utils/admin.js";

export default function AppHeader() {
  const { user, ready, signIn, logOut, enabled } = useAuth();

  return (
    <header className="top">
      <Link to="/" className="brand" aria-label="StudyBuddy.vn, trang chủ">
        <img src="/logo.svg" alt="StudyBuddy" className="brand-logo" width="134" height="44" />
      </Link>
      {enabled && ready && (
        <div className="top-actions">
          {isAdmin(user) && (
            <Link to="/admin" className="btn btn-quiet">
              Quản trị
            </Link>
          )}
          {user ? (
            <button type="button" className="btn btn-quiet" onClick={logOut}>
              Đăng xuất
            </button>
          ) : (
            <button type="button" className="btn btn-quiet" onClick={signIn}>
              Đăng nhập
            </button>
          )}
        </div>
      )}
    </header>
  );
}

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { isAdmin } from "../utils/admin.js";

// Guards every /admin* route: signed-out and non-admin users go home instead of seeing any admin UI.
export default function AdminRoute({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return null;
  if (!isAdmin(user)) return <Navigate to="/" replace />;
  return children;
}

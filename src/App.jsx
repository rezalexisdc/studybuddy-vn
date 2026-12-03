import { Route, Routes } from "react-router-dom";
import AppHeader from "./components/AppHeader.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import Home from "./pages/Home.jsx";
import Subject from "./pages/Subject.jsx";
import Admin from "./pages/Admin.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <AppHeader />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mon/:slug" element={<Subject />} />
          <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

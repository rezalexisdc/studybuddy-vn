import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import AppHeader from "./components/AppHeader.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import Home from "./pages/Home.jsx";
import Subject from "./pages/Subject.jsx";
import Admin from "./pages/Admin.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import NotFound from "./pages/NotFound.jsx";

// Lazy: the test page pulls in KaTeX, which no other page needs.
const Exam = lazy(() => import("./pages/Exam.jsx"));
const Lesson = lazy(() => import("./pages/Lesson.jsx"));
const EssayExam = lazy(() => import("./pages/EssayExam.jsx"));

export default function App() {
  return (
    <>
      <AppHeader />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mon/:slug" element={<Subject />} />
          {/* Ngữ văn is an essay paper with its own test page; this static path outranks the one below. */}
          <Route
            path="/mon/ngu-van/de/:examId"
            element={
              <Suspense fallback={<p className="muted">Đang tải…</p>}>
                <EssayExam slug="ngu-van" />
              </Suspense>
            }
          />
          <Route
            path="/mon/:slug/de/:examId"
            element={
              <Suspense fallback={<p className="muted">Đang tải…</p>}>
                <Exam />
              </Suspense>
            }
          />
          <Route
            path="/mon/:slug/bai/:lessonId"
            element={
              <Suspense fallback={<p className="muted">Đang tải…</p>}>
                <Lesson />
              </Suspense>
            }
          />
          <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

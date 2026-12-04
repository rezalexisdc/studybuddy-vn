import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { GRADES, subjectBySlug } from "../data/subjects.js";
import { EXAM_FORMATS, examsFor } from "../data/exams/index.js";
import { loadAttempt } from "../utils/examAttempt.js";
import { formatPoints } from "../utils/examScore.js";
import NotFound from "./NotFound.jsx";

export default function Subject() {
  const { slug } = useParams();
  const subject = subjectBySlug(slug);
  const exams = examsFor(slug);
  // "de" = the graduation-exam practice tests; shown first for subjects that have some.
  const [tab, setTab] = useState(exams.length ? "de" : 10);

  if (!subject) return <NotFound />;
  const format = EXAM_FORMATS[slug];

  return (
    <section className="subject" style={{ "--cover": subject.cover }}>
      <Link to="/" className="back">
        Tất cả các môn
      </Link>
      <h1>{subject.vi}</h1>
      <p className="tile-en">{subject.en}</p>

      <div className="grades" role="tablist" aria-label="Chọn lớp">
        {exams.length > 0 && (
          <button type="button" role="tab" aria-selected={tab === "de"} className="grade" onClick={() => setTab("de")}>
            Luyện đề thi tốt nghiệp
          </button>
        )}
        {GRADES.map((g) => (
          <button
            key={g}
            type="button"
            role="tab"
            aria-selected={tab === g}
            className="grade"
            onClick={() => setTab(g)}
          >
            Lớp {g}
          </button>
        ))}
      </div>

      {tab === "de" ? (
        <div role="tabpanel">
          <p className="exam-list-intro">
            Đề soạn theo cấu trúc đề thi tốt nghiệp THPT áp dụng từ năm 2025: {format.part1.count} câu trắc nghiệm nhiều
            lựa chọn, {format.part2.count} câu đúng sai và {format.part3.count} câu trả lời ngắn, làm trong{" "}
            {format.minutes} phút. Nộp bài xong bạn xem được điểm và lời giải từng câu.
          </p>
          <ul className="exam-list">
            {exams.map((exam) => (
              <ExamLink key={exam.id} slug={slug} exam={exam} />
            ))}
          </ul>
        </div>
      ) : (
        <div className="empty paper" role="tabpanel">
          <p>
            Bài học {subject.vi} lớp {tab} đang được soạn.
          </p>
          <p className="muted">Trong lúc chờ, bạn có thể xem các môn khác.</p>
          <Link to="/" className="btn btn-ink">
            Xem các môn khác
          </Link>
        </div>
      )}
    </section>
  );
}

function ExamLink({ slug, exam }) {
  const [attempt] = useState(() => loadAttempt(slug, exam.id));
  const status = !attempt
    ? "Chưa làm"
    : attempt.submittedAt
      ? `Đã làm, được ${formatPoints(attempt.score ?? 0)} điểm`
      : "Đang làm dở";
  return (
    <li>
      <Link to={`/mon/${slug}/de/${exam.id}`} className="tile exam-link">
        <span className="tile-vi">{exam.title}</span>
        <span className="tile-en">{status}</span>
      </Link>
    </li>
  );
}

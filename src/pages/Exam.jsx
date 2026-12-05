import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { subjectBySlug } from "../data/subjects.js";
import { EXAM_FORMATS } from "../data/examFormats.js";
import { findExam, loadCurriculum } from "../data/content.js";
import { answeredMap, formatPoints, scoreExam } from "../utils/examScore.js";
import { loadAttempt, saveAttempt } from "../utils/examAttempt.js";
import Question from "../components/Questions.jsx";
import NotFound from "./NotFound.jsx";
import "./Exam.css";

const ALL_PARTS = [
  { key: "part1", n: 1, kind: "choice", title: "Phần I. Trắc nghiệm nhiều lựa chọn", hint: "Mỗi câu chỉ chọn một phương án." },
  { key: "part2", n: 2, kind: "tf", title: "Phần II. Trắc nghiệm đúng sai", hint: "Với mỗi ý a), b), c), d), chọn Đúng hoặc Sai." },
  { key: "part3", n: 3, kind: "short", title: "Phần III. Trả lời ngắn", hint: "Điền kết quả là một số, tối đa 4 kí tự (kể cả dấu phẩy và dấu trừ)." },
];

const clock = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};

export default function Exam() {
  const { slug, examId } = useParams();
  const subject = subjectBySlug(slug);
  const meta = findExam(slug, examId);
  const [loaded, setLoaded] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!meta) return undefined;
    let current = true;
    // A test of one orientation (de-nn-01.js) names it in its heading; the orientation's title is in the curriculum.
    Promise.all([meta.load(), meta.track ? loadCurriculum(meta.subject) : null])
      .then(([m, curriculum]) => {
        const track = curriculum?.tracks?.find((t) => t.id === meta.track)?.title;
        if (current) setLoaded({ meta, exam: m.default, track });
      })
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [meta]);

  if (!subject || !meta || !EXAM_FORMATS[slug]) return <NotFound />;
  const exam = loaded?.meta === meta ? loaded.exam : null;

  return (
    <section className="exam">
      <Link to={`/mon/${slug}`} className="back">
        {subject.vi}: tất cả các đề
      </Link>
      {exam ? (
        <ExamRunner key={meta.id} subject={subject} meta={meta} track={loaded.track} exam={exam} format={EXAM_FORMATS[slug]} />
      ) : (
        <p className="exam-loading">{failed ? "Không tải được đề. Bạn kiểm tra mạng rồi thử lại nhé." : "Đang tải đề…"}</p>
      )}
    </section>
  );
}

function ExamRunner({ subject, meta, track, exam, format }) {
  // A mock test ("thi thử") is timed and marked at the end. A practice test ("đề luyện") has no clock and
  // lets the student check any question as they go.
  const timed = meta.kind === "mock";
  const duration = format.minutes * 60 * 1000;
  const PARTS = ALL_PARTS.filter((p) => format[p.key]);
  const [attempt, setAttempt] = useState(() => {
    const saved = loadAttempt(subject.slug, meta.id);
    // Time ran out while the page was closed: hand it in at the deadline.
    if (timed && saved && !saved.submittedAt && Date.now() - saved.startedAt >= duration) {
      return { ...saved, submittedAt: saved.startedAt + duration };
    }
    return saved;
  });
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  // The question list starts open where it sits beside the questions (desktop), closed on a phone.
  const [navOpen, setNavOpen] = useState(() => window.matchMedia("(min-width: 1000px)").matches);

  const doing = Boolean(timed && attempt && !attempt.submittedAt);
  const startedAt = attempt?.startedAt;

  useEffect(() => {
    const score = attempt?.submittedAt ? scoreExam(exam, format, attempt.answers).total : undefined;
    saveAttempt(subject.slug, meta.id, attempt && { ...attempt, score });
  }, [attempt, subject.slug, meta.id, exam, format]);

  useEffect(() => {
    if (!doing) return undefined;
    const tick = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t - startedAt >= duration) {
        setAttempt((a) => (a.submittedAt ? a : { ...a, submittedAt: a.startedAt + duration }));
        window.scrollTo(0, 0);
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [doing, startedAt, duration]);

  const start = () => {
    setNow(Date.now());
    setConfirming(false);
    setAttempt({ startedAt: Date.now(), answers: {} });
    window.scrollTo(0, 0);
  };
  const submit = () => {
    setConfirming(false);
    setAttempt((a) => ({ ...a, submittedAt: Date.now() }));
    window.scrollTo(0, 0);
  };
  const reveal = (key) => setAttempt((a) => ({ ...a, revealed: { ...a.revealed, [key]: true } }));
  const setAnswer = (key, value) => setAttempt((a) => ({ ...a, answers: { ...a.answers, [key]: value } }));

  const answers = useMemo(() => attempt?.answers ?? {}, [attempt]);
  const answered = useMemo(() => answeredMap(exam, answers), [exam, answers]);
  const total = PARTS.reduce((sum, p) => sum + format[p.key].count, 0);

  if (!attempt) {
    return (
      <div className="exam-intro">
        <h1>
          {meta.title}
          <span className="exam-subject">
            {" "}
            môn {subject.vi}
            {track && ` – ${track}`}
          </span>
        </h1>
        <p>
          Đề soạn theo cấu trúc đề thi tốt nghiệp THPT áp dụng từ năm 2025, gồm {total} câu, thang điểm 10.{" "}
          {timed
            ? `Đây là đề thi thử: bạn có ${format.minutes} phút, hết giờ bài sẽ tự nộp, nộp xong mới xem được đáp án.`
            : `Đây là đề luyện: không tính giờ (đề thi thật làm trong ${format.minutes} phút). Làm xong câu nào bạn có thể xem ngay đáp án và lời giải câu đó.`}
        </p>
        <table className="exam-table exam-format">
          <thead>
            <tr>
              <th scope="col">Phần</th>
              <th scope="col">Số câu</th>
              <th scope="col">Cách tính điểm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">I. Trắc nghiệm nhiều lựa chọn</th>
              <td>{format.part1.count}</td>
              <td>Mỗi câu đúng được {formatPoints(format.part1.each)} điểm.</td>
            </tr>
            <tr>
              <th scope="row">II. Trắc nghiệm đúng sai</th>
              <td>{format.part2.count}</td>
              <td>Mỗi câu có 4 ý. Đúng 1 ý được 0,1 điểm, 2 ý được 0,25 điểm, 3 ý được 0,5 điểm, cả 4 ý được 1 điểm.</td>
            </tr>
            {format.part3 && (
              <tr>
                <th scope="row">III. Trả lời ngắn</th>
                <td>{format.part3.count}</td>
                <td>Mỗi câu đúng được {formatPoints(format.part3.each)} điểm.</td>
              </tr>
            )}
          </tbody>
        </table>
        <p className="muted">
          Chuẩn bị giấy nháp và máy tính cầm tay. Bài làm được lưu trên máy này, nên lỡ tắt trang bạn vẫn làm tiếp
          được{timed ? ", nhưng đồng hồ không dừng lại" : ""}.
        </p>
        <button type="button" className="btn btn-ink exam-start" onClick={start}>
          Bắt đầu làm bài
        </button>
      </div>
    );
  }

  const done = Boolean(attempt.submittedAt);
  const score = done ? scoreExam(exam, format, answers) : null;
  const answeredCount = PARTS.reduce((sum, p) => sum + answered[p.key].filter(Boolean).length, 0);
  const left = startedAt + duration - now;

  return (
    <div className="exam-layout">
      <div className="exam-main">
        <h1>
          {meta.title}
          <span className="exam-subject">
            {" "}
            môn {subject.vi}
            {track && ` – ${track}`}
          </span>
        </h1>

        {done && (
          <div className="exam-result">
            <h2>
              Bạn được {formatPoints(score.total)} / 10 điểm
            </h2>
            <p className="muted" hidden={!timed}>
              Thời gian làm bài: {Math.max(1, Math.round((attempt.submittedAt - startedAt) / 60000))} phút.
            </p>
            <table className="exam-table">
              <thead>
                <tr>
                  <th scope="col">Phần</th>
                  <th scope="col">Kết quả</th>
                  <th scope="col">Điểm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">I. Nhiều lựa chọn</th>
                  <td>
                    Đúng {score.part1.correct.filter(Boolean).length}/{format.part1.count} câu
                  </td>
                  <td>
                    {formatPoints(score.part1.points)} / {score.part1.max}
                  </td>
                </tr>
                <tr>
                  <th scope="row">II. Đúng sai</th>
                  <td>
                    Đúng {score.part2.correct.reduce((a, b) => a + b, 0)}/{format.part2.count * format.part2.statements} ý
                  </td>
                  <td>
                    {formatPoints(score.part2.points)} / {score.part2.max}
                  </td>
                </tr>
                {format.part3 && (
                  <tr>
                    <th scope="row">III. Trả lời ngắn</th>
                    <td>
                      Đúng {score.part3.correct.filter(Boolean).length}/{format.part3.count} câu
                    </td>
                    <td>
                      {formatPoints(score.part3.points)} / {score.part3.max}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <p>Kéo xuống để xem đáp án và lời giải từng câu.</p>
          </div>
        )}

        {PARTS.map((part) => (
          <section key={part.key} className="exam-part" aria-labelledby={`part-${part.n}`}>
            <h2 id={`part-${part.n}`}>{part.title}</h2>
            <p className="muted exam-hint">{part.hint}</p>
            <ol className="exam-questions">
              {exam[part.key].map((q, i) => (
                <li key={i} id={`q-${part.n}-${i}`} className="exam-q">
                  <Question
                    q={q}
                    kind={part.kind}
                    label={`Câu ${i + 1}.`}
                    name={`${part.n}.${i}`}
                    answers={answers}
                    done={done || Boolean(attempt.revealed?.[`${part.n}.${i}`])}
                    onChange={setAnswer}
                  />
                  {!timed && !done && !attempt.revealed?.[`${part.n}.${i}`] && (
                    <button type="button" className="btn btn-quiet exam-check" onClick={() => reveal(`${part.n}.${i}`)}>
                      Xem đáp án câu này
                    </button>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <aside className="exam-panel" aria-label="Điều khiển bài làm">
        <div className="exam-panel-row">
          {done ? (
            <p className="exam-clock">{formatPoints(score.total)} điểm</p>
          ) : !timed ? (
            <p className="exam-clock exam-clock-off">Luyện tập</p>
          ) : (
            <p className="exam-clock" data-low={left < 5 * 60 * 1000 || undefined}>
              <span className="visually-hidden">Thời gian còn lại </span>
              {clock(left)}
            </p>
          )}
          {!done && (
            <p className="exam-count">
              Đã làm {answeredCount}/{total}
            </p>
          )}
          {done ? (
            <button type="button" className="btn btn-ink" onClick={start}>
              Làm lại
            </button>
          ) : (
            <button type="button" className="btn btn-ink" onClick={() => setConfirming(true)}>
              Nộp bài
            </button>
          )}
        </div>

        {confirming && !done && (
          <div className="exam-confirm" role="alertdialog" aria-label="Xác nhận nộp bài">
            <p>
              {answeredCount < total
                ? `Bạn còn ${total - answeredCount} câu chưa làm xong. Nộp bài luôn chứ?`
                : "Bạn chắc chắn muốn nộp bài?"}
            </p>
            <div className="exam-confirm-actions">
              <button type="button" className="btn btn-ink" onClick={submit}>
                Nộp bài
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => setConfirming(false)}>
                Làm tiếp
              </button>
            </div>
          </div>
        )}

        <details className="exam-nav" open={navOpen} onToggle={(e) => setNavOpen(e.currentTarget.open)}>
          <summary>Danh sách câu hỏi</summary>
          {PARTS.map((part) => (
            <div key={part.key} className="exam-nav-part">
              <p>Phần {"I".repeat(part.n)}</p>
              <ul>
                {exam[part.key].map((_, i) => {
                  const state = done ? resultState(score[part.key].correct[i], format) : answered[part.key][i] ? "answered" : "empty";
                  return (
                    <li key={i}>
                      <a
                        href={`#q-${part.n}-${i}`}
                        data-state={state}
                        // On a phone the open list covers the questions, so fold it away after a jump.
                        onClick={() => window.matchMedia("(min-width: 1000px)").matches || setNavOpen(false)}
                        aria-label={`Phần ${part.n}, câu ${i + 1}: ${STATE_LABEL[state]}`}>
                        {i + 1}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </details>
      </aside>
    </div>
  );
}

const STATE_LABEL = { answered: "đã làm", empty: "chưa làm", right: "đúng", partial: "đúng một phần", wrong: "sai" };

// Part I/III give true/false per question; Part II gives how many statements were right.
function resultState(correct, format) {
  if (typeof correct === "boolean") return correct ? "right" : "wrong";
  if (correct === format.part2.statements) return "right";
  return correct > 0 ? "partial" : "wrong";
}

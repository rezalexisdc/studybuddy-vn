import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { subjectBySlug } from "../data/subjects.js";
import { ESSAY_FORMATS } from "../data/examFormats.js";
import { findExam } from "../data/content.js";
import { formatPoints } from "../utils/examScore.js";
import { loadAttempt, saveAttempt } from "../utils/examAttempt.js";
import StepPlayer from "../components/StepPlayer.jsx";
import NotFound from "./NotFound.jsx";
import "./Exam.css";
import "./EssayExam.css";

// Essay paper (Ngữ văn): a reading passage with open questions, then two pieces of writing. Nothing is marked
// automatically. After hand-in the student marks their own work against the marking guide, criterion by
// criterion, with an outline (played step by step) and a sample answer beside it.
// Data format: src/data/README.md, "Essay tests".

const STEP = 0.25;

const clock = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  const h = Math.floor(s / 3600);
  return `${h ? `${h}:` : ""}${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
};

// In Vietnamese a "chữ" is one syllable, so counting space-separated tokens is the count teachers use.
const countWords = (text) => (text?.trim() ? text.trim().split(/\s+/).length : 0);

/** The paper as one flat list of things to answer: 5 reading questions, then the 2 writing tasks. */
function itemsOf(exam) {
  return [
    ...exam.reading.questions.map((q, i) => ({ ...q, key: `r${i}`, part: "reading", label: `Câu ${i + 1}` })),
    ...exam.writing.map((q, i) => ({ ...q, key: `w${i}`, part: "writing", label: `Câu ${i + 1}` })),
  ];
}

const markKey = (item, i) => `${item.key}.${i}`;
const itemMarks = (item, marks) => item.guide.map((_, i) => marks?.[markKey(item, i)]);
const itemScore = (item, marks) => itemMarks(item, marks).reduce((sum, m) => sum + (m ?? 0), 0);
const itemMarked = (item, marks) => itemMarks(item, marks).every((m) => m !== undefined);

export default function EssayExam({ slug: fixedSlug }) {
  const params = useParams();
  const slug = fixedSlug ?? params.slug;
  const subject = subjectBySlug(slug);
  const format = ESSAY_FORMATS[slug];
  const meta = findExam(slug, params.examId);
  const [loaded, setLoaded] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!meta) return undefined;
    let current = true;
    meta
      .load()
      .then((m) => current && setLoaded({ meta, exam: m.default }))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [meta]);

  if (!subject || !meta || !format) return <NotFound />;
  const exam = loaded?.meta === meta ? loaded.exam : null;

  return (
    <section className="exam essay">
      <Link to={`/mon/${slug}`} className="back">
        {subject.vi}: tất cả các đề
      </Link>
      {exam ? (
        <EssayRunner key={meta.id} subject={subject} meta={meta} exam={exam} format={format} />
      ) : (
        <p className="exam-loading">{failed ? "Không tải được đề. Bạn kiểm tra mạng rồi thử lại nhé." : "Đang tải đề…"}</p>
      )}
    </section>
  );
}

function EssayRunner({ subject, meta, exam, format }) {
  const timed = meta.kind === "mock";
  const duration = format.minutes * 60 * 1000;
  const items = itemsOf(exam);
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
  const [navOpen, setNavOpen] = useState(() => window.matchMedia("(min-width: 1000px)").matches);
  const passageDialog = useRef(null);

  const doing = Boolean(timed && attempt && !attempt.submittedAt);
  const startedAt = attempt?.startedAt;

  useEffect(() => {
    saveAttempt(subject.slug, meta.id, attempt);
  }, [attempt, subject.slug, meta.id]);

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
  const setAnswer = (key, value) => setAttempt((a) => ({ ...a, answers: { ...a.answers, [key]: value } }));
  const reveal = (key) => setAttempt((a) => ({ ...a, revealed: { ...a.revealed, [key]: true } }));
  // The saved `score` is what the subject page shows; it exists once the student has marked something.
  const setMark = (key, value) =>
    setAttempt((a) => {
      const marks = { ...a.marks, [key]: value };
      return { ...a, marks, score: items.reduce((sum, item) => sum + itemScore(item, marks), 0) };
    });

  if (!attempt) return <Intro subject={subject} meta={meta} format={format} timed={timed} exam={exam} onStart={start} />;

  const done = Boolean(attempt.submittedAt);
  const answers = attempt.answers ?? {};
  const marks = attempt.marks ?? {};
  const written = items.filter((item) => answers[item.key]?.trim()).length;
  const markedCount = items.filter((item) => itemMarked(item, marks)).length;
  const total = items.reduce((sum, item) => sum + itemScore(item, marks), 0);
  const left = startedAt + duration - now;
  const reading = items.filter((item) => item.part === "reading");
  const writing = items.filter((item) => item.part === "writing");
  const sumPoints = (list) => list.reduce((sum, item) => sum + item.points, 0);

  const renderItem = (item) => {
    const open = done || Boolean(attempt.revealed?.[item.key]);
    return (
      <li key={item.key} id={`q-${item.key}`} className="exam-q essay-item" data-open={open || undefined}>
        <div className="essay-ask">
          <p className="exam-q-text essay-q">
            <strong>
              {item.label} ({formatPoints(item.points)} điểm).
            </strong>{" "}
            {item.q}
          </p>
          {item.passage && <Passage passage={item.passage} />}
          <AnswerBox item={item} value={answers[item.key] ?? ""} locked={open} onChange={setAnswer} />
          {!timed && !open && (
            <button type="button" className="btn btn-quiet exam-check" onClick={() => reveal(item.key)}>
              Xem hướng dẫn chấm câu này
            </button>
          )}
        </div>
        {open && <Marking item={item} marks={marks} onMark={setMark} />}
      </li>
    );
  };

  return (
    <div className="exam-layout">
      <div className="exam-main">
        <h1>
          {meta.title}
          <span className="exam-subject"> môn {subject.vi}</span>
        </h1>

        {done && (
          <div className="exam-result">
            <h2>
              {markedCount === 0
                ? "Đã nộp bài. Giờ bạn là người chấm"
                : `Điểm bạn tự chấm: ${formatPoints(total)} / 10`}
            </h2>
            <p className="muted" hidden={!timed}>
              Thời gian làm bài: {Math.max(1, Math.round((attempt.submittedAt - startedAt) / 60000))} phút.
            </p>
            <p className="essay-result-text">
              Với từng câu, đọc lại bài làm của mình, so với hướng dẫn chấm rồi cho điểm từng ý. Hãy chấm chặt tay như
              một giám khảo: ý nào bài làm không viết ra thì không có điểm. Đã chấm {markedCount}/{items.length} câu.
            </p>
            <table className="exam-table">
              <thead>
                <tr>
                  <th scope="col">Phần</th>
                  <th scope="col">Điểm tự chấm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">I. Đọc hiểu</th>
                  <td>
                    {formatPoints(reading.reduce((sum, item) => sum + itemScore(item, marks), 0))} / {formatPoints(sumPoints(reading))}
                  </td>
                </tr>
                {writing.map((item, i) => (
                  <tr key={item.key}>
                    <th scope="row">
                      II. Viết, câu {i + 1} ({item.words >= 400 ? "bài văn" : "đoạn văn"})
                    </th>
                    <td>
                      {formatPoints(itemScore(item, marks))} / {formatPoints(item.points)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <section className="exam-part" aria-labelledby="part-reading">
          <h2 id="part-reading">I. Đọc hiểu ({formatPoints(sumPoints(reading))} điểm)</h2>
          <div className="essay-read">
            <div className="essay-read-text">
              <Passage passage={exam.reading.passage} />
            </div>
            <div className="essay-read-questions">
              <p className="essay-lead">Thực hiện các yêu cầu:</p>
              <ol className="exam-questions">{reading.map(renderItem)}</ol>
            </div>
          </div>
        </section>

        <section className="exam-part" aria-labelledby="part-writing">
          <h2 id="part-writing">II. Viết ({formatPoints(sumPoints(writing))} điểm)</h2>
          <ol className="exam-questions essay-writing">{writing.map(renderItem)}</ol>
        </section>
      </div>

      <aside className="exam-panel" aria-label="Điều khiển bài làm">
        <div className="exam-panel-row">
          {done ? (
            <p className="exam-clock">{markedCount ? `${formatPoints(total)} điểm` : "Tự chấm"}</p>
          ) : !timed ? (
            <p className="exam-clock exam-clock-off">Luyện tập</p>
          ) : (
            <p className="exam-clock" data-low={left < 10 * 60 * 1000 || undefined}>
              <span className="visually-hidden">Thời gian còn lại </span>
              {clock(left)}
            </p>
          )}
          <p className="exam-count">{done ? `Đã chấm ${markedCount}/${items.length}` : `Đã viết ${written}/${items.length}`}</p>
          {done ? (
            <button type="button" className="btn btn-ink" onClick={() => setConfirming(true)}>
              Làm lại
            </button>
          ) : (
            <button type="button" className="btn btn-ink" onClick={() => setConfirming(true)}>
              Nộp bài
            </button>
          )}
        </div>

        {confirming && (
          <div className="exam-confirm" role="alertdialog" aria-label={done ? "Xác nhận làm lại" : "Xác nhận nộp bài"}>
            <p>
              {done
                ? "Làm lại sẽ xoá bài viết và điểm tự chấm của lần này. Bạn chắc chứ?"
                : written < items.length
                  ? `Bạn còn ${items.length - written} câu chưa viết. Nộp bài luôn chứ?`
                  : "Nộp bài rồi sẽ không sửa được nữa. Bạn chắc chắn muốn nộp?"}
            </p>
            <div className="exam-confirm-actions">
              <button type="button" className="btn btn-ink" onClick={done ? start : submit}>
                {done ? "Làm lại từ đầu" : "Nộp bài"}
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => setConfirming(false)}>
                {done ? "Thôi, giữ lại" : "Viết tiếp"}
              </button>
            </div>
          </div>
        )}

        <button type="button" className="btn btn-quiet essay-peek" onClick={() => passageDialog.current?.showModal()}>
          Mở văn bản đọc hiểu
        </button>

        <details className="exam-nav" open={navOpen} onToggle={(e) => setNavOpen(e.currentTarget.open)}>
          <summary>Danh sách câu hỏi</summary>
          {[
            { title: "Đọc hiểu", list: reading },
            { title: "Viết", list: writing },
          ].map((group) => (
            <div key={group.title} className="exam-nav-part essay-nav-part">
              <p>{group.title}</p>
              <ul>
                {group.list.map((item, i) => {
                  const state = done
                    ? itemMarked(item, marks) ? "answered" : "empty"
                    : answers[item.key]?.trim() ? "answered" : "empty";
                  const stateLabel = done ? (state === "answered" ? "đã chấm" : "chưa chấm") : state === "answered" ? "đã viết" : "chưa viết";
                  return (
                    <li key={item.key}>
                      <a
                        href={`#q-${item.key}`}
                        data-state={state}
                        onClick={() => window.matchMedia("(min-width: 1000px)").matches || setNavOpen(false)}
                        aria-label={`${group.title}, câu ${i + 1}: ${stateLabel}`}>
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

      {/* The passage in a sheet, so it can be re-read from any question without scrolling back up. */}
      <dialog ref={passageDialog} className="essay-sheet" aria-label="Văn bản đọc hiểu">
        <div className="essay-sheet-body">
          <Passage passage={exam.reading.passage} />
        </div>
        <form method="dialog" className="essay-sheet-close">
          <button type="submit" className="btn btn-ink">
            Đóng, viết tiếp
          </button>
        </form>
      </dialog>
    </div>
  );
}

function Intro({ subject, meta, format, timed, exam, onStart }) {
  const [paragraph, essay] = exam.writing;
  return (
    <div className="exam-intro">
      <h1>
        {meta.title}
        <span className="exam-subject"> môn {subject.vi}</span>
      </h1>
      <p>
        Đề tự luận soạn theo cấu trúc đề thi tốt nghiệp THPT áp dụng từ năm 2025, thang điểm 10. Văn bản trong đề
        nằm ngoài sách giáo khoa, giống như đề thi thật.{" "}
        {timed
          ? `Đây là đề thi thử: bạn có ${format.minutes} phút, hết giờ bài sẽ tự nộp. Nộp xong bạn tự chấm theo hướng dẫn chấm.`
          : `Đây là đề luyện: không tính giờ (đề thi thật làm trong ${format.minutes} phút). Viết xong câu nào bạn có thể mở ngay hướng dẫn chấm, dàn ý và bài mẫu của câu đó.`}
      </p>
      <table className="exam-table exam-format">
        <thead>
          <tr>
            <th scope="col">Phần</th>
            <th scope="col">Yêu cầu</th>
            <th scope="col">Điểm</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">I. Đọc hiểu</th>
            <td>Đọc một văn bản và trả lời {exam.reading.questions.length} câu hỏi ngắn.</td>
            <td>{formatPoints(exam.reading.questions.reduce((sum, q) => sum + q.points, 0))}</td>
          </tr>
          <tr>
            <th scope="row">II. Viết, câu 1</th>
            <td>Viết đoạn văn nghị luận khoảng {paragraph.words} chữ.</td>
            <td>{formatPoints(paragraph.points)}</td>
          </tr>
          <tr>
            <th scope="row">II. Viết, câu 2</th>
            <td>Viết bài văn nghị luận khoảng {essay.words} chữ.</td>
            <td>{formatPoints(essay.points)}</td>
          </tr>
        </tbody>
      </table>
      <p className="muted">
        Bạn gõ bài ngay trên trang, hoặc viết tay ra giấy như thi thật rồi nộp bài để xem hướng dẫn chấm. Bài làm
        được lưu trên máy này, nên lỡ tắt trang bạn vẫn viết tiếp được{timed ? ", nhưng đồng hồ không dừng lại" : ""}.
      </p>
      <button type="button" className="btn btn-ink exam-start" onClick={onStart}>
        Bắt đầu làm bài
      </button>
    </div>
  );
}

/** A text to read: prose paragraphs, or verse (line breaks kept, one array item per stanza). */
function Passage({ passage }) {
  return (
    <figure className="essay-passage" data-verse={passage.verse || undefined}>
      {passage.lead && <p className="essay-lead">{passage.lead}</p>}
      <div className="essay-passage-text">
        {passage.title && <p className="essay-passage-title">{passage.title}</p>}
        {passage.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {passage.source && <figcaption className="essay-source">{passage.source}</figcaption>}
      {passage.notes?.length > 0 && (
        <ul className="essay-notes">
          {passage.notes.map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      )}
    </figure>
  );
}

function AnswerBox({ item, value, locked, onChange }) {
  const words = countWords(value);
  const id = `answer-${item.key}`;
  if (locked) {
    return (
      <div className="essay-yours">
        <p className="essay-label">Bài làm của bạn{item.words ? ` (${words} chữ)` : ""}</p>
        {value.trim() ? (
          <p className="essay-yours-text">{value}</p>
        ) : (
          <p className="muted">Bạn chưa gõ gì ở câu này. Nếu viết ra giấy, hãy đặt bài cạnh hướng dẫn chấm để tự chấm.</p>
        )}
      </div>
    );
  }
  return (
    <div className="essay-answer">
      <label className="essay-label" htmlFor={id}>
        Bài làm
      </label>
      <textarea
        id={id}
        rows={3}
        data-size={item.words ? (item.words >= 400 ? "essay" : "paragraph") : undefined}
        value={value}
        onChange={(e) => onChange(item.key, e.target.value)}
        placeholder={item.words ? `Viết khoảng ${item.words} chữ…` : "Viết câu trả lời…"}
      />
      {item.words && (
        <p className="essay-count" aria-live="off">
          {words} / khoảng {item.words} chữ
        </p>
      )}
    </div>
  );
}

/** Self-marking for one question: the guide with a points stepper per criterion, the outline, a sample answer. */
function Marking({ item, marks, onMark }) {
  const single = item.guide.length === 1;
  return (
    <div className="essay-marking">
      <h3>Hướng dẫn chấm</h3>
      <ul className="essay-guide">
        {item.guide.map((g, i) => {
          const key = markKey(item, i);
          const mark = marks[key];
          const set = (v) => onMark(key, Math.min(g.points, Math.max(0, v)));
          return (
            <li key={i}>
              <p className="essay-guide-text">{g.text}</p>
              <div className="essay-stepper" role="group" aria-label={`Điểm bạn tự cho ý ${i + 1}`}>
                <button type="button" onClick={() => set((mark ?? 0) - STEP)} disabled={mark === 0} aria-label="Bớt 0,25 điểm">
                  −
                </button>
                <output data-unset={mark === undefined || undefined}>
                  {mark === undefined ? "Chưa chấm" : formatPoints(mark)}
                  <span> / {formatPoints(g.points)}</span>
                </output>
                <button type="button" onClick={() => set((mark ?? 0) + STEP)} disabled={mark === g.points} aria-label="Thêm 0,25 điểm">
                  +
                </button>
                <button type="button" className="essay-full" onClick={() => set(g.points)} aria-pressed={mark === g.points}>
                  Đủ ý
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {!single && (
        <p className="essay-item-total">
          Câu này bạn được {formatPoints(itemScore(item, marks))} / {formatPoints(item.points)} điểm.
        </p>
      )}
      {item.outline?.length > 0 && <StepPlayer steps={item.outline} title={item.words ? "Dàn ý từng bước" : "Cách làm từng bước"} />}
      {item.sample && (
        <details className="essay-sample">
          <summary>{item.words ? "Đọc bài viết mẫu" : "Xem câu trả lời mẫu"}</summary>
          <p>{item.sample}</p>
          {item.words && <p className="muted">Bài mẫu dài {countWords(item.sample)} chữ. Đây chỉ là một cách viết, không phải đáp án duy nhất.</p>}
        </details>
      )}
    </div>
  );
}

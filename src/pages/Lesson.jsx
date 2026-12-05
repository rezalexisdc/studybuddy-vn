import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { subjectBySlug } from "../data/subjects.js";
import { loadLesson } from "../data/content.js";
import { isAnswered } from "../utils/examScore.js";
import { isLessonDone, setLessonDone } from "../utils/lessonDone.js";
import MathText from "../components/MathText.jsx";
import Figure from "../components/Figure.jsx";
import StepPlayer from "../components/StepPlayer.jsx";
import Question, { DataTable } from "../components/Questions.jsx";
import NotFound from "./NotFound.jsx";
import "./Exam.css";
import "./Lesson.css";

// One lesson (/mon/:slug/bai/:lessonId). Format: src/data/README.md.
export default function Lesson() {
  const { slug, lessonId } = useParams();
  const subject = subjectBySlug(slug);
  const [loaded, setLoaded] = useState(null);

  useEffect(() => {
    let current = true;
    loadLesson(slug, lessonId)
      .then((lesson) => current && setLoaded({ id: `${slug}/${lessonId}`, lesson }))
      .catch(() => current && setLoaded({ id: `${slug}/${lessonId}`, lesson: null }));
    return () => {
      current = false;
    };
  }, [slug, lessonId]);

  if (!subject) return <NotFound />;
  const ready = loaded?.id === `${slug}/${lessonId}`;
  if (ready && !loaded.lesson) return <NotFound />;

  return (
    <section className="exam lesson">
      <Link to={`/mon/${slug}`} className="back">
        {subject.vi}: lộ trình học
      </Link>
      {ready ? (
        <LessonBody key={loaded.id} slug={slug} lessonId={lessonId} lesson={loaded.lesson} />
      ) : (
        <p className="exam-loading">Đang tải bài học…</p>
      )}
    </section>
  );
}

function LessonBody({ slug, lessonId, lesson }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [finished, setFinished] = useState(() => isLessonDone(slug, lessonId));
  const practice = lesson.practice ?? [];

  const toggleFinished = () => {
    setLessonDone(slug, lessonId, !finished);
    setFinished(!finished);
  };

  return (
    <>
      <MathText as="h1" text={lesson.title} />
      {lesson.goals?.length > 0 && (
        <div className="lesson-goals">
          <h2>Học xong bài này, bạn sẽ</h2>
          <ul>
            {lesson.goals.map((goal, i) => (
              <li key={i}>
                <MathText text={goal} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="lesson-blocks">
        {lesson.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>

      {practice.length > 0 && (
        <section className="exam-part">
          <h2>Luyện tập</h2>
          <p className="muted exam-hint">Làm xong câu nào, bấm kiểm tra để xem đáp án và lời giải câu đó.</p>
          <ol className="exam-questions">
            {practice.map((q, i) => {
              const name = String(i);
              return (
                <li key={i} className="exam-q">
                  <Question
                    q={q}
                    kind={q.kind}
                    label={`Câu ${i + 1}.`}
                    name={name}
                    answers={answers}
                    done={Boolean(checked[name])}
                    onChange={(key, value) => setAnswers((a) => ({ ...a, [key]: value }))}
                  />
                  {!checked[name] && (
                    <button
                      type="button"
                      className="btn btn-ink exam-check"
                      disabled={!isAnswered(q, q.kind, name, answers)}
                      onClick={() => setChecked((c) => ({ ...c, [name]: true }))}
                    >
                      Kiểm tra
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <div className="lesson-end">
        <button type="button" className={finished ? "btn btn-quiet" : "btn btn-ink"} onClick={toggleFinished}>
          {finished ? "✓ Đã học xong (bấm để bỏ đánh dấu)" : "Đánh dấu đã học xong"}
        </button>
        <Link to={`/mon/${slug}`} className="btn btn-quiet">
          Về lộ trình học
        </Link>
      </div>
    </>
  );
}

function Block({ block }) {
  switch (block.type) {
    case "heading":
      return <MathText as="h2" className="lesson-heading" text={block.text} />;
    case "text":
      return <MathText as="p" className="lesson-text" text={block.text} />;
    case "list":
      return (
        <ul className="lesson-list">
          {block.items.map((item, i) => (
            <li key={i}>
              <MathText text={item} />
            </li>
          ))}
        </ul>
      );
    case "key":
      // A rule, definition or formula to remember.
      return (
        <div className="lesson-key">
          {block.title && <MathText as="p" className="lesson-key-title" text={block.title} />}
          <MathText as="p" text={block.text} />
        </div>
      );
    case "example":
      return (
        <div className="lesson-example">
          <p className="exam-q-text">
            <strong>
              <MathText text={block.title ?? "Ví dụ."} />
            </strong> <MathText text={block.q} />
          </p>
          {block.figure && <Figure svg={block.figure} />}
          {block.table && <DataTable table={block.table} />}
          <StepPlayer steps={block.steps} />
        </div>
      );
    case "figure":
      return <Figure svg={block.svg} caption={block.caption} />;
    case "table":
      return <DataTable table={block.table} />;
    default:
      return null;
  }
}

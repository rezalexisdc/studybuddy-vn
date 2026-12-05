import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { GRADES, subjectBySlug } from "../data/subjects.js";
import { EXAM_FORMATS, ESSAY_FORMATS } from "../data/examFormats.js";
import { examsFor, hasLesson, loadCurriculum } from "../data/content.js";
import { loadAttempt } from "../utils/examAttempt.js";
import { isLessonDone } from "../utils/lessonDone.js";
import { formatPoints } from "../utils/examScore.js";
import NotFound from "./NotFound.jsx";

// Subject page: the road map. One tab per grade (chapters and lessons from the subject's curriculum.js)
// and an "Ôn thi tốt nghiệp" tab (exam preparation stages, practice tests, mock tests).
// A subject with two orientations (curriculum.tracks: Tin học, Công nghệ) gets a switch above the tabs; the
// student's pick is remembered, and chapters, stages and tests of the other orientation are hidden.
export default function Subject() {
  const { slug } = useParams();
  const subject = subjectBySlug(slug);
  const [tab, setTab] = useState(examsFor(slug).length ? "thi" : 10);
  const [loaded, setLoaded] = useState(null);
  const [picked, setPicked] = useState({});

  useEffect(() => {
    let current = true;
    loadCurriculum(slug)
      .then((curriculum) => current && setLoaded({ slug, curriculum }))
      .catch(() => current && setLoaded({ slug, curriculum: null }));
    return () => {
      current = false;
    };
  }, [slug]);

  if (!subject) return <NotFound />;
  const ready = loaded?.slug === slug;
  const curriculum = ready ? loaded.curriculum : null;
  const tracks = curriculum?.tracks ?? [];
  const track = tracks.find((t) => t.id === (picked[slug] ?? savedTrack(slug))) ?? tracks[0];
  const pickTrack = (id) => {
    setPicked((p) => ({ ...p, [slug]: id }));
    saveTrack(slug, id);
  };
  const mine = (item) => !track || !item.track || item.track === track.id;
  const exams = examsFor(slug);

  return (
    <section className="subject" style={{ "--cover": subject.cover }}>
      <Link to="/" className="back">
        Tất cả các môn
      </Link>
      <h1>{subject.vi}</h1>
      <p className="tile-en">{subject.en}</p>

      {tracks.length > 1 && <TrackSwitch tracks={tracks} track={track} onPick={pickTrack} />}

      <div className="grades" role="tablist" aria-label="Chọn lớp hoặc ôn thi">
        {GRADES.map((g) => (
          <button key={g} type="button" role="tab" aria-selected={tab === g} className="grade" onClick={() => setTab(g)}>
            Lớp {g}
          </button>
        ))}
        <button type="button" role="tab" aria-selected={tab === "thi"} className="grade" onClick={() => setTab("thi")}>
          Ôn thi tốt nghiệp
        </button>
      </div>

      <div role="tabpanel">
        {!ready ? (
          <p className="muted">Đang tải…</p>
        ) : tab === "thi" ? (
          <ExamPrep slug={slug} subject={subject} exams={exams} prep={curriculum?.examPrep} track={track} tracks={tracks} mine={mine} />
        ) : curriculum?.grades?.[tab]?.some(mine) ? (
          <Chapters slug={slug} chapters={curriculum.grades[tab].filter(mine)} />
        ) : (
          <ComingSoon text={`Bài học ${subject.vi} lớp ${tab} đang được soạn.`} />
        )}
      </div>
    </section>
  );
}

const trackKey = (slug) => `sb.track.${slug}`;
function savedTrack(slug) {
  try {
    return localStorage.getItem(trackKey(slug));
  } catch {
    return null;
  }
}
function saveTrack(slug, id) {
  try {
    localStorage.setItem(trackKey(slug), id);
  } catch {
    // Private mode or storage full: the pick still holds for this visit.
  }
}

function TrackSwitch({ tracks, track, onPick }) {
  return (
    <fieldset className="tracks">
      <legend>Định hướng bạn học</legend>
      <div className="tracks-options">
        {tracks.map((t) => (
          <label key={t.id} className="tracks-option">
            <input type="radio" name="track" value={t.id} checked={t.id === track.id} onChange={() => onPick(t.id)} />
            {t.title}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ComingSoon({ text }) {
  return (
    <div className="empty paper">
      <p>{text}</p>
      <p className="muted">Trong lúc chờ, bạn có thể xem các môn khác.</p>
      <Link to="/" className="btn btn-ink">
        Xem các môn khác
      </Link>
    </div>
  );
}

function Chapters({ slug, chapters }) {
  return (
    <div className="chapters">
      {chapters.map((chapter, i) => (
        <section key={i} className="chapter">
          <h2>{chapter.title}</h2>
          <LessonLinks slug={slug} lessons={chapter.lessons} />
        </section>
      ))}
    </div>
  );
}

// A lesson is a link once its file exists; until then it is listed as coming.
function LessonLinks({ slug, lessons }) {
  return (
    <ol className="lesson-links">
      {lessons.map((lesson) => (
        <li key={lesson.id}>
          {hasLesson(slug, lesson.id) ? (
            <Link to={`/mon/${slug}/bai/${lesson.id}`} className="tile lesson-link">
              <span className="lesson-link-title">{lesson.title}</span>
              <span className="tile-en">{isLessonDone(slug, lesson.id) ? "✓ Đã học xong" : "Vào học"}</span>
            </Link>
          ) : (
            <span className="tile lesson-link lesson-link-soon">
              <span className="lesson-link-title">{lesson.title}</span>
              <span className="tile-en">Sắp có</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function ExamPrep({ slug, subject, exams, prep, track, tracks, mine }) {
  const format = EXAM_FORMATS[slug];
  const essay = ESSAY_FORMATS[slug]; // essay paper (Ngữ văn): written answers, marked by the student
  const stages = (prep?.stages ?? []).filter(mine);
  // Tests of the student's orientation; if it has none yet, the tests it borrows (track.testsFrom), with a note.
  let shown = exams.filter(mine);
  const borrowed = track && !exams.some((e) => e.track === track.id) && track.testsFrom;
  if (borrowed) shown = exams.filter((e) => !e.track || e.track === track.testsFrom);
  const lender = borrowed && tracks.find((t) => t.id === track.testsFrom);
  const practice = shown.filter((e) => e.kind === "practice");
  const mock = shown.filter((e) => e.kind === "mock");
  const missing = track && exams.length > 0 && shown.length === 0;
  if (!prep && exams.length === 0) return <ComingSoon text={`Phần ôn thi tốt nghiệp môn ${subject.vi} đang được soạn.`} />;

  return (
    <div className="chapters">
      {prep && (
        <section className="chapter">
          <h2>Lộ trình ôn thi</h2>
          {prep.intro && <p className="exam-list-intro">{prep.intro}</p>}
          <ol className="prep-stages">
            {stages.map((stage, i) => (
              <li key={i}>
                <h3>
                  Chặng {i + 1}. {stage.title}
                </h3>
                {stage.text && <p>{stage.text}</p>}
                {stage.lessons?.length > 0 && <LessonLinks slug={slug} lessons={stage.lessons} />}
              </li>
            ))}
          </ol>
        </section>
      )}

      {lender && (
        <section className="chapter">
          <h2>Đề cho định hướng {track.title}</h2>
          <p className="exam-list-intro">
            Chưa có đề riêng cho định hướng {track.title}. Các đề dưới đây là đề định hướng {lender.title}.{" "}
            {track.testsNote}
          </p>
        </section>
      )}

      {missing && (
        <section className="chapter">
          <h2>Đề cho định hướng {track.title}</h2>
          <p className="exam-list-intro">
            Đề luyện và đề thi thử cho định hướng {track.title} đang được soạn. Các đề đã có trên trang này là đề định
            hướng khác, hỏi nội dung khác với đề bạn sẽ thi.
          </p>
        </section>
      )}

      {practice.length > 0 && (
        <section className="chapter">
          <h2>Đề luyện</h2>
          <p className="exam-list-intro">
            Đề theo cấu trúc đề thi tốt nghiệp THPT áp dụng từ năm 2025
            {format ? `, gồm ${format.part1.count + format.part2.count + (format.part3?.count ?? 0)} câu` : ""}.{" "}
            {essay
              ? "Không tính giờ: viết xong câu nào bạn mở được ngay hướng dẫn chấm, dàn ý từng bước và bài mẫu của câu đó."
              : "Không tính giờ: làm xong câu nào bạn xem được ngay đáp án và lời giải từng bước của câu đó."}
          </p>
          <ul className="exam-list">
            {practice.map((exam) => (
              <ExamLink key={exam.id} slug={slug} exam={exam} />
            ))}
          </ul>
        </section>
      )}

      {mock.length > 0 && (
        <section className="chapter">
          <h2>Đề thi thử</h2>
          <p className="exam-list-intro">
            Làm như thi thật{format || essay ? `: ${(format ?? essay).minutes} phút` : ""}, hết giờ bài tự nộp.{" "}
            {essay
              ? "Nộp bài xong bạn tự chấm theo hướng dẫn chấm, có dàn ý và bài mẫu để so."
              : "Nộp bài xong bạn xem được điểm, đáp án và lời giải."}
          </p>
          <ul className="exam-list">
            {mock.map((exam) => (
              <ExamLink key={exam.id} slug={slug} exam={exam} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function ExamLink({ slug, exam }) {
  const [attempt] = useState(() => loadAttempt(slug, exam.id));
  const status = !attempt
    ? "Chưa làm"
    : attempt.submittedAt
      ? attempt.score === undefined && ESSAY_FORMATS[slug]
        ? "Đã nộp, chờ bạn tự chấm"
        : `Đã làm, được ${formatPoints(attempt.score ?? 0)} điểm`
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

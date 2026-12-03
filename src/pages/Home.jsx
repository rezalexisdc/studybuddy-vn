import { Link } from "react-router-dom";
import { SUBJECTS } from "../data/subjects.js";
import SubjectShowcase from "../components/SubjectShowcase.jsx";

// Deliberately plain (reset on 3 Dec 2026): the owner is choosing a new design from their own references.
// Content only: what the site is, and the subjects.
function SubjectTile({ s }) {
  return (
    <li>
      <Link to={`/mon/${s.slug}`} className="tile">
        <span className="tile-vi">{s.vi}</span>
        <span className="tile-en">{s.en}</span>
      </Link>
    </li>
  );
}

export default function Home() {
  const core = SUBJECTS.filter((s) => s.group === "core");
  const electives = SUBJECTS.filter((s) => s.group === "elective");

  return (
    <>
      <SubjectShowcase />

      <section className="home-intro">
        <h1>Học cùng bạn, mỗi ngày một chút.</h1>
        <p>Bài học, bài tập và đề ôn thi cho tất cả các môn lớp 10, 11 và 12.</p>
      </section>

      <section className="subjects" aria-label="Môn học">
        <div className="group">
          <h3>Môn bắt buộc</h3>
          <ul className="tiles tiles-core">
            {core.map((s) => (
              <SubjectTile key={s.slug} s={s} />
            ))}
          </ul>
        </div>
        <div className="group">
          <h3>Môn tự chọn</h3>
          <ul className="tiles">
            {electives.map((s) => (
              <SubjectTile key={s.slug} s={s} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

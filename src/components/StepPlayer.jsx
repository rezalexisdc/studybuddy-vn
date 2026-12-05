import { useEffect, useState } from "react";
import MathText from "./MathText.jsx";
import Figure from "./Figure.jsx";
import "./StepPlayer.css";

const PACE_MS = 2800;

// A worked solution shown one step at a time: the student taps through it, or lets it play by itself.
// `steps` is a list of strings (with $maths$) or { text, figure } objects. `title` renames the heading.
export default function StepPlayer({ steps, title = "Lời giải từng bước" }) {
  const [shown, setShown] = useState(1);
  const [auto, setAuto] = useState(false);
  const finished = shown >= steps.length;
  const playing = auto && !finished;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setShown((n) => n + 1), PACE_MS);
    return () => clearTimeout(timer);
  }, [playing, shown]);

  return (
    <div className="steps">
      <p className="steps-head">
        <strong>{title}</strong>
        <span className="steps-progress">
          Bước {shown}/{steps.length}
        </span>
      </p>
      <ol className="steps-list" aria-live="polite">
        {steps.slice(0, shown).map((step, i) => {
          const s = typeof step === "string" ? { text: step } : step;
          return (
            <li key={i} className="step">
              <span className="step-n">{i + 1}</span>
              <div className="step-body">
                <MathText text={s.text} />
                {s.figure && <Figure svg={s.figure} />}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="steps-actions">
        {!finished && (
          <button type="button" className="btn btn-ink" onClick={() => { setAuto(false); setShown((n) => n + 1); }}>
            Bước tiếp theo
          </button>
        )}
        {!finished && (
          <button type="button" className="btn btn-quiet" onClick={() => setAuto((a) => !a)}>
            {playing ? "Tạm dừng" : "Tự chạy"}
          </button>
        )}
        {shown > 1 && (
          <button type="button" className="btn btn-quiet" onClick={() => { setAuto(false); setShown(1); }}>
            Xem lại từ đầu
          </button>
        )}
      </div>
    </div>
  );
}

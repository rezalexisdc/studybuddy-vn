import MathText from "./MathText.jsx";
import Figure from "./Figure.jsx";
import StepPlayer from "./StepPlayer.jsx";
import { shortIsCorrect } from "../utils/examScore.js";

// The three question kinds of the THPT papers, shared by tests (pages/Exam.jsx) and lessons (pages/Lesson.jsx).
// `done` locks the question and shows the verdict and the solution.
const LETTERS = ["A", "B", "C", "D"];
const STATEMENT_LETTERS = ["a", "b", "c", "d"];

/** kind: "choice" | "tf" | "short". Answers live in one flat object: name -> value, tf statements under `${name}.${j}`. */
export default function Question({ q, kind, label, name, answers, done, onChange }) {
  return (
    <>
      <p className="exam-q-text">
        <strong>{label}</strong> <MathText text={q.q} />
      </p>
      {q.figure && <Figure svg={q.figure} />}
      {q.table && <DataTable table={q.table} />}
      {kind === "choice" && <ChoiceQuestion q={q} name={name} value={answers[name]} done={done} onChange={onChange} />}
      {kind === "tf" && <TrueFalseQuestion q={q} name={name} answers={answers} done={done} onChange={onChange} />}
      {kind === "short" && <ShortQuestion q={q} name={name} value={answers[name]} done={done} onChange={onChange} />}
    </>
  );
}

export function DataTable({ table }) {
  return (
    <div className="exam-table-scroll">
      <table className="exam-table exam-data">
        <tbody>
          {[table.head, ...table.rows].map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row">
                    <MathText text={cell} />
                  </th>
                ) : (
                  <td key={c}>
                    <MathText text={cell} />
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Verdict({ ok, children }) {
  return (
    <p className="exam-verdict" data-ok={ok}>
      <strong>{ok ? "✓ Đúng." : "✗ Chưa đúng."}</strong> {children}
    </p>
  );
}

// A question (or a true/false statement) carries `explain` (one short paragraph), `steps` (a worked
// solution for StepPlayer), or both.
function Explain({ item }) {
  return (
    <>
      {item.explain && (
        <p className="exam-explain">
          <strong>Lời giải.</strong> <MathText text={item.explain} />
        </p>
      )}
      {item.steps?.length > 0 && <StepPlayer steps={item.steps} />}
    </>
  );
}

function ChoiceQuestion({ q, name, value, done, onChange }) {
  return (
    <>
      <div className="exam-options" role="radiogroup">
        {q.options.map((option, k) => (
          <label
            key={k}
            className="exam-option"
            data-mark={done ? (k === q.answer ? "right" : k === value ? "wrong" : undefined) : undefined}
          >
            <input
              type="radio"
              name={name}
              checked={value === k}
              disabled={done}
              onChange={() => onChange(name, k)}
            />
            <span className="exam-letter">{LETTERS[k]}</span>
            <MathText text={option} />
          </label>
        ))}
      </div>
      {done && (
        <>
          <Verdict ok={value === q.answer}>
            {value === undefined ? "Bạn chưa chọn. " : ""}Đáp án: {LETTERS[q.answer]}.
          </Verdict>
          <Explain item={q} />
        </>
      )}
    </>
  );
}

function TrueFalseQuestion({ q, name: base, answers, done, onChange }) {
  return (
    <ul className="exam-statements">
      {q.statements.map((s, j) => {
        const name = `${base}.${j}`;
        const value = answers[name];
        return (
          <li key={j}>
            <p className="exam-statement-text">
              <strong>{STATEMENT_LETTERS[j]})</strong> <MathText text={s.text} />
            </p>
            <div className="exam-tf" role="radiogroup" aria-label={`Ý ${STATEMENT_LETTERS[j]}`}>
              {[true, false].map((choice) => (
                <label
                  key={String(choice)}
                  className="exam-tf-choice"
                  data-mark={done ? (choice === s.answer ? "right" : choice === value ? "wrong" : undefined) : undefined}
                >
                  <input
                    type="radio"
                    name={name}
                    checked={value === choice}
                    disabled={done}
                    onChange={() => onChange(name, choice)}
                  />
                  {choice ? "Đúng" : "Sai"}
                </label>
              ))}
            </div>
            {done && (
              <>
                <Verdict ok={value === s.answer}>
                  {value === undefined ? "Bạn chưa chọn. " : ""}Ý này {s.answer ? "đúng" : "sai"}.
                </Verdict>
                <Explain item={s} />
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ShortQuestion({ q, name, value, done, onChange }) {
  const typed = String(value ?? "").trim();
  return (
    <>
      <label className="exam-short">
        <span>Kết quả:</span>
        <input
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="off"
          enterKeyHint="done"
          maxLength={6}
          placeholder="ví dụ 1,25"
          value={value ?? ""}
          disabled={done}
          onChange={(e) => onChange(name, e.target.value.replace(/[^0-9,.-]/g, ""))}
        />
      </label>
      {done && (
        <>
          <Verdict ok={shortIsCorrect(value, q.answer)}>
            {typed === "" ? "Bạn chưa trả lời. " : ""}Đáp án: {q.answer}.
          </Verdict>
          <Explain item={q} />
        </>
      )}
    </>
  );
}

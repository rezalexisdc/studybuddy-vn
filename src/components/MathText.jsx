import katex from "katex";
import "katex/dist/katex.min.css";
import "./MathText.css";

// Renders text with $...$ maths (KaTeX). Only used on test pages, which are lazy-loaded,
// so KaTeX stays out of the main bundle.
export default function MathText({ text, as: Tag = "span", className }) {
  const parts = String(text).split(/\$([^$]+)\$/);
  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        i % 2 ? (
          <span
            key={i}
            // A long formula can't wrap; it scrolls sideways on its own instead of widening the page.
            className={part.length > 24 ? "math-long" : undefined}
            dangerouslySetInnerHTML={{ __html: katex.renderToString(part, { throwOnError: false }) }}
          />
        ) : (
          part
        )
      )}
    </Tag>
  );
}

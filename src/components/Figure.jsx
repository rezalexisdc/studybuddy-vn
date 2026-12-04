import MathText from "./MathText.jsx";

// A drawing for a question, lesson or solution step: an SVG string written by us in the data files
// (graphs, bảng biến thiên, circuits, maps...). Use `currentColor` for lines and text so it follows the
// theme, and give the <svg> a viewBox (no fixed width/height) so it scales on a phone.
export default function Figure({ svg, caption }) {
  return (
    <figure className="figure">
      <div className="figure-art" dangerouslySetInnerHTML={{ __html: svg }} />
      {caption && <MathText as="figcaption" text={caption} />}
    </figure>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SHOWCASE } from "../data/subjectShowcase.js";
import "./SubjectShowcase.css";

const OPEN_MS = 900; // how long a card takes to open; keep in step with --open-ms in the CSS
const AUTO_MS = 6000; // the showcase opens the next card by itself until the student touches it
const SWIPE_PX = 48;
const LONG_NAME = 14; // names longer than this get a smaller title

// Which photos to have ready for a given queue. Small copies: the background and the cards that can be on screen,
// plus the last card (the "previous" arrow opens it). Full-size: the background and the cards most likely to be
// opened next, so they are already sharp when they grow.
const photosFor = (order) => ({
  small: [...order.slice(0, 6), order.at(-1)],
  full: [order[0], order[1], order[2], order.at(-1)],
});
const withAll = (set, slugs) => (slugs.every((x) => set.has(x)) ? set : new Set([...set, ...slugs]));

function Chevron({ back }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : null}>
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// A full-width photo of one subject, with the other subjects waiting as cards. Opening a card
// grows it until it fills the showcase and becomes the new background.
//
// `order` is a queue: order[0] is the background, the rest are the cards from left to right. While a card opens,
// the old background (`leaving`) stays full-size underneath it; when the card has finished, the old background
// joins the row as a card (`arriving`, which fades in instead of shrinking across the screen).
export default function SubjectShowcase() {
  const [state, setState] = useState(() => {
    const order = SHOWCASE.map((s) => s.slug);
    const need = photosFor(order);
    return {
      order,
      leaving: null,
      arriving: null,
      turns: 0, // how many cards have been opened; the text only animates after the first one
      small: new Set(need.small), // subjects whose small photo has been asked for (never removed)
      full: new Set(need.full), // ...and whose full-size photo has
    };
  });
  const [auto, setAuto] = useState(true);
  const rootRef = useRef(null);
  const ctaRef = useRef(null);
  const dragRef = useRef(null);
  const focusCta = useRef(false);

  // Open the subject that is `k` places along the queue (1 = the first card, -1 = the one before the current).
  const rotate = (k) =>
    setState((s) => {
      const n = s.order.length;
      const i = ((k % n) + n) % n;
      if (i === 0 || s.leaving) return s; // ignore taps while a card is still opening
      const order = [...s.order.slice(i), ...s.order.slice(0, i)];
      const need = photosFor(order);
      return {
        order,
        leaving: s.order[0],
        arriving: null,
        turns: s.turns + 1,
        small: withAll(s.small, need.small),
        full: withAll(s.full, need.full),
      };
    });

  useEffect(() => {
    if (!state.leaving) return undefined;
    const t = setTimeout(() => setState((s) => ({ ...s, leaving: null, arriving: s.leaving })), OPEN_MS);
    return () => clearTimeout(t);
  }, [state.leaving]);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => {
      const box = rootRef.current?.getBoundingClientRect();
      const onScreen = box && box.bottom > 80 && box.top < window.innerHeight - 80;
      if (!document.hidden && onScreen) rotate(1);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [auto]);

  const active = SHOWCASE.find((s) => s.slug === state.order[0]);
  const position = SHOWCASE.indexOf(active) + 1;

  const openCard = (slug) => {
    focusCta.current = true;
    rotate(state.order.indexOf(slug));
  };

  // The opened card has become the background, so hand keyboard focus on to the new subject's "Học ..." button.
  useEffect(() => {
    if (!focusCta.current) return;
    focusCta.current = false;
    ctaRef.current?.focus({ preventScroll: true });
  }, [state.order]);

  const onPointerDown = (e) => {
    setAuto(false);
    dragRef.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const start = dragRef.current;
    dragRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) rotate(dx < 0 ? 1 : -1);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") rotate(1);
    else if (e.key === "ArrowLeft") rotate(-1);
  };

  return (
    <section
      ref={rootRef}
      className="showcase"
      aria-roledescription="carousel"
      aria-label="Các môn học"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (dragRef.current = null)}
      onKeyDown={onKeyDown}
      onFocus={() => setAuto(false)}
    >
      {SHOWCASE.map((s) => {
        const i = state.order.indexOf(s.slug);
        const role = i === 0 ? "bg" : s.slug === state.leaving ? "under" : "card";
        const isCard = role === "card";
        return (
          <button
            key={s.slug}
            type="button"
            className={`sc-slide is-${role}${isCard && s.slug === state.arriving ? " is-arriving" : ""}`}
            style={{ "--slot": i - 1, "--focus": s.focus }}
            onClick={() => openCard(s.slug)}
            tabIndex={isCard ? 0 : -1}
            aria-hidden={!isCard}
            aria-label={`Xem môn ${s.vi}`}
          >
            {state.small.has(s.slug) && (
              <picture>
                <source media="(max-width: 699px)" srcSet={s.tallSmall} />
                <img src={s.wideSmall} alt="" draggable="false" />
              </picture>
            )}
            {/* the full-size photo sits on top of the small one and simply covers it once it has loaded */}
            {state.full.has(s.slug) && (
              <picture>
                <source media="(max-width: 699px)" srcSet={s.tall} />
                <img src={s.wide} alt="" draggable="false" fetchPriority={i === 0 ? "high" : "low"} />
              </picture>
            )}
            <span className="sc-card-label">
              <span className="sc-card-vi">{s.short ?? s.vi}</span>
              <span className="sc-card-en">{s.en}</span>
            </span>
          </button>
        );
      })}

      <div className={state.turns ? "sc-text is-swapped" : "sc-text"} key={active.slug} aria-live={auto ? "off" : "polite"}>
        <h2 className={active.vi.length > LONG_NAME ? "sc-title is-long" : "sc-title"}>{active.vi}</h2>
        <p className="sc-en">{active.en}</p>
        <p className="sc-blurb">{active.blurb}</p>
        <Link ref={ctaRef} to={`/mon/${active.slug}`} className="btn sc-cta">
          Học {active.short ?? active.vi}
        </Link>
      </div>

      <div className="sc-foot">
        <div className="sc-controls">
          <button type="button" className="sc-arrow" aria-label="Môn trước" onClick={() => rotate(-1)}>
            <Chevron back />
          </button>
          <button type="button" className="sc-arrow" aria-label="Môn tiếp theo" onClick={() => rotate(1)}>
            <Chevron />
          </button>
          <span className="sc-progress" aria-hidden="true">
            <span style={{ "--done": position / SHOWCASE.length }} />
          </span>
          <span className="sc-count" aria-hidden="true">
            {position}/{SHOWCASE.length}
          </span>
        </div>
      </div>
    </section>
  );
}

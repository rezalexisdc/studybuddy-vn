# Vật lí: notes for shared code

- **Math in headings, key titles and figure captions is not rendered.** `pages/Lesson.jsx` prints
  `heading` text, `key` titles and (via `components/Figure.jsx`) figure captions as plain text, so `$...$`
  shows up literally. Vật lí lessons work around it with Unicode (T₁, −273 °C, α, β⁻). Rendering these through
  `MathText` would let captions use formulas.
- **KaTeX strict mode rejects some Vietnamese letters inside `\text{}`** (letters with a hook above: ả, ỏ, ể…),
  while ă, đ, í, ằ work. Vật lí avoids them inside `$...$` (e.g. `Q_{\text{ra}}`, `Q_{\text{thu}}`).
- `examFormats.js` entry for Vật lí (science: 18 / 4 / 6) matches the 2025 format; nothing to change.

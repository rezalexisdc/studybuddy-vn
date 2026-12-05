# StudyBuddy.vn

A learning web app for Vietnamese high-school students (lớp 10, 11, 12) covering **all THPT subjects**, not only
English. It's the sister project of EnglishTalk.vn (`~/Documents/english-learning-app`, repo
`github.com/rezalexisdc/englishtalkvn`), uses the same stack, and copies its patterns where possible.
Domain: **studybuddy.vn**, bought from Tenten; it will be hosted on Vercel.

Keep this file short and up to date, especially "Status / next steps" at the bottom.

## Stack (same as EnglishTalk.vn)
- Vite + React 19 + react-router-dom, oxlint (`npm run lint`). Plain CSS: shared tokens and pieces in
  `src/index.css`, page-specific styles in a `.css` next to the page (e.g. `pages/Admin.css`).
- Firebase: Google sign-in + Firestore (`src/firebase.js`). Without `VITE_FIREBASE_*` in `.env.local` the
  app runs as a guest and hides the sign-in button.
- Vercel hosting. `vercel.json` has an SPA rewrite and doesn't deploy `claude/*` branches.
- `api/*.js` = Vercel Functions. `vite.config.js` has a dev shim so `npm run dev` serves them too.
- PWA: `public/manifest.webmanifest` + `public/sw.js` (a minimal SW, only there so the site can be installed).

## Backups
The code lives in `~/Documents/studybuddy-vn`, **not** inside Google Drive: Drive for desktop chokes on
`node_modules` and `.git` (EnglishTalk.vn's synced folder piled up 70k temp files / 4.9 GB in Nov 2026).
GitHub is the cloud copy of the code, so push often. Secrets that git ignores (`.env.local`,
`firebase-service-account.json`) get a copy in a "StudyBuddy secrets" folder in Google Drive.

## Subjects
`src/data/subjects.js` lists the subjects grouped the way the THPT graduation exam groups them (2018 curriculum,
from 2025): compulsory Toán + Ngữ văn, plus 2 electives. Routes: `/` (Home), `/mon/:slug` (subject road map: Lớp 10/11/12 tabs and
"Ôn thi tốt nghiệp"), `/mon/:slug/bai/:lessonId` (lesson), `/mon/:slug/de/:examId` (practice or mock test), `/admin` + `/admin/users` (admin only).

## Content: road map, lessons, tests (4 Dec 2026)
- All subject content is data in `src/data/subjects/<slug>/` (`curriculum.js`, `lessons/`, `exams/de-NN.js` =
  untimed practice test, `exams/thi-thu-NN.js` = timed mock test), found by file name (`data/content.js`).
  **`src/data/README.md` is the authoring guide: read it before writing content.** `subjects/toan/` is the
  reference (3 practice tests, a sample curriculum and one lesson).
- Exam formats per subject (Quyết định 764/QĐ-BGDĐT, from 2025) are in `data/examFormats.js`. Ngữ văn is an essay
  paper with its own test page (`EssayExam.jsx`, formats in `ESSAY_FORMATS`). Tiếng Anh is skipped: it will be copied from EnglishTalk.vn.
- Pages: `Subject.jsx` (road map), `Lesson.jsx`, `Exam.jsx` (practice and mock modes, official scoring in
  `utils/examScore.js`). Shared pieces: `components/Questions.jsx`, `StepPlayer.jsx` (step-by-step solutions),
  `Figure.jsx` (SVG drawings), `MathText.jsx` (KaTeX, lazy-loaded pages only).
- Progress (test attempts, finished lessons) is kept in localStorage, not in Firestore yet.
- After any content change: `npm run check:content`, and recompute every answer independently. A wrong answer
  key is the worst bug this site can have. Questions are always original, never copied.
- Each subject is written in its own cloud session on its own branch `claude/content-<slug>`, touching only its
  own folder; shared-code requests go in `subjects/<slug>/NOTES.md`.

## Pages copied from EnglishTalk.vn (Dec 2026)
- **Home was reset to a plain page on 3 Dec 2026**: the owner rejected the copied design (nhãn vở profile label,
  streak card, grid-paper calendar). It now shows only a heading and the subject links, until the owner picks a
  design from their own references. Don't rebuild a design for it unasked.
- **Subject showcase** (3 Dec 2026, built from the owner's Pinterest reference "Interactive Website, Cards
  Opening"): `components/SubjectShowcase.jsx` + `.css` at the top of Home. One subject's photo fills the panel, the
  others are cards, and opening a card grows it into the new background. Subjects, blurbs and photos are listed in
  `data/subjectShowcase.js` (all 11 subjects; the file says how to add or change one). Photos are free Unsplash
  ones in `src/assets/subjects/`, four files per subject (`-wide` desktop, `-tall` phone, and a `-sm` copy of each
  for the cards). Only the small copies of on-screen cards and the full photos of the next few subjects load.
- Study time logic is kept in `utils/studyTime.js` (copied from EnglishTalk; weeks start Monday; sign-in merges a
  guest's time into the account). Nothing records or shows it yet.
- **Admin**: `utils/admin.js` (one hardcoded admin email, like EnglishTalk), `AdminRoute`, the `/admin` hub (add a
  card when a tool is built) and `/admin/users` (sign-up list + teacher toggle). Sign-in writes `users/{uid}`
  (`utils/userProfile.js`).
- `firestore.rules` holds the rules for `users/{uid}` and its `progress/` docs. There is no Firebase CLI here:
  publish by pasting the file into Firebase Console → Firestore → Rules. Until it's published, profile and
  study-time writes fail silently and `/admin/users` shows an error.

## Standing goals (carried over from EnglishTalk.vn)
- **Mobile comes first.** Most students use a phone. Check every change at phone width first.
- **No dead space.** On wide desktops (~1568px), use columns and grids that fill the row. Only cap text blocks
  (with `ch`) or the whole page (~1500px).
- **Never name a CSS class `ad`, `ad-*`, `ads`, `advert*`, `sponsor*`, `promo*` or `banner*`.** Ad blockers hide them.
- **Vietnamese first.** The UI is in Vietnamese, with English names as secondary labels. Use fonts with full
  Vietnamese diacritics (Be Vietnam Pro).
- For visual/layout work, load a design skill (e.g. `frontend-design`) before writing code.
- **Never use Claude's signature design defaults (the owner's rule, for all their projects).** Above all, no
  coloured stripe or thick border down one edge of a box (`border-left: 4px solid …`, `box-shadow: inset 6px 0 0 …`,
  a `::before` bar). Also none of: cream background + serif + terracotta accent, all-caps eyebrow labels over
  headings, "A · B · C" meta strings, a `→` tacked onto buttons, big-number-small-label stat rows, gradient washes,
  identical soft-shadow rounded cards everywhere.

## Brand
The logo (`brand/logo.svg`, mascot only `brand/mark.svg`) is final and sets the colours. The page design is being
redone from the owner's own references; the grid-paper `.paper` background is still used on the subject page.
Tokens are in `src/index.css`, all taken from the logo (3 Dec 2026): `--sky #38b6ff` (wordmark blue: filled
buttons, selected tabs, always with `--on-sky #151323` text, never white), `--ink #0a6bb5` (links, outlines,
focus), `--ink-deep #151323` (body text), `--highlight #fbd33d` and `--sun #feb22a` (mascot yellow and orange,
fills only, never text), `--margin-red #cf3047` (deepened tongue pink: errors, margin line).
Each subject has its own `cover` colour in `subjects.js` (Toán uses the brand `--ink` blue). Dark theme is navy,
defined in the same file.

## Status / next steps
- [x] Project scaffolded, runs locally (`npm run dev`).
- [x] GitHub repo `rezalexisdc/studybuddy-vn` (private), `main` pushed (remote `origin`).
- [x] Firebase project `studybuddy-vn-3d8b0` (display name studybuddy-vn): Google sign-in enabled, Firestore
      (default) database created, `.env.local` filled in. Firestore rules are still the production-mode default
      (deny all), so write real rules before saving any data.
- [x] Vercel project `studybuddy-vn` (team EnglishTalkVn), imported from GitHub, `VITE_FIREBASE_*` vars set.
      Live at https://studybuddy-vn-ommk.vercel.app (every push to `main` deploys).
- [x] Domain live (3 Dec 2026): https://www.studybuddy.vn is the main URL; `studybuddy.vn` 308-redirects to it.
      DNS is on Tenten (`ns-b1/b2/b3.tenten.vn`, set via the domain's gear menu → Update NS; it used to point at a
      Vercel DNS zone in another Vercel account). Tenten records: A `@` → `216.198.79.1`, CNAME `www` →
      `cname.vercel-dns.com`, TXT `_vercel` ×2 (Vercel's ownership check, safe to delete now).
      Optional: Vercel recommends CNAME `www` → `fa903dd8344c415e.vercel-dns-017.com.` instead (both work).
      **The domain expires 25 Dec 2026: renew it in Tenten.**
- [x] Firebase Authentication → Authorized domains: `studybuddy-vn-ommk.vercel.app`, `studybuddy.vn`,
      `www.studybuddy.vn` added.
- [x] Real logo (3 Dec 2026): `brand/` holds the vector masters (`logo.svg`, `mark.svg` = mascot only) and
      PNGs, redrawn from the Canva design "STUDYBUDDY.VN LOGOS". The site uses `public/logo.svg` (header),
      `public/icon.svg` (favicon) and PNG icons 192/512/maskable/apple-touch. Site colours still the violet
      notebook palette: matching them to the logo is the owner's call.
- [x] Content framework: road map, lessons, practice and mock tests, step-by-step solutions (see "Content").
- [x] Content for 10 subjects (4 Dec 2026), merged from the `claude/content-<slug>` branches: full road maps,
      855 lessons, 32 practice and 30 mock tests. Ngữ văn has its own essay test page (`pages/EssayExam.jsx`).
      Every subject's `NOTES.md` lists what a teacher should check and what the shared pages could do better.
- [ ] Teacher review of each subject before promoting the site. Tiếng Anh: copy from EnglishTalk.vn.
- [x] Orientation switch (5 Dec 2026) for Tin học and Công nghệ: `curriculum.tracks`, `track` on chapters and
      stages, tests named `de-<track>-NN.js` (README "Two orientations"). Content PR:
      https://github.com/rezalexisdc/studybuddy-vn/pull/1
- [ ] Tests still missing for one orientation each: Công nghệ – Công nghiệp, Tin học – Khoa học máy tính.

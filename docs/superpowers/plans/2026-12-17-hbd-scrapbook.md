# Interactive Birthday Scrapbook Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a creative, non-monotonous interactive birthday scrapbook web app combining playful blue-gingham storytelling and a tactile desk hub (vinyl player, wax-seal letter, mystery gifts, polaroid/filmstrip memories, and playful date invitation), complete with SVG placeholders and Web Audio fallback so it works cleanly before real assets are inserted.

**Architecture:** Zero-build static site using semantic HTML5, modular CSS (`tokens`, `textures`, `animations`, `scenes`), and native ES Modules (`src/modules/*`). All personal copy and media paths live in `src/data/content.js`, and a central router + persistent audio controller synchronize transitions across 8 distinct scene states without full page reloads.

**Tech Stack:** HTML5, CSS3 (Grid/Flexbox, CSS gradients, 3D transforms, custom properties), Vanilla ES Modules, Web Audio API + HTML5 Audio, `<canvas>` confetti, Node.js `node:test` (v24) for unit tests, local HTTP server + Chrome browser verification.

**Spec:** [docs/superpowers/specs/2026-12-17-hbd-scrapbook-design.md](../specs/2026-12-17-hbd-scrapbook-design.md)

## Global Constraints

- Target audience: romantic partner, casual English–Indonesian mix, warm & playful tone.
- Responsive design: mobile-first ergonomics (`>= 44x44px` tap targets, `scrollWidth <= innerWidth`) with layered desktop scrapbook composition (`1280x800` and `390x844`).
- Zero external runtime dependencies or build step required to run the app.
- Initial `CONTENT` media `src` fields default to `''` so zero 404 console errors occur before real files are added to `assets/photos/` and `assets/audio/`.
- Accessible keyboard navigation (`<button>`, `:focus-visible`, Lightbox `Escape`/Arrow support) and `@media (prefers-reduced-motion: reduce)` support.

## Review Focus

- Missing or empty media (`src: ''` or mistyped filename) must render scrapbook SVG placeholders and Web Audio music-box fallback without broken images or uncaught console errors.
- Dodging secondary/no buttons (`gate` & `finale`) on narrow mobile viewports (`390px` wide) must clamp positions strictly inside container bounds so they never clip off-screen or create horizontal scrollbars.
- Lightbox modal must reset polaroid flip state when stepping Prev/Next, wrap indices safely, and close cleanly on `Escape` or backdrop click.
- Audio playback state must stay synchronized between the Hub Vinyl Disc (with animated tonearm) and the Floating Mini-Vinyl Pill across Scenes 4–7.
- Confetti `<canvas>` animation loop must respect `prefers-reduced-motion` and stop `requestAnimationFrame` once all particles settle.

---

### Task 1: Project Shell, Assets Scaffolding & Modular CSS System

**Files:**
- Create: `assets/photos/.gitkeep`
- Create: `assets/audio/.gitkeep`
- Create: `index.html`
- Create: `src/styles/tokens.css`
- Create: `src/styles/textures.css`
- Create: `src/styles/animations.css`
- Create: `src/styles/scenes.css`
- Test: `tests/structure.test.mjs`

**Interfaces:**
- Produces: DOM mount points `#app-root`, `#confetti-canvas`, `#mini-player-slot`, `#modal-root` in `index.html`, and CSS custom properties + utility classes (`.bg-gingham`, `.bg-navy-desk`, `.torn-paper`, `.tape-strip`, `.pushpin`, `.retro-window`, `.pill-btn`).

- [ ] **Step 1: Write the failing structure test**

Create `tests/structure.test.mjs` checking that `index.html` contains `#app-root`, `#confetti-canvas`, `#mini-player-slot`, `#modal-root`, loads Google Fonts (`Fredoka`, `Instrument Serif`, `Caveat`, `Plus Jakarta Sans`), loads `src/modules/main.js` as `type="module"`, and that all 4 CSS files exist and define required tokens/classes (`--navy-900`, `.bg-gingham`, `prefers-reduced-motion`, `.retro-window`).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/structure.test.mjs`
Expected: FAIL with `ENOENT` on missing `index.html` / CSS files.

- [ ] **Step 3: Create `assets/` placeholders, `index.html`, and CSS layers**

Implement:
- `assets/photos/.gitkeep` and `assets/audio/.gitkeep`.
- `index.html` with viewport meta, title `"Happy Birthday, My Love!"`, Google Fonts links, CSS links (`tokens.css`, `textures.css`, `animations.css`, `scenes.css`), `#confetti-canvas`, `#app-root`, `#mini-player-slot`, `#modal-root`, and `<script type="module" src="./src/modules/main.js"></script>`.
- `src/styles/tokens.css` with exact palette (`--navy-900: #1E2E52`, `--navy-700: #253B6E`, `--sky-500: #5E8FD1`, `--sky-300: #8FB6E8`, `--sky-100: #DCE9FA`, `--cream-50: #F7F4EC`, `--paper-white: #FFFDF9`, `--crimson-500: #D94F4F`, `--ink-primary: #1E2A44`, `--ink-muted: #4E5D7D`), typography stacks, `--shadow-paper`, `--shadow-card`.
- `src/styles/textures.css` with pure CSS gingham pattern (`.bg-gingham`), navy desk dot/grid pattern (`.bg-navy-desk`), torn-paper deckle edge styling (`.torn-paper`), semi-transparent masking tape (`.tape-strip`), 3D CSS red pushpin (`.pushpin`), retro browser frame (`.retro-window`), wax seal emblem (`.wax-seal`), and tactile pill buttons (`.pill-btn`, `min-height: 44px`).
- `src/styles/animations.css` with `@keyframes` for `vinyl-spin`, `float-bob`, `print-strip`, `shutter-flash`, `envelope-pop`, `card-enter`, plus `@media (prefers-reduced-motion: reduce)` overrides.
- `src/styles/scenes.css` with responsive mobile-first layouts and `@media (min-width: 768px)` / `@media (min-width: 1024px)` split/desk compositions for all 8 scene states, ensuring `overflow-x: hidden` safety.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/structure.test.mjs`
Expected: PASS.

---

### Task 2: Content Configuration & SVG Scrapbook Artwork / Placeholder Helper

**Files:**
- Create: `src/data/content.js`
- Create: `src/modules/svgArt.js`
- Test: `tests/content-and-art.test.mjs`

**Interfaces:**
- Produces in `src/data/content.js`: `export const CONTENT = { couple, audio, opener, reveal, hub, letter, gifts, memories, finale }` matching Spec Section 3 with `src: ''` defaults.
- Produces in `src/modules/svgArt.js`:
  - `export function getSvgArt(name)` returning SVG markup string for `'bang' | 'sparkle' | 'flower' | 'camera' | 'vinyl' | 'waxSeal' | 'giftTicket' | 'giftBouquet' | 'giftCake' | 'bunny' | 'heart' | 'cursor' | 'chibiCouple'`.
  - `export function createPlaceholderCard(label, hint)` returning an HTML string or DOM element with scrapbook doodle SVG + label.
  - `export function createPhotoElement(photoConfig, className, doc = document)` returning an `HTMLElement` (`<img>` with `onerror` swap when `photoConfig?.src` is non-empty, or direct `.photo-placeholder` card when `src` is empty).

- [ ] **Step 1: Write the failing tests for content schema & SVG/placeholder logic**

Create `tests/content-and-art.test.mjs`:
- Validates `CONTENT` has 3 `reveal.photoboothPhotos`, 3 `gifts`, 6 `memories.polaroids`, 4 `memories.filmstrip`, non-empty `finale.reasons` (>= 6), and all default `src` values equal `''`.
- Validates `getSvgArt(name)` returns `<svg` markup for every supported art name.
- Uses a minimal mock DOM document to verify `createPhotoElement({ src: '', placeholderLabel: 'Foto 1' }, 'hero-img', mockDoc)` creates a `.photo-placeholder` element directly without creating an `<img>` tag (zero 404 requests).
- Verifies `createPhotoElement({ src: 'assets/photos/missing.jpg', placeholderLabel: 'Foto 1' }, 'hero-img', mockDoc)` creates an `<img>` whose `onerror` callback replaces it with `.photo-placeholder`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/content-and-art.test.mjs`
Expected: FAIL because `content.js` and `svgArt.js` do not exist.

- [ ] **Step 3: Implement `src/data/content.js` and `src/modules/svgArt.js`**

Write natural, warm, casual English–Indonesian partner copy in `CONTENT` (with clear comments showing where to paste real photo filenames and MP3 path later) and rich hand-drawn aesthetic SVGs in `svgArt.js`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/content-and-art.test.mjs`
Expected: PASS.

---

### Task 3: Core Runtime — Router, Audio Player & Confetti Controller

**Files:**
- Create: `src/modules/router.js`
- Create: `src/modules/audioPlayer.js`
- Create: `src/modules/confetti.js`
- Test: `tests/core-runtime.test.mjs`

**Interfaces:**
- Produces in `src/modules/router.js`:
  - `export const HUB_SECTIONS = ['letter', 'gifts', 'memories', 'finale']`
  - `export function createRouter({ initialScene = 'teaser', onChange })` returning `{ navigate(sceneId), getState(), isVisited(sectionId), visitedCount(), subscribe(fn) }`.
- Produces in `src/modules/audioPlayer.js`:
  - `export function createAudioPlayer({ getSrc, AudioCtor, AudioContextCtor })` returning `{ toggle(), play(), pause(), getState(), subscribe(fn), destroy() }` where `getState()` returns `{ isPlaying, mode: 'mp3' | 'musicbox', trackTitle }`.
- Produces in `src/modules/confetti.js`:
  - `export function createConfettiController(canvas, win = window)` returning `{ burst({ count, originY } = {}), stop() }`.

- [ ] **Step 1: Write the failing core runtime tests**

Create `tests/core-runtime.test.mjs`:
- `router`: starts at `'teaser'`, navigates to `'hub'`, navigating to `'letter'` and `'gifts'` marks them in `visitedHubSections` (`visitedCount() === 2`), navigating back to `'hub'` preserves visited set.
- `audioPlayer`: when `getSrc()` returns `''`, `play()` activates `'musicbox'` mode without instantiating `AudioCtor` (no 404); when `getSrc()` returns `'assets/audio/our-song.mp3'` and `AudioCtor` errors, falls back cleanly to `'musicbox'` mode and keeps `isPlaying === true`; `toggle()` flips playing state and notifies subscribers.
- `confetti`: returns safe controller even if `prefers-reduced-motion` matches (no `requestAnimationFrame` scheduled when reduced motion is enabled).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/core-runtime.test.mjs`
Expected: FAIL because modules do not exist.

- [ ] **Step 3: Implement `router.js`, `audioPlayer.js`, and `confetti.js`**

Implement clean state management, pleasant soft triangle-wave Web Audio "Happy Birthday" music-box sequence in `audioPlayer.js` (respecting user gesture), and physics particle burst in `confetti.js` that stops its loop automatically once particles settle off-screen.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/core-runtime.test.mjs`
Expected: PASS.

---

### Task 4: Phase 1 Scenes — Guided Opener (`teaser` & `gate`) & Photobooth Reveal (`reveal`)

**Files:**
- Create: `src/modules/scenes/opener.js`
- Create: `src/modules/scenes/photobooth.js`
- Test: `tests/opener-and-reveal.test.mjs`

**Interfaces:**
- Consumes: `CONTENT`, `getSvgArt`, `createPhotoElement`, `router.navigate`, `confetti.burst`.
- Produces:
  - `export function renderTeaserScene({ container, content, navigate })`
  - `export function renderGateScene({ container, content, navigate, confetti })`
  - `export function renderRevealScene({ container, content, navigate })`
  - `export function computeSafeOffset({ boxRect, btnRect, rng = Math.random })` (shared bounded dodge helper reused by Gate & Finale).

- [ ] **Step 1: Write the failing tests for Phase 1 scenes**

Create `tests/opener-and-reveal.test.mjs` (using lightweight DOM mock or `linkedom`/minimal DOM helper — note: zero external deps, write a small reusable DOM test stub in `tests/helpers/mockDom.mjs`):
- `renderTeaserScene` renders `content.opener.teaserHeadline` and CTA button; clicking CTA calls `navigate('gate')`.
- `renderGateScene` renders `YES` and tease button; clicking `YES` calls `confetti.burst()` and `navigate('reveal')`; `computeSafeOffset` clamps output within `[-(boxWidth/2 - btnWidth), +(boxWidth/2 - btnWidth)]` on a `390px` viewport.
- `renderRevealScene` renders hero photo slot, `content.reveal.headline`, 3 photobooth strip frames, a replay-print button, and Next button calling `navigate('hub')`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/opener-and-reveal.test.mjs`
Expected: FAIL because `opener.js` and `photobooth.js` do not exist.

- [ ] **Step 3: Implement `opener.js` and `photobooth.js`**

Build Scene 1 (`bg-gingham` + `!` SVG + sparkles + animated cursor pill CTA), Scene 2 (torn-paper edges + `"ARE YOU READY FOR A SURPRISE?"` + playful bounded tease button + `"YES"`), and Scene 3 (retro browser hero window + animated camera shutter & 3-frame vertical photobooth strip + `"Open Desk Surprise →"`).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/opener-and-reveal.test.mjs`
Expected: PASS.

---

### Task 5: Phase 2 Hub & Interactive Scenes — Desk Hub, Wax-Seal Letter & Mystery Gifts

**Files:**
- Create: `src/modules/scenes/hub.js`
- Create: `src/modules/scenes/letter.js`
- Create: `src/modules/scenes/gifts.js`
- Test: `tests/hub-letter-gifts.test.mjs`

**Interfaces:**
- Consumes: `CONTENT`, `getSvgArt`, `audioPlayer`, `router`, `confetti`.
- Produces:
  - `export function renderHubScene({ container, content, router, audioPlayer })`
  - `export function renderLetterScene({ container, content, router })`
  - `export function renderGiftsScene({ container, content, router, appState, confetti })`

- [ ] **Step 1: Write the failing tests for Hub, Letter & Gifts**

Create `tests/hub-letter-gifts.test.mjs`:
- `renderHubScene`: renders Vinyl button (`CLICK THE DISC TO PLAY OUR SONG`), clicking vinyl calls `audioPlayer.toggle()`, renders 4 exploration cards (`letter`, `gifts`, `memories`, `finale`), shows visited badge when `router.isVisited('letter')` is true.
- `renderLetterScene`: starts in closed envelope state (`is-closed`); clicking wax-seal/open button transitions to `is-open`, displays all `content.letter.paragraphs` and `stickyNoteLines`, and Back button returns to `'hub'`.
- `renderGiftsScene`: renders 3 unopened mystery boxes; clicking box 1 adds its `id` to `appState.openedGiftIds`, reveals `title` & `description`, and persists across re-render.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/hub-letter-gifts.test.mjs`
Expected: FAIL because modules do not exist.

- [ ] **Step 3: Implement `hub.js`, `letter.js`, and `gifts.js`**

Implement:
- `hub.js`: Deep navy desk + cream retro browser window (`forever`) + interactive spinning vinyl disc & animated tonearm + 4 tactile object cards (`My Letter For You`, `Gift For You`, `Our Memories`, `Why I Love You & Date`) + progress indicator (`X / 4 opened`).
- `letter.js`: Navy envelope with silver embossed wax seal (`TAP TO OPEN`) → smooth flap reveal + letter slide + side-by-side torn-paper sticky note with CSS 3D red pushpin + Back to Desk button.
- `gifts.js`: Sky-blue gingham folder window + 3 illustrated mystery boxes (`CLICK EACH BOX`) that pop open with mini confetti and reveal vouchers/coupons.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/hub-letter-gifts.test.mjs`
Expected: PASS.

---

### Task 6: Phase 2 Memories, Finale & App Bootstrap (`main.js`)

**Files:**
- Create: `src/modules/scenes/memories.js`
- Create: `src/modules/scenes/finale.js`
- Create: `src/modules/main.js`
- Test: `tests/memories-and-finale.test.mjs`

**Interfaces:**
- Consumes: `CONTENT`, `getSvgArt`, `createPhotoElement`, `computeSafeOffset`, `router`, `audioPlayer`, `confetti`.
- Produces:
  - `export function renderMemoriesScene({ container, modalRoot, content, router })`
  - `export function renderFinaleScene({ container, content, router, confetti, appState })`
  - `export function createLightboxController({ polaroids, modalRoot })`
  - `src/modules/main.js` initializing the app on `DOMContentLoaded` and managing `#mini-player-slot`.

- [ ] **Step 1: Write the failing tests for Memories Lightbox, Finale Date Prompt & Mini-Player**

Create `tests/memories-and-finale.test.mjs`:
- `memories`: renders 6 polaroids and 4 filmstrip items; opening Lightbox at index 0 shows polaroid 0, clicking Next advances to 1 and resets flip state, clicking Flip toggles `is-flipped` showing `backNote`, pressing `Escape` closes modal.
- `finale`: renders all `content.finale.reasons` + `favePhoto` + `"Will you be my date tonight?"`; hovering/clicking `"No"` cycles `noLabels` and keeps button position clamped inside container bounds; clicking `"YES"` switches to celebration view (`content.finale.celebrationHeadline`) and invokes `confetti.burst()`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/memories-and-finale.test.mjs`
Expected: FAIL because `memories.js`, `finale.js`, `main.js` do not exist.

- [ ] **Step 3: Implement `memories.js`, `finale.js`, and `main.js`**

Implement polaroid wall + accessible Lightbox with 3D card flip & filmstrip reel in `memories.js`, `"Why I Love You"` torn-paper heart list + taped photo + interactive date invitation & confetti celebration in `finale.js`, and full app orchestration + floating mini-vinyl pill on Scenes 4–7 in `main.js`.

- [ ] **Step 4: Run full unit test suite**

Run: `node --test tests/*.test.mjs`
Expected: All tests PASS.

---

### Task 7: End-to-End Local Server & Live Browser Verification (Desktop & Mobile)

**Files:**
- Modify (if fixes needed from browser QA): relevant `src/` files
- Verify: All 8 scenes at `1280x800` (Desktop) and `390x844` (Mobile)

- [ ] **Step 1: Run full unit test suite**

Run: `node --test tests/*.test.mjs`
Expected: Exit code 0, all test cases pass.

- [ ] **Step 2: Start local static HTTP server & inspect in live Chrome browser**

Serve the workspace on a local port (e.g. `npx --yes http-server` or `python -m http.server` / built-in Node static server one-liner) and delegate a full interactive walkthrough to the `browser` subagent at both `1280x800` and `390x844`:
- Traverse `teaser` → `gate` (test tease button) → `reveal` (photobooth strip) → `hub` (toggle vinyl disc) → `letter` (open wax seal) → `gifts` (open all 3 boxes) → `memories` (open polaroid lightbox, flip, next, close) → `finale` (dodge "No", click "YES" celebration).
- Confirm zero uncaught console errors, zero 404 errors, and `document.documentElement.scrollWidth <= window.innerWidth` on both viewports.

- [ ] **Step 3: Fix any layout/interaction issues discovered and re-run tests + browser check**

Only claim complete once unit tests and browser walkthrough pass after final edit.

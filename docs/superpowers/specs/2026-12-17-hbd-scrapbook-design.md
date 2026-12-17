# Interactive Birthday Scrapbook Web — Design Specification

**Date:** 2026-12-17  
**Target Audience:** Romantic partner (casual English–Indonesian mix, warm & playful tone)  
**Device Target:** Responsive (mobile-first ergonomics with layered desktop scrapbook composition)  
**Architecture:** Zero-build static web app (Vanilla HTML5, Modular CSS, ES Modules)  
**Asset Strategy:** Build-first with custom SVG scrapbook placeholders and Web Audio fallback melody; real personal photos and `.mp3` audio plug into `assets/` + `src/data/content.js`.

---

## 1. Visual Direction & Anti-Monotony System

The design blends two reference aesthetics:
1. **Playful Blue Gingham Scrapbook (Reference 1):** Sky-blue & white gingham grid backgrounds, bold hand-lettered display headlines, doodle exclamation marks and stars, photobooth camera strips, and playful interactive prompts.
2. **Tactile Desk Hub & Analog Artifacts (Reference 2):** Deep navy desk backdrop framing a retro cream browser window (`forever`), spinning vinyl record player, silver-wax-sealed navy envelope, torn-paper notes with masking tape and red pushpins, 3 clickable mystery gift boxes, and dual-format photo memories.

### 1.1 Color & Surface Tokens (`src/styles/tokens.css`)
- `--navy-900`: `#1E2E52` (deep desk & high-contrast ink)
- `--navy-700`: `#253B6E` (primary dark envelope, borders, headings)
- `--sky-500`: `#5E8FD1` (primary doodle & accent strokes)
- `--sky-300`: `#8FB6E8` (gingham weave & folder tabs)
- `--sky-100`: `#DCE9FA` (soft gingham highlight & pill surfaces)
- `--cream-50`: `#F7F4EC` (warm paper / retro browser canvas)
- `--paper-white`: `#FFFDF9` (polaroid frames & torn-paper cards)
- `--crimson-500`: `#D94F4F` (red pushpin & celebratory accents)
- `--ink-primary`: `#1E2A44`
- `--ink-muted`: `#4E5D7D`
- `--shadow-paper`: `0 10px 24px rgba(30, 46, 82, 0.16)`
- `--shadow-card`: `0 4px 0 #1E2E52` (tactile retro border shadow for interactive pills/buttons)

### 1.2 Typography
Loaded via Google Fonts in `index.html` with system fallbacks:
- **Display Playful:** `Fredoka` (600/700) — bold headlines (`HEY, YOU'VE GOT A MESSAGE!`, `HAPPY BIRTHDAY, MY LOVE!`).
- **Editorial Serif Italic:** `Instrument Serif` (italic) / `Playfair Display` — folder labels (`forever`), sub-headers (`My Letter For You`, `Our Memories`).
- **Handwriting Accent:** `Caveat` (600/700) — polaroid captions, pushpin sticky notes, tape annotations.
- **Body Readable:** `Plus Jakarta Sans` (400/500/600/700) — body copy, letter text, buttons.

### 1.3 Anti-Monotony Surface Alternation
No two consecutive scenes share the same surface treatment or layout rhythm:
- **Scene 1 (Message Teaser):** Full-bleed sky-blue gingham + oversized SVG doodle `!` & sparkles.
- **Scene 2 (Suspense Gate):** Gingham with torn-paper top/bottom borders + interactive dodging secondary button.
- **Scene 3 (Birthday Reveal & Photobooth):** Split desktop/stacked mobile composition — retro browser card on left + animated camera printing a 3-frame vertical photobooth strip on right.
- **Hub (Scrapbook Desk):** Deep navy desk background + cream retro browser window (`forever`) containing spinning vinyl record + 4 tactile object/pill triggers + progress tracker.
- **Scene 4 (My Letter For You):** Navy wax-seal envelope interactive reveal transitioning into side-by-side opened letter card + torn-paper sticky note pinned with a 3D CSS red pushpin.
- **Scene 5 (Gift For You):** Sky-blue gingham folder window housing 3 mystery boxes (`CLICK EACH BOX`) that flip/pop open into personalized reward vouchers.
- **Scene 6 (Our Memories):** Dual showcase — tilted polaroid wall with masking tape (click to open lightbox + flip caption) above a horizontal filmstrip reel.
- **Scene 7 (Why I Love You + Date Finale):** Navy-framed split layout (torn-paper heart checklist + taped favorite photo) → transitions into playful *"Will you be my date tonight?"* card → confetti & floral *"YEY! LET'S GO LOVE, SEE YOU THERE!"* finale.

---

## 2. Project Structure

```text
HBD BUBUBP/
├── index.html
├── assets/
│   ├── photos/                  # User drops real photos here later
│   │   └── .gitkeep
│   └── audio/                   # User drops our-song.mp3 here later
│       └── .gitkeep
├── docs/
│   └── superpowers/specs/
│       └── 2026-12-17-hbd-scrapbook-design.md
└── src/
    ├── data/
    │   └── content.js           # Single source of truth for copy, photo paths, gifts, audio
    ├── styles/
    │   ├── tokens.css           # Palette, fonts, spacing, radii, shadows
    │   ├── textures.css         # Gingham CSS pattern, torn paper edges, masking tape, pushpin, wax seal
    │   ├── animations.css       # Vinyl spin, photobooth print, envelope open, bounce, reduced-motion
    │   └── scenes.css           # Responsive scene layouts (mobile-first + desktop breakpoints)
    └── modules/
        ├── main.js              # Bootstraps router, audio player, floating mini-player, confetti
        ├── router.js            # Scene state machine, visited-section tracking, smooth transitions
        ├── audioPlayer.js       # HTML5 <audio> controller + Web Audio music-box fallback
        ├── confetti.js          # Lightweight <canvas> particle bursts
        ├── svgArt.js            # Custom inline SVG artwork & stylized photo placeholders
        └── scenes/
            ├── opener.js        # Scene 1 (Teaser) & Scene 2 (Suspense Gate)
            ├── photobooth.js    # Scene 3 (Birthday Reveal + Animated Photobooth Strip)
            ├── hub.js           # Central Scrapbook Desk Hub + Vinyl Player + Exploration Grid
            ├── letter.js        # Scene 4 (Wax-Seal Envelope + Pinned Torn Note)
            ├── gifts.js         # Scene 5 (3 Mystery Gift Boxes)
            ├── memories.js      # Scene 6 (Polaroid Wall + Lightbox + Filmstrip)
            └── finale.js        # Scene 7 (Why I Love You + Interactive Date Prompt + Celebration)
```

---

## 3. Data Contract & Asset Placeholder System (`src/data/content.js`)

All editable copy and media paths live in one exported `CONTENT` object:

- `couple`: `{ recipientNickname, senderName, birthdayTitle, subtitle }`
- `audio`: `{ src: '', trackTitle, artistLabel }` *(set to `'assets/audio/our-song.mp3'` once the `.mp3` file is added)*
- `opener`: `{ teaserHeadline, teaserCta, readyHeadline, readyYesLabel, readyTeaseLabel }`
- `reveal`:
  - `headline`, `subcopy`
  - `heroPhoto`: `{ src, caption, placeholderLabel }`
  - `photoboothPhotos`: array of 3 `{ src, caption, placeholderLabel }`
- `hub`: `{ browserLabel: 'forever', vinylPrompt, hintText }`
- `letter`: `{ envelopeLabel, greeting, paragraphs: string[], signature, stickyNoteTitle, stickyNoteLines: string[] }`
- `gifts`: array of 3 `{ id, iconType: 'ticket'|'bouquet'|'cake', boxLabel, title, description, badge }`
- `memories`:
  - `polaroids`: array of 6 `{ src, caption, backNote, tiltDeg, placeholderLabel }`
  - `filmstrip`: array of 4 `{ src, label, placeholderLabel }`
- `finale`:
  - `whyILoveYouTitle`, `reasons: string[]`
  - `favePhoto`: `{ src, caption, placeholderLabel }`
  - `dateQuestion`, `yesLabel`, `noLabels: string[]` (cycles playfully when dodged)
  - `celebrationHeadline`, `celebrationSubtext`, `dateDetails`

### Placeholder Rendering Contract
- Initial default `src` fields in `content.js` are empty strings (`''`) until the user drops their real files into `assets/` and updates `content.js`.
- A helper `createPhotoElement(photoConfig, className)` in `svgArt.js` renders the illustrated SVG scrapbook placeholder card (with camera doodle + `placeholderLabel` + recommended aspect hint) directly when `photoConfig.src` is empty—avoiding 404 network console noise—and creates an `<img>` with an `onerror` fallback to the same SVG placeholder whenever `src` is non-empty.
- This guarantees zero broken-image icons and zero console errors before the user adds real photos, and seamless automatic activation the moment real paths are configured.

---

## 4. Interactive Mechanics & Component Behavior

### 4.1 `router.js`
- Manages active scene ID (`teaser`, `gate`, `reveal`, `hub`, `letter`, `gifts`, `memories`, `finale`).
- Tracks `state.visitedHubSections` (`Set` of `'letter' | 'gifts' | 'memories' | 'finale'`) so the Hub displays subtle "Opened" checkmarks/stamps as the recipient explores, while keeping navigation completely free (any order, revisit anytime).
- Renders a persistent **Back to Desk Hub** button inside Scenes 4–7 and a subtle step indicator inside Scenes 1–3.

### 4.2 `audioPlayer.js`
- Supports two seamless playback modes:
  1. **MP3 Mode:** When `CONTENT.audio.src` is non-empty, uses an `<audio loop>` element pointed at that path. Loads gracefully on first user interaction.
  2. **Music-Box Fallback Mode:** When `CONTENT.audio.src` is empty (`''`) or fails to load, switches cleanly to a gentle Web Audio API synthesized birthday music-box loop (`Happy Birthday` / warm arpeggio chime at low comfortable volume) without triggering avoidable 404 console errors, so clicking the vinyl disc always produces real audio feedback and spins the disc.
- Exposes `toggle()`, `play()`, `pause()`, `subscribe(listener)` so both the Hub Vinyl Disc (with animated tonearm) and a compact **Floating Mini-Vinyl Pill** (visible on Scenes 4–7 when playing) stay synchronized.

### 4.3 Scene-Specific Interactions
- **Gate (`opener.js`):** Clicking the tease button (`"bentar..."`) swaps its label playfully and nudges it within container bounds; clicking `"YES"` fires a small confetti pop and advances to `reveal`.
- **Photobooth (`photobooth.js`):** Camera lens flashes briefly and the 3-frame photobooth strip slides smoothly downward out of the camera slot (`animate-print`), plus a replay-print button if desired.
- **Envelope (`letter.js`):** Initially shows closed navy envelope with silver embossed wax seal (`TAP TO OPEN`). Clicking triggers seal crack/fade, flap rotation (`rotateX`), and slides the letter card upward alongside the pinned torn-paper note.
- **Mystery Gifts (`gifts.js`):** 3 gift cards/boxes track independent open state (`revealedIds`). Clicking each box plays a pop reveal and shows its personalized voucher/note with a "Claimed / Keep" stamp.
- **Memories (`memories.js`):** Clicking any polaroid opens an accessible modal **Lightbox** where the user can also click **"Flip Photo"** to read the `backNote` written on the back of the polaroid, or step Prev/Next. The filmstrip below supports horizontal drag/scroll and click-to-zoom.
- **Date Invitation (`finale.js`):** Hovering/tapping `"No"` moves the button to a safe random position inside the card bounds (clamped using container `getBoundingClientRect()` so it never leaves mobile screens) and cycles `noLabels` (`"Yakin?"`, `"Masa sih?"`, `"Eits, gabisa!"`). Clicking `"YES"` triggers full-screen confetti burst and transitions to `"YEY! LET'S GO LOVE, SEE YOU THERE!"` with the planned date details.

---

## 5. Accessibility, Responsiveness & Error Handling

- **Touch & Keyboard:** All interactive targets ≥ `44×44px`; buttons use real `<button>` elements with visible `:focus-visible` rings; Lightbox supports `Escape` and arrow keys.
- **Reduced Motion:** `animations.css` respects `@media (prefers-reduced-motion: reduce)` by disabling continuous spins/bounces while preserving instant state transitions.
- **Viewport Safety:** Mobile layout stacks dual-column compositions cleanly; gingham patterns use pure CSS gradients (no heavy bitmap tiles); `<canvas>` confetti resizes dynamically and stops its `requestAnimationFrame` loop once particles settle.

---

## 6. Verification Criteria

After implementation, the app will be served locally and verified in a real browser across Desktop (`1280×800`) and Mobile (`390×844`) viewports:
1. All 7 scenes + Hub render cleanly without horizontal overflow (`scrollWidth <= innerWidth`).
2. Zero uncaught console errors or page errors during full end-to-end traversal.
3. Missing real media assets gracefully render scrapbook SVG placeholders and Web Audio fallback chime without broken UI.
4. Interactive states work end-to-end: Teaser → Gate → Photobooth print → Hub vinyl toggle → Envelope open → 3 Gift Boxes reveal → Polaroid Lightbox + Flip → Dodging "No" button (stays inside viewport) → "YES" confetti celebration.

import { getSvgArt, createPhotoElement, escapeHtml } from '../svgArt.js';
import { createCutePhotoModal } from '../photoModal.js';

export function renderLetterScene({ container, modalRoot, content, router, confetti, doc = document }) {
  let isOpen = false;
  const samplePhoto = content.memories?.polaroids?.[0] || content.reveal?.heroPhoto;
  const photoModal = createCutePhotoModal({
    items: samplePhoto ? [samplePhoto] : [],
    modalRoot,
    confetti,
    doc,
  });

  function render() {
    container.innerHTML = `
      <section class="scene-shell scene-shell--letter bg-gingham anim-enter">
        <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('flower')}</span>
        <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('ribbon')}</span>
        <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('starburst')}</span>
        <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('cloud')}</span>
        <span class="scene-deco scene-deco--ml anim-sparkle">${getSvgArt('sparkle')}</span>

        <div class="scene-topbar">
          <button type="button" class="pill-btn pill-btn--light" data-role="back-hub">« Balik ke Meja</button>
          <span class="step-badge">Surat Buat Kamu</span>
        </div>

        <div class="scene-inner scene-inner--letter">
          ${!isOpen ? `
            <div class="envelope-stage">
              <div class="envelope-backdrop-paper">
                <span class="tape-strip" aria-hidden="true"></span>
                <div class="envelope-box">
                  <span class="letter-postage letter-postage--envelope" aria-hidden="true">BIRTHDAY<br/>POST ♥</span>
                  <button type="button" class="envelope-seal-btn" data-role="open-envelope">
                    <span class="wax-seal">${getSvgArt('waxSeal')}</span>
                    <span class="pill-btn pill-btn--light" style="margin-top:8px;">
                      ${escapeHtml(content.letter.envelopeLabel)}
                    </span>
                  </button>
                </div>
              </div>
              <p style="margin-top:18px;color:var(--navy-900);font-weight:600;font-size:0.95rem;">
                Ketuk segel lilinnya buat buka surat dari aku ♥
              </p>
            </div>
          ` : `
            <div class="letter-spread anim-enter">
              <div class="letter-sheet-wrap">
                <div class="letter-backing" aria-hidden="true"></div>
                <article class="letter-card letter-card--lined">
                  <span class="tape-strip" aria-hidden="true"></span>
                  <span class="paperclip-pin" aria-hidden="true">${getSvgArt('paperclip')}</span>
                  <div class="letter-postage" aria-hidden="true">
                    <span>LOVE MAIL</span>
                    <strong>17 · DEC ♥</strong>
                  </div>

                  <div class="letter-card__content">
                    <span class="stamp-pill" style="margin-bottom:8px;">handwritten for you</span>
                    <h1 class="letter-card__title">${escapeHtml(content.letter.greeting)}</h1>
                    <span class="doodle-divider" style="margin:4px 0 12px;width:110px;">${getSvgArt('squiggle')}</span>
                    ${content.letter.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                    <div class="letter-card__footer">
                      <div class="letter-card__sig">${escapeHtml(content.letter.signature)}</div>
                      <div style="display:flex;align-items:center;gap:6px;" aria-hidden="true">
                        <span style="width:24px;">${getSvgArt('heart')}</span>
                        <span style="width:36px;">${getSvgArt('flower')}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>

              <div class="letter-side-stack">
                <div class="letter-pocket-card" aria-hidden="true">
                  <div class="letter-pocket-insert">
                    <span>MY LETTER<br/>FOR YOU</span>
                  </div>
                  <div class="letter-pocket-front">
                    <span class="wax-seal wax-seal--mini">${getSvgArt('waxSeal')}</span>
                  </div>
                </div>

                <aside class="torn-paper sticky-torn">
                  <span class="pushpin" aria-hidden="true"></span>
                  <h2 class="sticky-torn__title">${escapeHtml(content.letter.stickyNoteTitle)}</h2>
                  <ul>
                    ${content.letter.stickyNoteLines.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
                  </ul>
                </aside>

                <aside class="letter-scrap-card">
                  <span class="tape-strip" aria-hidden="true"></span>
                  <button
                    type="button"
                    class="photo-tap-btn letter-scrap-photo"
                    data-role="letter-photo-zoom"
                    aria-label="Lihat foto penuh"
                  >
                    <span data-slot="letter-mini-photo" style="display:block;width:100%;height:100%;"></span>
                  </button>
                  <div class="letter-scrap-caption">
                    <span style="width:34px;flex-shrink:0;" aria-hidden="true">${getSvgArt('bunny')}</span>
                    <div>
                      <strong style="display:block;font-family:var(--font-hand);font-size:1.25rem;color:var(--navy-900);line-height:1.15;">
                        simpan baik-baik ya ♥
                      </strong>
                      <span style="font-size:0.78rem;color:var(--ink-muted);">always rooting for you</span>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          `}
        </div>
      </section>
    `;

    const backBtn = container.querySelector('[data-role="back-hub"]');
    if (backBtn) {
      backBtn.addEventListener('click', () => router.navigate('hub'));
    }

    const openBtn = container.querySelector('[data-role="open-envelope"]');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        isOpen = true;
        render();
      });
    }

    const miniPhotoSlot = container.querySelector('[data-slot="letter-mini-photo"]');
    if (miniPhotoSlot && samplePhoto) {
      miniPhotoSlot.appendChild(createPhotoElement(samplePhoto, 'photo-frame', doc));
    }

    container.querySelector('[data-role="letter-photo-zoom"]')?.addEventListener('click', () => {
      photoModal.open(0);
    });
  }

  render();
  return () => photoModal.close();
}

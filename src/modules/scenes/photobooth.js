import { getSvgArt, createPhotoElement, escapeHtml } from '../svgArt.js';
import { createCutePhotoModal } from '../photoModal.js';

export function renderRevealScene({ container, modalRoot, content, navigate, confetti, soundFx, doc = document }) {
  const heroModal = createCutePhotoModal({
    items: [content.reveal.heroPhoto],
    modalRoot,
    confetti,
    doc,
  });

  const boothModal = createCutePhotoModal({
    items: content.reveal.photoboothPhotos,
    modalRoot,
    confetti,
    doc,
  });

  container.innerHTML = `
    <section class="scene-shell scene-shell--reveal bg-gingham anim-enter">
      <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('starburst')}</span>
      <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('ribbon')}</span>
      <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('flower')}</span>
      <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('cloud')}</span>
      <span class="scene-deco scene-deco--ml anim-sparkle">${getSvgArt('sparkle')}</span>
      <span class="scene-deco scene-deco--mr anim-float">${getSvgArt('musicNote')}</span>

      <div class="scene-inner scene-inner--reveal">
        <div class="reveal-grid">
          <article class="retro-window reveal-window">
            <span class="reveal-sticker reveal-sticker--tr anim-float">${getSvgArt('ribbon')}</span>
            <span class="reveal-sticker reveal-sticker--bl anim-sparkle">${getSvgArt('flower')}</span>

            <div class="retro-window__bar">
              <div class="retro-window__nav"><span>&lt;</span><span>&gt;</span></div>
              <div class="retro-window__address">buat-kamu.today/${escapeHtml(content.couple.recipientNickname.toLowerCase())}</div>
              <div class="retro-window__dots">
                <span class="retro-window__dot"></span>
                <span class="retro-window__dot retro-window__dot--close"></span>
              </div>
            </div>

            <div class="reveal-body">
              <div class="reveal-body-grid">
                <div class="reveal-hero-wrap">
                  <span class="tape-strip" aria-hidden="true"></span>
                  <button
                    type="button"
                    class="photo-tap-btn reveal-hero-photo photo-corner"
                    data-role="hero-zoom"
                    aria-label="Lihat foto utama ukuran penuh"
                  >
                    <span data-slot="hero-photo" style="display:block;width:100%;height:100%;"></span>
                    <span class="photo-tap-pill">🔍 tap foto full</span>
                  </button>
                  <p class="polaroid-card__caption" style="margin:8px 0 0;text-align:center;">
                    ${escapeHtml(content.reveal.heroPhoto.caption)}
                  </p>
                </div>

                <div class="reveal-copy-main">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="stamp-pill">our moment ♥</span>
                    <span style="width:24px;">${getSvgArt('heart')}</span>
                    <span style="width:24px;">${getSvgArt('heart')}</span>
                    <span style="width:36px;">${getSvgArt('bunny')}</span>
                  </div>
                  <h1 class="display-headline reveal-headline">${escapeHtml(content.reveal.headline)}</h1>
                  <span class="doodle-divider reveal-divider">${getSvgArt('squiggle')}</span>
                  <p class="reveal-subcopy">${escapeHtml(content.reveal.subcopy)}</p>

                  <aside class="torn-paper torn-paper--sky reveal-mini-note" aria-hidden="true">
                    <span class="pushpin"></span>
                    <span style="display:block;font-family:var(--font-hand);font-size:1.18rem;font-weight:700;color:var(--navy-900);line-height:1.2;">
                      always my favorite day ♥
                    </span>
                  </aside>

                  <div class="reveal-actions">
                    <button type="button" class="pill-btn" data-role="to-hub">
                      Buka Meja Kejutan »
                    </button>
                    <button type="button" class="pill-btn pill-btn--light" data-role="replay-strip">
                      Cetak Ulang
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <aside class="photobooth-unit">
            <span class="photobooth-sticker photobooth-sticker--l anim-sparkle">${getSvgArt('sparkle')}</span>
            <span class="photobooth-sticker photobooth-sticker--r anim-float">${getSvgArt('bunny')}</span>
            <span class="stamp-pill" style="margin-bottom:4px;">3-pose photobooth</span>
            <div class="photobooth-camera" data-role="photobooth-camera">
              <div class="camera-flash anim-flash" data-role="camera-flash"></div>
              ${getSvgArt('camera')}
              <div class="photobooth-slot-lip" aria-hidden="true"></div>
            </div>
            <div class="photobooth-printer-mask">
              <div class="photobooth-slot anim-print" data-role="photobooth-strip">
                <span class="tape-strip" aria-hidden="true"></span>
              </div>
            </div>
            <div class="photobooth-footer">
              <span>tap foto buat zoom · 3 poses ♥</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;

  const heroSlot = container.querySelector('[data-slot="hero-photo"]');
  if (heroSlot) {
    heroSlot.appendChild(createPhotoElement(content.reveal.heroPhoto, 'photo-frame', doc));
  }

  container.querySelector('[data-role="hero-zoom"]')?.addEventListener('click', () => {
    heroModal.open(0);
  });

  const strip = container.querySelector('[data-role="photobooth-strip"]');
  if (strip) {
    content.reveal.photoboothPhotos.forEach((photo, idx) => {
      const frame = doc.createElement('button');
      frame.setAttribute('type', 'button');
      frame.className = 'photo-tap-btn photobooth-frame';
      frame.setAttribute('data-role', 'booth-zoom');
      frame.setAttribute('aria-label', `Lihat foto photobooth ${idx + 1}`);
      frame.appendChild(createPhotoElement(photo, 'photo-frame', doc));
      frame.addEventListener('click', () => boothModal.open(idx));
      strip.appendChild(frame);
    });
  }

  const replayBtn = container.querySelector('[data-role="replay-strip"]');
  const flashEl = container.querySelector('[data-role="camera-flash"]');
  const cameraEl = container.querySelector('[data-role="photobooth-camera"]');
  if (replayBtn && strip) {
    replayBtn.addEventListener('click', () => {
      soundFx?.playShutterSound?.();
      strip.classList.remove('anim-print', 'is-replaying');
      flashEl?.classList.remove('anim-flash', 'is-replaying');
      cameraEl?.classList.remove('is-replaying');
      void strip.offsetWidth;
      strip.classList.add('anim-print', 'is-replaying');
      flashEl?.classList.add('anim-flash', 'is-replaying');
      cameraEl?.classList.add('is-replaying');
    });
  }

  const toHubBtn = container.querySelector('[data-role="to-hub"]');
  if (toHubBtn) {
    toHubBtn.addEventListener('click', () => {
      heroModal.close();
      boothModal.close();
      navigate('hub');
    });
  }

  return () => {
    heroModal.close();
    boothModal.close();
  };
}

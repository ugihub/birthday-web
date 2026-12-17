import { getSvgArt, createPhotoElement, escapeHtml } from '../svgArt.js';
import { createCutePhotoModal } from '../photoModal.js';
import { computeSafeOffset } from './opener.js';

function spawnScatteredEmotes(sceneEl, doc, count = 10) {
  if (!sceneEl) return;
  const existing = sceneEl.querySelectorAll('.floating-emote');
  if (existing.length >= 16) {
    for (let i = 0; i < existing.length - 8; i += 1) {
      existing[i].remove?.();
    }
  }
  const emotes = ['🎉', '💖', '🥳', '✨', '🌸', '🫶', '🎂', '💐'];
  for (let i = 0; i < count; i += 1) {
    const el = doc.createElement('span');
    el.className = 'floating-emote';
    el.textContent = emotes[Math.floor(Math.random() * emotes.length)];
    el.style.left = `${12 + Math.round(Math.random() * 76)}%`;
    el.style.top = `${24 + Math.round(Math.random() * 50)}%`;
    el.style.fontSize = `${(1.4 + Math.random() * 0.9).toFixed(2)}rem`;
    const dx = Math.round((Math.random() - 0.5) * 140);
    const dy = -Math.round(65 + Math.random() * 95);
    const rot = Math.round((Math.random() - 0.5) * 50);
    el.style.setProperty?.('--dx', `${dx}px`);
    el.style.setProperty?.('--dy', `${dy}px`);
    el.style.setProperty?.('--rot', `${rot}deg`);
    sceneEl.appendChild(el);
    if (typeof setTimeout === 'function') {
      setTimeout(() => el.remove?.(), 1450);
    }
  }
}

export function renderFinaleScene({ container, modalRoot, content, router, confetti, appState, doc = document }) {
  const faveModal = createCutePhotoModal({
    items: content.finale?.favePhoto ? [content.finale.favePhoto] : [],
    modalRoot,
    confetti,
    doc,
  });

  function render() {
    if (appState?.dateAccepted) {
      container.innerHTML = `
        <section class="scene-shell scene-shell--finale bg-gingham anim-enter">
          <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('ribbon')}</span>
          <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('starburst')}</span>
          <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('flower')}</span>
          <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('cloud')}</span>
          <span class="scene-deco scene-deco--ml anim-sparkle">${getSvgArt('heart')}</span>
          <span class="scene-deco scene-deco--mr anim-float">${getSvgArt('musicNote')}</span>

          <div class="scene-topbar">
            <button type="button" class="pill-btn pill-btn--light" data-role="back-hub">« Balik ke Meja</button>
            <span class="step-badge">Birthday Date Deal ♥</span>
          </div>
          <div class="scene-inner scene-inner--celebration">
            <div class="celebration-stage">
              <div class="polaroid-card polaroid-card--sway celebration-polaroid celebration-polaroid--l" style="--tilt:-6deg;" aria-hidden="true">
                <span class="tape-strip"></span>
                <div class="polaroid-card__media" data-slot="celeb-photo-l"></div>
                <p class="polaroid-card__caption">can't wait ♥</p>
              </div>

              <div class="celebration-card">
                <span class="tape-strip" aria-hidden="true"></span>
                <span class="pushpin" aria-hidden="true"></span>
                <span class="celebration-corner celebration-corner--tl anim-float" aria-hidden="true">${getSvgArt('ribbon')}</span>
                <span class="celebration-corner celebration-corner--tr anim-sparkle" aria-hidden="true">${getSvgArt('starburst')}</span>

                <div style="display:flex;justify-content:center;align-items:center;gap:12px;margin-bottom:8px;">
                  <span style="width:42px;" class="anim-float">${getSvgArt('flower')}</span>
                  <span style="width:110px;">${getSvgArt('chibiCouple')}</span>
                  <span style="width:42px;" class="anim-float">${getSvgArt('bunny')}</span>
                </div>
                <span class="stamp-pill" style="margin-bottom:8px;">OFFICIAL DATE DEAL · LOCKED IN ♥</span>
                <h1 class="display-headline" style="font-size:clamp(1.65rem,3.4vw,2.4rem);">
                  ${escapeHtml(content.finale.celebrationHeadline)}
                </h1>
                <p style="margin:10px 0 12px;font-size:0.96rem;color:var(--ink-muted);">
                  ${escapeHtml(content.finale.celebrationSubtext)}
                </p>

                <div class="celebration-pass bg-gingham">
                  <div class="celebration-pass__icons" aria-hidden="true">
                    <span style="width:36px;" class="anim-float">${getSvgArt('giftBouquet')}</span>
                    <span style="width:36px;" class="anim-sparkle">${getSvgArt('giftCake')}</span>
                    <span style="width:36px;" class="anim-float">${getSvgArt('giftTicket')}</span>
                  </div>
                  <p style="margin:6px 0 0;font-family:var(--font-hand);font-size:1.38rem;font-weight:700;color:var(--navy-900);">
                    ${escapeHtml(content.finale.dateDetails)}
                  </p>
                </div>

                <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:16px;">
                  <button type="button" class="pill-btn date-yes-btn" data-role="replay-confetti">
                    Sebar Confetti Lagi ✨♥
                  </button>
                  <button type="button" class="pill-btn pill-btn--light" data-role="back-hub-main">
                    Balik ke Meja Kejutan
                  </button>
                </div>
              </div>

              <div class="polaroid-card polaroid-card--sway celebration-polaroid celebration-polaroid--r" style="--tilt:6deg;animation-delay:0.5s;" aria-hidden="true">
                <span class="tape-strip"></span>
                <div class="polaroid-card__media" data-slot="celeb-photo-r"></div>
                <p class="polaroid-card__caption">see you! ✨</p>
              </div>
            </div>
          </div>
        </section>
      `;

      const leftPhotoSlot = container.querySelector('[data-slot="celeb-photo-l"]');
      if (leftPhotoSlot && content.reveal?.heroPhoto) {
        leftPhotoSlot.appendChild(createPhotoElement(content.reveal.heroPhoto, 'photo-frame', doc));
      }

      const rightPhotoSlot = container.querySelector('[data-slot="celeb-photo-r"]');
      const kissPhoto = content.reveal?.photoboothPhotos?.[1] || content.memories?.polaroids?.[0];
      if (rightPhotoSlot && kissPhoto) {
        rightPhotoSlot.appendChild(createPhotoElement(kissPhoto, 'photo-frame', doc));
      }

      container.querySelector('[data-role="back-hub"]')?.addEventListener('click', () => {
        faveModal.close();
        router.navigate('hub');
      });
      container.querySelector('[data-role="back-hub-main"]')?.addEventListener('click', () => {
        faveModal.close();
        router.navigate('hub');
      });
      container.querySelector('[data-role="replay-confetti"]')?.addEventListener('click', () => {
        confetti?.burst?.({ count: 44, originY: 0.42, withEmotes: true, force: true });
        spawnScatteredEmotes(container.querySelector('.scene-shell--finale'), doc, 10);
      });
      return;
    }

    container.innerHTML = `
      <section class="scene-shell scene-shell--finale bg-navy-desk anim-enter">
        <span class="scene-deco scene-deco--tl anim-sparkle">${getSvgArt('sparkle')}</span>
        <span class="scene-deco scene-deco--tr anim-float">${getSvgArt('ribbon')}</span>
        <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('cloud')}</span>
        <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('flower')}</span>
        <span class="scene-deco scene-deco--ml anim-float">${getSvgArt('musicNote')}</span>
        <span class="scene-deco scene-deco--mr anim-sparkle">${getSvgArt('starburst')}</span>

        <div class="scene-topbar">
          <button type="button" class="pill-btn pill-btn--light" data-role="back-hub">« Balik ke Meja</button>
          <span class="step-badge">Tentang Kamu &amp; Date ♥</span>
        </div>

        <div class="scene-inner scene-inner--finale">
          <div class="finale-grid">
            <div class="finale-left-stack">
              <article class="torn-paper finale-reasons-card">
                <span class="pushpin" aria-hidden="true"></span>
                <span class="paperclip-pin" aria-hidden="true">${getSvgArt('paperclip')}</span>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span class="step-badge">${escapeHtml(content.finale.whyILoveYouTitle)}</span>
                  <span class="stamp-pill">100% real ♥</span>
                </div>
                <ul class="reasons-list">
                  ${content.finale.reasons
                    .map(
                      (reason, idx) => `
                        <li>
                          <span class="reasons-heart" style="animation-delay:${(idx * 0.25).toFixed(2)}s;">${getSvgArt('heart')}</span>
                          <span>${escapeHtml(reason)}</span>
                        </li>
                      `,
                    )
                    .join('')}
                </ul>
              </article>

              <div class="date-invite-card date-invite-ticket">
                <span class="tape-strip" aria-hidden="true"></span>
                <div class="date-ticket-stub bg-gingham">
                  <span style="width:36px;display:inline-block;" class="anim-float" aria-hidden="true">${getSvgArt('giftTicket')}</span>
                  <span class="stamp-pill" style="background:var(--paper-white);">BIRTHDAY DATE RSVP · MALAM INI</span>
                  <span style="width:46px;display:inline-block;" class="anim-sparkle" aria-hidden="true">${getSvgArt('chibiCouple')}</span>
                </div>
                <div class="date-ticket-body">
                  <div class="date-invite-head">
                    <span style="width:38px;display:inline-block;" class="anim-float" aria-hidden="true">${getSvgArt('bunny')}</span>
                    <h2 style="margin:0;font-family:var(--font-display);font-size:1.25rem;color:var(--navy-900);line-height:1.2;">
                      ${escapeHtml(content.finale.dateQuestion)}
                    </h2>
                    <span style="width:34px;display:inline-block;" class="anim-sparkle" aria-hidden="true">${getSvgArt('flower')}</span>
                  </div>
                  <div class="date-itinerary-chips" aria-hidden="true">
                    <span class="date-chip">🍽️ Dinner bareng</span>
                    <span class="date-chip">🍰 Kue &amp; dessert</span>
                    <span class="date-chip">🛵 Jalan berdua</span>
                  </div>
                  <div class="dodge-arena finale-dodge-arena" data-role="date-arena">
                    <button type="button" class="pill-btn pill-btn--crimson date-yes-btn" data-role="date-yes">
                      ${escapeHtml(content.finale.yesLabel)}
                    </button>
                    <button type="button" class="pill-btn pill-btn--light dodge-btn" data-role="date-no">
                      ${escapeHtml(content.finale.noLabels[0])}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="finale-photo-mat bg-gingham">
              <span class="finale-mat-sticker finale-mat-sticker--tl anim-float" aria-hidden="true">${getSvgArt('ribbon')}</span>
              <span class="finale-mat-sticker finale-mat-sticker--tr anim-sparkle" aria-hidden="true">${getSvgArt('starburst')}</span>
              <span class="finale-mat-sticker finale-mat-sticker--bl anim-sparkle" aria-hidden="true">${getSvgArt('flower')}</span>
              <span class="finale-mat-sticker finale-mat-sticker--br anim-float" aria-hidden="true">${getSvgArt('bunny')}</span>

              <span class="finale-mat-deco finale-mat-deco--lu anim-float" aria-hidden="true">${getSvgArt('giftBouquet')}</span>
              <span class="finale-mat-deco finale-mat-deco--ll reasons-heart" aria-hidden="true">${getSvgArt('heart')}</span>
              <span class="finale-mat-deco finale-mat-deco--ru anim-sparkle" aria-hidden="true">${getSvgArt('giftCake')}</span>
              <span class="finale-mat-deco finale-mat-deco--rl anim-float" aria-hidden="true">${getSvgArt('musicNote')}</span>

              <span class="stamp-pill" style="margin-bottom:8px;">MY FAVE PIC OF US ♥</span>

              <button
                type="button"
                class="polaroid-card polaroid-card--sway photo-tap-btn photo-corner finale-fave-card"
                data-role="fave-zoom"
                style="--tilt:1.5deg;"
                aria-label="Lihat foto favorit ukuran penuh"
              >
                <span class="tape-strip" aria-hidden="true"></span>
                <span class="polaroid-card__media polaroid-card__media--tall" style="display:block;" data-slot="fave-photo"></span>
                <span class="photo-tap-pill">🔍 tap full</span>
                <span class="polaroid-card__caption" style="display:block;">${escapeHtml(content.finale.favePhoto.caption)}</span>
              </button>

              <aside class="torn-paper torn-paper--sky finale-mat-note" aria-hidden="true">
                <span class="pushpin"></span>
                <span style="font-family:var(--font-hand);font-size:1.15rem;font-weight:700;color:var(--navy-900);">
                  can't wait for tonight ♥
                </span>
              </aside>
            </div>
          </div>
        </div>
      </section>
    `;

    const faveSlot = container.querySelector('[data-slot="fave-photo"]');
    if (faveSlot) {
      faveSlot.appendChild(createPhotoElement(content.finale.favePhoto, 'photo-frame', doc));
    }

    container.querySelector('[data-role="fave-zoom"]')?.addEventListener('click', () => faveModal.open(0));
    container.querySelector('[data-role="back-hub"]')?.addEventListener('click', () => {
      faveModal.close();
      router.navigate('hub');
    });

    const yesBtn = container.querySelector('[data-role="date-yes"]');
    const noBtn = container.querySelector('[data-role="date-no"]');
    const arena = container.querySelector('[data-role="date-arena"]');
    let noIndex = 1;
    let curOffset = { x: 0, y: 0 };

    if (yesBtn) {
      yesBtn.addEventListener('click', () => {
        if (appState) appState.dateAccepted = true;
        confetti?.burst?.({ count: 48, originY: 0.42, withEmotes: true, force: true });
        render();
        spawnScatteredEmotes(container.querySelector('.scene-shell--finale'), doc, 10);
      });
    }

    if (noBtn && arena) {
      const dodgeNo = () => {
        const labels = content.finale.noLabels || [];
        if (labels.length > 0) {
          noBtn.textContent = labels[noIndex % labels.length];
          noIndex += 1;
        }
        const boxRect = arena.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        curOffset = computeSafeOffset({ boxRect, btnRect, currentOffset: curOffset });
        noBtn.style.transform = `translate(${curOffset.x}px, ${curOffset.y}px)`;
      };
      noBtn.addEventListener('mouseenter', dodgeNo);
      noBtn.addEventListener('click', dodgeNo);
    }
  }

  render();
  return () => faveModal.close();
}

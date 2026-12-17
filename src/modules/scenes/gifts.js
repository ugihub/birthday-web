import { getSvgArt, escapeHtml } from '../svgArt.js';

function renderGiftCardBody(gift, isOpened, justOpened = false) {
  if (!isOpened) {
    return `
      <span class="gift-closed-icon anim-float" style="width:76px;height:76px;display:block;">
        ${getSvgArt('giftBox')}
      </span>
      <span style="display:block;margin:4px 0 0;font-family:var(--font-display);font-size:1.15rem;font-weight:700;color:var(--navy-900);">
        ${escapeHtml(gift.boxLabel)}
      </span>
      <span class="pill-btn pill-btn--sky" style="font-size:0.84rem;padding:8px 18px;">
        Buka kotak ini ✨
      </span>
    `;
  }

  return `
    <span class="tape-strip" aria-hidden="true"></span>
    ${justOpened ? `
      <span class="gift-burst-ring" aria-hidden="true"></span>
      <span class="gift-sparkle-pop gift-sparkle-pop--l" aria-hidden="true">${getSvgArt('sparkle')}</span>
      <span class="gift-sparkle-pop gift-sparkle-pop--r" aria-hidden="true">${getSvgArt('heart')}</span>
    ` : ''}
    <span style="width:72px;height:72px;display:block;" class="anim-float">
      ${getSvgArt(gift.iconType)}
    </span>
    <span class="gift-badge ${justOpened ? 'gift-badge--slam' : ''}">${escapeHtml(gift.badge)}</span>
    <span style="display:block;margin:2px 0 0;font-family:var(--font-display);font-size:1.08rem;font-weight:700;color:var(--navy-900);">
      ${escapeHtml(gift.title)}
    </span>
    <span style="display:block;margin:0;font-size:0.88rem;line-height:1.5;color:var(--ink-muted);">
      ${escapeHtml(gift.description)}
    </span>
  `;
}

function renderAllDoneBanner(doc) {
  const banner = doc.createElement('div');
  banner.className = 'gifts-all-done anim-enter';
  banner.innerHTML = `
    <span style="width:36px;" aria-hidden="true">${getSvgArt('bunny')}</span>
    <span style="font-family:var(--font-hand);font-size:1.35rem;font-weight:700;color:var(--navy-900);">
      Yeay! Semua titipan udah kebuka — tinggal klaim ke aku kapan aja ♥
    </span>
    <span style="width:28px;" aria-hidden="true">${getSvgArt('heart')}</span>
  `;
  return banner;
}

export function renderGiftsScene({ container, content, router, appState, confetti, soundFx, doc = document }) {
  const openedSet = appState?.openedGiftIds || new Set();
  const allDoneAlready = openedSet.size === content.gifts.length;

  container.innerHTML = `
    <section class="scene-shell bg-gingham anim-enter">
      <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('ribbon')}</span>
      <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('starburst')}</span>
      <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('flower')}</span>
      <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('bunny')}</span>

      <div class="scene-topbar">
        <button type="button" class="pill-btn pill-btn--light" data-role="back-hub">« Balik ke Meja</button>
        <span class="step-badge" data-role="gifts-progress">Titipan Kejutan · ${openedSet.size}/${content.gifts.length} opened</span>
      </div>

      <div class="scene-inner">
        <div class="retro-window">
          <div class="retro-window__bar">
            <div class="retro-window__nav"><span>★</span></div>
            <div class="retro-window__address">klik satu-satu buat buka titipannya</div>
            <div class="retro-window__dots">
              <span class="retro-window__dot"></span>
              <span class="retro-window__dot retro-window__dot--close"></span>
            </div>
          </div>

          <div style="padding:24px 20px;" data-role="gifts-body">
            <div class="gifts-grid">
              ${content.gifts.map((gift) => {
                const isOpened = openedSet.has(gift.id);
                return `
                  <button
                    type="button"
                    class="gift-box-card ${isOpened ? 'is-opened' : 'gift-box-card--closed'}"
                    data-gift-id="${escapeHtml(gift.id)}"
                  >
                    ${renderGiftCardBody(gift, isOpened, false)}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const bodyEl = container.querySelector('[data-role="gifts-body"]');
  if (allDoneAlready && bodyEl) {
    bodyEl.appendChild(renderAllDoneBanner(doc));
  }

  container.querySelector('[data-role="back-hub"]')?.addEventListener('click', () => router.navigate('hub'));

  const progressEl = container.querySelector('[data-role="gifts-progress"]');
  for (const card of container.querySelectorAll('[data-gift-id]')) {
    card.addEventListener('click', () => {
      const giftId = card.getAttribute('data-gift-id');
      const gift = content.gifts.find((g) => g.id === giftId);
      if (!gift || openedSet.has(giftId)) return;

      openedSet.add(giftId);
      card.classList.remove('gift-box-card--closed');
      card.classList.add('is-opened', 'is-just-opened');
      card.innerHTML = renderGiftCardBody(gift, true, true);

      if (progressEl) {
        progressEl.textContent = `Titipan Kejutan · ${openedSet.size}/${content.gifts.length} opened`;
      }

      soundFx?.playUnboxSound?.();
      confetti?.burst?.({ count: 55, originY: 0.48 });

      if (typeof setTimeout === 'function') {
        setTimeout(() => {
          card.querySelectorAll('.gift-burst-ring, .gift-sparkle-pop').forEach((el) => el.remove?.());
        }, 850);
      }

      if (openedSet.size === content.gifts.length && bodyEl && !bodyEl.querySelector('.gifts-all-done')) {
        bodyEl.appendChild(renderAllDoneBanner(doc));
        soundFx?.playFanfareSound?.();
        confetti?.burst?.({ count: 75, originY: 0.35 });
      }
    });
  }
}

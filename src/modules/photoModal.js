import { getSvgArt, createPhotoElement, escapeHtml } from './svgArt.js';

export function createCutePhotoModal({ items = [], modalRoot, confetti, doc = document }) {
  let activeIndex = -1;
  let isFlipped = false;
  let loveCount = 0;
  let previouslyFocused = null;

  function close() {
    activeIndex = -1;
    isFlipped = false;
    if (modalRoot) modalRoot.innerHTML = '';
    doc.removeEventListener('keydown', onKeyDown);
    if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
      previouslyFocused.focus();
    }
    previouslyFocused = null;
  }

  function step(delta) {
    if (activeIndex < 0 || !items.length) return;
    activeIndex = (activeIndex + delta + items.length) % items.length;
    isFlipped = false;
    renderModal();
  }

  function onKeyDown(ev) {
    if (ev.key === 'Escape') close();
    else if (items.length > 1 && ev.key === 'ArrowRight') step(1);
    else if (items.length > 1 && ev.key === 'ArrowLeft') step(-1);
  }

  function mountShell() {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-role="cute-backdrop" role="dialog" aria-modal="true" aria-label="Full photo preview">
        <div class="cute-photo-modal bg-gingham anim-enter">
          <span class="pushpin" aria-hidden="true"></span>
          <span class="cute-modal-sticker cute-modal-sticker--tl anim-float" aria-hidden="true">${getSvgArt('bunny')}</span>
          <span class="cute-modal-sticker cute-modal-sticker--br anim-sparkle" aria-hidden="true">${getSvgArt('flower')}</span>

          <div class="cute-modal-bar">
            <span class="stamp-pill" data-role="cute-counter">MEMORY VIEW ♥</span>
            <button type="button" class="pill-btn pill-btn--light" data-role="cute-close" style="padding:8px 16px;">
              Tutup ✕
            </button>
          </div>

          <div class="cute-polaroid-stage" data-role="cute-stage">
            <span class="tape-strip cute-tape--l" aria-hidden="true"></span>
            <span class="tape-strip cute-tape--r" aria-hidden="true"></span>
            <div class="cute-polaroid-card" data-role="cute-card"></div>
          </div>

          <div class="cute-modal-controls">
            <button type="button" class="pill-btn pill-btn--crimson" data-role="modal-love-btn">
              ♥ Kasih Love (0)
            </button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="pill-btn pill-btn--light" data-role="cute-prev">« Prev</button>
              <button type="button" class="pill-btn pill-btn--sky" data-role="cute-flip">Balik Kartu</button>
              <button type="button" class="pill-btn pill-btn--light" data-role="cute-next">Next »</button>
            </div>
          </div>
        </div>
      </div>
    `;

    modalRoot.querySelector('[data-role="cute-close"]')?.addEventListener('click', close);
    modalRoot.querySelector('[data-role="cute-prev"]')?.addEventListener('click', () => step(-1));
    modalRoot.querySelector('[data-role="cute-next"]')?.addEventListener('click', () => step(1));
    modalRoot.querySelector('[data-role="cute-flip"]')?.addEventListener('click', () => {
      if (!items[activeIndex]?.backNote) return;
      isFlipped = !isFlipped;
      renderModal();
    });
    modalRoot.querySelector('[data-role="modal-love-btn"]')?.addEventListener('click', () => {
      loveCount += 1;
      const loveBtn = modalRoot.querySelector('[data-role="modal-love-btn"]');
      if (loveBtn) {
        loveBtn.textContent = `♥ Kasih Love (${loveCount})`;
      }
      confetti?.burst?.({ count: 24, originY: 0.55 });
    });
    modalRoot.querySelector('[data-role="cute-backdrop"]')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) close();
    });
  }

  function renderModal() {
    if (!modalRoot) return;
    const item = items[activeIndex];
    if (!item) return;

    const isFresh = !modalRoot.querySelector('.cute-photo-modal');
    if (isFresh) {
      mountShell();
    }

    const counterEl = modalRoot.querySelector('[data-role="cute-counter"]');
    const cardEl = modalRoot.querySelector('[data-role="cute-card"]');
    const prevBtn = modalRoot.querySelector('[data-role="cute-prev"]');
    const nextBtn = modalRoot.querySelector('[data-role="cute-next"]');
    const flipBtn = modalRoot.querySelector('[data-role="cute-flip"]');

    if (counterEl) {
      counterEl.textContent = items.length > 1
        ? `Memory ${activeIndex + 1} / ${items.length} ♥`
        : 'Full Memory ♥';
    }

    const showNav = items.length > 1;
    if (prevBtn?.style) prevBtn.style.display = showNav ? '' : 'none';
    if (nextBtn?.style) nextBtn.style.display = showNav ? '' : 'none';

    const canFlip = Boolean(item.backNote);
    if (flipBtn?.style) {
      flipBtn.style.display = canFlip ? '' : 'none';
      flipBtn.textContent = isFlipped ? 'Lihat Fotonya' : 'Balik Kartu ↻';
    }

    if (cardEl) {
      cardEl.classList.toggle('is-flipped', Boolean(canFlip && isFlipped));
      if (canFlip && isFlipped) {
        cardEl.innerHTML = `
          <div class="lightbox-face-back">
            <p style="margin:0;">${escapeHtml(item.backNote)}</p>
          </div>
        `;
      } else {
        cardEl.innerHTML = `
          <div class="cute-photo-full-wrap" data-slot="cute-photo"></div>
          <p class="polaroid-card__caption" style="text-align:center;margin-top:10px;">
            ${escapeHtml(item.caption || item.label || 'Our favorite moment ♥')}
          </p>
        `;
        const photoSlot = cardEl.querySelector('[data-slot="cute-photo"]');
        if (photoSlot) {
          photoSlot.appendChild(createPhotoElement(item, 'photo-frame photo-frame--full', doc));
        }
      }
    }

    if (isFresh) {
      modalRoot.querySelector('[data-role="cute-close"]')?.focus?.();
    }
  }

  function open(index = 0) {
    if (!modalRoot || !items.length) return;
    previouslyFocused = doc.activeElement || null;
    activeIndex = Math.max(0, Math.min(index, items.length - 1));
    isFlipped = false;
    doc.addEventListener('keydown', onKeyDown);
    renderModal();
  }

  return { open, close };
}

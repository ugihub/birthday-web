import { getSvgArt, createPhotoElement, escapeHtml } from '../svgArt.js';

export function createLightboxController({ items, modalRoot, doc = document }) {
  let activeIndex = -1;
  let isFlipped = false;
  let previouslyFocused = null;

  function close() {
    activeIndex = -1;
    isFlipped = false;
    modalRoot.innerHTML = '';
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
    else if (ev.key === 'ArrowRight') step(1);
    else if (ev.key === 'ArrowLeft') step(-1);
  }

  function mountShell() {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-role="lb-backdrop" role="dialog" aria-modal="true" aria-label="Memory lightbox">
        <div class="lightbox-panel bg-gingham anim-enter" style="position:relative;">
          <span class="pushpin" aria-hidden="true"></span>
          <span class="cute-modal-sticker cute-modal-sticker--tl anim-float" aria-hidden="true">${getSvgArt('bunny')}</span>
          <span class="cute-modal-sticker cute-modal-sticker--br anim-sparkle" aria-hidden="true">${getSvgArt('flower')}</span>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="step-badge" data-role="lb-counter"></span>
            <button type="button" class="pill-btn pill-btn--light" data-role="lb-close" style="padding:8px 16px;">
              Tutup ✕
            </button>
          </div>

          <div class="lightbox-flip-card" data-role="lb-card"></div>

          <div class="lightbox-controls" data-role="lb-controls">
            <button type="button" class="pill-btn pill-btn--light" data-role="lb-prev">« Prev</button>
            <button type="button" class="pill-btn pill-btn--sky" data-role="lb-flip">Balik Kartu</button>
            <button type="button" class="pill-btn pill-btn--light" data-role="lb-next">Next »</button>
          </div>
        </div>
      </div>
    `;

    modalRoot.querySelector('[data-role="lb-close"]')?.addEventListener('click', close);
    modalRoot.querySelector('[data-role="lb-prev"]')?.addEventListener('click', () => step(-1));
    modalRoot.querySelector('[data-role="lb-next"]')?.addEventListener('click', () => step(1));
    modalRoot.querySelector('[data-role="lb-flip"]')?.addEventListener('click', () => {
      const current = items[activeIndex];
      if (!current?.backNote) return;
      isFlipped = !isFlipped;
      renderModal();
    });
    modalRoot.querySelector('[data-role="lb-backdrop"]')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) close();
    });
  }

  function renderModal() {
    const item = items[activeIndex];
    if (!item) return;

    const isFresh = !modalRoot.querySelector('.lightbox-panel');
    if (isFresh) {
      mountShell();
    }

    const counterEl = modalRoot.querySelector('[data-role="lb-counter"]');
    const cardEl = modalRoot.querySelector('[data-role="lb-card"]');
    const flipBtn = modalRoot.querySelector('[data-role="lb-flip"]');

    if (counterEl) {
      counterEl.textContent = `${activeIndex + 1} / ${items.length}`;
    }

    const canFlip = Boolean(item.backNote);
    if (flipBtn) {
      if (flipBtn.style) {
        flipBtn.style.display = canFlip ? '' : 'none';
      }
      if (canFlip) {
        flipBtn.textContent = isFlipped ? 'Lihat Fotonya' : 'Balik Kartu ↻';
      }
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
          <div class="cute-photo-full-wrap" data-slot="lb-photo"></div>
          <p class="polaroid-card__caption" style="text-align:center;">${escapeHtml(item.caption || item.label || '')}</p>
        `;
        const photoSlot = cardEl.querySelector('[data-slot="lb-photo"]');
        if (photoSlot) {
          photoSlot.appendChild(createPhotoElement(item, 'photo-frame photo-frame--full', doc));
        }
      }
    }

    if (isFresh) {
      modalRoot.querySelector('[data-role="lb-close"]')?.focus?.();
    }
  }

  function open(index) {
    previouslyFocused = doc.activeElement || null;
    activeIndex = index;
    isFlipped = false;
    doc.addEventListener('keydown', onKeyDown);
    renderModal();
  }

  return { open, close };
}

export function renderMemoriesScene({ container, modalRoot, content, router, doc = document }) {
  const polaroidLightbox = createLightboxController({
    items: content.memories.polaroids,
    modalRoot,
    doc,
  });

  const filmstripLightbox = createLightboxController({
    items: content.memories.filmstrip,
    modalRoot,
    doc,
  });

  container.innerHTML = `
    <section class="scene-shell scene-shell--memories bg-gingham anim-enter">
      <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('cloud')}</span>
      <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('starburst')}</span>
      <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('ribbon')}</span>
      <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('flower')}</span>
      <span class="scene-deco scene-deco--ml anim-float">${getSvgArt('bunny')}</span>
      <span class="scene-deco scene-deco--mr anim-sparkle">${getSvgArt('musicNote')}</span>

      <div class="scene-topbar">
        <button type="button" class="pill-btn pill-btn--light" data-role="back-hub">« Balik ke Meja</button>
        <span class="step-badge">Galeri Kita · ${content.memories.polaroids.length + content.memories.filmstrip.length} foto</span>
      </div>

      <div class="scene-inner scene-inner--memories">
        <div class="memories-header">
          <span class="stamp-pill">klik fotonya buat lihat catetan di belakangnya</span>
          <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
            <span style="width:28px;" class="anim-sparkle" aria-hidden="true">${getSvgArt('heart')}</span>
            <h1 class="memories-title">Our Memories</h1>
            <span style="width:28px;" class="anim-sparkle" aria-hidden="true">${getSvgArt('heart')}</span>
          </div>
          <span class="doodle-divider" style="margin:2px auto 6px;">${getSvgArt('squiggle')}</span>
        </div>

        <div class="polaroid-grid" data-role="polaroid-wall"></div>

        <div class="filmstrip-reel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:var(--cream-50);">
            <span style="display:inline-flex;align-items:center;gap:8px;">
              <span style="width:32px;display:inline-block;" class="anim-float" aria-hidden="true">${getSvgArt('camera')}</span>
              <strong style="font-family:var(--font-display);letter-spacing:0.04em;">CAMERA ROLL</strong>
            </span>
            <span style="font-size:0.78rem;opacity:0.9;">Geser &amp; ketuk buat zoom →</span>
          </div>
          <div class="filmstrip-track" data-role="filmstrip-track"></div>
        </div>
      </div>
    </section>
  `;

  const wall = container.querySelector('[data-role="polaroid-wall"]');
  if (wall) {
    content.memories.polaroids.forEach((polaroid, index) => {
      const btn = doc.createElement('button');
      btn.setAttribute('type', 'button');
      btn.className = 'polaroid-card polaroid-card--sway';
      btn.style.setProperty?.('--tilt', `${polaroid.tiltDeg || 0}deg`);
      btn.style.animationDelay = `${index * 0.35}s`;
      btn.innerHTML = `
        <span class="tape-strip" aria-hidden="true"></span>
        <span class="polaroid-card__media" style="display:block;" data-slot="polaroid-media"></span>
        <span class="polaroid-card__caption" style="display:block;">${escapeHtml(polaroid.caption)}</span>
      `;
      const mediaSlot = btn.querySelector('[data-slot="polaroid-media"]');
      if (mediaSlot) {
        mediaSlot.appendChild(createPhotoElement(polaroid, 'photo-frame', doc));
      }
      btn.addEventListener('click', () => polaroidLightbox.open(index));
      wall.appendChild(btn);
    });
  }

  const track = container.querySelector('[data-role="filmstrip-track"]');
  if (track) {
    content.memories.filmstrip.forEach((frame, index) => {
      const item = doc.createElement('button');
      item.setAttribute('type', 'button');
      item.className = 'filmstrip-item';
      item.style.animationDelay = `${index * 0.4}s`;
      item.innerHTML = `
        <span class="filmstrip-item__media" style="display:block;" data-slot="film-media"></span>
        <span class="filmstrip-item__label" style="display:block;">${escapeHtml(frame.label)}</span>
      `;
      const slot = item.querySelector('[data-slot="film-media"]');
      if (slot) slot.appendChild(createPhotoElement(frame, 'photo-frame', doc));
      item.addEventListener('click', () => filmstripLightbox.open(index));
      track.appendChild(item);
    });
  }

  container.querySelector('[data-role="back-hub"]')?.addEventListener('click', () => {
    polaroidLightbox.close();
    filmstripLightbox.close();
    router.navigate('hub');
  });

  return () => {
    polaroidLightbox.close();
    filmstripLightbox.close();
  };
}

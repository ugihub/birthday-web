import { getSvgArt, escapeHtml } from '../svgArt.js';

const HUB_CARDS = [
  {
    scene: 'letter',
    icon: 'waxSeal',
    title: 'Surat Buat Kamu',
    sub: 'Buka amplop segel lilinnya',
  },
  {
    scene: 'gifts',
    icon: 'giftCake',
    title: 'Titipan Kejutan',
    sub: 'Ada 3 kotak kado buat kamu',
  },
  {
    scene: 'memories',
    icon: 'camera',
    title: 'Galeri Kita',
    sub: 'Polaroid & camera roll kita',
  },
  {
    scene: 'finale',
    icon: 'flower',
    title: 'Tentang Kamu & Date',
    sub: 'Alasan kecil + ajakan malam ini',
  },
];

export function renderHubScene({ container, content, router, audioPlayer }) {
  const initialAudio = audioPlayer.getState();

  container.innerHTML = `
    <section class="scene-shell bg-navy-desk anim-enter">
      <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('sparkle')}</span>
      <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('ribbon')}</span>
      <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('cloud')}</span>
      <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('bunny')}</span>

      <div class="scene-inner">
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;">
          <div class="hub-folder-tab">${escapeHtml(content.hub.browserLabel)}</div>
          <button type="button" class="pill-btn pill-btn--light" data-role="back-reveal" style="margin-bottom:8px;padding:8px 14px;font-size:0.84rem;">
            « Photobooth
          </button>
        </div>
        <div class="retro-window">
          <div class="retro-window__bar">
            <div class="retro-window__nav"><span>&lt;</span><span>&gt;</span></div>
            <div class="retro-window__address">meja-kejutan · ${router.visitedCount()}/4 udah dibuka</div>
            <div class="retro-window__dots">
              <span class="retro-window__dot"></span>
              <span class="retro-window__dot retro-window__dot--close"></span>
            </div>
          </div>

          <div class="hub-window">
            <div class="hub-grid">
              <div class="vinyl-stage">
                <span class="step-badge">${escapeHtml(content.hub.vinylPrompt)}</span>
                <div class="vinyl-player-wrap">
                  <div class="vinyl-notes ${initialAudio.isPlaying ? 'is-playing' : ''}" data-role="vinyl-notes">
                    <span class="vinyl-notes__item vinyl-notes__item--a">${getSvgArt('musicNote')}</span>
                    <span class="vinyl-notes__item vinyl-notes__item--b">${getSvgArt('heart')}</span>
                  </div>
                  <button
                    type="button"
                    class="vinyl-disc-btn"
                    data-role="vinyl-toggle"
                    aria-label="Play or pause Sal Priadi Serta Mulia"
                  >
                    <span class="vinyl-disc ${initialAudio.isPlaying ? 'is-spinning' : ''}" data-role="vinyl-disc">
                      ${getSvgArt('vinyl')}
                    </span>
                  </button>
                  <svg class="vinyl-tonearm ${initialAudio.isPlaying ? 'is-engaged' : ''}" data-role="vinyl-tonearm" viewBox="0 0 60 100" fill="none" aria-hidden="true">
                    <circle cx="42" cy="16" r="10" fill="#D5DBE6" stroke="#1E2E52" stroke-width="3"/>
                    <path d="M42 26L28 74L20 82" stroke="#1E2E52" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                    <rect x="13" y="79" width="12" height="8" rx="2" transform="rotate(-35 13 79)" fill="#D94F4F" stroke="#1E2E52" stroke-width="2"/>
                  </svg>
                </div>
                <strong style="font-family:var(--font-display);color:var(--navy-900);">${escapeHtml(content.audio.trackTitle)}</strong>
                <span data-role="vinyl-status" style="font-size:0.84rem;color:var(--ink-muted);">
                  ${initialAudio.isPlaying
                    ? 'Sedang berputar ♪ (klik untuk jeda)'
                    : initialAudio.isIntroPlaying
                      ? 'Intro music-box berputar · Klik piringan untuk Sal Priadi'
                      : 'Klik piringan hitamnya untuk putar'}
                </span>
              </div>

              <div>
                <div style="margin-bottom:14px;">
                  <span class="stamp-pill" style="margin-bottom:6px;">pilih bebas ya</span>
                  <h1 style="margin:0;font-family:var(--font-display);font-size:clamp(1.4rem,3vw,2rem);color:var(--navy-900);">
                    MEJA KEJUTAN
                  </h1>
                  <p style="margin:4px 0 0;font-size:0.9rem;color:var(--ink-muted);">${escapeHtml(content.hub.hintText)}</p>
                </div>

                <div class="hub-menu-grid">
                  ${HUB_CARDS.map((card) => {
                    const visited = router.isVisited(card.scene);
                    return `
                      <button type="button" class="hub-card" data-scene="${card.scene}">
                        <span class="hub-card__top">
                          <span class="hub-card__icon">${getSvgArt(card.icon)}</span>
                          <span class="hub-card__badge ${visited ? 'is-visited' : ''}">
                            ${visited ? 'Dibuka ✓' : 'Buka »'}
                          </span>
                        </span>
                        <span class="hub-card__body">
                          <span style="display:block;" class="hub-card__title">${escapeHtml(card.title)}</span>
                          <span style="display:block;" class="hub-card__sub">${escapeHtml(card.sub)}</span>
                        </span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const vinylBtn = container.querySelector('[data-role="vinyl-toggle"]');
  const vinylDisc = container.querySelector('[data-role="vinyl-disc"]');
  const tonearm = container.querySelector('[data-role="vinyl-tonearm"]');
  const notesEl = container.querySelector('[data-role="vinyl-notes"]');
  const statusEl = container.querySelector('[data-role="vinyl-status"]');

  if (vinylBtn) {
    vinylBtn.addEventListener('click', () => audioPlayer.toggle());
  }

  const unsubscribe = audioPlayer.subscribe((state) => {
    vinylDisc?.classList.toggle('is-spinning', state.isPlaying);
    tonearm?.classList.toggle('is-engaged', state.isPlaying);
    notesEl?.classList.toggle('is-playing', state.isPlaying);
    if (statusEl) {
      statusEl.textContent = state.isPlaying
        ? 'Sedang berputar ♪ (klik untuk jeda)'
        : state.isIntroPlaying
          ? 'Intro music-box berputar · Klik piringan untuk Sal Priadi'
          : 'Klik piringan hitamnya untuk putar';
    }
  });

  for (const cardBtn of container.querySelectorAll('[data-scene]')) {
    cardBtn.addEventListener('click', () => {
      router.navigate(cardBtn.getAttribute('data-scene'));
    });
  }

  const backRevealBtn = container.querySelector('[data-role="back-reveal"]');
  if (backRevealBtn) {
    backRevealBtn.addEventListener('click', () => router.navigate('reveal'));
  }

  return () => {
    unsubscribe?.();
  };
}

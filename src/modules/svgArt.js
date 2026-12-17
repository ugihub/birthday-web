const SVG_ART = {
  bang: `<svg viewBox="0 0 80 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M23 12C22 8 27 5 33 5L55 8C61 9 64 14 62 20L49 69C48 74 43 77 38 76L34 75C29 74 26 70 25 65L23 12Z" fill="#253B6E" stroke="#1E2E52" stroke-width="4" stroke-linejoin="round"/>
    <path d="M32 18L36 58" stroke="#8FB6E8" stroke-width="4" stroke-linecap="round"/>
    <circle cx="38" cy="94" r="10" fill="#253B6E" stroke="#1E2E52" stroke-width="4"/>
  </svg>`,

  sparkle: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M40 8L46 32L70 38L46 44L40 68L34 44L10 38L34 32L40 8Z" fill="#FFFDF9" stroke="#3E6EB5" stroke-width="4" stroke-linejoin="round"/>
    <path d="M74 54L77 65L88 68L77 71L74 82L71 71L60 68L71 65L74 54Z" fill="#FFFDF9" stroke="#3E6EB5" stroke-width="3.5" stroke-linejoin="round"/>
  </svg>`,

  flower: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="40" cy="18" r="12" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="60" cy="33" r="12" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="53" cy="57" r="12" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="27" cy="57" r="12" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="20" cy="33" r="12" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="40" cy="40" r="11" fill="#FFFDF9" stroke="#1E2E52" stroke-width="3"/>
  </svg>`,

  camera: `<svg viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="18" y="28" width="144" height="82" rx="16" fill="#DCE9FA" stroke="#1E2E52" stroke-width="4"/>
    <path d="M56 28L66 14H114L124 28" fill="#8FB6E8" stroke="#1E2E52" stroke-width="4" stroke-linejoin="round"/>
    <rect x="128" y="42" width="20" height="14" rx="4" fill="#FFFDF9" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="90" cy="69" r="27" fill="#253B6E" stroke="#1E2E52" stroke-width="4"/>
    <circle cx="90" cy="69" r="16" fill="#5E8FD1" stroke="#FFFDF9" stroke-width="3"/>
    <circle cx="84" cy="63" r="4" fill="#FFFDF9"/>
    <circle cx="40" cy="48" r="6" fill="#D94F4F" stroke="#1E2E52" stroke-width="2.5"/>
  </svg>`,

  vinyl: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="80" cy="80" r="76" fill="#181C26" stroke="#1E2E52" stroke-width="4"/>
    <path d="M80 4A76 76 0 0 1 136 29L100 62A28 28 0 0 0 80 52V4Z" fill="rgba(255,255,255,0.09)"/>
    <path d="M80 156A76 76 0 0 1 24 131L60 98A28 28 0 0 0 80 108V156Z" fill="rgba(255,255,255,0.09)"/>
    <circle cx="80" cy="80" r="64" stroke="#2D3548" stroke-width="1.5"/>
    <circle cx="80" cy="80" r="52" stroke="#2D3548" stroke-width="1.5" stroke-dasharray="28 14"/>
    <circle cx="80" cy="80" r="40" stroke="#2D3548" stroke-width="1.5"/>
    <path d="M26 48C38 30 58 20 80 20" stroke="rgba(255,255,255,0.28)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="80" cy="80" r="27" fill="#8FB6E8" stroke="#FFFDF9" stroke-width="3"/>
    <path d="M62 70A21 21 0 0 1 98 70" stroke="#1E2E52" stroke-width="2" stroke-linecap="round"/>
    <circle cx="67" cy="86" r="3" fill="#D94F4F"/>
    <path d="M93 84L95 88L99 89L95 90L93 94L91 90L87 89L91 88L93 84Z" fill="#FFFDF9"/>
    <circle cx="80" cy="80" r="7" fill="#FFFDF9" stroke="#1E2E52" stroke-width="3"/>
  </svg>`,

  waxSeal: `<svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M28 42C28 42 13 33 13 22.5C13 17.8 16.8 14 21.5 14C24.3 14 26.8 15.4 28 17.5C29.2 15.4 31.7 14 34.5 14C39.2 14 43 17.8 43 22.5C43 33 28 42 28 42Z" fill="#253B6E"/>
  </svg>`,

  giftTicket: `<svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="8" y="20" width="56" height="32" rx="6" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <line x1="25" y1="20" x2="25" y2="52" stroke="#1E2E52" stroke-width="2.5" stroke-dasharray="4 3"/>
    <path d="M44 43C44 43 35 37.5 35 31.5C35 28.5 37.3 26.5 40 26.5C41.8 26.5 43.3 27.5 44 29C44.7 27.5 46.2 26.5 48 26.5C50.7 26.5 53 28.5 53 31.5C53 37.5 44 43 44 43Z" fill="#D94F4F" stroke="#1E2E52" stroke-width="2"/>
  </svg>`,

  giftBouquet: `<svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M22 34L36 62L50 34H22Z" fill="#E8D8B5" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="27" cy="25" r="8" fill="#F3A6A6" stroke="#1E2E52" stroke-width="2.5"/>
    <circle cx="45" cy="25" r="8" fill="#8FB6E8" stroke="#1E2E52" stroke-width="2.5"/>
    <circle cx="36" cy="19" r="9" fill="#D94F4F" stroke="#1E2E52" stroke-width="2.5"/>
    <path d="M29 48L43 48" stroke="#D94F4F" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  giftCake: `<svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="34" y="13" width="4" height="12" fill="#FFFDF9" stroke="#1E2E52" stroke-width="2"/>
    <path d="M36 6C38 9 39 11 36 13C33 11 34 9 36 6Z" fill="#F4A236" stroke="#1E2E52" stroke-width="1.5"/>
    <rect x="16" y="26" width="40" height="14" rx="5" fill="#F3A6A6" stroke="#1E2E52" stroke-width="3"/>
    <rect x="12" y="38" width="48" height="20" rx="6" fill="#DCE9FA" stroke="#1E2E52" stroke-width="3"/>
    <path d="M16 40C21 44 26 36 31 40C36 44 41 36 46 40C51 44 54 38 56 40" stroke="#1E2E52" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  giftBox: `<svg viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="16" y="34" width="52" height="38" rx="7" fill="#DCE9FA" stroke="#1E2E52" stroke-width="3.2"/>
    <rect x="12" y="24" width="60" height="13" rx="5" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3.2"/>
    <rect x="37" y="24" width="10" height="48" fill="#D94F4F" stroke="#1E2E52" stroke-width="2.5"/>
    <path d="M42 24C34 14 23 12 22 19C21 25 32 26 42 24Z" fill="#F3A6A6" stroke="#1E2E52" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M42 24C50 14 61 12 62 19C63 25 52 26 42 24Z" fill="#F3A6A6" stroke="#1E2E52" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="42" cy="24" r="4.5" fill="#D94F4F" stroke="#1E2E52" stroke-width="2.5"/>
    <path d="M22 14L24 18L28 19L24 20L22 24L20 20L16 19L20 18L22 14Z" fill="#FFFDF9" stroke="#3E6EB5" stroke-width="2"/>
  </svg>`,

  bunny: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="24" cy="20" rx="5" ry="13" transform="rotate(-10 24 20)" fill="#8FB6E8" stroke="#1E2E52" stroke-width="2.5"/>
    <ellipse cx="40" cy="20" rx="5" ry="13" transform="rotate(10 40 20)" fill="#8FB6E8" stroke="#1E2E52" stroke-width="2.5"/>
    <circle cx="32" cy="40" r="14" fill="#8FB6E8" stroke="#1E2E52" stroke-width="2.5"/>
    <circle cx="27" cy="38" r="2" fill="#1E2E52"/>
    <circle cx="37" cy="38" r="2" fill="#1E2E52"/>
    <path d="M30 43Q32 45 34 43" stroke="#1E2E52" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  heart: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M16 27C16 27 5 19.8 5 12C5 8.4 7.8 5.5 11.4 5.5C13.5 5.5 15.2 6.5 16 8C16.8 6.5 18.5 5.5 20.6 5.5C24.2 5.5 27 8.4 27 12C27 19.8 16 27 16 27Z" fill="#5E8FD1" stroke="#1E2E52" stroke-width="2.2"/>
  </svg>`,

  cursor: `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7 5L29 17L19 20L15 30L7 5Z" fill="#FFFDF9" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,

  chibiCouple: `<svg viewBox="0 0 140 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="46" cy="38" r="18" fill="#FDE7D6" stroke="#1E2E52" stroke-width="3"/>
    <path d="M28 34C28 20 64 20 64 34C58 26 34 26 28 34Z" fill="#253B6E" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="40" cy="39" r="2.2" fill="#1E2E52"/>
    <circle cx="52" cy="39" r="2.2" fill="#1E2E52"/>
    <circle cx="94" cy="38" r="18" fill="#FDE7D6" stroke="#1E2E52" stroke-width="3"/>
    <path d="M76 34C76 18 112 18 112 36C106 25 82 25 76 34Z" fill="#4E3B35" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="88" cy="39" r="2.2" fill="#1E2E52"/>
    <circle cx="100" cy="39" r="2.2" fill="#1E2E52"/>
    <path d="M70 25C70 25 63 20.5 63 16C63 13.7 64.8 12 67 12C68.3 12 69.4 12.7 70 13.7C70.6 12.7 71.7 12 73 12C75.2 12 77 13.7 77 16C77 20.5 70 25 70 25Z" fill="#D94F4F" stroke="#1E2E52" stroke-width="2"/>
  </svg>`,

  cloud: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M26 58H94C104 58 112 50 112 40C112 31 105 24 96 23C93 12 83 6 71 6C59 6 49 13 46 23C43 22 40 21 37 21C25 21 16 30 16 42C16 51 20 58 26 58Z" fill="#FFFDF9" stroke="#1E2E52" stroke-width="3.5" stroke-linejoin="round"/>
  </svg>`,

  ribbon: `<svg viewBox="0 0 96 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M48 30C34 14 14 10 12 24C10 38 30 38 48 30Z" fill="#F3A6A6" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
    <path d="M48 30C62 14 82 10 84 24C86 38 66 38 48 30Z" fill="#F3A6A6" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
    <path d="M44 33L28 56L38 51L46 35" fill="#F3A6A6" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
    <path d="M52 33L68 56L58 51L50 35" fill="#F3A6A6" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="48" cy="30" r="7" fill="#D94F4F" stroke="#1E2E52" stroke-width="3"/>
  </svg>`,

  paperclip: `<svg viewBox="0 0 48 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 24V56C18 63 24 68 30 68C36 68 42 63 42 56V18C42 10 35 4 27 4C19 4 12 10 12 18V52" stroke="#253B6E" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  musicNote: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 35V12L38 8V31" stroke="#1E2E52" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14" cy="36" r="6" fill="#8FB6E8" stroke="#1E2E52" stroke-width="3"/>
    <circle cx="34" cy="32" r="6" fill="#F3A6A6" stroke="#1E2E52" stroke-width="3"/>
  </svg>`,

  squiggle: `<svg viewBox="0 0 140 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 12C12 4 20 20 28 12C36 4 44 20 52 12C60 4 68 20 76 12C84 4 92 20 100 12C108 4 116 20 124 12C129 7 133 9 136 12" stroke="#5E8FD1" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  starburst: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M40 4L47 25L68 15L56 34L76 44L54 48L62 69L42 56L29 75L31 53L9 56L26 40L11 23L33 28L40 4Z" fill="#DCE9FA" stroke="#1E2E52" stroke-width="3" stroke-linejoin="round"/>
  </svg>`,
};

export function getSvgArt(name) {
  return SVG_ART[name] || SVG_ART.sparkle;
}

export function createPlaceholderElement(label, hint = 'Drop foto di assets/photos/', doc = document) {
  const box = doc.createElement('div');
  box.className = 'photo-placeholder';
  box.innerHTML = `
    <div style="width:46px;height:34px;">${SVG_ART.camera}</div>
    <span class="photo-placeholder__label">${escapeHtml(label || 'Photo Slot')}</span>
    <span class="photo-placeholder__hint">${escapeHtml(hint)}</span>
  `;
  return box;
}

/**
 * Renders an <img> when photoConfig.src is non-empty (with automatic error fallback),
 * or directly renders a scrapbook SVG placeholder when src is empty so no 404 console error occurs.
 */
export function createPhotoElement(photoConfig = {}, className = 'photo-frame', doc = document) {
  const cfg = photoConfig || {};
  const src = typeof cfg.src === 'string' ? cfg.src.trim() : '';
  const label = cfg.placeholderLabel || cfg.caption || 'Memory Photo';

  if (!src) {
    return createPlaceholderElement(label, 'Isi src di src/data/content.js', doc);
  }

  const img = doc.createElement('img');
  img.className = className;
  img.setAttribute('src', src);
  img.setAttribute('alt', cfg.caption || label);
  img.setAttribute('loading', 'lazy');
  if (cfg.objectPosition && img.style) {
    img.style.objectPosition = cfg.objectPosition;
  }
  img.addEventListener('error', () => {
    const fallback = createPlaceholderElement(label, 'File tidak ditemukan', doc);
    img.replaceWith(fallback);
  });
  return img;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

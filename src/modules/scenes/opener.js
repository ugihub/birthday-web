import { getSvgArt, escapeHtml } from '../svgArt.js';

export function computeSafeOffset({
  boxRect,
  btnRect,
  currentOffset = { x: 0, y: 0 },
  rng = Math.random,
}) {
  const boxLeft = boxRect.left ?? 0;
  const boxTop = boxRect.top ?? 0;
  const boxRight = boxRect.right ?? boxLeft + (boxRect.width || 0);
  const boxBottom = boxRect.bottom ?? boxTop + (boxRect.height || 0);

  const curX = currentOffset.x || 0;
  const curY = currentOffset.y || 0;
  const naturalLeft = (btnRect.left ?? boxLeft) - curX;
  const naturalTop = (btnRect.top ?? boxTop) - curY;
  const btnWidth = btnRect.width || 0;
  const btnHeight = btnRect.height || 0;

  const minX = boxLeft - naturalLeft;
  const maxX = boxRight - (naturalLeft + btnWidth);
  const minY = boxTop - naturalTop;
  const maxY = boxBottom - (naturalTop + btnHeight);

  const x = minX <= maxX ? Math.round(minX + rng() * (maxX - minX)) : 0;
  const y = minY <= maxY ? Math.round(minY + rng() * (maxY - minY)) : 0;
  return { x, y };
}

export function renderTeaserScene({ container, content, navigate }) {
  container.innerHTML = `
    <section class="scene-shell bg-gingham anim-enter">
      <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('cloud')}</span>
      <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('flower')}</span>
      <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('ribbon')}</span>
      <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('starburst')}</span>

      <div class="scene-inner">
        <div class="teaser-card">
          <span class="tape-strip" aria-hidden="true"></span>
          <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;">
            <span class="stamp-pill">special delivery ♥</span>
          </div>
          <div style="width:132px;margin:0 auto 10px;">${getSvgArt('chibiCouple')}</div>
          <div class="teaser-stage">
            <div class="teaser-bang anim-float">${getSvgArt('bang')}</div>
            <div>
              <p class="step-badge" style="margin-bottom:14px;">Buat ${escapeHtml(content.couple.recipientNickname)}</p>
              <h1 class="display-headline">${escapeHtml(content.opener.teaserHeadline)}</h1>
              <span class="doodle-divider">${getSvgArt('squiggle')}</span>
              <div class="cta-with-cursor">
                <button type="button" class="pill-btn" data-role="teaser-cta">
                  ${escapeHtml(content.opener.teaserCta)}
                </button>
                <span class="cta-cursor-icon anim-cursor">${getSvgArt('cursor')}</span>
              </div>
            </div>
            <div class="teaser-sparkle anim-sparkle">${getSvgArt('sparkle')}</div>
          </div>
        </div>
      </div>
    </section>
  `;

  const ctaBtn = container.querySelector('[data-role="teaser-cta"]');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => navigate('gate'));
  }
}

export function renderGateScene({ container, content, navigate, confetti }) {
  container.innerHTML = `
    <section class="scene-shell bg-gingham anim-enter">
      <span class="scene-deco scene-deco--tl anim-float">${getSvgArt('ribbon')}</span>
      <span class="scene-deco scene-deco--tr anim-sparkle">${getSvgArt('cloud')}</span>
      <span class="scene-deco scene-deco--bl anim-float">${getSvgArt('bunny')}</span>
      <span class="scene-deco scene-deco--br anim-sparkle">${getSvgArt('flower')}</span>

      <div class="scene-inner">
        <div class="gate-card">
          <span class="paperclip-pin" aria-hidden="true">${getSvgArt('paperclip')}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="width:52px;">${getSvgArt('flower')}</span>
            <span class="stamp-pill">buka pelan-pelan</span>
            <span style="width:52px;">${getSvgArt('sparkle')}</span>
          </div>
          <h1 class="display-headline">${escapeHtml(content.opener.readyHeadline)}</h1>
          <span class="doodle-divider">${getSvgArt('squiggle')}</span>
          <div class="dodge-arena" data-role="gate-arena">
            <button type="button" class="pill-btn" data-role="gate-yes">
              ${escapeHtml(content.opener.readyYesLabel)}
            </button>
            <button type="button" class="pill-btn pill-btn--light dodge-btn" data-role="gate-tease">
              ${escapeHtml(content.opener.readyTeaseLabel)}
            </button>
          </div>
        </div>
      </div>
    </section>
  `;

  const yesBtn = container.querySelector('[data-role="gate-yes"]');
  const teaseBtn = container.querySelector('[data-role="gate-tease"]');
  const arena = container.querySelector('[data-role="gate-arena"]');
  let teaseStep = 0;
  let curOffset = { x: 0, y: 0 };

  if (yesBtn) {
    yesBtn.addEventListener('click', () => {
      confetti?.burst?.({ count: 55, originY: 0.45 });
      navigate('reveal');
    });
  }

  if (teaseBtn && arena) {
    const dodge = () => {
      const msgs = content.opener.teaseMessages || [];
      if (msgs.length > 0) {
        teaseBtn.textContent = msgs[teaseStep % msgs.length];
        teaseStep += 1;
      }
      const boxRect = arena.getBoundingClientRect();
      const btnRect = teaseBtn.getBoundingClientRect();
      curOffset = computeSafeOffset({ boxRect, btnRect, currentOffset: curOffset });
      teaseBtn.style.transform = `translate(${curOffset.x}px, ${curOffset.y}px)`;
    };
    teaseBtn.addEventListener('mouseenter', dodge);
    teaseBtn.addEventListener('click', dodge);
  }
}

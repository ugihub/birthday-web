import test from 'node:test';
import assert from 'node:assert/strict';
import { createMockDocument } from './helpers/mockDom.mjs';
import { CONTENT } from '../src/data/content.js';
import { renderTeaserScene, renderGateScene, computeSafeOffset } from '../src/modules/scenes/opener.js';
import { renderRevealScene } from '../src/modules/scenes/photobooth.js';

test('renderTeaserScene renders headline and navigates to gate on CTA click', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  let target = null;

  renderTeaserScene({
    container,
    content: CONTENT,
    navigate: (s) => { target = s; },
    doc,
  });

  const btn = container.querySelector('.pill-btn');
  assert.ok(btn);
  assert.ok(container.innerHTML.includes(CONTENT.opener.teaserHeadline));
  btn.click();
  assert.equal(target, 'gate');
});

test('renderGateScene triggers confetti and navigates to reveal on YES click', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  let target = null;
  let bursted = false;

  renderGateScene({
    container,
    content: CONTENT,
    navigate: (s) => { target = s; },
    confetti: { burst: () => { bursted = true; } },
    doc,
  });

  const yesBtn = container.querySelector('[data-role="gate-yes"]');
  assert.ok(yesBtn);
  yesBtn.click();
  assert.equal(bursted, true);
  assert.equal(target, 'reveal');
});

test('computeSafeOffset clamps off-center button strictly within container edges on 390px mobile', () => {
  const boxRect = { left: 20, top: 100, right: 333, bottom: 224, width: 313, height: 124 };
  const btnRect = { left: 210, top: 108, right: 310, bottom: 152, width: 100, height: 44 };
  for (const r of [0, 0.25, 0.5, 0.75, 1]) {
    const { x, y } = computeSafeOffset({
      boxRect,
      btnRect,
      currentOffset: { x: 0, y: 0 },
      rng: () => r,
    });
    assert.ok(btnRect.left + x >= boxRect.left, `left clipped: ${btnRect.left + x} < ${boxRect.left}`);
    assert.ok(btnRect.right + x <= boxRect.right, `right clipped: ${btnRect.right + x} > ${boxRect.right}`);
    assert.ok(btnRect.top + y >= boxRect.top, `top clipped: ${btnRect.top + y} < ${boxRect.top}`);
    assert.ok(btnRect.bottom + y <= boxRect.bottom, `bottom clipped: ${btnRect.bottom + y} > ${boxRect.bottom}`);
  }
});

test('renderRevealScene mounts hero photo, 3 photobooth frames, opens cute full-photo modal on tap, and navigates to hub', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  const modalRoot = doc.createElement('div');
  let target = null;
  let shutterSounds = 0;

  renderRevealScene({
    container,
    modalRoot,
    content: CONTENT,
    navigate: (s) => { target = s; },
    soundFx: { playShutterSound: () => { shutterSounds += 1; } },
    doc,
  });

  const frames = container.querySelectorAll('.photobooth-frame');
  assert.equal(frames.length, 3);
  assert.ok(container.querySelector('.scene-shell--reveal'));
  assert.ok(container.querySelector('.photobooth-printer-mask'));
  assert.ok(container.querySelector('.photobooth-slot-lip'));
  assert.ok(container.querySelector('.reveal-mini-note'));
  assert.ok(container.querySelector('.photobooth-footer'));
  assert.ok(container.querySelectorAll('.scene-deco').length >= 6);

  const replayBtn = container.querySelector('[data-role="replay-strip"]');
  replayBtn.click();
  assert.equal(shutterSounds, 1);
  assert.equal(container.querySelector('[data-role="photobooth-strip"]').classList.contains('is-replaying'), true);
  assert.equal(container.querySelector('[data-role="camera-flash"]').classList.contains('is-replaying'), true);

  const heroZoomBtn = container.querySelector('[data-role="hero-zoom"]');
  assert.ok(heroZoomBtn);
  heroZoomBtn.click();
  assert.ok(modalRoot.querySelector('.cute-photo-modal'));

  const loveBtn = modalRoot.querySelector('[data-role="modal-love-btn"]');
  assert.ok(loveBtn);
  loveBtn.click();
  assert.match(loveBtn.textContent, /1/);

  doc.dispatchEvent({ type: 'keydown', key: 'Escape' });
  assert.equal(modalRoot.innerHTML, '');

  const nextBtn = container.querySelector('[data-role="to-hub"]');
  assert.ok(nextBtn);
  nextBtn.click();
  assert.equal(target, 'hub');
});

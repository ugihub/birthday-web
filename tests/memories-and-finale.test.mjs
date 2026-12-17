import test from 'node:test';
import assert from 'node:assert/strict';
import { createMockDocument } from './helpers/mockDom.mjs';
import { CONTENT } from '../src/data/content.js';
import { createRouter } from '../src/modules/router.js';
import { renderMemoriesScene, createLightboxController } from '../src/modules/scenes/memories.js';
import { renderFinaleScene } from '../src/modules/scenes/finale.js';
import { updateMiniPlayerSlot } from '../src/modules/main.js';

test('renderMemoriesScene renders 6 polaroids, 4 filmstrip items, and lightbox flips/steps/closes cleanly', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  const modalRoot = doc.createElement('div');
  const router = createRouter({ initialScene: 'memories' });

  const cleanup = renderMemoriesScene({ container, modalRoot, content: CONTENT, router, doc });

  assert.ok(container.querySelector('.scene-shell--memories'));
  assert.ok(container.querySelectorAll('.scene-deco').length >= 6);
  assert.equal(container.querySelectorAll('.polaroid-card').length, 6);
  assert.equal(container.querySelectorAll('.polaroid-card--sway').length, 6);
  assert.equal(container.querySelectorAll('.filmstrip-item').length, 4);

  const firstPolaroid = container.querySelector('.polaroid-card');
  firstPolaroid.click();

  const flipCard = modalRoot.querySelector('.lightbox-flip-card');
  assert.ok(flipCard);
  assert.equal(flipCard.classList.contains('is-flipped'), false);

  const closeBtn = modalRoot.querySelector('[data-role="lb-close"]');
  assert.doesNotMatch(closeBtn.getAttribute('style') || '', /min-height:\s*38px/);

  const flipBtn = modalRoot.querySelector('[data-role="lb-flip"]');
  flipBtn.click();
  assert.equal(modalRoot.querySelector('[data-role="lb-flip"]'), flipBtn);
  assert.equal(modalRoot.querySelector('.lightbox-flip-card').classList.contains('is-flipped'), true);
  assert.ok(modalRoot.querySelector('.lightbox-flip-card').innerHTML.includes(CONTENT.memories.polaroids[0].backNote));

  const nextBtn = modalRoot.querySelector('[data-role="lb-next"]');
  nextBtn.click();
  assert.equal(modalRoot.querySelector('.lightbox-flip-card').classList.contains('is-flipped'), false);
  assert.ok(modalRoot.querySelector('.lightbox-flip-card').innerHTML.includes(CONTENT.memories.polaroids[1].caption));

  doc.dispatchEvent({ type: 'keydown', key: 'Escape' });
  assert.equal(modalRoot.innerHTML, '');

  const filmBtn = container.querySelector('.filmstrip-item');
  assert.equal(filmBtn.tagName, 'BUTTON');
  const origCreate = doc.createElement.bind(doc);
  doc.createElement = (tag) => {
    const el = origCreate(tag);
    Object.defineProperty(el, 'children', {
      get() { return this._roChildren || (this._roChildren = []); },
      set() { throw new TypeError('Cannot set property children'); },
      configurable: true,
    });
    return el;
  };
  filmBtn.click();
  assert.ok(modalRoot.querySelector('.lightbox-panel'));
  assert.ok(modalRoot.querySelector('[data-slot="lb-photo"]'));

  const noFlipController = createLightboxController({
    items: [{ src: '', label: 'No note' }],
    modalRoot,
    doc,
  });
  noFlipController.open(0);
  const hiddenFlip = modalRoot.querySelector('[data-role="lb-flip"]');
  assert.equal(hiddenFlip.style.display, 'none');
  assert.ok(modalRoot.querySelector('[data-slot="lb-photo"]'));
  noFlipController.close();

  cleanup?.();
});

test('renderFinaleScene dodges No button safely and celebrates YES with confetti', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  const router = createRouter({ initialScene: 'finale' });
  const appState = { dateAccepted: false };
  let bursted = false;

  let lastBurstOpts = null;
  renderFinaleScene({
    container,
    modalRoot: doc.createElement('div'),
    content: CONTENT,
    router,
    confetti: { burst: (opts) => { bursted = true; lastBurstOpts = opts; } },
    appState,
    doc,
  });

  assert.ok(container.querySelector('.finale-left-stack'));
  assert.ok(container.querySelector('.finale-photo-mat'));
  assert.ok(container.querySelector('.finale-fave-card'));
  assert.ok(container.querySelector('.date-invite-ticket'));
  assert.ok(container.querySelector('.date-itinerary-chips'));
  assert.ok(container.querySelectorAll('.finale-mat-deco').length >= 4);
  assert.ok(container.querySelectorAll('.scene-deco').length >= 6);
  assert.equal(container.querySelectorAll('.reasons-list li').length, CONTENT.finale.reasons.length);

  const noBtn = container.querySelector('[data-role="date-no"]');
  assert.ok(noBtn);
  const beforeLabel = noBtn.textContent;
  noBtn.click();
  assert.notEqual(noBtn.textContent, beforeLabel);
  assert.match(String(noBtn.style.transform || ''), /translate\(/);

  const yesBtn = container.querySelector('[data-role="date-yes"]');
  yesBtn.click();
  assert.equal(bursted, true);
  assert.equal(appState.dateAccepted, true);
  assert.ok(container.innerHTML.includes(CONTENT.finale.celebrationHeadline));
  assert.ok(container.querySelector('.celebration-pass'));
  assert.ok(container.querySelector('.celebration-polaroid'));

  assert.equal(container.querySelector('.celebration-emote-tray'), null);

  const replayConfettiBtn = container.querySelector('[data-role="replay-confetti"]');
  replayConfettiBtn.click();
  assert.equal(lastBurstOpts?.withEmotes, true);
  assert.equal(lastBurstOpts?.force, true);
  assert.ok(container.querySelectorAll('.floating-emote').length >= 8);
});

test('updateMiniPlayerSlot renders floating vinyl pill only on Scenes 4-7 and updates in place', () => {
  const doc = createMockDocument();
  const slot = doc.createElement('div');
  let toggled = 0;
  let playing = true;
  const fakeAudio = {
    getState: () => ({ isPlaying: playing, trackTitle: 'Our Song' }),
    toggle: () => { toggled += 1; },
  };

  updateMiniPlayerSlot({ slot, sceneId: 'hub', audioPlayer: fakeAudio, doc });
  assert.equal(slot.innerHTML, '');

  updateMiniPlayerSlot({ slot, sceneId: 'letter', audioPlayer: fakeAudio, doc });
  const pill = slot.querySelector('.mini-player');
  assert.ok(pill);
  pill.click();
  assert.equal(toggled, 1);

  playing = false;
  updateMiniPlayerSlot({ slot, sceneId: 'letter', audioPlayer: fakeAudio, doc });
  assert.equal(slot.querySelector('.mini-player'), pill);
  assert.match(slot.querySelector('[data-role="mini-label"]').textContent, /Putar Lagu/);
});

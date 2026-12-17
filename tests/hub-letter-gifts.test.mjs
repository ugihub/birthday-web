import test from 'node:test';
import assert from 'node:assert/strict';
import { createMockDocument } from './helpers/mockDom.mjs';
import { CONTENT } from '../src/data/content.js';
import { createRouter } from '../src/modules/router.js';
import { renderHubScene } from '../src/modules/scenes/hub.js';
import { renderLetterScene } from '../src/modules/scenes/letter.js';
import { renderGiftsScene } from '../src/modules/scenes/gifts.js';

test('renderHubScene toggles vinyl player and renders visited badges', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  const router = createRouter({ initialScene: 'hub' });
  router.navigate('letter');
  router.navigate('hub');

  let toggled = 0;
  const fakePlayer = {
    getState: () => ({ isPlaying: false, mode: 'musicbox', trackTitle: 'Our Song' }),
    toggle: () => { toggled += 1; },
    subscribe: () => () => {},
  };

  const cleanup = renderHubScene({
    container,
    content: CONTENT,
    router,
    audioPlayer: fakePlayer,
    doc,
  });

  const vinylBtn = container.querySelector('[data-role="vinyl-toggle"]');
  assert.ok(vinylBtn);
  vinylBtn.click();
  assert.equal(toggled, 1);

  const visitedBadges = container.querySelectorAll('.is-visited');
  assert.equal(visitedBadges.length, 1);

  const giftCard = container.querySelector('[data-scene="gifts"]');
  giftCard.click();
  assert.equal(router.getState().currentScene, 'gifts');
  cleanup?.();
});

test('renderLetterScene starts with closed wax-seal envelope and opens letter spread on click', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  const router = createRouter({ initialScene: 'letter' });

  renderLetterScene({ container, content: CONTENT, router, doc });

  const openBtn = container.querySelector('[data-role="open-envelope"]');
  assert.ok(openBtn);
  assert.equal(container.querySelector('.letter-spread'), null);

  openBtn.click();

  assert.ok(container.querySelector('.letter-spread'));
  assert.ok(container.querySelector('.letter-card--lined'));
  assert.ok(container.querySelector('.letter-pocket-card'));
  assert.ok(container.querySelector('.sticky-torn'));
  assert.ok(container.querySelector('.letter-scrap-card'));

  const backBtn = container.querySelector('[data-role="back-hub"]');
  backBtn.click();
  assert.equal(router.getState().currentScene, 'hub');
});

test('renderGiftsScene opens mystery boxes, plays unbox & fanfare sound effects, and preserves openedGiftIds', () => {
  const doc = createMockDocument();
  const container = doc.createElement('div');
  const router = createRouter({ initialScene: 'gifts' });
  const appState = { openedGiftIds: new Set() };
  let bursted = false;
  let unboxSounds = 0;
  let fanfareSounds = 0;
  const fakeSfx = {
    playUnboxSound: () => { unboxSounds += 1; },
    playFanfareSound: () => { fanfareSounds += 1; },
  };

  renderGiftsScene({
    container,
    content: CONTENT,
    router,
    appState,
    confetti: { burst: () => { bursted = true; } },
    soundFx: fakeSfx,
    doc,
  });

  const gridBefore = container.querySelector('.gifts-grid');
  const box1 = container.querySelector('[data-gift-id="gift-1"]');
  const box2 = container.querySelector('[data-gift-id="gift-2"]');
  const box3 = container.querySelector('[data-gift-id="gift-3"]');
  assert.ok(box1);
  assert.equal(box1.classList.contains('is-opened'), false);
  assert.equal(box1.classList.contains('gift-box-card--closed'), true);

  box1.click();
  assert.equal(appState.openedGiftIds.has('gift-1'), true);
  assert.equal(bursted, true);
  assert.equal(unboxSounds, 1);
  assert.equal(fanfareSounds, 0);
  assert.equal(box1.classList.contains('is-just-opened'), true);
  assert.ok(box1.querySelector('.gift-burst-ring'));
  assert.equal(container.querySelector('.gifts-grid'), gridBefore);
  assert.match(container.querySelector('[data-role="gifts-progress"]').textContent, /1\/3 opened/);

  box2.click();
  box3.click();
  assert.equal(unboxSounds, 3);
  assert.equal(fanfareSounds, 1);
  assert.ok(container.querySelector('.gifts-all-done'));

  renderGiftsScene({
    container,
    content: CONTENT,
    router,
    appState,
    confetti: { burst: () => {} },
    soundFx: fakeSfx,
    doc,
  });

  const box1After = container.querySelector('[data-gift-id="gift-1"]');
  assert.equal(box1After.classList.contains('is-opened'), true);
  assert.ok(container.innerHTML.includes(CONTENT.gifts[0].title));
});

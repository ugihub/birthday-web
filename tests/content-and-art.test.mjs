import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createMockDocument } from './helpers/mockDom.mjs';
import { CONTENT } from '../src/data/content.js';
import { getSvgArt, createPhotoElement } from '../src/modules/svgArt.js';

const root = process.cwd();

test('CONTENT conforms to spec schema and every configured asset path exists on disk', () => {
  assert.match(CONTENT.audio.trackTitle, /Sal Priadi/i);
  assert.match(CONTENT.audio.trackTitle, /Serta Mulia/i);
  assert.ok(CONTENT.audio.src, 'Expected audio.src to point to Sal Priadi Serta Mulia file');
  assert.equal(existsSync(resolve(root, CONTENT.audio.src)), true, `Missing audio file: ${CONTENT.audio.src}`);
  assert.equal(CONTENT.reveal.photoboothPhotos.length, 3);
  assert.equal(CONTENT.gifts.length, 3);
  assert.equal(CONTENT.memories.polaroids.length, 6);
  assert.equal(CONTENT.memories.filmstrip.length, 4);
  assert.ok(CONTENT.finale.reasons.length >= 6);

  for (const photo of [
    CONTENT.reveal.heroPhoto,
    ...CONTENT.reveal.photoboothPhotos,
    ...CONTENT.memories.polaroids,
    ...CONTENT.memories.filmstrip,
    CONTENT.finale.favePhoto,
  ]) {
    assert.ok(photo.placeholderLabel);
    assert.ok(photo.src, `Expected photo src to be populated for ${photo.placeholderLabel}`);
    assert.equal(existsSync(resolve(root, photo.src)), true, `Missing asset file: ${photo.src}`);
  }
});

test('getSvgArt returns inline SVG markup for all scrapbook icons and ornaments', () => {
  const names = [
    'bang',
    'sparkle',
    'flower',
    'camera',
    'vinyl',
    'waxSeal',
    'giftTicket',
    'giftBouquet',
    'giftCake',
    'giftBox',
    'bunny',
    'heart',
    'cursor',
    'chibiCouple',
    'cloud',
    'ribbon',
    'paperclip',
    'musicNote',
    'squiggle',
    'starburst',
  ];

  for (const name of names) {
    const svg = getSvgArt(name);
    assert.match(svg, /^<svg\b/);
    assert.match(svg, /<\/svg>$/);
  }
});

test('createPhotoElement renders scrapbook placeholder directly when src is empty', () => {
  const doc = createMockDocument();
  const el = createPhotoElement(
    { src: '', placeholderLabel: 'Foto Utama', caption: 'Kita berdua' },
    'reveal-img',
    doc,
  );

  assert.equal(el.tagName, 'DIV');
  assert.ok(el.classList.contains('photo-placeholder'));
  assert.match(el.innerHTML, /Foto Utama/);
});

test('createPhotoElement applies objectPosition and swaps to placeholder on error', () => {
  const doc = createMockDocument();
  const host = doc.createElement('div');
  const img = createPhotoElement(
    {
      src: 'assets/photos/missing.jpg',
      placeholderLabel: 'Fallback Label',
      caption: 'Moment',
      objectPosition: 'center 25%',
    },
    'hero-img',
    doc,
  );
  host.appendChild(img);

  assert.equal(img.tagName, 'IMG');
  assert.equal(img.getAttribute('src'), 'assets/photos/missing.jpg');
  assert.equal(img.style.objectPosition, 'center 25%');

  img.dispatchEvent({ type: 'error' });

  assert.equal(host.children.length, 1);
  assert.equal(host.children[0].tagName, 'DIV');
  assert.ok(host.children[0].classList.contains('photo-placeholder'));
  assert.match(host.children[0].innerHTML, /Fallback Label/);
});

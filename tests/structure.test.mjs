import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();

test('asset placeholder directories exist', () => {
  assert.equal(existsSync(resolve(root, 'assets/photos/.gitkeep')), true);
  assert.equal(existsSync(resolve(root, 'assets/audio/.gitkeep')), true);
});

test('index.html defines required mount slots, fonts, and module script', () => {
  const html = readFileSync(resolve(root, 'index.html'), 'utf8');
  for (const id of ['app-root', 'confetti-canvas', 'mini-player-slot', 'modal-root']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const font of ['Fredoka', 'Instrument\\+Serif', 'Caveat', 'Plus\\+Jakarta\\+Sans']) {
    assert.match(html, new RegExp(font));
  }
  assert.match(html, /type="module"\s+src="\.\/src\/modules\/main\.js"/);
});

test('CSS layers define required design tokens, textures, and reduced motion rules', () => {
  const tokens = readFileSync(resolve(root, 'src/styles/tokens.css'), 'utf8');
  const textures = readFileSync(resolve(root, 'src/styles/textures.css'), 'utf8');
  const animations = readFileSync(resolve(root, 'src/styles/animations.css'), 'utf8');
  const scenes = readFileSync(resolve(root, 'src/styles/scenes.css'), 'utf8');

  assert.match(tokens, /--navy-900:\s*#1E2E52/i);
  assert.match(tokens, /--cream-50:\s*#F7F4EC/i);
  assert.match(textures, /\.bg-gingham/);
  assert.match(textures, /\.bg-navy-desk/);
  assert.match(textures, /\.retro-window/);
  assert.match(textures, /\.torn-paper::before/);
  assert.match(textures, /:not\(\.paperclip-pin\)/);
  assert.match(textures, /\.paperclip-pin\s+svg/);
  assert.doesNotMatch(textures, /\.torn-paper\s*\{[^}]*clip-path/);
  assert.match(textures, /\.pill-btn--sky\s*\{[^}]*background:\s*#2E5FA3/i);
  assert.match(textures, /\.pill-btn--crimson\s*\{[^}]*background:\s*#B83838/i);
  assert.match(textures, /\.tape-strip/);
  assert.match(textures, /\.pushpin/);
  assert.match(textures, /\.wax-seal/);
  assert.match(textures, /\.pill-btn/);
  assert.match(animations, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(animations, /prefers-reduced-motion:\s*reduce[\s\S]*\.vinyl-disc\.is-spinning/);
  assert.match(animations, /@keyframes\s+polaroid-sway/);
  assert.match(scenes, /overflow-x:\s*hidden/);
  assert.match(scenes, /padding:\s*20px 16px 84px/);
  assert.match(scenes, /@media\s*\(min-width:\s*900px\)\s*\{[\s\S]*\.scene-shell\s*\{[^}]*height:\s*100dvh/);
  assert.match(scenes, /\.scene-shell--reveal/);
  assert.match(scenes, /\.photobooth-printer-mask\s*\{[^}]*overflow:\s*hidden/);
  assert.doesNotMatch(scenes, /\.scene-shell--reveal\s+\.reveal-hero-photo\s*\{[^}]*aspect-ratio:\s*auto/);
  assert.match(scenes, /\.cute-photo-modal/);
});

test('all CSS files have balanced curly braces', () => {
  for (const name of ['tokens.css', 'textures.css', 'animations.css', 'scenes.css']) {
    const css = readFileSync(resolve(root, 'src/styles', name), 'utf8');
    let depth = 0;
    for (const ch of css) {
      if (ch === '{') depth += 1;
      if (ch === '}') depth -= 1;
      assert.ok(depth >= 0, `Stray closing brace in ${name}`);
    }
    assert.equal(depth, 0, `Unclosed brace in ${name}`);
  }
});

test('index.html does not place aria-live on #app-root', () => {
  const html = readFileSync(resolve(root, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /id="app-root"[^>]*aria-live/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createRouter, HUB_SECTIONS } from '../src/modules/router.js';
import { createAudioPlayer } from '../src/modules/audioPlayer.js';
import { createConfettiController } from '../src/modules/confetti.js';
import { createSoundEffects } from '../src/modules/soundFx.js';

test('router tracks currentScene and visitedHubSections across navigation', () => {
  const seen = [];
  const router = createRouter({
    initialScene: 'teaser',
    onChange: (state) => seen.push(state.currentScene),
  });

  assert.equal(router.getState().currentScene, 'teaser');
  assert.equal(router.visitedCount(), 0);
  assert.deepEqual(HUB_SECTIONS, ['letter', 'gifts', 'memories', 'finale']);

  router.navigate('hub');
  router.navigate('letter');
  router.navigate('hub');
  router.navigate('gifts');

  assert.equal(router.getState().currentScene, 'gifts');
  assert.equal(router.isVisited('letter'), true);
  assert.equal(router.isVisited('gifts'), true);
  assert.equal(router.isVisited('memories'), false);
  assert.equal(router.visitedCount(), 2);
  assert.deepEqual(seen, ['hub', 'letter', 'hub', 'gifts']);
});

test('audioPlayer uses musicbox mode directly when src is empty without instantiating Audio', async () => {
  let audioInstantiated = false;
  class FakeAudio {
    constructor() {
      audioInstantiated = true;
    }
  }
  class FakeAudioCtx {
    constructor() {
      this.state = 'running';
      this.currentTime = 0;
      this.destination = {};
    }
    resume() { return Promise.resolve(); }
    createOscillator() {
      return {
        type: 'sine',
        frequency: { setValueAtTime() {} },
        connect() {},
        start() {},
        stop() {},
      };
    }
    createGain() {
      return {
        gain: {
          setValueAtTime() {},
          exponentialRampToValueAtTime() {},
        },
        connect() {},
      };
    }
  }

  const player = createAudioPlayer({
    getSrc: () => '',
    trackTitle: 'Our Birthday Song',
    AudioCtor: FakeAudio,
    AudioContextCtor: FakeAudioCtx,
  });

  const states = [];
  player.subscribe((s) => states.push(s.isPlaying));

  await player.toggle();
  assert.equal(audioInstantiated, false);
  assert.equal(player.getState().isPlaying, true);
  assert.equal(player.getState().mode, 'musicbox');

  await player.toggle();
  assert.equal(player.getState().isPlaying, false);
  assert.deepEqual(states, [true, false]);
  player.destroy();
});

test('audioPlayer falls back to musicbox if MP3 playback fails', async () => {
  class FailingAudio {
    constructor(src) {
      this.src = src;
      this.loop = false;
    }
    play() {
      return Promise.reject(new Error('404 not found'));
    }
    pause() {}
  }

  const player = createAudioPlayer({
    getSrc: () => 'assets/audio/missing.mp3',
    trackTitle: 'Our Song',
    AudioCtor: FailingAudio,
    AudioContextCtor: null,
  });

  await player.play();
  assert.equal(player.getState().isPlaying, true);
  assert.equal(player.getState().mode, 'musicbox');
  player.destroy();
});

test('audioPlayer reuses existing Audio element when browser normalizes src to absolute URL', async () => {
  let instances = 0;
  class BrowserLikeAudio {
    constructor(src) {
      instances += 1;
      this.src = `http://127.0.0.1:4173/${src}`;
      this.loop = false;
      this.paused = true;
    }
    addEventListener() {}
    play() {
      this.paused = false;
      return Promise.resolve();
    }
    pause() {
      this.paused = true;
    }
  }

  const player = createAudioPlayer({
    getSrc: () => 'assets/audio/our-song.mp3',
    trackTitle: 'Our Song',
    AudioCtor: BrowserLikeAudio,
    AudioContextCtor: null,
  });

  await player.play();
  player.pause();
  await player.play();

  assert.equal(instances, 1);
  assert.equal(player.getState().isPlaying, true);
  assert.equal(player.getState().mode, 'mp3');
  player.destroy();
});

test('audioPlayer cancels pending async play when pause() is called mid-flight', async () => {
  let resolvePlay;
  let pausedCalled = false;
  class SlowAudio {
    constructor(src) {
      this.src = `http://127.0.0.1:4173/${src}`;
      this.loop = false;
    }
    addEventListener() {}
    play() {
      return new Promise((resolve) => { resolvePlay = resolve; });
    }
    pause() {
      pausedCalled = true;
    }
  }

  const player = createAudioPlayer({
    getSrc: () => 'assets/audio/our-song.mp3',
    trackTitle: 'Our Song',
    AudioCtor: SlowAudio,
    AudioContextCtor: null,
  });

  const pending = player.play();
  player.pause();
  resolvePlay();
  await pending;

  assert.equal(player.getState().isPlaying, false);
  assert.equal(pausedCalled, true);
  player.destroy();
});

test('audioPlayer loops intro musicbox from start until main Sal Priadi song is played', async () => {
  let playedMp3 = false;
  class MainSongAudio {
    constructor(src) {
      this.src = src;
      this.loop = false;
    }
    addEventListener() {}
    play() {
      playedMp3 = true;
      return Promise.resolve();
    }
    pause() {}
  }

  const player = createAudioPlayer({
    getSrc: () => 'assets/audio/Serta Mulia [uzKvdD2nbdI].mp4',
    trackTitle: 'Sal Priadi — Serta Mulia',
    AudioCtor: MainSongAudio,
    AudioContextCtor: null,
  });

  await player.startIntroLoop();
  assert.equal(player.getState().isIntroPlaying, true);
  assert.equal(player.getState().isPlaying, false);
  assert.equal(playedMp3, false);

  await player.toggle();
  assert.equal(playedMp3, true);
  assert.equal(player.getState().isIntroPlaying, false);
  assert.equal(player.getState().isPlaying, true);
  assert.equal(player.getState().mode, 'mp3');
  player.destroy();
});

test('confetti controller does not schedule animation frames when reduced motion is preferred', () => {
  let rafCalled = false;
  const fakeCanvas = {
    width: 0,
    height: 0,
    getContext: () => ({ clearRect() {}, save() {}, restore() {}, translate() {}, rotate() {}, fillRect() {}, fillStyle: '' }),
  };
  const fakeWin = {
    innerWidth: 390,
    innerHeight: 844,
    matchMedia: () => ({ matches: true }),
    requestAnimationFrame: () => {
      rafCalled = true;
      return 1;
    },
    cancelAnimationFrame: () => {},
  };

  const confetti = createConfettiController(fakeCanvas, fakeWin);
  confetti.burst({ count: 30 });
  assert.equal(rafCalled, false);

  confetti.burst({ count: 10, force: true, withEmotes: true });
  assert.equal(rafCalled, true);

  let fillTextCalled = false;
  const perfCanvas = {
    width: 0,
    height: 0,
    getContext: () => ({
      clearRect() {},
      save() {},
      restore() {},
      translate() {},
      rotate() {},
      fillRect() {},
      fillText() { fillTextCalled = true; },
      fillStyle: '',
    }),
  };
  let savedTick = null;
  const perfWin = {
    innerWidth: 1280,
    innerHeight: 800,
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: (fn) => { savedTick = fn; return 1; },
    cancelAnimationFrame: () => {},
  };
  const fastConfetti = createConfettiController(perfCanvas, perfWin);
  fastConfetti.burst({ count: 200, withEmotes: true });
  savedTick?.();
  assert.equal(fillTextCalled, false);
});

test('soundFx plays unbox chime and fanfare via AudioContext without throwing', async () => {
  let oscCount = 0;
  class FakeAudioCtx {
    constructor() {
      this.state = 'running';
      this.currentTime = 0;
      this.destination = {};
    }
    resume() { return Promise.resolve(); }
    createOscillator() {
      oscCount += 1;
      return {
        type: 'sine',
        frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
        start() {},
        stop() {},
      };
    }
    createGain() {
      return {
        gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
      };
    }
  }

  const sfx = createSoundEffects({ AudioContextCtor: FakeAudioCtx });
  await sfx.playUnboxSound();
  assert.ok(oscCount >= 4);

  const beforeFanfare = oscCount;
  await sfx.playFanfareSound();
  assert.ok(oscCount > beforeFanfare);

  const beforeShutter = oscCount;
  await sfx.playShutterSound();
  assert.ok(oscCount > beforeShutter);

  const noopSfx = createSoundEffects({ AudioContextCtor: null });
  await noopSfx.playUnboxSound();
  await noopSfx.playFanfareSound();
  await noopSfx.playShutterSound();
});

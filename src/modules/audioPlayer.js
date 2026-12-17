// Soft "Happy Birthday" music-box melody (Hz, duration beats)
const MUSICBOX_MELODY = [
  [523.25, 0.45], [523.25, 0.3], [587.33, 0.75], [523.25, 0.75], [698.46, 0.75], [659.25, 1.3],
  [523.25, 0.45], [523.25, 0.3], [587.33, 0.75], [523.25, 0.75], [783.99, 0.75], [698.46, 1.3],
  [523.25, 0.45], [523.25, 0.3], [1046.5, 0.75], [880.0, 0.75], [698.46, 0.75], [659.25, 0.75], [587.33, 1.1],
  [932.33, 0.45], [932.33, 0.3], [880.0, 0.75], [698.46, 0.75], [783.99, 0.75], [698.46, 1.4],
];

export function createAudioPlayer({
  getSrc = () => '',
  trackTitle = 'Our Birthday Song',
  AudioCtor = typeof Audio !== 'undefined' ? Audio : null,
  AudioContextCtor = typeof window !== 'undefined'
    ? (window.AudioContext || window.webkitAudioContext || null)
    : null,
} = {}) {
  const subscribers = new Set();
  let isPlaying = false;
  let isIntroPlaying = false;
  let hasStartedMain = false;
  let mode = 'musicbox';
  let audioEl = null;
  let currentSrc = '';
  let audioCtx = null;
  let stepTimer = null;
  let noteIndex = 0;
  let playAttemptId = 0;

  function getState() {
    return { isPlaying, isIntroPlaying, mode, trackTitle };
  }

  function notify() {
    const state = getState();
    for (const fn of subscribers) fn(state);
  }

  function stopMusicBoxLoop() {
    if (stepTimer) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
  }

  function ensureContext() {
    if (!audioCtx && AudioContextCtor) {
      try {
        audioCtx = new AudioContextCtor();
      } catch {
        audioCtx = null;
      }
    }
    return audioCtx;
  }

  function playMusicBoxNote() {
    const activeBox = (isPlaying && mode === 'musicbox') || (isIntroPlaying && mode === 'intro');
    if (!activeBox) return;
    if (audioCtx && audioCtx.state !== 'suspended') {
      const [freq, beats] = MUSICBOX_MELODY[noteIndex % MUSICBOX_MELODY.length];
      noteIndex += 1;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + beats * 0.55);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + beats * 0.58);
      stepTimer = setTimeout(playMusicBoxNote, beats * 520);
      return;
    }
    stepTimer = setTimeout(playMusicBoxNote, 450);
  }

  async function startIntroLoop() {
    if (hasStartedMain || isPlaying) return;
    mode = 'intro';
    isIntroPlaying = true;
    ensureContext();
    if (audioCtx && audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
      try {
        await audioCtx.resume();
      } catch {
        // Autoplay policy may wait until first user gesture
      }
    }
    if (hasStartedMain || isPlaying) return;
    stopMusicBoxLoop();
    playMusicBoxNote();
    notify();
  }

  async function resumeIntroIfNeeded() {
    if (hasStartedMain || isPlaying) return;
    if (!isIntroPlaying) {
      await startIntroLoop();
      return;
    }
    ensureContext();
    if (audioCtx && audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
      try {
        await audioCtx.resume();
      } catch {
        // Ignore
      }
    }
  }

  async function startMusicBox(attemptId) {
    if (attemptId !== playAttemptId) return;
    mode = 'musicbox';
    isIntroPlaying = false;
    ensureContext();
    if (audioCtx && audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
      try {
        await audioCtx.resume();
      } catch {
        // Ignore resume failure in restricted environments
      }
    }
    if (attemptId !== playAttemptId) return;
    isPlaying = true;
    stopMusicBoxLoop();
    playMusicBoxNote();
    notify();
  }

  async function play() {
    const attemptId = ++playAttemptId;
    hasStartedMain = true;
    isIntroPlaying = false;
    stopMusicBoxLoop();

    const src = String(getSrc() || '').trim();
    if (!src || !AudioCtor) {
      await startMusicBox(attemptId);
      return;
    }

    try {
      if (!audioEl || currentSrc !== src) {
        currentSrc = src;
        audioEl = new AudioCtor(src);
        audioEl.loop = true;
        audioEl.addEventListener?.('error', () => {
          if (isPlaying && mode === 'mp3') {
            startMusicBox(playAttemptId);
          }
        });
      }
      await audioEl.play();
      if (attemptId !== playAttemptId) {
        audioEl.pause?.();
        return;
      }
      stopMusicBoxLoop();
      mode = 'mp3';
      isPlaying = true;
      notify();
    } catch {
      await startMusicBox(attemptId);
    }
  }

  function pause() {
    playAttemptId += 1;
    isPlaying = false;
    isIntroPlaying = false;
    stopMusicBoxLoop();
    if (audioEl && typeof audioEl.pause === 'function') {
      audioEl.pause();
    }
    notify();
  }

  async function toggle() {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  }

  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }

  function destroy() {
    pause();
    subscribers.clear();
  }

  return {
    play,
    pause,
    toggle,
    startIntroLoop,
    resumeIntroIfNeeded,
    getState,
    subscribe,
    destroy,
  };
}

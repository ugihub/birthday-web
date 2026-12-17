export function createSoundEffects({
  AudioContextCtor = typeof window !== 'undefined'
    ? (window.AudioContext || window.webkitAudioContext || null)
    : null,
} = {}) {
  let ctx = null;

  async function ensureCtx() {
    if (!AudioContextCtor) return null;
    if (!ctx) {
      try {
        ctx = new AudioContextCtor();
      } catch {
        return null;
      }
    }
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume errors in restricted contexts
      }
    }
    return ctx;
  }

  function scheduleTone(audioCtx, { freq, startOffset, duration, type = 'triangle', peak = 0.12, endFreq }) {
    const start = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  async function playUnboxSound() {
    const audioCtx = await ensureCtx();
    if (!audioCtx) return;

    // 1. Crisp gift-lid pop
    scheduleTone(audioCtx, {
      freq: 240,
      endFreq: 680,
      startOffset: 0,
      duration: 0.11,
      type: 'sine',
      peak: 0.15,
    });

    // 2. Sparkling ascending chime arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      scheduleTone(audioCtx, {
        freq,
        startOffset: 0.06 + idx * 0.065,
        duration: 0.34,
        type: 'triangle',
        peak: 0.11,
      });
    });
  }

  async function playFanfareSound() {
    const audioCtx = await ensureCtx();
    if (!audioCtx) return;

    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    chord.forEach((freq, idx) => {
      scheduleTone(audioCtx, {
        freq,
        startOffset: idx * 0.055,
        duration: 0.55,
        type: idx % 2 === 0 ? 'triangle' : 'sine',
        peak: 0.09,
      });
    });
  }

  async function playShutterSound() {
    const audioCtx = await ensureCtx();
    if (!audioCtx) return;

    // Camera shutter double-snap
    scheduleTone(audioCtx, {
      freq: 920,
      endFreq: 260,
      startOffset: 0,
      duration: 0.055,
      type: 'triangle',
      peak: 0.16,
    });
    scheduleTone(audioCtx, {
      freq: 640,
      endFreq: 220,
      startOffset: 0.06,
      duration: 0.05,
      type: 'sine',
      peak: 0.12,
    });

    // Subtle paper print feed & ready chime
    scheduleTone(audioCtx, {
      freq: 210,
      endFreq: 340,
      startOffset: 0.18,
      duration: 0.45,
      type: 'sine',
      peak: 0.04,
    });
    scheduleTone(audioCtx, {
      freq: 987.77,
      startOffset: 0.85,
      duration: 0.25,
      type: 'triangle',
      peak: 0.08,
    });
  }

  return {
    playUnboxSound,
    playFanfareSound,
    playShutterSound,
  };
}

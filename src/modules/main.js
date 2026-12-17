import { CONTENT } from '../data/content.js';
import { createRouter, HUB_SECTIONS } from './router.js';
import { createAudioPlayer } from './audioPlayer.js';
import { createConfettiController } from './confetti.js';
import { createSoundEffects } from './soundFx.js';
import { getSvgArt, escapeHtml } from './svgArt.js';
import { renderTeaserScene, renderGateScene } from './scenes/opener.js';
import { renderRevealScene } from './scenes/photobooth.js';
import { renderHubScene } from './scenes/hub.js';
import { renderLetterScene } from './scenes/letter.js';
import { renderGiftsScene } from './scenes/gifts.js';
import { renderMemoriesScene } from './scenes/memories.js';
import { renderFinaleScene } from './scenes/finale.js';

export function updateMiniPlayerSlot({ slot, sceneId, audioPlayer }) {
  if (!slot) return;
  if (!HUB_SECTIONS.includes(sceneId)) {
    slot.innerHTML = '';
    return;
  }

  const audio = audioPlayer.getState();
  const labelText = `${audio.isPlaying ? 'Putar ♪' : 'Putar Lagu'} · ${audio.trackTitle}`;
  const existingBtn = slot.querySelector('[data-role="mini-audio-toggle"]');

  if (existingBtn) {
    existingBtn.querySelector('.vinyl-disc')?.classList.toggle('is-spinning', audio.isPlaying);
    const labelEl = existingBtn.querySelector('[data-role="mini-label"]');
    if (labelEl) labelEl.textContent = labelText;
    return;
  }

  slot.innerHTML = `
    <button type="button" class="mini-player" data-role="mini-audio-toggle" aria-label="Toggle birthday song">
      <span class="mini-player__disc vinyl-disc ${audio.isPlaying ? 'is-spinning' : ''}">
        ${getSvgArt('vinyl')}
      </span>
      <span data-role="mini-label">${escapeHtml(labelText)}</span>
    </button>
  `;

  slot.querySelector('[data-role="mini-audio-toggle"]')?.addEventListener('click', () => {
    audioPlayer.toggle();
  });
}

export function bootstrapApp() {
  const container = document.getElementById('app-root');
  const modalRoot = document.getElementById('modal-root');
  const miniSlot = document.getElementById('mini-player-slot');
  const confettiCanvas = document.getElementById('confetti-canvas');

  const confetti = createConfettiController(confettiCanvas, window);
  const soundFx = createSoundEffects();
  const audioPlayer = createAudioPlayer({
    getSrc: () => CONTENT.audio.src,
    trackTitle: CONTENT.audio.trackTitle,
  });

  const appState = {
    openedGiftIds: new Set(),
    dateAccepted: false,
  };

  let activeCleanup = null;

  const router = createRouter({
    initialScene: 'teaser',
    onChange: ({ currentScene }) => {
      if (typeof activeCleanup === 'function') {
        activeCleanup();
        activeCleanup = null;
      }

      if (currentScene === 'teaser') {
        renderTeaserScene({ container, content: CONTENT, navigate: router.navigate });
      } else if (currentScene === 'gate') {
        renderGateScene({ container, content: CONTENT, navigate: router.navigate, confetti });
      } else if (currentScene === 'reveal') {
        activeCleanup = renderRevealScene({ container, modalRoot, content: CONTENT, navigate: router.navigate, confetti, soundFx });
      } else if (currentScene === 'hub') {
        activeCleanup = renderHubScene({ container, content: CONTENT, router, audioPlayer });
      } else if (currentScene === 'letter') {
        activeCleanup = renderLetterScene({ container, modalRoot, content: CONTENT, router, confetti });
      } else if (currentScene === 'gifts') {
        renderGiftsScene({ container, content: CONTENT, router, appState, confetti, soundFx });
      } else if (currentScene === 'memories') {
        activeCleanup = renderMemoriesScene({ container, modalRoot, content: CONTENT, router });
      } else if (currentScene === 'finale') {
        activeCleanup = renderFinaleScene({ container, modalRoot, content: CONTENT, router, confetti, appState });
      }

      updateMiniPlayerSlot({ slot: miniSlot, sceneId: currentScene, audioPlayer });
      window.scrollTo?.({ top: 0, behavior: 'auto' });
    },
  });

  audioPlayer.subscribe(() => {
    updateMiniPlayerSlot({
      slot: miniSlot,
      sceneId: router.getState().currentScene,
      audioPlayer,
    });
  });

  router.navigate('teaser');

  // Start looping the intro music-box chime right when the web opens (and resume on first gesture if browser suspends autoplay)
  audioPlayer.startIntroLoop();
  const unlockIntro = () => {
    audioPlayer.resumeIntroIfNeeded();
  };
  document.addEventListener('pointerdown', unlockIntro, { once: true });
  document.addEventListener('keydown', unlockIntro, { once: true });

  return { router, audioPlayer, confetti, appState };
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapApp);
  } else {
    bootstrapApp();
  }
}

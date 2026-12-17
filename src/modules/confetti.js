const CONFETTI_COLORS = ['#253B6E', '#5E8FD1', '#8FB6E8', '#D94F4F', '#F4C95D', '#FFFDF9'];
const MAX_ACTIVE_PARTICLES = 90;

export function createConfettiController(canvas, win = typeof window !== 'undefined' ? window : null) {
  let particles = [];
  let rafId = null;

  function prefersReducedMotion() {
    if (!win || typeof win.matchMedia !== 'function') return false;
    return win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function syncCanvasSize() {
    if (!canvas || !win) return;
    canvas.width = win.innerWidth || 800;
    canvas.height = win.innerHeight || 600;
  }

  function tick() {
    if (!canvas || !win) return;
    const ctx = canvas.getContext?.('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.y < canvas.height + 24 && p.life > 0);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2;
      p.rot += p.vrot;
      p.life -= 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = win.requestAnimationFrame(tick);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function burst({ count = 45, originY = 0.4, force = false } = {}) {
    if (!canvas || !win || (!force && prefersReducedMotion())) return;
    syncCanvasSize();

    const width = canvas.width || 800;
    const height = canvas.height || 600;
    const safeCount = Math.min(count, 48);

    for (let i = 0; i < safeCount; i += 1) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4;
      const speed = 4.5 + Math.random() * 6;
      particles.push({
        x: width * (0.18 + Math.random() * 0.64),
        y: height * originY,
        vx: Math.sin(angle) * speed,
        vy: -Math.abs(Math.cos(angle) * speed) - 2,
        size: 7 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        life: 85 + Math.floor(Math.random() * 35),
      });
    }

    if (particles.length > MAX_ACTIVE_PARTICLES) {
      particles = particles.slice(-MAX_ACTIVE_PARTICLES);
    }

    if (!rafId && typeof win.requestAnimationFrame === 'function') {
      rafId = win.requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId && win && typeof win.cancelAnimationFrame === 'function') {
      win.cancelAnimationFrame(rafId);
    }
    rafId = null;
    particles = [];
    const ctx = canvas?.getContext?.('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  return { burst, stop };
}

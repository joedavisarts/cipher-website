/* ── animations.js ─────────────────────────────────────────
   Canvas particle effect for the hero section.
   Gold glow pulse on CTA buttons.
   Card lift on hover (progressive enhancement).
─────────────────────────────────────────────────────────── */

// ── Hero particle canvas ───────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles, raf;

  const COUNT    = 55;
  const MAX_SIZE = 1.8;
  const SPEED    = 0.18;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function mkParticle() {
    return {
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * MAX_SIZE + 0.4,
      vx:    (Math.random() - 0.5) * SPEED,
      vy:    -(Math.random() * SPEED + 0.05),
      alpha: Math.random() * 0.35 + 0.05,
      life:  Math.random(),           // 0‑1 phase
      speed: Math.random() * 0.003 + 0.001,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, mkParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      // Sine-wave fade for twinkling
      const alpha = p.alpha * (0.5 + 0.5 * Math.sin(p.life * Math.PI * 2));

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

      // Random warm-gold tint per particle
      const g = Math.floor(155 + Math.random() * 60);
      ctx.fillStyle = `rgba(218, ${g}, 34, ${alpha})`;
      ctx.fill();

      // Move
      p.x += p.vx;
      p.y += p.vy;
      p.life += p.speed;

      // Wrap at edges
      if (p.y < -4)  { p.y = H + 4; p.x = Math.random() * W; }
      if (p.x < -4)  { p.x = W + 4; }
      if (p.x > W+4) { p.x = -4; }
      if (p.life > 1) { p.life = 0; }
    });

    raf = requestAnimationFrame(draw);
  }

  const ro = new ResizeObserver(() => { resize(); });
  ro.observe(canvas.parentElement);

  // Pause when off-screen
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (!raf) raf = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(raf);
      raf = null;
    }
  });
  io.observe(canvas);

  init();
  raf = requestAnimationFrame(draw);
})();

// ── Gold glow pulse on primary CTA buttons ─────────────────
(function initGlowPulse() {
  document.querySelectorAll('.btn-gold').forEach(btn => {
    btn.classList.add('btn-glow');
  });
})();

// ── Card lift: add class to all cards for CSS transition ───
(function initCardLift() {
  document.querySelectorAll('.card, .demo-card, .form-card, .testimonial-card')
    .forEach(c => c.classList.add('card-lift'));
})();

// ── Stagger delays for card grids ─────────────────────────
(function initStagger() {
  document.querySelectorAll('.cards-grid, .testimonials-grid, .beta-forms-grid, .demo-cards')
    .forEach(grid => {
      grid.querySelectorAll(':scope > *').forEach((child, i) => {
        child.classList.add('fade-in', `stagger-${(i % 6) + 1}`);
      });
    });
})();

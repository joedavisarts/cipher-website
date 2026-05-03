/* ── main.js ───────────────────────────────────────────────── */

// ── Intersection Observer: fade-in on scroll ───────────────
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  fadeEls.forEach(el => observer.observe(el));
}

// ── Mobile hamburger menu ──────────────────────────────────
const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ── Active nav link detection ──────────────────────────────
(function markActiveLink() {
  const path = window.location.pathname.replace(/\/$/, '');
  const filename = path.split('/').pop() || 'index';

  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const linkFile = href.split('/').pop().replace('.html', '') || 'index';
    const pageFile = filename.replace('.html', '');

    if (linkFile === pageFile) {
      a.classList.add('active');
    }
  });
})();

// ── Smooth scroll for anchor links ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height'), 10) || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Scroll progress bar ────────────────────────────────────
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = total > 0 ? `${(scrolled / total) * 100}%` : '0%';
  }, { passive: true });
})();

// ── Download form logic ────────────────────────────────────
const downloadForm = document.getElementById('download-form');
if (downloadForm) {
  downloadForm.addEventListener('submit', async e => {
    e.preventDefault();

    const btn = downloadForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Submitting…';

    const formData = new FormData(downloadForm);

    try {
      const res = await fetch(downloadForm.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        downloadForm.style.display = 'none';
        const thanks = document.getElementById('thank-you-msg');
        if (thanks) thanks.style.display = 'block';

        // Trigger download after short delay
        setTimeout(() => {
          const link = document.getElementById('download-link');
          if (link) {
            link.click();
          }
        }, 1200);
      } else {
        btn.disabled = false;
        btn.textContent = 'Download Cipher for Mac';
        alert('Something went wrong. Please try again or email contact@cipher-charts.com');
      }
    } catch {
      btn.disabled = false;
      btn.textContent = 'Download Cipher for Mac';
      alert('Network error. Please try again or email contact@cipher-charts.com');
    }
  });
}

// ── Beta feedback forms ────────────────────────────────────
document.querySelectorAll('.beta-feedback-form').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending…';

    const formData = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        form.innerHTML = `
          <div class="form-success">
            <div class="form-success-icon">✓</div>
            <p>Received. Thank you.</p>
          </div>`;
      } else {
        btn.disabled = false;
        btn.textContent = original;
        alert('Something went wrong. Please try again.');
      }
    } catch {
      btn.disabled = false;
      btn.textContent = original;
      alert('Network error. Please try again.');
    }
  });
});

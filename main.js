/* ─────────────────────────────────────────────
   Shadow Portfolio — main.js
───────────────────────────────────────────── */

// ══════════ SCROLL REVEAL ══════════
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ══════════ SKILL BAR ANIMATION ══════════
// Reads `data-width` attribute on each fill element and animates to that %
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach((fill, i) => {
          const targetWidth = fill.getAttribute('data-width') || 0;
          setTimeout(() => {
            fill.style.width = `${targetWidth}%`;
          }, i * 150);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-category').forEach((el) => skillObserver.observe(el));

// ══════════ ACTIVE NAV LINK ══════════
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach((s) => navObserver.observe(s));

// ══════════ HERO PARALLAX ══════════
const rings = document.querySelectorAll('.hero-rune-ring');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  rings.forEach((ring, i) => {
    ring.style.transform =
      `translate(-50%, calc(-50% + ${scrolled * (0.1 + i * 0.05)}px))`;
  });
}, { passive: true });

// ══════════ SMOOTH NAV CLICK (offset for fixed header) ══════════
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({
      top:      target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth',
    });
  });
});

/**
 * DELFIN SU AYDOĞAN — Portfolio JS
 * Scroll reveal · Navbar · 3D tilt · Intro overlay · Counters
 */

const qs  = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

/* ═══ 0. INTRO OVERLAY ═══════════════════════════════════════ */
(function initIntro() {
  const overlay  = qs('#intro-overlay');
  const progress = qs('#intro-progress');
  if (!overlay) return;

  document.body.style.overflow = 'hidden';

  // Kick off progress bar
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (progress) progress.style.width = '100%';
  }));

  setTimeout(() => {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
    setTimeout(() => overlay.remove(), 900);
  }, 2000);
})();

/* ═══ 1. INTERACTIVE CURSOR & PARALLAX ══════════════════════ */
(function initInteractions() {
  const root = document.documentElement;
  window.addEventListener('mousemove', (e) => {
    root.style.setProperty('--cursor-x', `${e.clientX}px`);
    root.style.setProperty('--cursor-y', `${e.clientY}px`);
  }, { passive: true });

  // Magnetic Button Effect
  qsa('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const mX = (e.clientX - r.left - r.width/2) * 0.15;
      const mY = (e.clientY - r.top - r.height/2) * 0.15;
      btn.style.transform = `translate(${mX}px, ${mY}px)`;
    });
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
  });
})();

/* ═══ 2. NAVBAR & ACTIVE LINKS ═══════════════════════════════ */
const navbar   = qs('#navbar');
const navLinks = qsa('.nav-link');
const sections = qsa('section[id]');

function onNavScroll() {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);

  let cur = '';
  sections.forEach(s => { if (y >= s.offsetTop - 150) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle('active-link', l.getAttribute('href') === `#${cur}`));
}
window.addEventListener('scroll', onNavScroll, { passive: true });

/* ═══ 3. SMART REVEAL SYSTEM ═════════════════════════════════ */
const REVEAL_SEL = '[class*="reveal-"]';

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target: el }) => {
    if (!isIntersecting) return;
    
    // Simple stagger
    const siblings = Array.from(el.parentElement.querySelectorAll(REVEAL_SEL));
    const delay = Math.min(siblings.indexOf(el) * 110, 500);
    el.style.transitionDelay = `${delay}ms`;
    
    el.classList.add('visible');
    revealObs.unobserve(el);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

qsa(REVEAL_SEL).forEach(el => revealObs.observe(el));

/* ═══ 4. STAT COUNTERS ═══════════════════════════════════════ */
function animateCounter(el) {
  const target = parseInt(el.textContent.trim(), 10);
  let val = 0;
  const inc = target / 60;
  const timer = setInterval(() => {
    val = Math.min(val + inc, target);
    el.textContent = Math.floor(val);
    if (val >= target) clearInterval(timer);
  }, 16);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target: el }) => {
    if (isIntersecting) { animateCounter(el); counterObs.unobserve(el); }
  });
}, { threshold: 0.8 });
qsa('.stat-num').forEach(el => counterObs.observe(el));

/* ═══ 5. 3D KART TILT ═══════════════════════════════════════ */
qsa('.note-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height/2) / (r.height/2)) * -6;
    const ry = ((e.clientX - r.left - r.width/2) / (r.width/2)) * 6;
    card.style.transform = `translateY(-8px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

/* ═══ 6. HAMBURGER & CLOCK ═══════════════════════════════════ */
const hamburger = qs('#hamburger'), mobMenu = qs('#mobile-menu');
if (hamburger && mobMenu) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobMenu.classList.toggle('open', open);
  });
  qsa('.mob-link').forEach(l => l.addEventListener('click', () => {
    hamburger.classList.remove('open'); mobMenu.classList.remove('open');
  }));
}

function updateClock() {
  const t = qs('#nav-time'), d = qs('#nav-date');
  if (!t || !d) return;
  const n = new Date();
  t.textContent = n.toLocaleTimeString('en-GB', { hour12: false });
  d.textContent = `${String(n.getDate()).padStart(2,'0')}.${String(n.getMonth()+1).padStart(2,'0')}.${n.getFullYear()}`;
}
setInterval(updateClock, 1000); updateClock();

console.log('%cStable Luxury Interface Restored', 'color:#64FFDA;font-weight:bold;');

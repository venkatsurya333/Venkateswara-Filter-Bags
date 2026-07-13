// ==========================================
// Venkateshwara Filter Fabrics — script.js
// ==========================================

/* ── Navbar scroll effect ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ── Hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
  });
});

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

/* ── Scroll-triggered animations ── */
const animEls = document.querySelectorAll(
  '.product-card, .why-card, .about-card, .stat-card, .contact-item, .section-header'
);
animEls.forEach((el, i) => {
  el.classList.add('animate-in');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
});
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
animEls.forEach(el => animObserver.observe(el));

/* ── Particle system in hero ── */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = 30;
  const shapes = ['circle', 'square', 'triangle'];

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 4 + 1;
    const x    = Math.random() * 100;
    const dur  = Math.random() * 20 + 15;
    const del  = Math.random() * 20;
    const type = shapes[Math.floor(Math.random() * shapes.length)];
    const opacity = Math.random() * 0.3 + 0.05;

    Object.assign(p.style, {
      position:    'absolute',
      left:        `${x}%`,
      bottom:      '0',
      width:       `${size}px`,
      height:      `${size}px`,
      borderRadius: type === 'circle' ? '50%' : type === 'square' ? '2px' : '0',
      background:  `rgba(0, 212, 170, ${opacity})`,
      animation:   `floatParticle ${dur}s ${del}s ease-in infinite`,
      pointerEvents: 'none',
    });
    if (type === 'triangle') {
      p.style.background = 'none';
      p.style.width  = '0';
      p.style.height = '0';
      p.style.borderLeft   = `${size}px solid transparent`;
      p.style.borderRight  = `${size}px solid transparent`;
      p.style.borderBottom = `${size * 1.7}px solid rgba(0,102,255,${opacity})`;
    }
    container.appendChild(p);
  }
}
createParticles();

/* ── Smooth counter animation ── */
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start    = performance.now();
  const isNum    = typeof target === 'number';

  function update(ts) {
    const progress = Math.min((ts - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    if (isNum) {
      el.textContent = Math.round(eased * target) + suffix;
    }
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* Trigger counters when stats are visible */
let countersDone = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersDone) {
    countersDone = true;
    document.querySelectorAll('.stat-num').forEach(el => {
      const text = el.textContent.trim();
      if (text === '8+') animateCounter(el, 8, '+');
      else if (text === '100%') animateCounter(el, 100, '%');
      // "Pan" stays as text
    });
  }
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

/* ── Contact form handler ── */
const form    = document.getElementById('enquiryForm');
const success = document.getElementById('formSuccess');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Enquiry';
      btn.disabled = false;
      form.reset();
      if (success) {
        success.style.display = 'block';
        setTimeout(() => { success.style.display = 'none'; }, 5000);
      }
    }, 1200);
  });
}

/* ── Cursor glow effect on glass cards ── */
document.querySelectorAll('.product-card, .why-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x    = ((e.clientX - rect.left) / rect.width)  * 100;
    const y    = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

/* ── WhatsApp FAB pulse ring ── */
const fab = document.getElementById('whatsapp-fab');
if (fab) {
  const ring = document.createElement('span');
  Object.assign(ring.style, {
    position:    'absolute',
    inset:       '-6px',
    borderRadius:'50%',
    border:      '2px solid rgba(37,211,102,0.5)',
    animation:   'fabPulse 2s ease infinite',
  });
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fabPulse {
      0%   { transform: scale(1);   opacity: 0.8; }
      70%  { transform: scale(1.3); opacity: 0; }
      100% { transform: scale(1.3); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  fab.style.position = 'fixed';
  fab.appendChild(ring);
}

console.log('%cVenkateshwara Filter Fabrics 🏭', 'color:#00d4aa;font-size:18px;font-weight:bold;');

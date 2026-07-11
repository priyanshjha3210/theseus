// ── COUNTDOWN TIMER ──
(function initCountdown() {
  const target = new Date('2026-08-08T00:00:00+05:30').getTime();
  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs')
  };

  function update() {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (els.days) els.days.textContent = String(d).padStart(2, '0');
    if (els.hours) els.hours.textContent = String(h).padStart(2, '0');
    if (els.mins) els.mins.textContent = String(m).padStart(2, '0');
    if (els.secs) els.secs.textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
})();

// ── FLOATING CTA VISIBILITY ──
(function initFloatingCta() {
  const cta = document.getElementById('floatingCta');
  if (!cta) return;
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        cta.classList.toggle('visible', window.scrollY > 600);
        ticking = false;
      });
      ticking = true;
    }
  });
})();

// ── NAV HIDE ON SCROLL DOWN, SHOW ON UP ──
(function initNav() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  let lastY = 0;
  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    nav.classList.toggle('hidden', y > lastY && y > 100);
    lastY = y;
  });
})();

// ── MOBILE NAV TOGGLE ──
(function initNavToggle() {
  const btn = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', function () {
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
    });
  });
})();

// ── SCROLL REVEAL ──
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(function (el) { observer.observe(el); });
})();

// ── DYNAMIC SPARKLES ──
(function addSparkles() {
  const sections = document.querySelectorAll('.section');
  sections.forEach(function (sec) {
    for (let i = 0; i < 3; i++) {
      const s = document.createElement('div');
      s.className = 'sparkle';
      s.style.top = (Math.random() * 80 + 10) + '%';
      s.style.left = (Math.random() * 90 + 5) + '%';
      s.style.animationDelay = (Math.random() * 2) + 's';
      s.style.opacity = (Math.random() * 0.4 + 0.3);
      s.style.width = (Math.random() * 10 + 10) + 'px';
      s.style.height = s.style.width;
      sec.style.position = 'relative';
      sec.appendChild(s);
    }
  });
})();

// ── MOUSE PARALLAX FOR STATUES & WATERMARKS ──
(function initMouseParallax() {
  const bgs = document.querySelectorAll('.bg-layer img, .hero-bg img');
  document.addEventListener('mousemove', function (e) {
    const x = (e.clientX / window.innerWidth - 0.5) * 30; // max 15px move
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    
    bgs.forEach(function(bg) {
      const isCenteredY = bg.classList.contains('bg-statue-right') || bg.classList.contains('bg-statue-left');
      const isCenteredXY = bg.classList.contains('bg-main-logo');
      
      let baseTransform = '';
      if (isCenteredXY) {
        baseTransform = 'translate(-50%, -50%)';
      } else if (isCenteredY) {
        baseTransform = 'translateY(-50%)';
      }
      
      bg.style.transform = `${baseTransform} translate(${x}px, ${y}px)`;
    });
  });
})();

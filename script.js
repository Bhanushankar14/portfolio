/* ═══════════════════════════════════════════════════════
   ELURU BHANUSHANKAR — Portfolio JS
   Features: Canvas BG · Custom Cursor · Typewriter ·
             Scroll Reveal · Active Nav · Hamburger Menu
   ═══════════════════════════════════════════════════════ */

/* ─── 1. CANVAS BACKGROUND (Floating Particles + Grid) ─ */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles = [];

  const PARTICLE_COUNT = 60;
  const CYAN   = '0, 212, 255';
  const VIOLET = '168, 85, 247';

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 1.5 + .4;
      this.vx   = (Math.random() - .5) * .25;
      this.vy   = (Math.random() - .5) * .25;
      this.life = Math.random();  // 0..1 opacity phase
      this.color = Math.random() > .6 ? VIOLET : CYAN;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life += .003;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      const a = Math.abs(Math.sin(this.life)) * .7;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${a})`;
      ctx.fill();
    }
  }

  // Connecting lines between close particles
  function drawConnections() {
    const MAX_DIST = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          const a = (1 - d / MAX_DIST) * .08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${CYAN},${a})`;
          ctx.lineWidth = .5;
          ctx.stroke();
        }
      }
    }
  }

  // Radial glow blobs
  function drawGlows() {
    const glows = [
      { x: W * .15, y: H * .2,  r: 320, c: CYAN,   a: .04 },
      { x: W * .85, y: H * .7,  r: 280, c: VIOLET,  a: .03 },
      { x: W * .5,  y: H * .85, r: 200, c: CYAN,   a: .025 },
    ];
    glows.forEach(g => {
      const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      grad.addColorStop(0, `rgba(${g.c},${g.a})`);
      grad.addColorStop(1, `rgba(${g.c},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    });
  }

  function init() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawGlows();
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => { resize(); init(); });
  resize();
  init();
  animate();
})();


/* ─── 2. CUSTOM CURSOR ─────────────────────────────── */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let rx = 0, ry = 0; // ring position (lagged)
  let mx = 0, my = 0; // mouse position

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  // Ring lags behind mouse (smooth follow)
  function animateRing() {
    rx += (mx - rx) * .14;
    ry += (my - ry) * .14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Enlarge ring on hoverable elements
  const hoverables = 'a, button, .skill-tag, .proj-card, .contact-card, .tl-content';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '50px';
      ring.style.height = '50px';
      ring.style.borderColor = 'var(--violet)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '30px';
      ring.style.height = '30px';
      ring.style.borderColor = 'var(--cyan)';
    });
  });
})();


/* ─── 3. NAVBAR: Scroll state + Active section ──────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links  = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  // Add 'scrolled' class when page is scrolled
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightActiveLink();
  }

  // Highlight nav link for current section
  function highlightActiveLink() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // init
})();


/* ─── 4. HAMBURGER MENU ─────────────────────────────── */
(function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const menu  = document.getElementById('mobile-menu');
  const links = menu.querySelectorAll('.mob-link');

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
    });
  });
})();


/* ─── 5. TYPEWRITER EFFECT ─────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const texts = [
    'Aspiring Software Developer',
    'Competitive Programmer',
    'AI & Backend Enthusiast',
    'NLP Systems Builder',
  ];

  let textIdx = 0, charIdx = 0, deleting = false;
  const SPEED_TYPE = 60, SPEED_DEL = 35, PAUSE = 1800;

  function tick() {
    const current = texts[textIdx];

    if (deleting) {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        textIdx  = (textIdx + 1) % texts.length;
        setTimeout(tick, 400);
      } else {
        setTimeout(tick, SPEED_DEL);
      }
    } else {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
      } else {
        setTimeout(tick, SPEED_TYPE);
      }
    }
  }

  setTimeout(tick, 800);
})();


/* ─── 6. SCROLL REVEAL ──────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after reveal:
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  els.forEach(el => observer.observe(el));
})();


/* ─── 7. BUTTON RIPPLE EFFECT ───────────────────────── */
(function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Create ripple element
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        left: ${x}px; top: ${y}px;
        background: rgba(255,255,255,.18);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-anim .55s ease-out forwards;
        pointer-events: none;
      `;

      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { transform: scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();


/* ─── 8. SMOOTH SCROLL FOR ALL ANCHOR LINKS ─────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ─── 9. SKILL TAG GLOW ON HOVER (extra effect) ─────── */
(function initSkillHover() {
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
      this.style.setProperty('--glow', '0 0 20px currentColor');
    });
    tag.addEventListener('mouseleave', function() {
      this.style.removeProperty('--glow');
    });
  });
})();


/* ─── 10. PROJECT CARD MOUSE TILT ───────────────────── */
(function initCardTilt() {
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      this.style.transform = `translateY(-8px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
})();

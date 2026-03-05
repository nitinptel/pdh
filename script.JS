/* =============================================
   PATIDAR DIGITAL HUB — script.js
   ============================================= */

'use strict';

/* ===== LOADER ===== */
const loader     = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
let   loadVal    = 0;

const loadTick = setInterval(() => {
  loadVal += Math.random() * 12 + 4;
  if (loadVal >= 100) {
    loadVal = 100;
    clearInterval(loadTick);
    setTimeout(() => {
      loader.classList.add('done');
      document.body.style.overflow = '';
      triggerHeroAnimations();
    }, 300);
  }
  loaderFill.style.width = loadVal + '%';
}, 60);

document.body.style.overflow = 'hidden';

function triggerHeroAnimations() {
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 100);
  });
}


/* ===== CUSTOM CURSOR ===== */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let   mouseX = 0, mouseY = 0;
let   trailX = 0, trailY = 0;

const isTouchDevice = 'ontouchstart' in window;
if (isTouchDevice) {
  cursor.style.display      = 'none';
  cursorTrail.style.display = 'none';
}

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
})();

document.querySelectorAll('a, button, .svc-card, .pf-card, .price-card, .testi-card, .wg-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    cursorTrail.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    cursorTrail.classList.remove('active');
  });
});


/* ===== NAVBAR ===== */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navMenu.classList.toggle('open', open);
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// Active nav link on scroll
const navSections = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4, rootMargin: '-70px 0px 0px 0px' });

navSections.forEach(s => activeObserver.observe(s));


/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObs.observe(el));


/* ===== HERO CANVAS — Particle Network ===== */
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');

let particles = [];
const PARTICLE_COUNT = 80;

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x  = Math.random() * canvas.width;
    this.y  = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r  = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.7 ? '#FFB800' : '#00C9FF';
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + Math.floor(this.opacity * 255).toString(16).padStart(2, '0');
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const alpha = (1 - dist / 120) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,201,255,${alpha})`;
        ctx.lineWidth   = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateCanvas);
}

resizeCanvas();
initParticles();
animateCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });


/* ===== TYPEWRITER EFFECT ===== */
const typeEl = document.getElementById('typewriter');
const phrases = [
  'AI Meets Results',
  'Data Drives Growth',
  'Digital Excellence',
  'Smart Automation',
  'Indore\'s Best Agency',
];
let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
let pauseTimer = null;

function typeStep() {
  const current = phrases[phraseIdx];

  if (!deleting) {
    typeEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      pauseTimer = setTimeout(typeStep, 2200);
      return;
    }
    setTimeout(typeStep, 80);
  } else {
    typeEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeStep, 400);
      return;
    }
    setTimeout(typeStep, 40);
  }
}

typeStep();


/* ===== HERO COUNTERS (hstat) ===== */
const hStatNums = document.querySelectorAll('.hstat-num');

const hstatObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      hstatObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

hStatNums.forEach(el => hstatObserver.observe(el));


/* ===== SECTION COUNTERS (stats section) ===== */
const counterEls = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateCount(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counterEls.forEach(el => counterObserver.observe(el));

function animateCount(el, targetOverride) {
  const target   = targetOverride !== undefined ? targetOverride : parseInt(el.dataset.count || '0', 10);
  const duration = 1600;
  const start    = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }

  requestAnimationFrame(step);
}


/* ===== PORTFOLIO FILTER ===== */
const pfBtns  = document.querySelectorAll('.pf-btn');
const pfCards = document.querySelectorAll('.pf-card');

pfBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pfBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    pfCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity 0.3s, transform 0.3s';
      if (match) {
        card.style.display   = '';
        requestAnimationFrame(() => {
          card.style.opacity   = '1';
          card.style.transform = '';
        });
      } else {
        card.style.opacity   = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => { if (card.style.opacity === '0') card.style.display = 'none'; }, 300);
      }
    });
  });
});


/* ===== TESTIMONIALS SLIDER ===== */
const track    = document.getElementById('testiTrack');
const cards    = track.querySelectorAll('.testi-card');
const dotsWrap = document.getElementById('testiDots');
const prevBtn  = document.getElementById('testiPrev');
const nextBtn  = document.getElementById('testiNext');

let currentSlide = 0;
let slidesPerView = window.innerWidth > 768 ? 2 : 1;
const totalSlides = cards.length;

// Build dots
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsWrap.appendChild(dot);
});

function updateSlider() {
  slidesPerView = window.innerWidth > 768 ? 2 : 1;
  const cardWidth = cards[0].offsetWidth + 20; // +gap
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function goToSlide(idx) {
  const maxSlide = Math.max(0, totalSlides - slidesPerView);
  currentSlide  = Math.max(0, Math.min(idx, maxSlide));
  updateSlider();
}

prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

window.addEventListener('resize', updateSlider);

// Auto-advance
let autoSlide = setInterval(() => goToSlide(currentSlide + 1 > totalSlides - slidesPerView ? 0 : currentSlide + 1), 5000);

track.addEventListener('mouseenter', () => clearInterval(autoSlide));
track.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1 > totalSlides - slidesPerView ? 0 : currentSlide + 1), 5000);
});

// Touch/swipe support
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend',   e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) goToSlide(currentSlide + (diff > 0 ? 1 : -1));
}, { passive: true });


/* ===== PRICING TOGGLE ===== */
const pToggle       = document.getElementById('pToggle');
const toggleMonthly = document.getElementById('toggleMonthly');
const toggleYearly  = document.getElementById('toggleYearly');
const monthlyPrices = document.querySelectorAll('.monthly-price');
const yearlyPrices  = document.querySelectorAll('.yearly-price');
let   isYearly      = false;

function updatePricing() {
  monthlyPrices.forEach(el => el.style.display = isYearly ? 'none' : '');
  yearlyPrices.forEach(el => el.style.display  = isYearly ? '' : 'none');
  toggleMonthly.classList.toggle('active', !isYearly);
  toggleYearly.classList.toggle('active', isYearly);
  pToggle.classList.toggle('active', isYearly);
}

pToggle.addEventListener('click', () => { isYearly = !isYearly; updatePricing(); });
toggleYearly.addEventListener('click', () => { isYearly = true;  updatePricing(); });
toggleMonthly.addEventListener('click', () => { isYearly = false; updatePricing(); });


/* ===== FAQ ACCORDION ===== */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    faqItems.forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});


/* ===== CONTACT FORM ===== */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');
const formSubmit   = document.getElementById('formSubmit');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btnText = formSubmit.querySelector('.btn-text');
  const origText = btnText.textContent;

  btnText.textContent = 'Sending...';
  formSubmit.disabled = true;

  setTimeout(() => {
    btnText.textContent = origText;
    formSubmit.disabled = false;
    contactForm.reset();
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 6000);
  }, 1800);
});


/* ===== PARALLAX HERO VISUAL ===== */
const heroDash = document.querySelector('.dashboard-mock');

window.addEventListener('mousemove', (e) => {
  if (!heroDash) return;
  if (window.innerWidth < 900) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * 8;
  heroDash.style.transform = `translateY(${-12 + y * 0.5}px) rotateY(${x * 0.3}deg) rotateX(${-y * 0.2}deg)`;
}, { passive: true });


/* ===== FLOATING CARDS MOUSE PARALLAX ===== */
const floatCards = document.querySelectorAll('.about-float-card');

document.addEventListener('mousemove', (e) => {
  floatCards.forEach((card, i) => {
    const depth = (i + 1) * 6;
    const x = (e.clientX / window.innerWidth - 0.5) * depth;
    const y = (e.clientY / window.innerHeight - 0.5) * depth;
    card.style.transform = `translate(${x}px, ${y}px)`;
  });
}, { passive: true });


/* ===== TILT EFFECT ON SERVICE CARDS ===== */
document.querySelectorAll('.svc-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect  = card.getBoundingClientRect();
    const x     = (e.clientX - rect.left) / rect.width  - 0.5;
    const y     = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


/* ===== TICKER PAUSE ON HOVER ===== */
const tickerTrack = document.querySelector('.ticker-track');
tickerTrack.addEventListener('mouseenter', () => {
  tickerTrack.style.animationPlayState = 'paused';
});
tickerTrack.addEventListener('mouseleave', () => {
  tickerTrack.style.animationPlayState = 'running';
});


/* ===== SECTION TAG STAGGER ===== */
const sectionTags = document.querySelectorAll('.section-tag');
const tagObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'tagSlide 0.5s ease both';
      tagObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.8 });

sectionTags.forEach(tag => tagObserver.observe(tag));


/* ===== INJECT DYNAMIC STYLES ===== */
const dynStyle = document.createElement('style');
dynStyle.textContent = `
  @keyframes tagSlide {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .svc-card { transform-style: preserve-3d; perspective: 800px; }

  @keyframes spinBtn {
    to { transform: rotate(360deg); }
  }

  .spinning { animation: spinBtn 0.8s linear infinite; }

  .testi-card.active-slide {
    border-color: rgba(0,201,255,0.2) !important;
  }
`;
document.head.appendChild(dynStyle);


/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed;
  top: 0; left: 0;
  height: 2px;
  width: 0%;
  background: linear-gradient(90deg, #00C9FF, #FFB800);
  z-index: 99999;
  transition: width 0.1s linear;
  pointer-events: none;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
}, { passive: true });


/* ===== BACK TO TOP (scroll > 500px) ===== */
const backToTop = document.createElement('button');
backToTop.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>`;
backToTop.style.cssText = `
  position: fixed;
  bottom: 96px; right: 28px;
  width: 44px; height: 44px;
  background: rgba(12,20,38,0.9);
  border: 1px solid rgba(0,201,255,0.3);
  border-radius: 50%;
  color: #00C9FF;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 900;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.3s, transform 0.3s;
  backdrop-filter: blur(10px);
`;
backToTop.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
  const show = window.scrollY > 500;
  backToTop.style.opacity   = show ? '1' : '0';
  backToTop.style.transform = show ? 'translateY(0)' : 'translateY(10px)';
  backToTop.style.pointerEvents = show ? '' : 'none';
}, { passive: true });


/* ===== CONSOLE BRANDING ===== */
console.log(
  '%c Patidar Digital Hub %c\n%c Indore\'s #1 Digital Agency | MSME Certified\n hello@patidardigitalhub.in ',
  'background:linear-gradient(135deg,#00C9FF,#0066CC);color:#000;font-weight:800;font-size:16px;padding:8px 20px;border-radius:6px 6px 0 0;',
  '',
  'color:#7A90B8;font-size:12px;padding:4px 0;'
);

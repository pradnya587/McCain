/* ─────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────── */
const cur  = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');

document.addEventListener('mousemove', function(e) {
  cur.style.left  = e.clientX + 'px';
  cur.style.top   = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top  = e.clientY + 'px';
});

/* ─────────────────────────────────────
   SCROLL PROGRESS BAR + BACK TO TOP
───────────────────────────────────── */
const bar = document.getElementById('progress');
const btn = document.getElementById('back-top');

window.addEventListener('scroll', function() {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  bar.style.width = pct + '%';
  btn.classList.toggle('show', window.scrollY > 400);
});

btn.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─────────────────────────────────────
   HERO IMAGE CAROUSEL (fries1–fries5)
   Automatically cycles every 2.5 s
───────────────────────────────────── */
(function() {
  var slides  = document.querySelectorAll('.hero-slide');
  var current = 0;

  if (!slides.length) return;

  setInterval(function() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 2500);
})();

/* ─────────────────────────────────────
   PRODUCT CARD ZOOM TOGGLE
───────────────────────────────────── */
function toggleZoom(el) {
  document.querySelectorAll('.product').forEach(function(p) {
    if (p !== el) p.classList.remove('active');
  });
  el.classList.toggle('active');
}

/* ─────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
───────────────────────────────────── */
const revealObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function(el) {
  revealObs.observe(el);
});

/* ─────────────────────────────────────
   COUNTER ANIMATION
───────────────────────────────────── */
const counterObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) {
      var el     = e.target;
      var target = +el.dataset.target;
      var current = 0;
      var step   = target / 60;

      var id = setInterval(function() {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + (target >= 100 ? '+' : '');
        if (current >= target) clearInterval(id);
      }, 20);

      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.num[data-target]').forEach(function(el) {
  counterObs.observe(el);
});

/* ─────────────────────────────────────
   TYPEWRITER TAGLINE
───────────────────────────────────── */
var phrases  = [
  'Crispy. Golden. Irresistible.',
  'Ready in under 5 minutes!',
  'The taste of happiness \uD83C\uDF5F',
  "India's favourite frozen snack."
];
var pi       = 0;
var ci       = 0;
var deleting = false;
var typedEl  = document.getElementById('typed');

function type() {
  var phrase = phrases[pi];

  if (!deleting) {
    ci++;
    typedEl.textContent = phrase.slice(0, ci);
    if (ci === phrase.length) {
      deleting = true;
      setTimeout(type, 2000);
      return;
    }
  } else {
    ci--;
    typedEl.textContent = phrase.slice(0, ci);
    if (ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
    }
  }

  setTimeout(type, deleting ? 45 : 80);
}

setTimeout(type, 1200);

/* ─────────────────────────────────────
   NAVBAR — ACTIVE LINK ON CLICK
───────────────────────────────────── */
var navLinks = document.querySelectorAll('.navbar nav a');

navLinks.forEach(function(a) {
  a.addEventListener('click', function() {
    navLinks.forEach(function(n) { n.classList.remove('active'); });
    this.classList.add('active');
  });
});

/* ─────────────────────────────────────
   PARALLAX — HERO IMAGE
───────────────────────────────────── */
window.addEventListener('scroll', function() {
  var heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    heroImg.style.transform = 'translateY(' + (window.scrollY * 0.08) + 'px)';
  }
});
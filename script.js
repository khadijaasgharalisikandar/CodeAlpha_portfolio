// ==========================================================
// Portfolio interactions: nav, scroll reveal, active link
// ==========================================================

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu after clicking a link
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ---- Nav background on scroll ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40){
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ---- Scroll-reveal animation using IntersectionObserver ----
const animatedEls = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});

animatedEls.forEach(el => observer.observe(el));

// ---- Highlight active nav link based on section in view ----
const sections = document.querySelectorAll('main .section, .hero');
const navLinkMap = new Map();

document.querySelectorAll('.nav__link').forEach(link => {
  const id = link.getAttribute('href').replace('#', '');
  navLinkMap.set(id, link);
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const link = navLinkMap.get(id);
    if (!link) return;
    if (entry.isIntersecting){
      navLinkMap.forEach(l => l.classList.remove('nav__link--active'));
      link.classList.add('nav__link--active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

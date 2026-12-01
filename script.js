const header = document.getElementById('site-header');
const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');
const year = document.getElementById('year');

if (year) year.textContent = new Date().getFullYear();

const onScroll = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 24);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    });
  });

  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('open')) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
    observer.observe(el);
  });
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

// Modal CV : affiche le CV sur place, sans redirection
const cvModal = document.getElementById('cv-modal');
if (cvModal) {
  const closeButton = cvModal.querySelector('.cv-modal-close');
  let lastFocused = null;

  const openCv = (event) => {
    event.preventDefault();
    lastFocused = event.currentTarget;
    cvModal.classList.add('is-open');
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cv-modal-open');
    closeButton?.focus();
  };

  const closeCv = () => {
    cvModal.classList.remove('is-open');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cv-modal-open');
    lastFocused?.focus();
  };

  document.querySelectorAll('[data-cv-open]').forEach((link) => {
    link.addEventListener('click', openCv);
  });
  cvModal.querySelectorAll('[data-cv-close]').forEach((el) => {
    el.addEventListener('click', closeCv);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && cvModal.classList.contains('is-open')) closeCv();
  });
}

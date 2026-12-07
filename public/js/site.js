document.documentElement.classList.add('js');

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const button = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
function setMenu(open) {
  nav?.classList.toggle('open', open);
  button?.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (button) button.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
}

button?.addEventListener('click', () => {
  setMenu(!nav?.classList.contains('open'));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    setMenu(false);
    button?.focus();
  }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = [...document.querySelectorAll('.reveal')];

if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
  );
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.95) el.classList.add('is-visible');
    else observer.observe(el);
  });
}

const header = document.querySelector('.site-header');
if (header && !reduceMotion) {
  const onScroll = () => {
    header.style.boxShadow = window.scrollY > 12 ? '0 12px 32px rgba(7, 17, 31, 0.28)' : '';
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

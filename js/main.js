const header = document.querySelector('.site-header');
const nav = document.querySelector('.main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const scrollTopButton = document.querySelector('.scroll-top');
const sections = [...document.querySelectorAll('main .section[id]')];

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`.main-nav a[href="#${id}"]`);
    if (!link) return;

    if (entry.isIntersecting) {
      navLinks.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
    }
  });
}, {
  rootMargin: '-35% 0px -45% 0px',
  threshold: 0.05
});

sections.forEach((section) => observer.observe(section));

const onScroll = () => {
  const y = window.scrollY || window.pageYOffset;
  scrollTopButton.classList.toggle('is-visible', y > 700);
  header.style.borderBottomColor = y > 30 ? 'rgba(255,255,255,.09)' : 'rgba(255,255,255,.06)';
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.addEventListener('mousemove', (event) => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const bounds = hero.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;

  const x = (event.clientX / window.innerWidth - 0.5) * 12;
  const y = (event.clientY / window.innerHeight - 0.5) * 12;
  document.querySelectorAll('.hero-orb').forEach((orb, index) => {
    const factor = index === 0 ? 1 : -0.75;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const setupRevealAnimations = () => {
  const revealTargets = [
    ...document.querySelectorAll('.hero__copy > *'),
    ...document.querySelectorAll('.hero__visual .media-card, .hero__visual .hero-grid'),
    ...document.querySelectorAll('.section-heading'),
    ...document.querySelectorAll('.problem-stage > .media-card, .problem-stage .glass-card'),
    ...document.querySelectorAll('.split .copy > .eyebrow, .split .copy > h2, .split .copy > p, .split .copy > .stack, .split .copy > .card-grid'),
    ...document.querySelectorAll('.split .visual > .media-card'),
    ...document.querySelectorAll('.process-art, .process-line, .process-card'),
    ...document.querySelectorAll('.tool-hero, .tool-card'),
    ...document.querySelectorAll('.use-card'),
    ...document.querySelectorAll('.future-art'),
    ...document.querySelectorAll('.contact__copy > *, .contact-form')
  ];

  const uniqueTargets = [...new Set(revealTargets)].filter(Boolean);

  uniqueTargets.forEach((el) => {
    el.classList.add('reveal');
    if (el.matches('.hero__copy > *, .process-line, .contact__copy > *')) {
      el.classList.add('reveal--soft');
    }
    if (el.closest('.split .visual')) {
      el.classList.add('reveal--right');
    }
    if (el.closest('.split .copy')) {
      el.classList.add('reveal--left');
    }
  });

  document.querySelectorAll('.section').forEach((section) => {
    const items = [...section.querySelectorAll('.reveal')];
    items.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index * 80, 520)}ms`);
    });
  });

  if (prefersReducedMotion.matches) {
    uniqueTargets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.14,
    rootMargin: '0px 0px -8% 0px'
  });

  uniqueTargets.forEach((el) => revealObserver.observe(el));
};

setupRevealAnimations();

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar: scrolled state + mobile toggle
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.querySelectorAll('.nav__links a');

const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

toggle.addEventListener('click', () => nav.classList.toggle('open'));
links.forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Active link on scroll
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// Reveal on scroll
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.08 + 's';
  revealer.observe(el);
});

// Typing effect
const words = ['Web Developer', 'PHP Developer', 'Frontend Developer', 'Problem Solver'];
const typed = document.getElementById('typed');
let w = 0, c = words[0].length, deleting = true;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (deleting) {
    c--;
    if (c < 0) { deleting = false; w = (w + 1) % words.length; c = 0; }
    setTimeout(type, 45);
  } else {
    c++;
    if (c > words[w].length) { deleting = true; c = words[w].length; setTimeout(type, 1800); return; }
    setTimeout(type, 90);
  }
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 2000);

// Contact form -> WhatsApp or Email
const form = document.getElementById('contactForm');
let via = 'whatsapp';
form.querySelectorAll('button[data-via]').forEach(b => b.addEventListener('click', () => { via = b.dataset.via; }));
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const body = `Hi Adil,\n\n${d.message}\n\n— ${d.name}${d.email ? ' (' + d.email + ')' : ''}`;
  if (via === 'email') {
    location.href = `mailto:adil.shahid207@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  } else {
    const text = `*${d.subject}*\n\n${body}`;
    window.open(`https://wa.me/923142044207?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
});

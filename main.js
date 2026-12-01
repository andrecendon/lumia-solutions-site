// Lumia Solutions — small, dependency-free interactions

// Sticky nav border on scroll
const nav = document.querySelector('.nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

// 360° orbit: tick marks, node positions, rotating captions
const orbit = document.querySelector('.orbit');
const ticks = document.querySelector('.ticks');
for (let i = 0; i < 72; i++) {
  const a = (i / 72) * Math.PI * 2;
  const major = i % 18 === 0;
  const r1 = 236, r2 = major ? 222 : 230;
  const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  l.setAttribute('x1', 260 + Math.sin(a) * r1); l.setAttribute('y1', 260 - Math.cos(a) * r1);
  l.setAttribute('x2', 260 + Math.sin(a) * r2); l.setAttribute('y2', 260 - Math.cos(a) * r2);
  if (major) l.classList.add('major');
  ticks.appendChild(l);
}

const nodes = [...document.querySelectorAll('.node')];
const cap = document.querySelector('.orbit-cap');
const CAPS = [
  ['Strategy.', 'Where AI pays off in your company, and where it is a risk.'],
  ['People.', 'Hands-on training on the work your team does every day.'],
  ['Systems.', 'Assistants connected to your ERP, CRM, shop and inbox.'],
  ['Trust.', 'Clear rules for your data, and AI Act literacy covered.'],
];
function placeNodes() {
  const r = orbit.clientWidth * (176 / 520);
  nodes.forEach(n => n.style.setProperty('--rx', r + 'px'));
}
placeNodes();
addEventListener('resize', placeNodes);

let current = 0, timer;
function show(k) {
  current = k;
  nodes.forEach((n, i) => n.classList.toggle('on', i === k));
  cap.innerHTML = `<strong>${CAPS[k][0]}</strong> ${CAPS[k][1]}`;
  cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
}
function auto() { clearInterval(timer); timer = setInterval(() => show((current + 1) % 4), 3200); }
nodes.forEach((n, i) => {
  n.addEventListener('mouseenter', () => { clearInterval(timer); show(i); });
  n.addEventListener('focus', () => { clearInterval(timer); show(i); });
  n.addEventListener('click', () => { clearInterval(timer); show(i); });
  n.addEventListener('mouseleave', auto);
});
show(0); auto();

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Method timeline: fill line + light up steps with scroll progress
const steps = document.getElementById('steps');
const stepEls = [...steps.querySelectorAll('.step')];
function progress() {
  const r = steps.getBoundingClientRect();
  const mid = innerHeight * 0.55;
  const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
  steps.style.setProperty('--prog', p.toFixed(3));
  stepEls.forEach(s => s.classList.toggle('lit', s.getBoundingClientRect().top < mid));
}
addEventListener('scroll', progress, { passive: true });
progress();

// Explainer video
const video = document.getElementById('explainer');
const phone = video.parentElement;
document.getElementById('play').addEventListener('click', () => { video.controls = true; video.play(); });
video.addEventListener('play', () => phone.classList.add('playing'));
video.addEventListener('ended', () => { phone.classList.remove('playing'); video.controls = false; video.load(); });

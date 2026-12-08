const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Blocks rise in as they scroll into view ----------
let revealIO;
function reveal(nodes, step = .08) {
  if (reduce || !('IntersectionObserver' in window)) return;
  revealIO = revealIO || new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) { target.classList.add('in'); revealIO.unobserve(target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  nodes.forEach((n, i) => {
    if (!n) return;
    n.classList.remove('in');
    n.classList.add('reveal');
    n.style.setProperty('--d', (Math.min(i, 8) * step).toFixed(2) + 's');
    revealIO.observe(n);
  });
}
reveal([...document.querySelectorAll('.sec-head')], 0);
reveal([...document.querySelectorAll('.folder')], .07);
reveal([...document.querySelectorAll('.step')], .1);
reveal([...document.querySelectorAll('.contact h2')], .1);

// ---------- Intro, header, valley dimming ----------
const loader = document.getElementById('loader');
let shown = false;
window.valleyReady = () => {
  if (shown) return; shown = true;
  loader.classList.add('gone');
  setTimeout(() => document.querySelectorAll('.ui').forEach(n => n.classList.add('on')), 500);
};
setTimeout(() => window.valleyReady(), 4500);   // never keep the page hidden if 3D is slow

const header = document.getElementById('top');
const valleyEl = document.getElementById('valley');
const onScroll = () => {
  const k = Math.min(scrollY / innerHeight, 1);
  valleyEl.style.opacity = (1 - k * .7).toFixed(3);
  header.classList.toggle('solid', scrollY > innerHeight * .6);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// hovering the arrow lifts the flowers into the air; leaving lets them settle back
const go = document.getElementById('go');
go.addEventListener('pointerenter', () => window.valley && window.valley.gather(true));
go.addEventListener('pointerleave', () => window.valley && window.valley.gather(false));
go.addEventListener('focus', () => window.valley && window.valley.gather(true));
go.addEventListener('blur', () => window.valley && window.valley.gather(false));

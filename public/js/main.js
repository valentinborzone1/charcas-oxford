// Always open a page from the top, even if the previous page was scrolled to the bottom
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const toTop = () => {
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  root.scrollTop = 0;
  document.body.scrollTop = 0;
  root.style.scrollBehavior = prev;
};
if (!location.hash) {
  toTop();
  window.addEventListener('load', () => { toTop(); setTimeout(toTop, 60); });
  window.addEventListener('pageshow', toTop);
}
// Slide-in on scroll (threshold 0: very tall blocks, like long articles on a phone, must still appear)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Duplicate ticker content for a seamless loop
document.querySelectorAll('.ticker-track').forEach((t) => { t.innerHTML += t.innerHTML; });

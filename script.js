const loop = document.querySelector('#film-loop');
const control = document.querySelector('.loop-toggle');

if (loop && control && loop.dataset.animation) {
  const poster = loop.getAttribute('src');
  const animation = loop.dataset.animation;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let choice = null;
  let visible = false;
  let showingAnimation = false;
  const show = shouldAnimate => {
    if (showingAnimation !== shouldAnimate) {
      showingAnimation = shouldAnimate;
      loop.setAttribute('src', shouldAnimate ? animation : poster);
    }
    control.textContent = showingAnimation ? 'Show still' : 'Play GIF';
  };
  const sync = () => show(visible && !document.hidden && (choice ?? !motion.matches));
  control.hidden = false;
  control.addEventListener('click', () => {
    choice = !showingAnimation;
    show(choice);
  });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener?.('change', () => {
    choice = null;
    sync();
  });
  loop.addEventListener('error', () => {
    if (showingAnimation) {
      choice = false;
      show(false);
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.12 });
    observer.observe(loop);
  } else {
    visible = true;
    sync();
  }
}

const nav = document.querySelector('.site-nav');
if (nav) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const updateNav = () => {
    const navHeight = nav.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--nav-height', navHeight + 'px');
    let index = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].getBoundingClientRect().top <= navHeight + 24) index = i;
    }
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atBottom) index = links.length - 1;
    for (const [i, link] of links.entries()) {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  let frame;
  const scheduleNavUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      updateNav();
    });
  };
  window.addEventListener('scroll', scheduleNavUpdate, { passive: true });
  window.addEventListener('resize', scheduleNavUpdate, { passive: true });
  window.addEventListener('load', scheduleNavUpdate, { once: true });
  if ('ResizeObserver' in window) new ResizeObserver(scheduleNavUpdate).observe(nav);
  updateNav();
}

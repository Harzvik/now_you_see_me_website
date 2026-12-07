const loop = document.querySelector('#film-loop');
const control = document.querySelector('.loop-toggle');

if (loop && control && loop.dataset.animation) {
  const poster = loop.getAttribute('src');
  const phone = window.matchMedia('(max-width: 680px)');
  const connection = navigator.connection;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let choice = null;
  let visible = false;
  let showingAnimation = false;
  const show = shouldAnimate => {
    const animation = phone.matches && loop.dataset.animationMobile ? loop.dataset.animationMobile : loop.dataset.animation;
    const next = shouldAnimate ? animation : poster;
    showingAnimation = shouldAnimate;
    if (loop.getAttribute('src') !== next) loop.setAttribute('src', next);
    control.textContent = showingAnimation ? 'Show still' : 'Play GIF';
  };
  const sync = () => show(visible && !document.hidden && (choice ?? (!motion.matches && !connection?.saveData)));
  control.hidden = false;
  control.addEventListener('click', () => {
    choice = !showingAnimation;
    show(choice);
  });
  document.addEventListener('visibilitychange', sync);
  phone.addEventListener?.('change', sync);
  connection?.addEventListener?.('change', sync);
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
  const toggle = nav.querySelector('.section-toggle');
  if (toggle) {
    nav.classList.add('enhanced');
    toggle.hidden = false;
    const mobile = window.matchMedia('(max-width: 780px)');
    const open = () => toggle.getAttribute('aria-expanded') === 'true';
    const setOpen = value => toggle.setAttribute('aria-expanded', String(value));
    toggle.addEventListener('click', () => setOpen(!open()));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && open()) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('pointerdown', event => {
      if (open() && !nav.contains(event.target)) setOpen(false);
    });
    nav.addEventListener('focusout', event => {
      if (open() && event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
    });
    mobile.addEventListener?.('change', () => setOpen(false));
    links.forEach((link, index) => link.addEventListener('click', event => {
      if (!mobile.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setOpen(false);
      sections[index]?.focus({ preventScroll: true });
    }));
  }
  const updateNav = () => {
    const navHeight = nav.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--nav-height', navHeight + 'px');
    let index = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].getBoundingClientRect().top <= navHeight + 24) index = i;
    }
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atBottom) {
      const target = links.findIndex(link => link.hash === location.hash);
      const top = target >= 0 ? sections[target]?.getBoundingClientRect().top : undefined;
      index = top >= navHeight && top < innerHeight ? target : links.length - 1;
    }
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

const video = document.querySelector('#film-loop');
const control = document.querySelector('.loop-toggle');

if (video && control) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let choice = null;
  const updateLabel = () => {
    control.textContent = video.paused ? 'Play loop' : 'Pause loop';
  };
  const syncPlayback = () => {
    const shouldPlay = inView && !document.hidden && (choice ?? !motion.matches);
    if (shouldPlay) video.play().catch(updateLabel);
    else video.pause();
    updateLabel();
  };

  control.hidden = false;
  control.addEventListener('click', () => {
    choice = video.paused;
    if (choice) video.play().catch(updateLabel);
    else video.pause();
  });
  video.addEventListener('play', updateLabel);
  video.addEventListener('pause', updateLabel);
  document.addEventListener('visibilitychange', syncPlayback);
  motion.addEventListener?.('change', () => {
    choice = null;
    syncPlayback();
  });
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }, { threshold: 0.12 });
  observer.observe(video);
}

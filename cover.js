const cover = document.querySelector('.project-cover');
const tiles = [...cover.querySelectorAll('.cover-tile[data-src]')];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const narrow = window.matchMedia('(max-width: 700px)');
let visible = false;

function syncCover() {
  for (const tile of tiles) {
    const shown = !narrow.matches || !tile.classList.contains('cover-wide');
    const shouldPlay = !motionPreference.matches && shown && visible && !document.hidden;
    if (tile instanceof HTMLImageElement) {
      const src = shouldPlay ? tile.dataset.src : tile.dataset.still;
      if (tile.getAttribute('src') !== src) tile.src = src;
      continue;
    }
    if (!shouldPlay) {
      tile.pause();
      if (!shown && tile.hasAttribute('src')) {
        tile.removeAttribute('src');
        tile.load();
      }
      continue;
    }
    if (!tile.hasAttribute('src')) tile.src = tile.dataset.src;
    tile.play().catch(() => {});
  }
}

motionPreference.addEventListener('change', syncCover);
narrow.addEventListener('change', syncCover);
document.addEventListener('visibilitychange', syncCover);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncCover();
}, { threshold: .15 }).observe(cover);
syncCover();

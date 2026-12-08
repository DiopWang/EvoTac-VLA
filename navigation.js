const header = document.querySelector('.site-header');
const navLinks = header.querySelector('.nav-links');
const chapters = [...navLinks.querySelectorAll('a')].map(link => {
  const section = document.getElementById(link.hash.slice(1));
  return { link, section, heading: section.querySelector('h2') };
});
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let activeChapter = chapters[0];
let updatePending = false;
let headingAnimation;

function revealHeading(chapter) {
  headingAnimation?.cancel();
  if (reducedMotion.matches) return;
  headingAnimation = chapter.heading.animate([
    { opacity: .45, transform: 'translateY(10px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
}

function keepTabVisible(link) {
  const rail = navLinks.getBoundingClientRect();
  const tab = link.getBoundingClientRect();
  if (tab.left < rail.left) navLinks.scrollLeft += tab.left - rail.left;
  if (tab.right > rail.right) navLinks.scrollLeft += tab.right - rail.right;
}

function syncChapter() {
  updatePending = false;
  const marker = header.getBoundingClientRect().bottom + 40;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const chapter = atEnd ? chapters.at(-1)
    : chapters.findLast(item => item.section.getBoundingClientRect().top <= marker) ?? chapters[0];
  if (chapter !== activeChapter) {
    activeChapter.link.removeAttribute('aria-current');
    chapter.link.setAttribute('aria-current', 'location');
    activeChapter = chapter;
    revealHeading(chapter);
    keepTabVisible(chapter.link);
  }
}

function scheduleUpdate() {
  if (updatePending) return;
  updatePending = true;
  requestAnimationFrame(syncChapter);
}

for (const chapter of chapters) {
  chapter.link.addEventListener('click', event => {
    if (chapter === activeChapter && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      revealHeading(chapter);
    }
  });
}
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('hashchange', scheduleUpdate);
window.addEventListener('pageshow', scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.getElementById('main'));
scheduleUpdate();

const copyCitation = document.getElementById('copy-citation');
const citationEntry = document.getElementById('citation-entry');
const citationStatus = document.getElementById('citation-status');
copyCitation.hidden = false;
copyCitation.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citationEntry.textContent);
    citationStatus.textContent = 'BibTeX copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citationEntry);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    citationStatus.textContent = 'BibTeX selected. Use your device’s copy command.';
  }
});

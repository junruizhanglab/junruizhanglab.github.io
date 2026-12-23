const posterList = document.querySelector('.poster-list');
const posterControls = document.querySelector('.poster-strip-controls');
const [previousPoster, nextPoster] = posterControls.querySelectorAll('button');

function updatePosterControls() {
  previousPoster.setAttribute('aria-disabled', posterList.scrollLeft <= 1);
  nextPoster.setAttribute('aria-disabled', posterList.scrollLeft >= posterList.scrollWidth - posterList.clientWidth - 1);
}

function scrollPosters(direction) {
  const [first, second] = posterList.children;
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  posterList.scrollBy({ left: step * direction, behavior: reduceMotion ? 'instant' : 'smooth' });
}

previousPoster.addEventListener('click', () => scrollPosters(-1));
nextPoster.addEventListener('click', () => scrollPosters(1));
posterList.addEventListener('scroll', updatePosterControls, { passive: true });
window.addEventListener('resize', updatePosterControls);
updatePosterControls();
posterControls.hidden = false;

const posterViewer = document.querySelector('.poster-viewer');
const posterViewerTitle = document.querySelector('#poster-viewer-title');
const posterSheet = posterViewer.querySelector('.poster-sheet');
const posterPdf = posterViewer.querySelector('.poster-pdf');

posterList.addEventListener('click', event => {
  const link = event.target.closest('a[data-poster]');
  if (!link || !posterViewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const title = link.querySelector('.poster-title').textContent;
  const image = new Image();
  image.alt = title;
  image.src = link.dataset.poster;
  posterViewerTitle.textContent = title;
  posterSheet.replaceChildren(image);
  posterPdf.href = link.dataset.pdf
    ? `https://researchspace.auckland.ac.nz/server/api/core/bitstreams/${link.dataset.pdf}/content`
    : link.href;
  link.focus({ preventScroll: true });
  posterViewer.showModal();
});

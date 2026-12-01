const news = document.querySelector('#news-list');
const recentItems = Array.from(news.children).slice(0, 3);

function sizeNewsList() {
  const height = recentItems.reduce((sum, item) => sum + item.getBoundingClientRect().height, 0);
  news.style.setProperty('--recent-news-height', height + 'px');
}

sizeNewsList();
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(sizeNewsList);
  for (const item of recentItems) observer.observe(item);
}

const viewer = document.querySelector('#figure-viewer');
if (typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('#figure-image');
  const title = viewer.querySelector('#figure-title');
  const original = viewer.querySelector('#original-image');
  let opener;

  for (const link of document.querySelectorAll('.figure-link')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.querySelector('img').alt;
      image.alt = title.textContent;
      image.src = link.href;
      original.href = link.href;
      viewer.showModal();
    });
  }
  viewer.addEventListener('close', () => opener.focus({ preventScroll: true }));
}

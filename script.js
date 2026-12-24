// Mobile menu
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.firstElementChild.className = open ? 'fas fa-xmark' : 'fas fa-bars';
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// News: show five items, scroll for the rest
const news = document.querySelector('.news-scroll');
if (news) {
  const VISIBLE = 5;
  const items = news.querySelectorAll('.news-item');
  const fit = () => {
    if (items.length <= VISIBLE) return;
    const last = items[VISIBLE - 1];
    news.classList.add('overflow');
    news.style.maxHeight = last.offsetTop + last.offsetHeight + 'px';
    document.querySelector('.news-hint').hidden = false;
  };
  fit();
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  document.fonts.ready.then(fit);
}

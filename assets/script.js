const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}

// Rank point division tabs
const rankTabs = document.querySelectorAll('[data-rank-tab]');
const rankPanels = document.querySelectorAll('[data-rank-panel]');
rankTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    const selected = tab.dataset.rankTab;
    rankTabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    rankPanels.forEach(panel => {
      const active = panel.dataset.rankPanel === selected;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  });
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % rankTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + rankTabs.length) % rankTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = rankTabs.length - 1;
    rankTabs[next].focus();
    rankTabs[next].click();
  });
});

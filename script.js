'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    navigation.classList.toggle('open', !open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  }));
}
const search = document.querySelector('#resource-search');
const filter = document.querySelector('#resource-filter');
const cards = Array.from(document.querySelectorAll('.resource-card'));
const empty = document.querySelector('#empty-state');
function filterResources() {
  const query = search.value.trim().toLowerCase();
  const type = filter.value;
  let shown = 0;
  cards.forEach(card => {
    const matchesType = type === 'all' || card.dataset.type === type;
    const text = (card.dataset.search + ' ' + card.textContent).toLowerCase();
    const matchesText = !query || text.includes(query);
    card.hidden = !(matchesType && matchesText);
    if (!card.hidden) shown++;
  });
  empty.hidden = shown !== 0;
}
if (search && filter) {
  search.addEventListener('input', filterResources);
  filter.addEventListener('change', filterResources);
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

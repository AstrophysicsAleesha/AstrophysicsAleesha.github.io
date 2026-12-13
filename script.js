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
  if (!search || !filter) return;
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
  if (empty) empty.hidden = shown !== 0;
}
if (search && filter) {
  search.addEventListener('input', filterResources);
  filter.addEventListener('change', filterResources);
}
const vizButtons = Array.from(document.querySelectorAll('[data-viz]'));
const blackHoleGraphic = document.querySelector('#viz-black-hole');
const expansionGraphic = document.querySelector('#viz-expansion');
const vizTitle = document.querySelector('#viz-title');
const vizDescription = document.querySelector('#viz-description');
const zoom = document.querySelector('#viz-zoom');
const zoomValue = document.querySelector('#viz-zoom-value');
const visualSvg = document.querySelector('#cosmology-visual');
const vizCopy = {
  'black-hole': {
    title: 'Gravity around a black hole',
    description: 'A conceptual view of an accretion disc and curved light paths around a compact object. The appearance is illustrative and is not a ray-traced physical model.'
  },
  expansion: {
    title: 'The expanding universe',
    description: 'A schematic grid and separated markers suggest the expansion of cosmic distances. This is a teaching illustration, not a scale model or a plot of measured cosmological parameters.'
  }
};
function setViz(mode) {
  const expansion = mode === 'expansion';
  if (blackHoleGraphic) blackHoleGraphic.hidden = expansion;
  if (expansionGraphic) expansionGraphic.hidden = !expansion;
  vizButtons.forEach(button => {
    const active = button.dataset.viz === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if (vizTitle && vizDescription) {
    vizTitle.textContent = vizCopy[mode].title;
    vizDescription.textContent = vizCopy[mode].description;
  }
}
vizButtons.forEach(button => button.addEventListener('click', () => setViz(button.dataset.viz)));
if (zoom && visualSvg) {
  const updateZoom = () => {
    visualSvg.style.transform = 'scale(' + (Number(zoom.value) / 100) + ')';
    if (zoomValue) zoomValue.textContent = zoom.value + '%';
  };
  zoom.addEventListener('input', updateZoom);
  updateZoom();
}
const printCvButton = document.querySelector('#print-cv');
if (printCvButton) {
  printCvButton.addEventListener('click', () => {
    document.body.classList.add('printing-cv');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-cv'));
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

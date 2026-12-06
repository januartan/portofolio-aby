const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(filter => {const active = filter === button; filter.classList.toggle('active', active); filter.setAttribute('aria-pressed', String(active));});
  projects.forEach(project => {project.hidden = category !== 'all' && project.dataset.category !== category;});
}));
const menuButton = document.querySelector('.menu-toggle');
const menuLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = menuLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
});
menuLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {menuLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.querySelector('#year').textContent = new Date().getFullYear();

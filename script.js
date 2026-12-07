'use strict';
const themeButton = document.querySelector('#theme');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Activar tema ${theme === 'dark' ? 'claro' : 'oscuro'}`);
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101715' : '#f6f6ee';
}
try { const saved = localStorage.getItem('az-theme'); if (saved === 'light' || saved === 'dark') setTheme(saved); } catch (_) { /* Storage can be unavailable. */ }
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('az-theme', theme); } catch (_) { /* Theme still works for this visit. */ }
});
function activate(container, selected) {
  container.querySelectorAll('button').forEach(button => {
    const active = button === selected;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
const projects = document.querySelector('#project-filters');
projects.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  activate(projects, button);
  document.querySelectorAll('.project').forEach(card => {
    card.hidden = button.dataset.filter !== 'Todos' && !card.dataset.kind.split(' ').includes(button.dataset.filter);
  });
});
let category = 'Todos';
const search = document.querySelector('#tech-search');
const normalize = value => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function filterTech() {
  let count = 0;
  document.querySelectorAll('.tech-card').forEach(card => {
    const show = (category === 'Todos' || card.dataset.category === category) && normalize(card.querySelector('h3').textContent).includes(normalize(search.value.trim()));
    card.hidden = !show; if (show) count++;
  });
  document.querySelector('#tech-count').textContent = `${count} tecnologías`;
  document.querySelector('#empty').hidden = count > 0;
}
document.querySelector('#tech-filters').addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return;
  category = button.dataset.filter;
  activate(event.currentTarget, button);
  filterTech();
});
search.addEventListener('input', filterTech);
filterTech();
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try { await navigator.clipboard.writeText('anzagood@espol.edu.ec'); status.textContent = 'Correo copiado. ¡Hablemos!'; }
  catch (_) { status.textContent = 'Puedes copiar el correo manualmente: anzagood@espol.edu.ec'; }
});
document.querySelector('#year').textContent = new Date().getFullYear();

const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const links = [...menu.querySelectorAll('a')];

/* ---------- Dark / light mode ---------- */
function updateThemeLabel() {
  themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
}
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  updateThemeLabel();
});
updateThemeLabel();

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

/* ---------- Highlight the current section ---------- */
function markActive() {
  const atBottom = innerHeight + scrollY >= root.scrollHeight - 2;
  let current = '';
  links.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section.getBoundingClientRect().top <= 120) current = link.hash;
  });
  if (atBottom) current = '#contact';
  links.forEach(link => {
    const active = link.hash === current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markActive, { passive: true });
markActive();

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

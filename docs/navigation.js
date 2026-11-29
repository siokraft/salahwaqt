const menuButton = document.querySelector('.site-menu-toggle');
const links = document.getElementById(menuButton.getAttribute('aria-controls'));

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
}

menuButton.hidden = false;
setMenuOpen(false);

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

links.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

menuButton.closest('nav').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.offsetWidth && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

(function () {
  const root = document.querySelector('.nav-more');
  if (!root) return;

  const btn = root.querySelector('.nav-more-toggle');
  const menu = root.querySelector('.nav-more-menu');
  const links = menu ? Array.from(menu.querySelectorAll('a')) : [];

  const open = () => {
    root.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  };

  const close = () => {
    root.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  };

  const toggle = () => {
    if (root.classList.contains('open')) close();
    else open();
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle();
  });

  // Click outside closes
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });

  // Esc closes
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Choosing an item closes
  links.forEach(a => a.addEventListener('click', () => close()));
})();

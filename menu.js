// The site menu: ☰ opens the side pane; Esc, the scrim or ☰ again closes it.
{
  const btn = document.querySelector('.menu-btn'), pane = document.getElementById('site-pane');
  const scrim = document.querySelector('.site-scrim'), root = document.documentElement;
  const set = open => {
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) pane.querySelector('a').focus(); else btn.focus();
  };
  btn.addEventListener('click', () => set(!root.classList.contains('menu-open')));
  scrim.addEventListener('click', () => set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) set(false); });
}

// Run before the stylesheet so returning visitors get the right first paint.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'codexsg-theme';
  function apply(value) {
    const mode = ['dark', 'light'].includes(value) ? value : 'system';
    root.dataset.theme = mode;
    const dark = mode === 'system' ? system.matches : mode === 'dark';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#11141c' : '#fbfaf6';
    const button = document.querySelector('#theme');
    if (button) {
      button.dataset.target = dark ? 'light' : 'dark';
      button.title = 'Switch to ' + button.dataset.target + ' mode';
      button.setAttribute('aria-label', button.title);
    }
  }
  function restore() {
    try { apply(localStorage.getItem(key)); }
    catch { apply('system'); }
  }
  restore();
  system.addEventListener('change', () => apply(root.dataset.theme));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme');
    apply(root.dataset.theme);
    let cleanup;
    button.addEventListener('click', () => {
      const target = button.dataset.target;
      root.classList.add('theme-changing');
      clearTimeout(cleanup);
      cleanup = setTimeout(() => root.classList.remove('theme-changing'), 320);
      apply(target);
      try { localStorage.setItem(key, target); }
      catch { /* Keep the current page usable with storage disabled. */ }
    });
    button.hidden = false;
  });
})();

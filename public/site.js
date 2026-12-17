const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
const menu = $('.menu-trigger');
const header = $('.header');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const pad = value => String(value).padStart(2,'0');
const wrap = (index, length) => (index + length) % length;

// The complete archive stays usable when JavaScript is off. Keep filter state
// in the page URL, including after a visitor returns from an individual album.
for (const dropdown of $$('[data-month-filter]')) {
  const group = dropdown.closest('[data-filter-group]');
  const kind = group.dataset.filterGroup;
  const items = Array.from($('[data-results]',group).children);
  const choices = $$('[data-filter]',group);
  const reset = $('[data-reset]',group);
  const empty = $('.no-results',group);
  let role = '';
  function update(save = true) {
    const month = dropdown.value;
    let count = 0;
    for (const item of items) {
      const match = (!role || item.dataset.role === role) && (!month || item.dataset.month === month);
      item.hidden = !match;
      if (match) count++;
    }
    for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.filter === role));
    $('[data-result-count]',group).textContent = `${count} ${kind}${count === 1 ? '' : 's'}`;
    if (empty) empty.hidden = count !== 0;
    if (save) {
      const url = new URL(location.href);
      for (const [key, value] of [['month',month],['role',role]]) {
        if (value) url.searchParams.set(key,value);
        else url.searchParams.delete(key);
      }
      if (url.hash && items.some(item => '#'+item.id === url.hash && item.hidden)) url.hash = '';
      history.replaceState(history.state, '', url);
    }
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    const selected = params.get('month');
    dropdown.value = Array.from(dropdown.options).some(o => o.value === selected) ? selected : '';
    role = choices.some(b => b.dataset.filter === params.get('role')) ? params.get('role') : '';
    update(false);
  }
  for (const button of choices) {
    button.addEventListener('click', () => { role = button.dataset.filter; update(); });
  }
  dropdown.addEventListener('change', () => update());
  reset?.addEventListener('click', () => {
    role = dropdown.value = '';
    update();
    choices[0].focus();
  });
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('popstate', restore);
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  header.classList.toggle('menu-open', open);
}
menu.addEventListener('click', event => {
  const open = !header.classList.contains('menu-open');
  setMenu(open);
  if (open && event.detail === 0) $('#links a').focus();
});
window.matchMedia('(max-width: 740px)').addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !event.target.closest(".appearance")) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('menu-open')) {
    setMenu(false);
    menu.focus();
  }
});

// Only claim deliberate horizontal swipes. Vertical scrolling and pinching are native.
export function gestures(area, step) {
  let start;
  let suppressClick = false;
  area.addEventListener('pointerdown', event => {
    suppressClick = false;
    start = event.isPrimary && event.button === 0 ? {x:event.clientX, y:event.clientY} : null;
  });
  area.addEventListener('pointercancel', () => { start = null; });
  area.addEventListener('dragstart', event => event.preventDefault());
  area.addEventListener('pointerup', event => {
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    suppressClick = true;
    step(dx < 0 ? 1 : -1);
  });
  area.addEventListener('click', event => {
    if (suppressClick && event.detail) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    suppressClick = false;
  },true);
}

function controls(root, step) {
  for (const button of $$('[data-step]', root)) {
    button.addEventListener('click', () => step(Number(button.dataset.step)));
  }
  root.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
}

const album = $('.album');
if (album) {
  const frames = $$('.print', album);
  let current = 0;
  const show = delta => {
    const focused = frames[current].contains(document.activeElement);
    frames[current].hidden = true;
    current = wrap(current + delta, frames.length);
    const frame = frames[current];
    frame.hidden = false;
    if (focused) $('a', frame).focus({preventScroll:true});
    $('[data-index]', album).textContent = pad(current + 1);
    $('[data-current]', album).textContent = ' ' + $('figcaption', frame).textContent;
    if (!reduced.matches) {
      frame.animate([{opacity:.45,transform:`translateX(${delta * 12}px)`}, {opacity:1,transform:'translateX(0)'}],{duration:260,easing:'ease-out'});
    }
  };
  controls(album, show);
  gestures($('.instant',album), show);
}

const viewer = $('#viewer');
if (viewer && viewer.showModal) {
  const photo = $('.full-photo',viewer);
  let set = [];
  let active = 0;
  let trigger;
  function show(delta) {
    active = wrap(active + delta, set.length);
    const link = set[active];
    photo.alt = $('img',link).alt;
    photo.src = link.href;
    $('#caption',viewer).textContent = link.dataset.title;
    $('#context',viewer).textContent = link.dataset.context;
    $('[data-counter]',viewer).textContent = pad(active+1) + ' / ' + pad(set.length);
  }
  for (const collection of $$('[data-gallery], .album')) {
    collection.addEventListener('click', event => {
      const link = event.target.closest('[data-view]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      set = $$('[data-view]',collection).filter(el => !el.closest('[hidden]') || collection === album);
      active = set.indexOf(link);
      show(0);
      $('.viewer-controls',viewer).hidden = set.length === 1;
      viewer.showModal();
      document.documentElement.classList.add('viewing');
    });
  }
  controls(viewer, show);
  gestures(photo, show);
  $('.close',viewer).addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing');
    photo.removeAttribute('src');
    trigger?.focus({preventScroll:true});
  });
}
document.documentElement.classList.add('enhanced');

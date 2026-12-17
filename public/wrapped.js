import { gestures } from './site.js';

const year = document.querySelector('.year');
const deck = year.querySelector('.year-panels');
const panels = [...deck.querySelectorAll('.chapter')];
const steps = [...year.querySelectorAll('[data-jump]')];
const previous = year.querySelector('.year-prev');
const next = year.querySelector('.year-next');
const status = year.querySelector('[data-chapter-status]');
const total = panels.length;
let index = 0;
let pendingFragment;
let nextWrite = 0;

// WebKit limits rapid history updates. Keep the controls instant and collapse
// repeated arrow keys into a single URL update per short interval.
function remember(scene) {
  clearTimeout(pendingFragment);
  const save = () => {
    const url = new URL(location.href);
    url.hash = scene === 'cover' ? '' : scene;
    if (url.href === location.href) return;
    history.replaceState(history.state, '', url);
    nextWrite = performance.now()+150;
  };
  const delay = nextWrite-performance.now();
  if (delay > 0) pendingFragment = setTimeout(save,delay);
  else save();
}

function show(target, fromURL = false) {
  if (target < 0 || target >= total) return;
  const active = panels[target];
  const scene = active.dataset.scene;
  const focus = document.activeElement;
  const moveFocus = (focus === previous && target === 0) ||
    (index !== target && panels[index].contains(focus));

  year.dataset.scene = scene;
  panels.forEach((p,i) => {
    p.hidden = i !== target;
    if (i === target) steps[i].setAttribute('aria-current','step');
    else steps[i].removeAttribute('aria-current');
    steps[i].classList.toggle('seen', i < target);
  });
  previous.hidden = target === 0;
  year.querySelector('[data-current-page]').textContent = String(target+1).padStart(2,'0');
  status.textContent = `Chapter ${target+1} of ${total}. ${active.getAttribute('aria-label')}`;
  if (moveFocus) next.focus({preventScroll:true});
  index = target;

  if (!fromURL) {
    remember(scene);
    // Keep the new chapter in view after reading on a short or zoomed screen.
    if (year.getBoundingClientRect().top < -5) {
      year.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
}

function restore() {
  clearTimeout(pendingFragment);
  const fragment = location.hash.slice(1);
  show(Math.max(0,steps.findIndex(step => step.dataset.jump === fragment)),true);
}
steps.forEach((button, i) => button.addEventListener('click', () => show(i)));
next.addEventListener('click', () => show((index+1)%total));
previous.addEventListener('click', () => show(index-1));
gestures(deck, delta => show(index+delta));
window.addEventListener('hashchange',restore);
window.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  if (event.target.closest('header,footer,input,.share-info') ||
    year.getBoundingClientRect().bottom < innerHeight*.3) return;
  event.preventDefault();
  const target = index+(event.key === 'ArrowRight' ? 1 : -1);
  show(target);
  if (target === index && steps.includes(document.activeElement)) steps[index].focus({preventScroll:true});
});

// Deal the photo highlights once each before starting a fresh shuffle.
const memories = [...year.querySelectorAll('[data-memory]')];
let current = memories[0];
let queue = [];
year.querySelector('[data-shuffle]').addEventListener('click', () => {
  if (!queue.length) queue = memories.filter(item => item !== current);
  const position = Math.floor(Math.random()*queue.length);
  current.hidden = true;
  current = queue.splice(position,1)[0];
  current.hidden = false;
});

// Share the whole recap, even from its last chapter.
const share = year.querySelector('[data-share]');
const feedback = year.querySelector('.share-info');
const message = feedback.querySelector('[data-share-status]');
const field = feedback.querySelector('input');
const url = document.querySelector('link[rel="canonical"]').href;
let hideTimer;
function dismiss() {
  clearTimeout(hideTimer);
  if (feedback.contains(document.activeElement)) share.focus({preventScroll:true});
  feedback.hidden = true;
}
feedback.querySelector('button').addEventListener('click', dismiss);
feedback.addEventListener('keydown', event => {
  if (event.key === 'Escape') dismiss();
});
share.addEventListener('click', async () => {
  dismiss();
  if (navigator.share) {
    try {
      await navigator.share({title:document.title,url});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    field.hidden = true;
    feedback.hidden = false;
    message.textContent = 'Recap link copied';
    hideTimer = setTimeout(dismiss,3200);
  } catch {
    field.value = url;
    field.hidden = feedback.hidden = false;
    message.textContent = 'Copy the recap link';
    field.focus();
    field.select();
  }
});

restore();
year.classList.add('ready');

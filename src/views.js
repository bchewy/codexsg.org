import { origin, communityName, ambassadors, calendar, schedule, events, albums, eventById, questions } from './community.js';
import { photos, photosByEvent, photoBySlug, cameraRoll } from './photos.js';
import { icon, underline, rays, heart } from './icons.js';
import { esc, photoImage } from './html.js';
import { wrappedPath, announcement, wrapped } from './wrapped.js';

const dateFormat = options => new Intl.DateTimeFormat('en-SG', { timeZone: 'Asia/Singapore', ...options });
const shortDate = dateFormat({ day:'numeric', month:'short', year:'numeric' });
const month = dateFormat({ month:'short' });
const weekday = dateFormat({ weekday:'short' });
const day = dateFormat({ day:'numeric' });
const clock = dateFormat({ hour:'numeric', minute:'2-digit', hour12:true });
const monthYear = dateFormat({month:'long', year:'numeric'});
const startTime = event => 'From ' + clock.format(new Date(event.start)).replace(':00','').toLowerCase() + ' SGT';
const displayDate = event => event.through
  ? shortDate.formatRange(new Date(event.start), new Date(event.through))
  : shortDate.format(new Date(event.start));
const ext = 'target="_blank" rel="noopener noreferrer"';

function wordmark() {
  return `<a class="brand" href="/" aria-label="${communityName} home"><img width="44" height="44" src="/art/mark.svg?v=2" alt=""><span>Codex Community <span class="brand-city">Singapore</span></span></a>`;
}

function header(path, next) {
  const routes = [['About','/#about'], ['Events','/events/'], ['Photos','/photos/'], ['FAQ','/#faq']];
  return `<a class="skip" href="#main">Skip to content</a>
    ${path === '/' ? announcement() : ''}
    <header class="header">
      <div class="wrap topbar">
        ${wordmark()}
        <nav id="links" aria-label="Main navigation">${routes.map(([name,href]) => `<a href="${href}"${path === href ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
        <div class="header-actions">
          <button id="theme" class="appearance" type="button" hidden>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <g class="light-mode"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
              <path class="night" d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>
            </svg>
          </button>
          <a class="button dark header-join" href="${next?.url ?? calendar}" aria-label="Join on Luma — ${esc(next?.title ?? 'Codex Community Events')}" ${ext}><span>Join<span class="join-extra"> on Luma</span></span> ${icon('out',17)}</a>
        </div>
        <button class="round menu-trigger" type="button" aria-expanded="false" aria-controls="links" aria-label="Open menu">${icon('menu',22)}${icon('close',22)}</button>
      </div>
    </header>`;
}

function galleryLink(photo, sizes, eager = false, className = 'snapshot') {
  const event = eventById.get(photo.album);
  return `<a class="${className}" data-month="${event.start.slice(0,7)}" href="/photos/${photo.slug}-${photo.widths.at(-1)}.webp" data-view="${photo.slug}" data-title="${esc(photo.title)}" data-context="${esc(event.title)} · ${displayDate(event)}" aria-label="Open photo — ${esc(photo.title)}, ${displayDate(event)}">
    ${photoImage(photo, sizes, eager)}<span class="zoom">${icon('expand',18)}</span>
  </a>`;
}

function hero() {
  const stack = ['meetup-sginnovate','smu','commons-group','design-talk','exchange','august-blocks'].map(slug => photoBySlug.get(slug));
  return `<section class="hero wrap" aria-labelledby="intro">
    <div class="intro">
      <h1 id="intro"><span class="first-word">Codex<img class="flag" src="/art/flag.svg" width="99" height="76" alt=""></span> <span class="community">Community</span> <span class="city">Singapore${underline}</span></h1>
      <p>We’re a community of builders led by Codex Ambassadors and local volunteers. Join us for meetups, hands-on workshops and hackathons.</p>
      <div class="hero-actions">
        <a class="button primary" href="/events/">${icon('calendar',20)} See events</a>
        <a class="button plain" href="#about">Who we are ${icon('down',18)}</a>
      </div>
    </div>
    <div class="album" role="region" aria-roledescription="carousel" aria-label="Community photos">
      <div class="stack">
        <div class="rear-print" aria-hidden="true"><div></div></div>
        <div class="instant">
          <div class="tape"></div>
          ${stack.map((p,i) => `<figure class="print" ${i ? 'hidden' : ''}>
            ${galleryLink(p, '(max-width: 740px) 86vw, (max-width: 1280px) 41vw, 540px',i === 0,'hero-photo')}
            <figcaption>${esc(p.title)} ${heart}</figcaption>
          </figure>`).join('')}
        </div>
        ${rays}
        <img class="sticker" width="485" height="650" alt="" src="/art/heart.webp">
      </div>
      <div class="album-controls requires-js">
        <button class="round" type="button" data-step="-1" aria-label="Previous photo">${icon('back')}</button>
        <span class="count" aria-live="polite" aria-atomic="true"><span data-index>01</span> <span class="slash">/</span> ${String(stack.length).padStart(2,'0')}<span class="sr-only" data-current> ${stack[0].title}</span></span>
        <button class="round" type="button" data-step="1" aria-label="Next photo">${icon('arrow')}</button>
      </div>
    </div>
  </section>`;
}

function eventBanner(event, now) {
  if (!event) return `<section class="wrap next" id="next">
    <div class="next-copy"><span class="eyebrow">Next in Singapore</span>
      <h2>See you at our next meetup</h2><p>Follow Codex Community Events on Luma for new Singapore dates.</p>
    </div>
    <div class="event-actions">
      <a href="${calendar}" class="button dark" ${ext}>Follow on Luma ${icon('out',18)}</a>
      <a class="inline" href="/events/">Past events ${icon('arrow',16)}</a>
    </div>
  </section>`;
  const date = new Date(event.start);
  const live = now >= date.getTime();
  return `<section class="wrap next" id="next" aria-labelledby="next-heading">
    <time class="day" datetime="${event.start}"><span>${month.format(date)}</span><strong>${day.format(date)}</strong></time>
    <div class="next-copy">
      <span class="eyebrow"><i class="dot"></i>${live ? 'Happening now' : 'Up next'}</span>
      <h2 id="next-heading"><a href="/events/#${event.id}">${esc(event.title)}</a></h2>
      <div class="details"><span>${icon('clock',17)}${weekday.format(date)} · ${startTime(event)}</span><span>${icon('pin',17)}${esc(event.location)}</span></div>
    </div>
    <div class="event-actions">
      <a class="button dark" href="${event.url}" ${ext}>View on Luma ${icon('out',18)}</a>
      <a class="inline" href="/events/#past-title">Past events ${icon('arrow',16)}</a>
    </div>
  </section>`;
}

function about() {
  return `<section id="about" class="about wrap section">
    <div class="about-head">
      <h2 class="display">Who we are${heart}</h2>
      <div class="prose">
        <p>Our <a class="text-link" href="/events/?month=2026-03#past-title">first meetups</a> were in March 2026. Most months, we get together in Singapore to trade tips, try new ideas and see what people have built with <a class="text-link" href="https://openai.com/codex/" ${ext}>OpenAI Codex</a>.</p>
        <p><a class="text-link" href="${ambassadors}" ${ext}>Codex Ambassadors</a> Brian Chew, Zane Chee and Sherry Jiang host our meetups with a team of local volunteers. You’re welcome even if you’ve never written a line of code.</p>
      </div>
    </div>
    <div class="activities">
      <article><img src="/art/talk.svg" loading="lazy" alt="" width="106" height="86">
        <h3>Community meetups</h3>
        <p>Take the mic for a three-minute demo or pull up a chair. We’ve seen an MRT quiz, a hawker game and even AI agents bargaining over durian.</p>
      </article>
      <article><img src="/art/laptop.svg" loading="lazy" alt="" width="106" height="86">
        <h3>Codex 101 workshops</h3>
        <p>Bring a laptop and a small idea. We’ll get Codex set up, describe what we want in plain English and test the first version together.</p>
      </article>
      <article><img src="/art/cup.svg" loading="lazy" alt="" width="106" height="86">
        <h3>Hackathons</h3>
        <p>Meet teammates, pick a problem and spend the day making something people can try. At the end, we gather round for demos.</p>
      </article>
    </div>
  </section>`;
}

function photoStrip() {
  const picks = ['friends','worlds','racing','rover','build-clap','sites-sofa'];
  return `<section class="roll" id="photos"><div class="wrap">
    <div class="section-heading"><h2 class="display">Camera roll</h2>
      <a class="button outline" href="/photos/">All photos ${icon('arrow',18)}</a>
    </div>
    <div class="photo-grid" data-gallery>${picks.map(slug => galleryLink(photoBySlug.get(slug), '(max-width: 740px) 48vw, (max-width: 1300px) 30vw, 400px')).join('')}</div>
  </div></section>`;
}

function faq({upcoming}) {
  const host = upcoming.find(event => event.role === 'hosted' && event.url);
  const contact = host
    ? `<a class="text-link" href="${host.url}" ${ext}>Ask the organisers on Luma ${icon('out',16)}</a>`
    : `Look for “Contact the Host” on the Luma page of <a class="text-link" href="/events/?role=hosted#past-title">an event we hosted</a>.`;
  return `<section class="wrap section faq" id="faq">
    <div><h2 class="display">Questions?</h2>
      <p>${contact}</p></div>
    <div class="answers">${questions.map(([question,answer]) => `<details><summary>${question}${icon('plus',22)}</summary><p>${answer}</p></details>`).join('')}</div>
  </section>`;
}

function footer() {
  return `<footer class="footer"><div class="wrap">
    <div class="invite">
      <div><h2 class="display">See you in Singapore.</h2>
        <p>Follow the worldwide Codex Community Events calendar on Luma and look for Singapore dates.</p>
        <a class="button light" href="${calendar}" ${ext}>Follow on Luma ${icon('out',19)}</a></div>
      <img src="/art/bay.svg" alt="" width="500" height="215" loading="lazy">
    </div>
    <div class="fineprint">${wordmark()}
      <p>Codex Ambassadors and local volunteers organise our events. <span>OpenAI supports eligible events. We do not represent OpenAI.</span></p>
      <a class="affiliation" href="https://www.65labs.org/" ${ext}>Part of <img src="/art/65labs.webp" alt="65labs" width="80" height="30" loading="lazy"> ${icon('out',16)}</a>
    </div>
  </div></footer>`;
}
function eventPage({upcoming, past}, now) {
  return `<section class="wrap page-head"><a class="inline" href="/">${icon('back',17)} Home</a>
    <h1 class="display">Events</h1>
    <p>Our meetups, workshops and hackathons are community-organised. OpenAI helps cover eligible costs through its <a class="text-link" href="${ambassadors}#support" ${ext}>Codex Ambassador programme</a>.</p>
  </section>
  <div class="wrap schedule">
    ${upcoming.length ? upcoming.map(event => {
      const live = Date.parse(event.start) <= now;
      return `<article id="${event.id}" class="feature">
        <div class="feature-copy"><span class="eyebrow"><i class="dot"></i> ${live ? 'Happening now' : 'Upcoming'}</span>
          <h2>${esc(event.title)}</h2>
          <div class="details"><span>${icon('calendar',17)}${displayDate(event)}</span><span>${icon('clock',17)}${startTime(event)}</span><span>${icon('pin',17)}${esc(event.location)}</span></div>
          <p>${esc(event.description)}</p>
          ${event.admission ? `<p>${esc(event.admission)}</p>` : ''}
          <div class="row-actions">
            <a class="button primary" href="${event.url}" ${ext}>${live ? 'View' : 'Register'} on Luma ${icon('out',18)}</a>
            ${event.portal ? `<a class="inline" href="${event.portal}" ${ext}>Hackathon portal ${icon('out',17)}</a>` : ''}
          </div>
          ${event.entry ? `<p class="programme"><strong>On the day</strong> ${esc(event.entry)}</p>` : ''}
        </div>
        <img class="poster" src="/art/${event.id}.webp" alt="" width="720" height="720">
      </article>`;
    }).join('') : `<p class="empty-events">We’re planning our next get-together. <a href="${calendar}" class="text-link" ${ext}>Follow the calendar on Luma</a> for new dates.</p>`}
    ${archive(past)}
  </div>`;
}

const gridSizes = '(max-width: 600px) 88vw, (max-width: 960px) 43vw, (max-width: 1400px) 29vw, 400px';
const eventRole = event => event.role === 'joined' ? 'We joined' : 'We hosted';

function monthFilter(records, label) {
  const months = [...new Set(records.map(e => e.start.slice(0,7)))].sort().reverse();
  return `<label class="month-filter requires-js">
    ${icon('calendar',17)}<select aria-label="Filter ${label} by month" data-month-filter>
      <option value="">All months</option>
      ${months.map(value => `<option value="${value}">${monthYear.format(new Date(value+'-01'))}</option>`).join('')}
    </select>${icon('chevron',16)}
  </label>`;
}

function archiveCover(event) {
  const cover = photoBySlug.get(event.cover);
  if (!cover) {
    if (!event.end) return '';
    return `<a class="cover poster-cover" href="${event.url}" ${ext} aria-label="View ${esc(event.title)} on Luma">
      <img src="/art/${event.id}.webp" alt="" width="720" height="720" loading="lazy">
    </a>`;
  }
  if (!event.albumLabel) return galleryLink(cover,gridSizes);
  const total = photosByEvent.get(event.id).length;
  return `<a href="/photos/${event.id}/" class="cover" aria-label="View ${total} photos from ${esc(event.title)}">
    ${photoImage(cover,gridSizes)}
    <span class="photo-total">${icon('camera',16)} ${total}</span>
  </a>`;
}

function archiveCard(event) {
  const description = event.end ? event.archiveDescription : event.description;
  return `<article class="past" id="${event.id}" data-month="${event.start.slice(0,7)}" data-role="${event.role}">
    ${archiveCover(event)}
    <p class="date"><time datetime="${event.start.slice(0,10)}">${displayDate(event)}</time> <span>${eventRole(event)}</span></p>
    <h3>${esc(event.title)}</h3>
    ${description ? `<p>${esc(description)}</p>` : ''}
    <div class="past-links">
      ${event.albumLabel ? `<a class="inline" href="/photos/${event.id}/">Photos<span class="sr-only"> from ${esc(event.albumLabel)}</span> ${icon('arrow',16)}</a>` : ''}
      ${event.recap ? `<a class="inline" href="${event.recap}" ${ext}>Recap on X ${icon('out',15)}</a>` : ''}
      ${event.photoRecap ? `<a class="inline" href="${event.photoRecap.url}" ${ext}>Photos by ${esc(event.photoRecap.by)} ${icon('out',15)}</a>` : ''}
      ${event.url ? `<a class="inline" href="${event.url}" ${ext}>Luma ${icon('out',15)}</a>` : ''}
      ${event.portal ? `<a class="inline" href="${event.portal}" ${ext}>Participant portal ${icon('out',15)}</a>` : ''}
    </div>
  </article>`;
}

function archive(past) {
  return `<section class="archive" data-filter-group="event" aria-labelledby="past-title">
    <div class="archive-title">
      <h2 class="display" id="past-title">Past events</h2>
      <span class="result-count" aria-live="polite" data-result-count>${past.length} events</span>
    </div>
    <div class="browse-controls requires-js">
      <div class="switcher" role="group" aria-label="Filter by our involvement">
        <button type="button" aria-pressed="true" data-filter="">All</button>
        <button type="button" aria-pressed="false" data-filter="hosted">We hosted</button>
        <button type="button" aria-pressed="false" data-filter="joined">We joined</button>
      </div>
      ${monthFilter(past, 'past events')}
    </div>
    <div class="event-grid" data-gallery data-results>${past.map(archiveCard).join('')}</div>
    <div class="no-results" hidden><p>No events match those filters.</p><button type="button" data-reset class="button outline">Show all events</button></div>
    <div class="gallery-end"><a class="inline" href="#past-title">Back to past events ${icon('up',17)}</a></div>
  </section>`;
}

function albumCard(event, index) {
  const total = photosByEvent.get(event.id).length;
  return `<a class="album-card" href="/photos/${event.id}/" data-month="${event.start.slice(0,7)}">
      <div class="cover">${photoImage(photoBySlug.get(event.cover),gridSizes,index===0)}
        <span class="photo-total">${icon('camera',16)} ${total}<span class="sr-only"> photos</span></span>
      </div>
      <span class="album-date">${displayDate(event)} · ${eventRole(event)}</span>
      <h2>${esc(event.title)} ${icon('arrow',19)}</h2>
    </a>`;
}

function albumPage(active, index) {
  const visible = active ? photosByEvent.get(active.id) : cameraRoll(events);
  const landscapeFirst = active && visible[0].widths[0] > visible[0].height;
  const pair = landscapeFirst && visible.length === 2 && visible[1].widths[0] < visible[1].height;
  // On phones, leave an even number of tiles between the two wide roundtable shots.
  const wideLast = active?.id === 'roundtable' && visible.length % 2 === 0;
  const wideCover = landscapeFirst && (wideLast || visible.length % 2 === 1);
  function thumbnail(photo, i) {
    const wide = (wideCover && i === 0) || (wideLast && i === visible.length - 1);
    const sizes = pair
      ? '(max-width: 600px) 90vw, (max-width: 1400px) 56vw, 780px'
      : `(max-width: 740px) ${wide ? 90 : 47}vw, (max-width: 1350px) 32vw, 405px`;
    return galleryLink(photo, sizes, i === 0, wide ? 'snapshot wide' : 'snapshot');
  }
  const photographed = events.filter(event => photosByEvent.has(event.id));
  const records = index ? albums : photographed;
  const label = index ? 'album' : 'photo';
  const total = index ? albums.length : visible.length;
  const intro = active ? `${displayDate(active)} · ${eventRole(active)} · ${visible.length} photos`
    : index ? 'Pick an event to see its full album.' : `${photos.length} photos from ${photographed.length} events in Singapore.`;
  return `<section class="wrap page-head${active ? ' specific-album' : ''}">
      <a class="inline" href="${active ? '/photos/albums/' : '/'}">${icon('back',17)} ${active ? 'All albums' : 'Home'}</a>
      <h1 class="display">${active ? esc(active.title) : 'Camera roll'}</h1>
      <p>${intro}</p>
    </section>
    <section class="wrap gallery" aria-label="Event photos" data-filter-group="${label}">
      ${active ? `<div class="album-navigation"><a href="/events/#${active.id}" class="inline">Event details ${icon('arrow',16)}</a>
          <a class="inline" href="/photos/">All photos ${icon('arrow',16)}</a></div>`
        : `<div class="browse-controls">
          <nav class="switcher albums" aria-label="View photos by">
            <a href="/photos/"${!index ? ' aria-current="page"' : ''}>All photos</a>
            <a href="/photos/albums/"${index ? ' aria-current="page"' : ''}>Albums</a>
          </nav>
          ${monthFilter(records, label+'s')}
          <span class="sr-only" aria-live="polite" data-result-count>${total} ${label}s</span>
        </div>`}
      ${index ? `<div class="event-grid" data-results>${albums.map(albumCard).join('')}</div>`
        : `<div class="photo-grid${pair ? ' photo-pair' : ''}" data-gallery data-results>
          ${visible.map(thumbnail).join('')}
        </div>`}
      <div class="gallery-end"><a class="inline" href="#main">Back to top ${icon('up',17)}</a></div>
    </section>`;
}

function viewer() {
  return `<dialog id="viewer" aria-labelledby="caption">
    <div class="viewer-content">
      <button class="round close" aria-label="Close photo" autofocus>${icon('close',24)}</button>
      <img class="full-photo" alt="">
      <div class="viewer-strip">
        <div class="caption" aria-live="polite" aria-atomic="true"><strong id="caption"></strong><span id="context"></span></div>
        <div class="viewer-controls">
          <button class="round" type="button" aria-label="Previous photo" data-step="-1">${icon('back')}</button>
          <span class="count" data-counter></span>
          <button class="round" type="button" aria-label="Next photo" data-step="1">${icon('arrow')}</button>
        </div>
      </div>
    </div>
  </dialog>`;
}

export const routes = ['/', '/events/', '/photos/', '/photos/albums/', wrappedPath, ...albums.map(a => `/photos/${a.id}/`)];

export function render(path, now = Date.now()) {
  const album = albums.find(a => path === `/photos/${a.id}/`);
  const agenda = schedule(now);
  const home = path === '/';
  const index = path === '/photos/albums/';
  const recap = path === wrappedPath;
  const pageTitle = album?.title ?? ({'/events/':'Events', '/photos/':'Photos', '/photos/albums/':'Photo albums', [wrappedPath]:'2026 Wrapped'}[path] || 'Page not found');
  const title = home ? communityName : `${pageTitle} · ${communityName}`;
  const description = home ? 'Join Codex Community Singapore for meetups, hands-on workshops and hackathons led by Codex Ambassadors and local volunteers.' :
    recap ? 'A year in photos with Codex Community Singapore. Revisit our first meetup, our busiest month and the night two AI agents haggled over durian.' :
    path === '/events/' ? 'Find community-organised meetups, workshops and hackathons in Singapore, plus past events our members attended.' :
    album ? `Photos from ${album.title} on ${displayDate(album)}. ${album.role === 'joined' ? 'Members of Codex Community Singapore joined this event.' : 'Our local community helped organise this event.'}` :
    'See photos from events Codex Community Singapore hosted and other local meetups our members joined.';
  let content;
  if (home) content = hero() + eventBanner(agenda.upcoming[0], now) + about() + photoStrip() + faq(agenda);
  else if (recap) content = wrapped(agenda.past);
  else if (path === '/events/') content = eventPage(agenda, now);
  else if (path === '/photos/' || index || album) content = albumPage(album, index);
  else content = `<section class="wrap page-head missing"><span class="eyebrow">Error 404</span><h1 class="display">Page not found</h1><a class="button primary" href="/">${icon('back')} Back home</a></section>`;

  return `<!doctype html>
<html lang="en-SG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#fbfaf6">
<link rel="icon" href="/art/mark.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
${routes.includes(path) ? `<link rel="canonical" href="${origin}${path}">
<meta property="og:url" content="${origin}${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${communityName}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${origin}${recap ? '/wrapped-2026.jpg' : '/community.jpg?v=2'}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${recap ? '2026 Wrapped — photos from Codex Community Singapore' : communityName + ' at a community-organised meetup at SGInnovate'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<script src="/theme.js"></script>
<link href="/site.css" rel="stylesheet">
<script type="module" src="/site.js"></script>
${recap ? `<link rel="preload" href="/fonts/caveat.woff2" as="font" type="font/woff2" crossorigin>
<link href="/wrapped.css" rel="stylesheet">
<script type="module" src="/wrapped.js"></script>` : ''}
</head>
<body>
${header(album || index ? '/photos/' : path, agenda.upcoming.find(e => Date.parse(e.start) > now))}
<main id="main">${content}</main>
${footer()}
${home || path === '/events/' || (path.startsWith('/photos/') && !index) ? viewer() : ''}
</body>
</html>`;
}

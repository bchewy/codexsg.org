import { communityName, eventById } from './community.js';
import { photoBySlug, photosByEvent } from './photos.js';
import { esc, photoImage } from './html.js';
import { icon, rays, underline, heart } from './icons.js';

export const wrappedPath = '/wrapped/2026/';

export function announcement() {
  return `<aside aria-label="Community news"><a class="announcement" href="${wrappedPath}">
    <strong>2026 Wrapped<span> is here</span></strong>
    <span class="announcement-cta">See our year ${icon('arrow',17)}</span>
  </a></aside>`;
}

const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monthPicks = [
  'january-room', 'february-hack', 'openclaw-room', 'second-meetup', 'emergency-hacks', 'roundtable-group',
  'build-clap', 'august-mic', 'astra-team', 'rover', 'worlds', 'smu',
];

function shot(slug, sizes = '(max-width: 740px) 76vw, 460px', eager = false) {
  return photoImage(photoBySlug.get(slug), sizes, eager);
}

function print(slug, label) {
  return `<figure class="print-card"><div class="tape"></div>
    ${shot(slug)}
    <figcaption>${esc(label)}</figcaption>
  </figure>`;
}

function cover() {
  return `<div class="year-cover">
    <div class="year-face">
      <p>${communityName}</p>
      <h2><span>2026</span> <em>Wrapped${underline}</em></h2>
    </div>
    <div class="cover-shots">
      <div class="year-snap snap-left">${shot('august-friends','(max-width: 740px) 45vw, 300px',true)}
        <img class="year-flower" src="/art/burst.svg" alt="" width="120" height="120">
      </div>
      <div class="year-snap snap-right">${shot('meetup-sginnovate','(max-width: 740px) 49vw, 340px',true)}${rays}
        <img class="year-mascot" src="/art/heart.webp" width="485" height="650" alt="">
      </div>
    </div>
  </div>`;
}

function firstMeetup() {
  return `<div class="year-copy">
    <p class="year-kicker">13 &amp; 19 March 2026</p>
    <h2>How it <em>started.</em></h2>
    <p>Six days before our OpenClaw meetup, we left Singtel with a question.</p>
    <p class="year-question">When everyone can build, what do you choose to make?</p>
    <a class="year-link" href="/photos/openclaw/">See meetup #1 ${icon('arrow',17)}</a>
  </div>
  <div class="year-art first-prints">
    ${print('first-talk','13 Mar · Singtel')}
    ${print('openclaw-print','19 Mar · OpenClaw')}
    ${rays}
  </div>`;
}

function calendar(events) {
  const hosted = events.filter(e => e.role === 'hosted').length;
  const tiles = names.map((name,index) => {
    const month = '2026-' + String(index + 1).padStart(2,'0');
    const count = events.filter(e => e.start.startsWith(month)).length;
    const thumbnail = photoBySlug.get(monthPicks[index]);
    return `<a href="/events/?month=${month}#past-title">
      <img src="/photos/${thumbnail.slug}-${thumbnail.widths[0]}.webp" alt="" loading="lazy" width="${thumbnail.widths[0]}" height="${thumbnail.height}">
      <span>${name} <b>${count}</b></span><span class="sr-only"> ${count === 1 ? 'event' : 'events'} in 2026</span>
    </a>`;
  });
  return `<div class="year-copy">
    <p class="year-kicker">All 12 months</p>
    <h2><em>${events.length}</em> events</h2>
    <p>We hosted or co-hosted <strong>${hosted}</strong> in Singapore. Our members joined <strong>${events.length - hosted}</strong> more around the island.</p>
    <p class="year-note">Pick a month to look back ${icon('arrow',20)}</p>
  </div>
  <div class="year-art year-calendar">${tiles.join('')}</div>`;
}

function september() {
  return `<div class="year-copy">
    <p class="year-kicker">2–16 September</p>
    <h2>5 events <br>in <em>15 days.</em></h2>
    <p>In our busiest month, we helped neighbours build at Pek Kio CC, hosted Astra Commons over coffee and joined three more events.</p>
    <a class="year-link" href="/events/?month=2026-09#past-title">Explore September ${icon('arrow',17)}</a>
  </div>
  <div class="year-art september-prints">
    ${print('sites-sofa','2 Sep')}
    ${print('commons-group','12 Sep')}
    ${print('astra-pair','13 Sep')}
  </div>`;
}

function demos() {
  return `<div class="year-copy">
    <p class="year-kicker">20 November · SGInnovate</p>
    <h2>How much for <em>durian?</em></h2>
    <p>Two AI agents tried to haggle over the price. That same night, we took an MRT quiz and walked through the Sagrada Família in 3D.</p>
    <a class="year-link" href="/photos/sginnovate/">See the demo night ${icon('arrow',17)}</a>
  </div>
  <div class="year-art demo-print">
    ${print('sagrada','Barcelona in 3D')}
    <img class="durian" src="/art/durian.svg" alt="" loading="lazy" width="240" height="245">
    ${rays}
  </div>`;
}

const highlights = ['friends','racing','openclaw-group','august-blocks','astra-friends','ducks','slice','roundtable-question','sites-share','rover','august-camera','april-selfie'];

function roll(events) {
  const count = events.reduce((n,e) => n+(photosByEvent.get(e.id)?.length ?? 0), 0);
  const prints = highlights.map((slug,i) => {
    const p = photoBySlug.get(slug);
    const event = eventById.get(p.album);
    return `<figure class="print-card" data-memory${i ? ' hidden' : ''}>
      ${shot(slug)}<figcaption>${esc(p.title)}<span class="sr-only">, ${esc(event.title)}</span></figcaption>
    </figure>`;
  });
  return `<div class="year-copy">
    <p class="year-kicker">The camera roll</p>
    <h2><em>${count}</em> photos</h2>
    <p>Live demos, pizza breaks and the friends we made along the way.</p>
    <a class="year-link" href="/photos/">See all photos ${icon('arrow',17)}</a>
  </div>
  <div class="year-art memory-stack">
    <div class="memories" aria-live="polite" aria-atomic="true">${prints.join('')}</div>
    <button class="year-shuffle requires-js" type="button" data-shuffle>${icon('shuffle',19)} Shuffle highlights</button>
  </div>`;
}

function thanks() {
  return `<div class="year-copy">
    <p class="year-kicker">${communityName}</p>
    <h2>Thank you, <em>Singapore.</em></h2>
    <p>Whether you gave a demo, pulled up an extra chair or came along for the first time, you made this community yours.</p>
    <a class="year-link" href="/codex-community-singapore-2026.png" download>${icon('save',19)} Save the poster</a>
  </div>
  <div class="year-art last-print">
    ${print('smu','See you at the next one!')}
    ${heart}
    <img class="year-flower" src="/art/burst.svg" alt="" loading="lazy" width="120" height="120">
  </div>`;
}

export function wrapped(past) {
  const events = past.filter(e => e.start.startsWith('2026-'));
  const chapters = [
    ['cover', '2026 Wrapped', cover()],
    ['march', 'Two nights in March', firstMeetup()],
    ['calendar', 'Our year in events', calendar(events)],
    ['september', 'Our busiest month', september()],
    ['demos', 'Demo night', demos()],
    ['photos', 'The camera roll', roll(events)],
    ['thanks', 'Thank you, Singapore', thanks()],
  ];
  return `<section class="year" data-scene="cover" aria-labelledby="year-heading">
    <h1 class="sr-only" id="year-heading">2026 Wrapped · ${communityName}</h1>
    <div class="year-bar">
      <span class="year-count" aria-hidden="true"><span data-current-page>01</span> / ${String(chapters.length).padStart(2,'0')}</span>
      <div class="year-steps" role="group" aria-label="Choose a chapter">
        ${chapters.map(([key,label],i) => `<button type="button" aria-label="${i+1}. ${label}" data-jump="${key}"></button>`).join('')}
      </div>
      <button class="year-share" type="button" data-share>${icon('share',18)} Share</button>
    </div>
    <div class="year-panels">
      ${chapters.map(([key,label,content]) => `<article class="chapter" data-scene="${key}" aria-label="${label}">
        <div class="chapter-inner">${content}</div>
      </article>`).join('')}
    </div>
    <div class="year-controls">
      <button type="button" class="year-prev" aria-label="Previous chapter" hidden>${icon('back',23)}</button>
      <button type="button" class="year-next">
        <span class="begin">Start the recap</span><span class="forward">Next</span><span class="replay">Start over</span>
        ${icon('arrow',22)}${icon('again',21)}
      </button>
    </div>
    <span class="sr-only" role="status" data-chapter-status></span>
    <div class="share-info" hidden>
      <span role="status" data-share-status></span>
      <input type="text" readonly aria-label="Recap link" hidden>
      <button type="button" aria-label="Dismiss">${icon('close',18)}</button>
    </div>
  </section>`;
}

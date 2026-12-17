import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import worker from '../src/index.js';
import { origin, calendar, events, albums, schedule, communityName } from '../src/community.js';
import { photos, photoBySlug, photosByEvent, cameraRoll } from '../src/photos.js';
import { routes, render } from '../src/views.js';
import { wrappedPath } from '../src/wrapped.js';

const launch = Date.parse('2026-12-16T08:00:00+08:00');
const afterEvents = Math.max(...events.map(e => Date.parse(e.end || e.start))) + 1;
const get = (path, method = 'GET') => worker.fetch(new Request(new URL(path, origin), {method}));
const asset = path => new URL('../public' + path, import.meta.url);
const text = path => readFileSync(asset(path), 'utf8');
const privateContent = /whatsapp|wa\.me\/|tinyurl\.com|drive\.google\.com|docs\.google\.com|workers\.dev|\/connect#|[\w.+-]+@[\w.-]+\.[a-z]{2,}|\/Users\/|\/work\/|localhost|127\.0\.0\.1/i;

test('the public site has no bindings to attendee services', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url)));
  assert.equal(config.name, 'codexsg-community');
  assert.equal(config.assets.directory, 'public');
  assert.deepEqual(config.routes, ['codexsg.org', 'www.codexsg.org'].map(pattern => ({pattern, custom_domain:true})));
  assert.equal(config.workers_dev, false);
  for (const key of ['account_id', 'd1_databases', 'services', 'vars', 'kv_namespaces', 'r2_buckets', 'triggers']) {
    assert.equal(config[key], undefined);
  }
});

test('the homepage and social metadata introduce the local community', () => {
  assert.equal(communityName, 'Codex Community Singapore');
  for (const path of [...routes, '/404/']) {
    const html = render(path, launch);
    assert.ok(html.includes(`<meta property="og:site_name" content="${communityName}">`));
    assert.match(html, /<title>[^<]*Codex Community Singapore<\/title>/);
    assert.doesNotMatch(html, /\bCodex (?:Singapore|SG)\b/);
    assert.equal(html.split(`aria-label="${communityName} home"`).length - 1, 2);
  }
  const home = render('/', launch);
  assert.doesNotMatch(home, /independent group/);
  assert.match(home, /Brian Chew, Zane Chee and Sherry Jiang/);
  assert.match(home, /community of builders led by Codex Ambassadors and local volunteers/);
  assert.match(home, /<meta property="og:description" content="[^"]*led by Codex Ambassadors and local volunteers/);
});

test('the FAQ and event introduction explain the scope of OpenAI support', () => {
  for (const now of [launch, afterEvents]) {
    const question = render('/', now).split('<summary>How is OpenAI involved?')[1]?.split('</details>')[0];
    assert.ok(question?.includes('Local Codex Ambassadors and volunteers plan and run our events.'));
    assert.ok(question.includes('OpenAI reimburses us for eligible expenses at approved events.'));
    const intro = render('/events/', now).split('<h1 class="display">Events</h1>')[1].split('</section>')[0];
    assert.ok(intro.includes('community-organised'));
    assert.ok(intro.includes('OpenAI helps cover eligible costs'));
    assert.ok(intro.includes('href="https://developers.openai.com/community/codex-ambassadors#support"'));
  }
});

test('every footer links the community to 65labs alongside the organiser disclosure', () => {
  for (const path of [...routes, '/404/']) {
    const footer = render(path, launch).match(/<footer\b[\s\S]*?<\/footer>/)[0];
    assert.match(footer, /href="https:\/\/www\.65labs\.org\/" target="_blank" rel="noopener noreferrer">Part of <img src="\/art\/65labs\.webp" alt="65labs"/);
    assert.ok(footer.includes('Codex Ambassadors and local volunteers organise our events.'));
    assert.ok(footer.includes('OpenAI supports eligible events. We do not represent OpenAI.'));
  }
  assert.ok(render('/', launch).includes('href="https://openai.com/codex/"'));
});

test('a first-time visitor can learn about the group and join via Luma', () => {
  const html = render('/', launch);
  assert.ok(html.includes('Who we are'));
  assert.ok(html.includes('Codex 101 workshops'));
  assert.ok(html.includes('Hackathons'));
  assert.ok(html.includes('Do I need to know how to code?'));
  assert.equal(calendar, 'https://luma.com/codex-community');
  for (const path of routes) {
    const page = render(path, launch);
    assert.ok(page.includes(`href="${calendar}"`));
    assert.ok(page.includes('header-join" href="https://luma.com/shipmas-with-codexsg"'));
    assert.ok(render(path, afterEvents).includes(`header-join" href="${calendar}"`));
  }
  for (const path of ['/', '/events/']) {
    const page = render(path, launch);
    assert.ok(page.includes('href="https://luma.com/shipmas-with-codexsg"'));
    assert.match(page, /From 10\s?am SGT/);
  }
  const listing = render('/events/', launch);
  assert.ok(listing.includes('22 Dec 2026'));
  assert.ok(listing.includes('Free with approval'));
  assert.ok(listing.includes('href="https://hack.codexsg.org/"'));
  assert.ok(listing.includes('awards from 7 to 7:30 pm'));
});

test('FAQ directs questions to local organisers on Luma before and after an event', () => {
  for (const now of [launch,afterEvents]) {
    const home = render('/', now);
    const faq = home.split('id="faq">')[1].split('</section>')[0];
    if (now === launch) {
      assert.ok(faq.includes('href="https://luma.com/shipmas-with-codexsg"'));
      assert.ok(faq.includes('Ask the organisers on Luma'));
    } else {
      assert.ok(faq.includes('Contact the Host'));
      assert.ok(faq.includes('href="/events/?role=hosted#past-title"'));
    }
    assert.doesNotMatch(faq, /Brian|bchewy\.com/i);
  }
});

test('the homepage announces Wrapped and its year-specific URL is shareable', async () => {
  assert.equal(wrappedPath, '/wrapped/2026/');
  const home = render('/', launch);
  assert.ok(home.includes(`class="announcement" href="${wrappedPath}"`));
  assert.ok(home.indexOf('2026 Wrapped') < home.indexOf('class="header"'));
  assert.ok(!home.includes('/wrapped.js'));
  const html = await get(wrappedPath).text();
  assert.ok(html.includes('<title>2026 Wrapped · Codex Community Singapore</title>'));
  assert.ok(html.includes(`property="og:url" content="${origin}${wrappedPath}"`));
  assert.doesNotMatch(html, /class="announcement"/);
  assert.ok(html.includes('href="/codex-community-singapore-2026.png" download'));
  const poster = readFileSync(asset('/codex-community-singapore-2026.png'));
  assert.equal(poster.toString('ascii',1,4),'PNG');
  assert.deepEqual([poster.readUInt32BE(16),poster.readUInt32BE(20)],[1080,1920]);
  for (const path of ['/wrapped','/wrapped/','/wrapped/2026']) {
    const res = get(path+'?from=home');
    assert.equal(res.status, path.endsWith('2026') ? 308 : 302);
    assert.equal(res.headers.get('location'),origin+wrappedPath+'?from=home');
  }
});

test('all seven chapters and the 12 month links are available in server-rendered HTML', () => {
  const html = render(wrappedPath, launch);
  const keys = [...html.matchAll(/<article class="chapter" data-scene="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(keys, ['cover','march','calendar','september','demos','photos','thanks']);
  assert.deepEqual([...html.matchAll(/data-jump="([^"]+)"/g)].map(m => m[1]),keys);
  assert.doesNotMatch(html, /<article[^>]+hidden/);
  const months = [...html.matchAll(/href="\/events\/\?month=(2026-\d\d)#past-title">\s*<img[^>]*>\s*<span>\w+ <b>(\d+)<\/b>/g)];
  assert.equal(months.length, 12);
  const past = schedule(launch).past;
  for (const [i,[,month,count]] of months.entries()) {
    assert.equal(month, '2026-'+String(i+1).padStart(2,'0'));
    const events = past.filter(e=>e.start.startsWith(month));
    assert.equal(events.length,Number(count));
    assert.ok(events.length);
    const dates = events.map(e=>e.start).sort();
    if (month === '2026-09') {
      assert.equal(events.length,5);
      assert.equal(dates[0],'2026-09-02');
      assert.equal(dates.at(-1),'2026-09-16');
    } else assert.ok(events.length<=5);
  }
});

test('Wrapped totals reflect completed 2026 events, separated by role, and their photos', () => {
  const end = Date.parse('2026-12-22T19:30:00+08:00');
  for (const now of [launch, end-1, end, Date.parse('2027-01-31')]) {
    const finished = schedule(now).past.filter(e=>e.start.startsWith('2026-'));
    const hosted = finished.filter(e=>e.role==='hosted').length;
    const joined = finished.filter(e=>e.role==='joined').length;
    const count = photos.filter(p=>finished.some(e=>e.id===p.album)).length;
    const html = render(wrappedPath,now);
    assert.ok(html.includes(`<em>${finished.length}</em> events`));
    assert.ok(html.includes(`hosted or co-hosted <strong>${hosted}</strong>`));
    assert.ok(html.includes(`joined <strong>${joined}</strong>`));
    assert.ok(html.includes(`<em>${count}</em> photos`));
  }
});

test('switches from registration to the live event and then its archive in Singapore time', () => {
  const start = Date.parse('2026-12-22T02:00:00Z');
  const end = Date.parse('2026-12-22T11:30:00Z');
  assert.ok(render('/events/', start - 1).includes('Register on Luma'));
  for (const t of [start, end - 1]) {
    assert.ok(render('/', t).includes('Happening now'));
    const live = render('/events/', t);
    assert.ok(live.includes('View on Luma'));
    assert.ok(!live.includes('Register on Luma'));
  }
  assert.equal(schedule(end).past[0].id, 'shipmas');
  assert.ok(!render('/', end).includes('shipmas-with-codexsg'));
  const archive = render('/events/', end);
  assert.ok(archive.includes('class="past" id="shipmas"'));
  assert.ok(archive.includes('Participant portal'));
  assert.ok(archive.includes('src="/art/shipmas.webp"'));
  assert.ok(archive.includes('A Christmas hackathon with Python User Group Singapore'));
  assert.doesNotMatch(archive, /Register on Luma|Coming solo\?|Check in from/);
  assert.ok(render('/', afterEvents).includes('Follow on Luma'));
  assert.ok(render('/events/', afterEvents).includes('Follow the calendar on Luma'));
});

test('event records have unique, linkable ids and every scheduled event has public details', () => {
  assert.equal(new Set(events.map(e => e.id)).size, events.length);
  for (const event of events) {
    assert.match(event.id, /^[a-z0-9-]+$/);
    assert.ok(Number.isFinite(Date.parse(event.start)));
    assert.ok(['hosted','joined'].includes(event.role));
    if (event.through) assert.ok(Date.parse(event.through) > Date.parse(event.start));
    if (!event.end) {
      assert.match(event.start, /^\d{4}-\d{2}-\d{2}$/);
      continue;
    }
    assert.match(event.start, /\+08:00$/);
    assert.match(event.end, /\+08:00$/);
    assert.ok(Date.parse(event.start) < Date.parse(event.end));
    assert.match(event.url, /^https:\/\/luma\.com\//);
    assert.ok(event.description && event.location);
    assert.ok(statSync(asset(`/art/${event.id}.webp`)).isFile());
  }
});

test('the archive separates hosted events and visits across the 2026 calendar', () => {
  const past = schedule(launch).past;
  const html = render('/events/', launch);
  assert.ok(past.length >= 26);
  assert.equal(new Set(past.filter(e => e.start.startsWith('2026')).map(e => e.start.slice(0,7))).size, 12);
  assert.equal(past.find(e => e.id === 'meetup-2').role, 'hosted');
  assert.equal(past.find(e => e.id === 'smu-workshop').role, 'joined');
  for (const e of past) {
    assert.ok(html.includes(`class="past" id="${e.id}" data-month="${e.start.slice(0,7)}" data-role="${e.role}"`));
    assert.ok(e.url || e.recap);
    if (e.recap) assert.ok(html.includes(`href="${e.recap}"`));
    if (e.cover) assert.equal(photoBySlug.get(e.cover).album, e.id);
  }
  assert.equal(new Set(cameraRoll(events)).size,photos.length);
  assert.equal(cameraRoll(events).length,photos.length);
  assert.equal(cameraRoll([]).length,0);
});

test('the first four community meetups have numbered albums on the correct dates', () => {
  const archive = render('/events/', launch);
  const index = render('/photos/albums/', launch);
  const meetups = [
    ['openclaw', '2026-03-19', 8],
    ['meetup-2', '2026-04-27', 13],
    ['roundtable', '2026-06-26', 24],
    ['meetup-4', '2026-08-21', 9],
  ];
  for (const [i, [id, date, minimum]] of meetups.entries()) {
    const label = `Meetup #${i + 1}`;
    const matching = albums.filter(a => a.albumLabel === label);
    assert.deepEqual(matching.map(a => a.id), [id]);
    const [event] = matching;
    assert.equal(event.start, date);
    assert.ok(event.title.includes(label));
    const count = photosByEvent.get(id).length;
    assert.ok(count >= minimum);
    const path = `/photos/${id}/`;
    assert.ok(index.includes(`href="${path}" data-month="${date.slice(0,7)}"`));
    const card = archive.split(`class="past" id="${id}"`)[1].split('</article>')[0];
    assert.ok(card.includes(`href="${path}" class="cover" aria-label="View ${count} photos`));
    assert.ok(render(path, launch).includes(`href="/events/#${id}"`));
  }
});

test('March keeps the Singtel event separate from the OpenClaw album', () => {
  const march = render(wrappedPath, launch).split('<article class="chapter" data-scene="march"')[1].split('</article>')[0];
  assert.ok(march.includes('13 Mar · Singtel'));
  assert.ok(march.includes('19 Mar · OpenClaw'));
  assert.ok(march.includes('href="/photos/openclaw/"'));
  assert.ok(render('/', launch).includes('href="/events/?month=2026-03#past-title">first meetups'));
  const singtel = render('/events/', launch).split('class="past" id="first"')[1].split('</article>')[0];
  assert.ok(singtel.includes('Photos by Akilesh'));
  assert.ok(singtel.includes('data-view="first-talk"'));
  assert.doesNotMatch(singtel, /Meetup #1|\/photos\/openclaw\//);
});

test('the June roundtable opens with the group photo and appears in Wrapped', () => {
  const album = render('/photos/roundtable/', launch);
  const cover = photosByEvent.get('roundtable')[0];
  assert.equal(cover.slug, 'roundtable-group');
  assert.equal(events.find(e => e.id === 'roundtable').cover, cover.slug);
  const widePhotos = [...album.matchAll(/class="snapshot wide"[^>]*data-view="([^"]+)"/g)];
  assert.deepEqual(widePhotos.map(match => match[1]), [cover.slug, 'roundtable-conversations']);
  assert.equal(album.match(/sizes="\(max-width: 740px\) 90vw/g)?.length, widePhotos.length);
  const wrapped = render(wrappedPath, launch);
  assert.match(wrapped, /month=2026-06#past-title">\s*<img src="\/photos\/roundtable-group-640\.webp"/);
  assert.match(wrapped, /data-memory[^>]*>\s*<img src="\/photos\/roundtable-question-640\.webp"/);
});

test('each album serves just its own photos, with captions and full-size fallbacks', () => {
  assert.equal(photoBySlug.size, photos.length);
  assert.ok(photos.length >= 140);
  const index = render('/photos/albums/',launch);
  assert.equal(index.match(/class="album-card"/g)?.length,albums.length);
  for (const a of albums) {
    assert.equal(photoBySlug.get(a.cover).album,a.id);
    assert.ok(a.albumLabel);
    assert.ok(index.includes(`href="/photos/${a.id}/"`));
    assert.ok(photosByEvent.get(a.id).length>1);
    const html = render(`/photos/${a.id}/`, launch);
    for (const p of photos) assert.equal(html.includes(`data-view="${p.slug}"`), p.album === a.id);
  }
  const all = render('/photos/', launch);
  for (const p of photos) {
    assert.ok(events.some(a => a.id === p.album));
    assert.ok(p.alt.length > 10 && p.title);
    assert.ok(p.height > 0 && p.widths[0] > 0);
    assert.ok(all.includes(`data-view="${p.slug}"`));
    assert.ok(all.includes(`href="/photos/${p.slug}-${p.widths.at(-1)}.webp"`));
    for (const width of p.widths) {
      const file = readFileSync(asset(`/photos/${p.slug}-${width}.webp`));
      assert.equal(file.toString('ascii',8,12),'WEBP');
      // WebP can store a raw TIFF header inside EXIF, without an "Exif" prefix.
      for (let offset = 12; offset < file.length;) {
        const chunk = file.toString('ascii', offset, offset + 4);
        assert.ok(!['EXIF','XMP '].includes(chunk), `${p.slug}-${width} contains ${chunk} metadata`);
        const size = file.readUInt32LE(offset + 4);
        offset += 8 + size + (size % 2);
        assert.ok(offset <= file.length, `Truncated WebP chunk in ${p.slug}-${width}`);
      }
    }
  }
  const referenced = photos.flatMap(p => p.widths.map(w => `${p.slug}-${w}.webp`));
  assert.deepEqual(readdirSync(asset('/photos/')).sort(),referenced.sort());
});

test('all local resources, pages and fragments resolve and public content is safe to share', () => {
  function check(path) {
    assert.ok(statSync(asset(path)).isFile(), path);
  }
  for (const now of [launch, afterEvents]) {
    for (const path of [...routes, '/404/']) {
      const page = render(path, now);
      assert.doesNotMatch(page, privateContent);
      assert.doesNotMatch(page, /undefined|Invalid Date|<form\b/);
      assert.equal(page.match(/<h1\b/g)?.length, 1);
      const ids = Array.from(page.matchAll(/\sid="([^"]+)"/g), m => m[1]);
      assert.equal(ids.length,new Set(ids).size,path);
      for (const [,ref] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
        const url = new URL(ref, origin + path);
        assert.equal(url.protocol,'https:');
        if (url.origin !== origin) continue;
        if (routes.includes(url.pathname) || url.pathname === path) {
          if (url.hash) assert.ok(render(url.pathname,now).includes(`id="${url.hash.slice(1)}"`), ref);
        } else check(url.pathname);
      }
      for (const [,set] of page.matchAll(/srcset="([^"]+)"/g)) {
        for (const candidate of set.split(', ')) check(candidate.split(' ')[0]);
      }
      const image = path === wrappedPath ? '/wrapped-2026.jpg' : '/community.jpg?v=2';
      assert.ok(page.includes(`property="og:image" content="${origin}${image}"`));
    }
  }
  check('/community.jpg');
  check('/wrapped-2026.jpg');
  for (const file of ['/site.css','/wrapped.css']) {
    for (const [,path] of text(file).matchAll(/url\((\/[^)]+)\)/g)) check(path);
  }
  for (const file of readdirSync(asset('/'),{recursive:true,withFileTypes:true})) {
    if (file.isDirectory()) continue;
    assert.match(file.name, /^(?:_headers|[\w-]+\.(?:webp|svg|png|jpg|ico|woff2|js|css|txt))$/);
    if (/\.(?:svg|css|js|txt)$/.test(file.name)) {
      assert.doesNotMatch(readFileSync(file.parentPath+'/'+file.name,'utf8'), privateContent);
    }
  }
});

test('pages and sitemap have canonical HTTPS links and HEAD responses', async () => {
  const map = get('/sitemap.xml');
  assert.match(map.headers.get('content-type'), /application\/xml/);
  const xml = await map.text();
  assert.equal((xml.match(/<url>/g) || []).length,routes.length);
  assert.ok(text('/robots.txt').includes(origin+'/sitemap.xml'));
  for (const path of routes) {
    const page = get(path);
    assert.equal(page.status,200);
    assert.match(page.headers.get('content-security-policy'),/frame-ancestors 'none'/);
    assert.match(page.headers.get('content-type'),/text\/html/);
    assert.equal(page.headers.get('set-cookie'),null);
    assert.match(page.headers.get('cache-control'), /no-transform/);
    assert.ok((await page.text()).includes(`rel="canonical" href="${origin}${path}"`));
    assert.ok(xml.includes(`<loc>${origin}${path}</loc>`));
    assert.equal(get(path,'HEAD').body,null);
  }
  assert.equal(get('/sitemap.xml','HEAD').body,null);
});

test('redirects keep the path and query, and unknown paths never echo input', async () => {
  for (const input of ['https://www.codexsg.org/photos/?album=a', 'http://codexsg.org/photos/?album=a', '/photos?album=a']) {
    const res = get(input);
    assert.equal(res.status,308);
    assert.equal(res.headers.get('location'),origin+'/photos/?album=a');
  }
  const missing = get('/photos/never-reflect/');
  assert.equal(missing.status,404);
  const html = await missing.text();
  assert.doesNotMatch(html,/never-reflect/);
  assert.match(html,/noindex/);
  assert.equal(get('/','POST').status,405);
  assert.equal(get('/','POST').headers.get('allow'),'GET, HEAD');
});

# Codex Community Singapore

[Website](https://codexsg.org/) · [Events](https://codexsg.org/events/) · [Photos](https://codexsg.org/photos/) · [2026 Wrapped](https://codexsg.org/wrapped/2026/)

[![Codex Community Singapore at SGInnovate](public/community.jpg)](https://codexsg.org/)

Codex Community Singapore is part of [65labs](https://www.65labs.org/), Singapore’s AI builder collective. Codex Ambassadors and local volunteers organise our events independently. We do not represent OpenAI.

The public community site at [codexsg.org](https://codexsg.org/) runs on the standalone Cloudflare Worker `codexsg-community`. The `www` hostname redirects pages to the main site. The hackathon portal and Luma attendee sync run separately. This Worker has no access to registrations, login credentials or databases.

## Work locally

Use Node.js 22.19 or newer and npm. Local development and tests work without a Cloudflare login.

```sh
git clone https://github.com/bchewy/codexsg.org.git
cd codexsg.org
npm ci
npm run dev
```

Wrangler prints the local address. The HTML, routes and sitemap are rendered in `src/index.js` and `src/views.js`. The site works without client JavaScript. `public/site.js` enhances the menu, photo carousel and full-screen viewer. Fonts, artwork and photos are served locally.

## Update events and albums

1. Add public event details to `events` in `src/community.js`. Give each event a unique, URL-friendly `id`. Set `role` to `hosted` for events the group organised or co-hosted, or `joined` for events members attended. For an upcoming event include `title`, `start`, `end`, `location`, `description` and the public Luma `url`. Use an explicit Singapore offset such as `2026-12-22T10:00:00+08:00`. Optional fields include `admission`, `entry` for the programme, and `portal`. Add a square poster to `public/art/<id>.webp`.
2. The homepage highlights the nearest event. The header links to the next event that has yet to start, then falls back to the worldwide Luma calendar. Events move to the archive on the first request after their configured end. The archive uses the poster until a cover photo is added. Set `archiveDescription` for a summary that replaces the invitation at that point. Use a date-only `start` and omit `end` for an older archive entry. New dates and schedule changes are added by hand.
3. Verify archive dates with the event listing and [Brian’s event recaps](https://bchewy.com/recaps/). For a multi-day archive entry add a date-only `through`. Include a link to the public event or a `recap`. The month and involvement filters can be shared through the URL.
4. Add a `collection` for the event in `src/photos.js`. Each photo needs a unique slug, a caption, alt text, a list of image widths in ascending order and the thumbnail height. Publish each WebP under `public/photos/<slug>-<width>.webp`. Set the event’s `cover` to a photo slug. Add `albumLabel` for a multi-photo album. A single image opens directly from the event card. The homepage carousel and highlights are curated separately in `src/views.js`.
5. Strip camera metadata and check projected screens and QR codes. For replacements use new slugs to avoid cached copies. Keep originals, guest lists, private addresses, attendee contact details and private invites out of the repository and the deployed site.

The FAQ links to the next community-hosted event while it is upcoming or live. Between events, it points to the hosted archive and explains how to reach a host on Luma.

## 2026 Wrapped

The homepage announcement opens [2026 Wrapped](https://codexsg.org/wrapped/2026/). The short link `/wrapped/` redirects to the current edition. Keep the dated URL stable when publishing future editions. To retire the announcement, remove the `announcement()` call from the header in `src/views.js`.

The seven chapters in `src/wrapped.js` are readable in order without JavaScript. `public/wrapped.js` adds swiping, keyboard navigation, a shuffled set of photo highlights and on-device sharing. The share button uses the canonical year link. Individual chapters can also be linked directly, for example [the month picker](https://codexsg.org/wrapped/2026/#calendar).

The event counts and photo total use the completed 2026 archive. The dated stories, monthly thumbnail choices and keepsake artwork are curated. When changing earlier entries, check the September dates and the selected photos. The link preview is `public/wrapped-2026.jpg` (1200 × 630) and the downloadable poster is `public/codex-community-singapore-2026.png` (1080 × 1920).

## Before opening a pull request

Run `npm run check` for the Node tests and a local Wrangler dry run. Check the changed pages at phone and desktop widths. Please keep private invites, attendee records, personal contact details, unprocessed photos and credentials out of commits and issue reports. Files placed under `public/` are served directly by Cloudflare.

## Publish the site

The site is hosted on Cloudflare Workers. Publishing requires a maintainer with deployment access. Pushing to GitHub alone does not publish changes to the live site.

```sh
npm run check
npm run deploy -- --message "Community site $(git rev-parse --short HEAD)" --tag "site-$(git rev-parse --short HEAD)"
```

Use a local Wrangler login with permission to publish this Worker and its two custom domains. Confirm the Worker name and domain list in `wrangler.jsonc` before deploying. If a domain conflict appears, check the current mapping before proceeding.

Verify the [home page](https://codexsg.org/), [events](https://codexsg.org/events/), [photos](https://codexsg.org/photos/) and the `www` redirect after release. Check mobile navigation, the upcoming Luma link, album filters, arrow key navigation and Escape in the photo viewer.

The font licences are in `public/fonts/`. The [65labs wordmark](https://www.65labs.org/) belongs to 65labs. Community photos and artwork remain with their respective owners.

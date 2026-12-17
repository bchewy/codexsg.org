# Codex Community Singapore

[![Community site deployment](https://github.com/bchewy/codexsg.org/actions/workflows/site.yml/badge.svg?branch=main&event=push)](https://github.com/bchewy/codexsg.org/actions/workflows/site.yml)

[Website](https://codexsg.org/) · [Events](https://codexsg.org/events/) · [Photos](https://codexsg.org/photos/) · [2026 Wrapped](https://codexsg.org/wrapped/2026/)

[![Codex Community Singapore at SGInnovate](public/community.jpg)](https://codexsg.org/)

Codex Community Singapore is part of [65labs](https://www.65labs.org/), Singapore’s AI builder collective. Local Codex Ambassadors and volunteers plan and run our events. Through the [Codex Ambassador programme](https://developers.openai.com/community/codex-ambassadors#support), OpenAI reimburses us for eligible expenses at approved events. We do not represent OpenAI.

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

## Publish through GitHub

1. Open a pull request against `main`. [Community site](https://github.com/bchewy/codexsg.org/actions/workflows/site.yml) runs the tests and packages a Worker version without production credentials.
2. Merge the change. Every push to `main` runs the checks again and publishes the tested commit to [codexsg.org](https://codexsg.org/) when they pass. To redeploy the current commit, choose **Actions → Community site → Run workflow → main**.
3. Confirm **Deploy codexsg.org** succeeded in the workflow. The release verifies the Git revision on the homepage, the stylesheet and the `www` redirect. For visual changes, also try the affected pages on a phone.

You can check which commit is live without a Cloudflare login. The `X-Site-Revision` header should match the first 12 characters of the commit that GitHub deployed.

```sh
curl -fsSI https://codexsg.org/ | grep -i '^x-site-revision:'
```

The release uploads a version without traffic, checks for unexpected bindings and confirms that `main` and the active Worker version have stayed put. It then switches traffic to the uploaded version. Domain mappings, DNS, the hackathon portal and the attendee sync are managed separately.

### Production credentials

Restrict the GitHub `production` environment to the `main` branch. Store `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as environment secrets. Use an [account-owned token](https://developers.cloudflare.com/workers/authorization/) with **Specified Workers → codexsg-community → Individual Workers Editor**. Leave out account-wide access, DNS, routes and databases. Contributors can publish through GitHub without their own Cloudflare login.

Review changes to the workflow, release script and dependency lockfile carefully. Anyone who can change code on `main` can affect production. To rotate the token, update the environment secret, run the workflow on `main`, verify the site, then revoke the old token.

During setup or maintenance, set the repository Actions variable `PAUSE_SITE_DEPLOYS` to `true` to keep tests running while skipping publication. Delete the variable and run the workflow on `main` to resume.

### Recovery

If a release fails, check the active version in **Workers & Pages → codexsg-community → Deployments**. If the faulty version is live, roll back to the previous version recorded in the deployment log. Revert or fix the change on `main` before the next release.

Reserve `npm run deploy` for a manual release by the Cloudflare owner. It uses the custom domains in `wrangler.jsonc` and requires broader permissions than the GitHub workflow.

The font licences are in `public/fonts/`. The [65labs wordmark](https://www.65labs.org/) belongs to 65labs. Community photos and artwork remain with their respective owners.

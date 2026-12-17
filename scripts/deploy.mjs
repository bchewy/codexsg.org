import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const repository = 'bchewy/codexsg.org';
const worker = 'codexsg-community';
const site = 'https://codexsg.org';
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

export function releaseCommit(env) {
  if (env.GITHUB_REPOSITORY !== repository || env.GITHUB_REF !== 'refs/heads/main' ||
      !['push', 'workflow_dispatch'].includes(env.GITHUB_EVENT_NAME) || !/^[a-f0-9]{40}$/.test(env.GITHUB_SHA ?? '')) {
    throw new Error('Only a push or manual release from the community site’s main branch may deploy.');
  }
  return env.GITHUB_SHA;
}

export function activeVersion(deployment) {
  const versions = deployment?.versions;
  if (versions?.length !== 1 || versions[0].percentage !== 100 || !uuid.test(versions[0].version_id)) {
    throw new Error('Expected one active Worker version at 100% traffic.');
  }
  return versions[0].version_id;
}

export function uploadedVersion(output) {
  const entries = output.trim().split('\n').map(line => JSON.parse(line)).filter(e => e.type === 'version-upload');
  if (entries.length !== 1 || entries[0].worker_name !== worker || !uuid.test(entries[0].version_id)) {
    throw new Error('Expected a single uploaded version of the community site.');
  }
  return entries[0].version_id;
}

export function checkRelease(sha, main, prior, active, candidate) {
  if (main !== sha || prior !== active) {
    throw new Error('GitHub main or the active Worker changed during upload. Leaving traffic untouched.');
  }
  if (candidate.annotations?.['workers/tag'] !== 'git-' + sha.slice(0, 12) || candidate.resources?.bindings?.length !== 0) {
    throw new Error('Unexpected version tag or bindings on the uploaded Worker.');
  }
}

async function getJSON(url, token) {
  const response = await fetch(url, {
    headers: { Authorization: 'Bearer ' + token },
    redirect: 'error', signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`${new URL(url).hostname} returned HTTP ${response.status}.`);
  return response.json();
}

export async function checkSite(revision, request = fetch) {
  const get = url => request(url, { redirect: 'manual', signal: AbortSignal.timeout(10_000) });
  const [home, css, www] = await Promise.all([
    get(site + '/'), get(site + '/site.css'), get('https://www.codexsg.org/events/?from=www'),
  ]);
  const [html, styles] = await Promise.all([home.text(), css.text(), www.body?.cancel()]);
  return home.status === 200 && home.headers.get('X-Site-Revision') === revision &&
    html.includes('<title>Codex Community Singapore</title>') &&
    css.status === 200 && styles === readFileSync('public/site.css', 'utf8') &&
    www.status === 308 && www.headers.get('location') === site + '/events/?from=www';
}

async function deploy() {
  const dryRun = process.argv.includes('--dry-run');
  const sha = dryRun ? '0'.repeat(40) : releaseCommit(process.env);
  const revision = sha.slice(0, 12);
  const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token, GH_TOKEN: github } = process.env;
  const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
  if (config.name !== worker || config.main !== 'src/index.js' || config.assets?.directory !== 'public') {
    throw new Error('Review the Worker name, entry point and public directory before deploying.');
  }
  // The versions commands leave custom domains and triggers under the account owner's control.
  const dir = mkdtempSync(join(tmpdir(), 'community-release-'));
  const output = join(dir, 'wrangler.jsonl');
  const env = { ...process.env, WRANGLER_OUTPUT_FILE_PATH: output, WRANGLER_WRITE_LOGS: 'false' };
  delete env.GH_TOKEN;
  const wrangler = (...args) => execFileSync(process.execPath, [
    'node_modules/wrangler/bin/wrangler.js', 'versions', ...args, '--config', 'wrangler.jsonc',
  ], { stdio: 'inherit', env });
  const message = 'GitHub main ' + sha;
  const upload = ['upload', '--tag', 'git-' + revision, '--message', message, '--define', 'SITE_REVISION:' + JSON.stringify(revision)];
  try {
    if (dryRun) {
      wrangler(...upload, '--dry-run');
      return;
    }
    if (!/^[a-f0-9]{32}$/.test(account ?? '') || !token || !github) {
      throw new Error('Check the Cloudflare secrets in the GitHub production environment.');
    }
    const api = async path => {
      const data = await getJSON(`https://api.cloudflare.com/client/v4/accounts/${account}/workers/scripts/${worker}${path}`, token);
      if (!data.success) throw new Error('Could not read the community Worker.');
      return data.result;
    };
    const current = async () => activeVersion((await api('/deployments')).deployments[0]);
    const prior = await current();
    if ((await api('/settings')).bindings?.length !== 0) throw new Error('Review unexpected live Worker bindings.');

    wrangler(...upload);
    const version = uploadedVersion(readFileSync(output, 'utf8'));
    const [candidate, main, active] = await Promise.all([
      api('/versions/' + version),
      getJSON(`https://api.github.com/repos/${repository}/git/ref/heads/main`, github),
      current(),
    ]);
    checkRelease(sha, main.object.sha, prior, active, candidate);
    console.log('Previous version for rollback: %s', prior);
    wrangler('deploy', version + '@100%', '--yes', '--message', message);
    for (let attempt = 0; attempt < 12; attempt++) {
      if (await checkSite(revision).catch(() => false) && await current() === version) {
        console.log('Verified %s on %s and the www redirect.', revision, site);
        return;
      }
      await delay(5000);
    }
    throw new Error('Live checks failed. Inspect the active deployment before rolling back to ' + prior + '.');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await deploy();

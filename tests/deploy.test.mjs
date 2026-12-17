import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { activeVersion, checkRelease, checkSite, releaseCommit, uploadedVersion } from '../scripts/deploy.mjs';

const sha = '1a2b3c4d'.repeat(5);
const revision = sha.slice(0, 12);
const version = '11111111-2222-4333-8444-555555555555';

test('only pushes and manual releases on the upstream main branch can publish', () => {
  const env = {
    GITHUB_REPOSITORY: 'bchewy/codexsg.org',
    GITHUB_REF: 'refs/heads/main',
    GITHUB_EVENT_NAME: 'push',
    GITHUB_SHA: sha,
  };
  assert.equal(releaseCommit(env), sha);
  assert.equal(releaseCommit({ ...env, GITHUB_EVENT_NAME: 'workflow_dispatch' }), sha);
  for (const change of [
    { GITHUB_REPOSITORY: 'fork/codexsg.org' },
    { GITHUB_REF: 'refs/heads/dev' },
    { GITHUB_REF: 'refs/tags/main' },
    { GITHUB_EVENT_NAME: 'pull_request' },
    { GITHUB_EVENT_NAME: 'pull_request_target' },
    { GITHUB_SHA: 'main' },
  ]) assert.throws(() => releaseCommit({ ...env, ...change }));
});

test('the deployment must have a single live version and a single upload for this Worker', () => {
  const live = { version_id: version, percentage: 100 };
  assert.equal(activeVersion({ versions: [live] }), version);
  for (const versions of [[], [live, live], [{ ...live, percentage: 50 }], [{ ...live, version_id: 'unknown' }]]) {
    assert.throws(() => activeVersion({ versions }));
  }
  const upload = { type: 'version-upload', worker_name: 'codexsg-community', version_id: version };
  const log = JSON.stringify(upload);
  assert.equal(uploadedVersion('{}\n' + log + '\n'), version);
  assert.throws(() => uploadedVersion(log + '\n' + log));
  assert.throws(() => uploadedVersion(JSON.stringify({ ...upload, worker_name: 'other' })));
  assert.throws(() => uploadedVersion(JSON.stringify({ ...upload, version_id: null })));
});

test('do not switch traffic after a concurrent release or an unexpected upload', () => {
  const candidate = { annotations: { 'workers/tag': 'git-' + revision }, resources: { bindings: [] } };
  checkRelease(sha, sha, version, version, candidate);
  assert.throws(() => checkRelease(sha, 'new-head', version, version, candidate));
  assert.throws(() => checkRelease(sha, sha, version, 'other-version', candidate));
  assert.throws(() => checkRelease(sha, sha, version, version, { ...candidate, annotations: {} }));
  assert.throws(() => checkRelease(sha, sha, version, version, { ...candidate, resources: { bindings: [{ type: 'd1' }] } }));
});

test('verify the served Git revision, stylesheet and path-preserving www redirect', async () => {
  const site = 'https://codexsg.org';
  const fixture = ({ head = revision, css = readFileSync('public/site.css'), destination = site + '/events/?from=www' } = {}) =>
    (url, options) => {
      assert.equal(options.redirect, 'manual');
      if (url === site + '/') return new Response('<title>Codex Community Singapore</title>', { headers: { 'X-Site-Revision': head } });
      if (url === site + '/site.css') return new Response(css);
      assert.equal(url, 'https://www.codexsg.org/events/?from=www');
      return Response.redirect(destination, 308);
    };
  assert.equal(await checkSite(revision, fixture()), true);
  for (const change of [{ head: 'old' }, { css: 'old' }, { destination: site + '/' }]) {
    assert.equal(await checkSite(revision, fixture(change)), false);
  }
});

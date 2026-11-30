import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveDeployment } from '../scripts/deployment.mjs';

test('local build uses root path and a clearly reserved sample origin', () => {
  assert.deepEqual(resolveDeployment({}), { site: 'https://neo-arch.example', base: '/' });
});
test('GitHub project site derives owner and preserves repository casing', () => {
  assert.deepEqual(resolveDeployment({ GITHUB_REPOSITORY: 'neo/NEO-Arch' }), { site: 'https://neo.github.io', base: '/NEO-Arch/' });
});
test('empty GitHub repository variables still derive the repository path', () => {
  assert.deepEqual(resolveDeployment({ GITHUB_REPOSITORY: 'neo/portfolio', SITE_URL: '', BASE_PATH: '' }), { site: 'https://neo.github.io', base: '/portfolio/' });
});
test('GitHub account sites publish from root, case-insensitively', () => {
  assert.equal(resolveDeployment({ GITHUB_REPOSITORY: 'Neo/neo.github.io' }).base, '/');
});
test('custom origin and explicit root override repository path', () => {
  assert.deepEqual(resolveDeployment({ GITHUB_REPOSITORY: 'neo/portfolio', SITE_URL: 'https://architecture.example/', BASE_PATH: '/' }), { site: 'https://architecture.example', base: '/' });
});
test('explicit path is normalized with one leading and trailing slash', () => {
  assert.equal(resolveDeployment({ BASE_PATH: '///portfolio///' }).base, '/portfolio/');
});
test('invalid origins and ambiguous base paths fail before publishing', () => {
  for (const site of ['javascript:alert(1)', 'https://neo.example/sub/', 'https://neo.example/?key=x']) assert.throws(() => resolveDeployment({ SITE_URL: site }));
  for (const base of ['/../', '/bad path/', '/a?b/', '/a#b/']) assert.throws(() => resolveDeployment({ BASE_PATH: base }));
});

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DOCS_GLOB_PATTERN,
  buildCanonicalUrl,
  buildDocsLoaderPattern,
  getLegacyPrereqsTarget,
  normalizeBaseUrl,
} from '../src/lib/site-logic.js';

test('normalizeBaseUrl preserves a trailing slash and adds one when missing', () => {
  assert.equal(normalizeBaseUrl('/docs'), '/docs/');
  assert.equal(normalizeBaseUrl('/docs/'), '/docs/');
  assert.equal(normalizeBaseUrl('/'), '/');
  assert.equal(normalizeBaseUrl(''), '/');
});

test('legacy prereq redirect target keeps the base URL root-safe', () => {
  assert.equal(getLegacyPrereqsTarget('/workshop'), '/workshop/');
  assert.equal(getLegacyPrereqsTarget('/workshop/'), '/workshop/');
  assert.equal(getLegacyPrereqsTarget('/'), '/');
});

test('canonical URL is built relative to the deployed site origin', () => {
  assert.equal(buildCanonicalUrl('/workshop', 'https://example.com'), 'https://example.com/workshop/');
  assert.equal(buildCanonicalUrl('/workshop/', 'https://example.com'), 'https://example.com/workshop/');
  assert.equal(buildCanonicalUrl('/workshop', undefined), '/workshop/');
});

test('docs collection pattern includes markdown files and excludes underscore-prefixed assets', () => {
  const pattern = buildDocsLoaderPattern();

  assert.deepEqual(pattern, DOCS_GLOB_PATTERN);
  assert.ok(pattern.includes('**/*.{md,mdx}'));
  assert.ok(pattern.includes('!**/_*/**'));
  assert.ok(pattern.includes('!**/_*'));
  assert.equal(pattern.length, 3);
});

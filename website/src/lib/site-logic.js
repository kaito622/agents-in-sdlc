export const DOCS_GLOB_PATTERN = ['**/*.{md,mdx}', '!**/_*/**', '!**/_*'];

export function normalizeBaseUrl(baseUrl = '/') {
  if (!baseUrl) {
    return '/';
  }

  return baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
}

export function getLegacyPrereqsTarget(baseUrl = '/') {
  return normalizeBaseUrl(baseUrl);
}

export function buildCanonicalUrl(baseUrl = '/', site) {
  const target = getLegacyPrereqsTarget(baseUrl);

  if (!site) {
    return target;
  }

  return new URL(target, site).href;
}

export function buildDocsLoaderPattern() {
  return [...DOCS_GLOB_PATTERN];
}

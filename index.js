import crypto from 'node:crypto';

export function createSlug(url, size = 8) {
  return crypto.createHash('sha256').update(url).digest('base64url').slice(0, size);
}

export function shorten(url, baseUrl = 'https://sho.rt') {
  return { url, slug: createSlug(url), shortUrl: `${baseUrl}/${createSlug(url)}` };
}

export function resolve(records = [], slug) {
  return records.find((record) => record.slug === slug) || null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(shorten('https://www.imranisdev.top/projects/orb21'));
}

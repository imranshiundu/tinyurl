export function shorten(url) {
  return `https://sho.rt/${Buffer.from(url).toString('base64url').slice(0, 8)}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(shorten('https://www.imranisdev.top/projects'));
}

export const esc = str => str.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function photoImage(photo, sizes, eager = false) {
  const {slug,widths,alt,height} = photo;
  const srcset = widths.map(width => `/photos/${slug}-${width}.webp ${width}w`).join(', ');
  return `<img src="/photos/${slug}-${widths[0]}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${widths[0]}" height="${height}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}>`;
}

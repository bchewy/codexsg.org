const paths = {
  share: '<path d="M12 15V3M7 8l5-5 5 5M5 11H3.5v9.5h17V11H19"/>',
  save: '<path d="M12 3v13m-5-5 5 5 5-5M3 17v4h18v-4"/>',
  again: '<path d="M3 4v6h6M3.5 10a9 9 0 1 1 .5 6"/>',
  shuffle: '<path d="M3 6h2c5 0 7 12 12 12h4m-3-3 3 3-3 3M3 18h2c2 0 3-2 4-3m5-6c1-2 2-3 4-3h3m-3-3 3 3-3 3"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  camera: '<path d="M3 6.5h4l1.5-3h7l1.5 3h4a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  out: '<path d="M5 19 19 5M6.5 5H19v12.5"/>',
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  up: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  pin: '<path d="M19.5 10c0 5.1-7.5 12-7.5 12S4.5 15.1 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.65"/>',
  clock: '<circle cx="12" cy="12" r="9.25"/><path d="M12 6.75V12l3.75 2.25"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.75"/><path d="M7.5 3v4m9-4v4M3 10h18m-13 4h.2m3.7 0h.2m3.7 0h.2m-8 3h.2m3.7 0h.2"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
};

export function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

export const underline = `<svg class="underline" aria-hidden="true" viewBox="0 0 352 32" preserveAspectRatio="none" fill="none">
  <path d="M4 24C84 6 239-3 347 10c4 .6 6 5-2 5C229 8 120 14 7 29c-5 1-7-3-3-5Z" fill="currentColor"/>
  <path d="M147 26c67-12 138-16 185-9-65-3-126 6-185 9Z" fill="currentColor"/>
</svg>`;

export const rays = `<svg class="rays" aria-hidden="true" viewBox="0 0 94 83" fill="currentColor">
  <path d="M9 43Q16 10 25 3c3-2 7 1 5 7L14 45q-7 9-5-2Zm18 12Q54 20 67 17c5-2 9 4 2 10L33 60c-6 5-10 0-6-5Zm16 16q33-15 45-13c7 1 6 7 0 9L47 78q-14 1-4-7Z"/>
</svg>`;

export const heart = `<svg class="doodle-heart" aria-hidden="true" viewBox="0 0 48 44" fill="none">
  <path d="M23 38C13 30 1 22 4 11s16-7 19 7C28 7 39-1 43 8c5 9-9 19-19 32" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

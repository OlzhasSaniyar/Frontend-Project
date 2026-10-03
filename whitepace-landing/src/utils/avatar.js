const COLORS = ['#ddaf5b', '#7fb7a4', '#86aaff', '#d9675d'];

export function makeAvatar(name) {
  const letter = (name.trim()[0] || '?').toUpperCase();
  const color = COLORS[name.length % COLORS.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="${color}"/><text x="40" y="54" font-size="40" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle" fill="#0b0b10">${letter}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

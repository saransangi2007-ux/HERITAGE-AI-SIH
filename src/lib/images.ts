/**
 * Wikimedia Commons helpers.
 * All imagery used in this prototype comes from Wikimedia Commons (public
 * domain or freely licensed works). Each file is attributed in the dataset.
 * URLs use the stable Special:FilePath redirect so any width can be requested.
 */
export const wm = (file: string, width = 1400): string =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

export const wmOriginal = (file: string): string =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`;

/** Local SVG placeholder used whenever a remote image cannot be loaded. */
export function placeholderDataUri(label: string, sub = "HeritageAI"): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#ece1c9'/><stop offset='1' stop-color='#c8b284'/>
    </linearGradient>
    <radialGradient id='sun' cx='0.5' cy='0.5' r='0.5'>
      <stop offset='0' stop-color='#e4c77f'/><stop offset='1' stop-color='#e4c77f' stop-opacity='0'/>
    </radialGradient>
  </defs>
  <rect width='1200' height='800' fill='url(#g)'/>
  <circle cx='900' cy='190' r='190' fill='url(#sun)'/>
  <circle cx='900' cy='190' r='70' fill='#bd9337' opacity='0.9'/>
  <g fill='#9c8a63' opacity='0.8'>
    <rect x='280' y='420' width='640' height='200'/>
    <rect x='360' y='330' width='480' height='95'/>
    <rect x='470' y='180' width='260' height='150'/>
    <polygon points='600,60 470,180 730,180'/>
    <circle cx='600' cy='110' r='26' fill='#bd9337'/>
  </g>
  <g stroke='#8a7955' stroke-width='10' fill='none' opacity='0.7'>
    <circle cx='330' cy='600' r='60'/><circle cx='430' cy='600' r='60'/><circle cx='530' cy='600' r='60'/>
    <circle cx='630' cy='600' r='60'/><circle cx='730' cy='600' r='60'/><circle cx='830' cy='600' r='60'/>
  </g>
  <text x='60' y='760' font-family='Georgia,serif' font-size='44' fill='#4e473c' font-style='italic'>${label}</text>
  <text x='60' y='80' font-family='sans-serif' font-size='24' letter-spacing='4' fill='#665e50'>${sub}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

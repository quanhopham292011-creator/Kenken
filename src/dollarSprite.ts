export const DOLLAR_TEXTURE_PATH = 'RP/textures/items/do_la.png';

const DOLLAR_PIXELS: string[] = [
  '................',
  '................',
  '................',
  '.bbbbbbbbbbbbbb.',
  '.blllll$llllllb.',
  '.blgg$$$$$ggggb.',
  '.blgg$g$ggggddb.',
  '.blgg$$$$$ggddb.',
  '.blgggg$g$ggddb.',
  '.blgg$$$$$ggddb.',
  '.bdgggg$ggggddb.',
  '.bddddddddddddb.',
  '.bbbbbbbbbbbbbb.',
  '................',
  '................',
  '................',
];

const DOLLAR_PALETTE: Record<string, string> = {
  b: '#14532D',
  d: '#15803D',
  g: '#22C55E',
  l: '#4ADE80',
  $: '#FEF9C3',
};

export function drawDollarSpriteOnCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, 16, 16);

  for (let y = 0; y < 16; y++) {
    const row = DOLLAR_PIXELS[y];
    for (let x = 0; x < 16; x++) {
      const ch = row[x];
      const color = DOLLAR_PALETTE[ch];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}

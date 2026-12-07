export const BOSS_XANH_TEXTURE_PATH = 'RP/textures/entity/boss_xanh.png';
export const BOSS_XANH_SPAWN_EGG_TEXTURE_PATH = 'RP/textures/items/boss_xanh_spawn_egg.png';
export const CASTLE_MARKER_TEXTURE_PATH = 'RP/textures/entity/castle_marker.png';

function fillRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function setGlowPixel(
  data: Uint8ClampedArray,
  width: number,
  x: number,
  y: number,
  rgb: [number, number, number]
) {
  if (x < 0 || x >= width || y < 0 || y >= width) return;
  const idx = (y * width + x) * 4;
  data[idx] = rgb[0];
  data[idx + 1] = rgb[1];
  data[idx + 2] = rgb[2];
  data[idx + 3] = 254;
}

export function drawBossXanhOnCanvas(canvas: HTMLCanvasElement): void {
  const size = 128;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);

  const armorDark = '#0F2942';
  const armorMid = '#1D4ED8';
  const armorBlue = '#1E40AF';
  const armorLight = '#3B82F6';
  const armorTrim = '#93C5FD';
  const steelDark = '#1E293B';
  const goldDark = '#A16207';
  const goldLight = '#FACC15';

  // 1. Chest [20, 15, 10] @ [0, 0] -> 60x25
  fillRect(ctx, 0, 0, 60, 25, armorBlue);
  fillRect(ctx, 10, 0, 20, 10, armorLight); // Top shoulders
  fillRect(ctx, 30, 0, 20, 10, armorDark); // Bottom
  fillRect(ctx, 0, 10, 10, 15, armorDark); // Right side
  fillRect(ctx, 30, 10, 10, 15, armorDark); // Left side
  // Front chest armor lines [10, 10, 20, 15]
  fillRect(ctx, 11, 11, 18, 13, armorMid);
  fillRect(ctx, 12, 11, 16, 2, armorTrim);
  fillRect(ctx, 13, 22, 14, 2, armorDark);
  // Back armor [40, 10, 20, 15]
  fillRect(ctx, 42, 12, 16, 11, armorDark);
  fillRect(ctx, 48, 13, 4, 9, armorLight);

  // 2. Waist [14, 5, 7] @ [62, 0] -> 42x12
  fillRect(ctx, 62, 0, 42, 12, armorDark);
  fillRect(ctx, 69, 7, 14, 5, steelDark);
  fillRect(ctx, 74, 8, 4, 3, goldLight); // Belt buckle

  // 3. Collar / Chest crest [12, 3, 2] @ [62, 14] -> 28x5
  fillRect(ctx, 62, 14, 28, 5, armorTrim);
  fillRect(ctx, 64, 16, 12, 3, goldLight);

  // 4. Head / Helmet [10, 10, 10] @ [0, 27] -> 40x20
  fillRect(ctx, 0, 27, 40, 20, armorBlue);
  fillRect(ctx, 10, 27, 10, 10, armorLight); // Top of helm
  fillRect(ctx, 0, 37, 10, 10, armorDark);
  fillRect(ctx, 20, 37, 10, 10, armorDark);
  fillRect(ctx, 30, 37, 10, 10, armorDark);
  // Front face visor [10, 37, 10, 10]
  fillRect(ctx, 10, 37, 10, 2, armorTrim);
  fillRect(ctx, 11, 39, 8, 5, steelDark); // Dark visor slit
  fillRect(ctx, 10, 44, 10, 3, armorMid); // Chin guard

  // 5. Helmet crest [3, 3, 11] @ [42, 27] -> 28x14
  fillRect(ctx, 42, 27, 28, 14, armorTrim);
  fillRect(ctx, 53, 38, 3, 3, goldLight);

  // 6. Shoulder Pauldron [7, 7, 9] @ [72, 27] -> 32x16
  fillRect(ctx, 72, 27, 32, 16, armorMid);
  fillRect(ctx, 81, 27, 7, 9, armorLight);
  fillRect(ctx, 72, 41, 32, 2, armorTrim);

  // 7. Arm [6, 20, 6] @ [0, 49] -> 24x26
  fillRect(ctx, 0, 49, 24, 26, armorBlue);
  fillRect(ctx, 6, 49, 6, 6, armorLight);
  fillRect(ctx, 0, 55, 6, 20, armorDark);
  fillRect(ctx, 12, 55, 12, 20, armorDark);
  fillRect(ctx, 0, 69, 24, 6, steelDark); // Gauntlet fist
  fillRect(ctx, 6, 67, 6, 2, armorTrim);

  // 8. Leg [6, 16, 6] @ [26, 49] -> 24x22
  fillRect(ctx, 26, 49, 24, 22, armorDark);
  fillRect(ctx, 32, 55, 6, 16, armorBlue);
  fillRect(ctx, 26, 66, 24, 5, steelDark); // Armored boots
  fillRect(ctx, 32, 60, 6, 2, armorTrim);

  // 9. Saber Grip [2, 2, 7] @ [52, 49] -> 18x9
  fillRect(ctx, 52, 49, 18, 9, goldDark);
  fillRect(ctx, 59, 56, 2, 2, goldLight);
  fillRect(ctx, 54, 56, 4, 2, '#1D4ED8');

  // 10. Saber Crossguard [4, 6, 2] @ [52, 60] -> 12x8
  fillRect(ctx, 52, 60, 12, 8, goldLight);
  fillRect(ctx, 52, 60, 12, 2, goldDark);
  fillRect(ctx, 55, 63, 2, 2, '#38BDF8');

  // 11. Saber Blade Main [2, 3, 11] @ [72, 49] -> 26x14 (blue blade + bright cyan edge)
  fillRect(ctx, 72, 49, 26, 14, '#1D4ED8'); // Spine & base royal blue
  fillRect(ctx, 83, 49, 2, 11, '#2563EB');  // Top spine
  fillRect(ctx, 85, 49, 2, 11, '#7DD3FC');  // Bottom cutting edge
  fillRect(ctx, 72, 60, 26, 1, '#2563EB');  // Upper side faces
  fillRect(ctx, 72, 61, 26, 1, '#3B82F6');  // Middle blue blade body
  fillRect(ctx, 72, 62, 26, 1, '#7DD3FC');  // Lower cutting edge

  // 12. Saber Blade Tip [2, 3, 7] @ [99, 49] -> 18x10 (blue curved tip + cyan edge)
  fillRect(ctx, 99, 49, 18, 10, '#1D4ED8');
  fillRect(ctx, 106, 49, 2, 7, '#2563EB');
  fillRect(ctx, 108, 49, 2, 7, '#BAE6FD');
  fillRect(ctx, 99, 56, 18, 1, '#3B82F6');
  fillRect(ctx, 99, 57, 18, 1, '#60A5FA');
  fillRect(ctx, 99, 58, 18, 1, '#BAE6FD');

  // Glowing cyan eyes + core runes + glowing blue Saber edge (alpha = 254 for entity_emissive_alpha)
  const imgData = ctx.getImageData(0, 0, size, size);
  const { data } = imgData;
  const glowCyan: [number, number, number] = [56, 189, 248];
  const glowBright: [number, number, number] = [186, 230, 253];

  // Visor eyes on Front Head (x=12..13 and 16..17, y=41)
  setGlowPixel(data, size, 12, 41, glowBright);
  setGlowPixel(data, size, 13, 41, glowCyan);
  setGlowPixel(data, size, 16, 41, glowCyan);
  setGlowPixel(data, size, 17, 41, glowBright);

  // Glowing core on Chest Front (x=18..21, y=15..18)
  for (let gx = 18; gx <= 21; gx++) {
    for (let gy = 15; gy <= 18; gy++) {
      setGlowPixel(data, size, gx, gy, gx === 19 || gx === 20 ? glowBright : glowCyan);
    }
  }
  // Glowing armor veins on chest & gauntlets
  const cyanVeins: Array<[number, number]> = [
    [15, 14], [16, 15], [23, 15], [24, 14],
    [15, 19], [16, 18], [23, 18], [24, 19],
    [8, 62], [9, 62], [8, 63], [9, 63],
    [49, 16], [50, 16], [49, 17], [50, 17],
  ];
  for (const [vx, vy] of cyanVeins) {
    setGlowPixel(data, size, vx, vy, glowCyan);
  }

  // Sapphire glow on Saber crossguard & blue-cyan edge glow on Saber blade
  setGlowPixel(data, size, 55, 63, glowBright);
  setGlowPixel(data, size, 56, 63, glowCyan);
  for (let sx = 72; sx < 98; sx++) {
    setGlowPixel(data, size, sx, 62, glowCyan);
  }
  for (let sx = 99; sx < 117; sx++) {
    setGlowPixel(data, size, sx, 58, glowBright);
  }

  ctx.putImageData(imgData, 0, 0);
}

export function drawBossXanhSpawnEggOnCanvas(canvas: HTMLCanvasElement): void {
  const size = 16;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);

  // Minecraft 16x16 spawn egg grid:
  // '.' transparent, 'o' dark outline, 'd' dark emerald shadow,
  // 'm' emerald mid, 'l' bright emerald, 's' glowing cyan/mint spots, 'h' highlight
  const rows = [
    '................',
    '......oooo......',
    '.....ohllmo.....',
    '....ohlmssmo....',
    '....ollmssmo....',
    '...olllmmmmdo...',
    '...omssmmmmmo...',
    '..oomssmlmmmdo..',
    '..ommllmmssmmo..',
    '..ommmmmdssmmo..',
    '..omssmmdddddo..',
    '..odssmmdddddo..',
    '...oddddddddo...',
    '....oddddddo....',
    '.....oooooo.....',
    '................',
  ];

  const palette: Record<string, string> = {
    o: '#064E3B',
    d: '#047857',
    m: '#059669',
    l: '#10B981',
    s: '#38BDF8',
    h: '#A7F3D0',
  };

  for (let y = 0; y < size; y++) {
    const row = rows[y];
    for (let x = 0; x < size; x++) {
      const ch = row[x];
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

export function drawTransparentMarkerOnCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, 16, 16);
}

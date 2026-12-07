export const CU_BLUE_TEXTURE_PATH = 'RP/textures/entity/cu_blue.png';
export const CU_RED_TEXTURE_PATH = 'RP/textures/entity/cu_red.png';

interface GolemPalette {
  stoneDark: string;
  stoneMid: string;
  stoneLight: string;
  stoneCrack: string;
  glowCore: [number, number, number];
  glowSoft: [number, number, number];
}

const BLUE_GOLEM_PALETTE: GolemPalette = {
  stoneDark: '#334155',
  stoneMid: '#475569',
  stoneLight: '#64748B',
  stoneCrack: '#1E293B',
  glowCore: [56, 189, 248],
  glowSoft: [14, 165, 233],
};

const RED_GOLEM_PALETTE: GolemPalette = {
  stoneDark: '#292524',
  stoneMid: '#44403C',
  stoneLight: '#57534E',
  stoneCrack: '#1C1917',
  glowCore: [248, 113, 113],
  glowSoft: [220, 38, 38],
};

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

function px(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 1, 1);
}

function setGlowPixel(
  data: Uint8ClampedArray,
  x: number,
  y: number,
  rgb: [number, number, number]
) {
  if (x < 0 || x >= 64 || y < 0 || y >= 64) return;
  const idx = (y * 64 + x) * 4;
  data[idx] = rgb[0];
  data[idx + 1] = rgb[1];
  data[idx + 2] = rgb[2];
  // Alpha 254 báo cho shader entity_emissive_alpha của Bedrock phát sáng điểm ảnh này
  data[idx + 3] = 254;
}

function drawStoneGolemTexture(canvas: HTMLCanvasElement, palette: GolemPalette): void {
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, 64, 64);

  // 1. NGỰC ĐÁ (Chest uv: [0,0], size 16x12x8 -> box 48x20)
  fillRect(ctx, 0, 0, 48, 20, palette.stoneMid);
  fillRect(ctx, 8, 0, 16, 8, palette.stoneLight); // Vai trên
  fillRect(ctx, 24, 0, 16, 8, palette.stoneDark); // Đáy ngực
  fillRect(ctx, 0, 8, 8, 12, palette.stoneDark); // Hông phải
  fillRect(ctx, 24, 8, 8, 12, palette.stoneDark); // Hông trái
  // Rãnh đá trên ngực
  fillRect(ctx, 10, 10, 12, 1, palette.stoneCrack);
  fillRect(ctx, 10, 17, 12, 1, palette.stoneCrack);
  px(ctx, 9, 9, palette.stoneLight);
  px(ctx, 22, 9, palette.stoneLight);
  px(ctx, 35, 11, palette.stoneCrack);
  px(ctx, 39, 14, palette.stoneCrack);

  // 2. ĐẦU ĐÁ (Head uv: [0,20], size 8x9x8 -> box 32x17)
  fillRect(ctx, 0, 20, 32, 17, palette.stoneMid);
  fillRect(ctx, 8, 20, 8, 8, palette.stoneLight); // Đỉnh đầu
  fillRect(ctx, 16, 20, 8, 8, palette.stoneDark); // Cằm
  fillRect(ctx, 0, 28, 8, 9, palette.stoneDark); // Má phải
  fillRect(ctx, 16, 28, 8, 9, palette.stoneDark); // Má trái
  fillRect(ctx, 24, 28, 8, 9, palette.stoneDark); // Gáy
  // Mày đá nhô trên mặt [8,28,8,9]
  fillRect(ctx, 8, 28, 8, 2, palette.stoneLight);
  fillRect(ctx, 8, 30, 8, 1, palette.stoneCrack);
  fillRect(ctx, 10, 35, 4, 1, palette.stoneCrack); // Hàm đá

  // 3. TAY ĐÁ (Arms uv: [44,20], size 5x22x5 -> box 20x27)
  fillRect(ctx, 44, 20, 20, 27, palette.stoneMid);
  fillRect(ctx, 49, 20, 5, 5, palette.stoneLight); // Đỉnh vai
  fillRect(ctx, 54, 20, 5, 5, palette.stoneDark); // Nắm đấm
  fillRect(ctx, 44, 25, 5, 22, palette.stoneDark);
  fillRect(ctx, 54, 25, 10, 22, palette.stoneDark);
  // Nắm tay sẫm & đốt ngón đá
  fillRect(ctx, 44, 42, 20, 5, palette.stoneCrack);
  fillRect(ctx, 49, 26, 5, 1, palette.stoneLight);

  // 4. CHÂN ĐÁ (Legs uv: [0,45], size 5x14x5 -> box 20x19)
  fillRect(ctx, 0, 45, 20, 19, palette.stoneDark);
  fillRect(ctx, 5, 50, 5, 14, palette.stoneMid);
  fillRect(ctx, 0, 61, 20, 3, palette.stoneCrack);
  fillRect(ctx, 5, 51, 5, 1, palette.stoneLight);

  // 5. EO ĐÁ (Waist uv: [20,47], size 10x6x5 -> box 30x11)
  fillRect(ctx, 20, 47, 30, 11, palette.stoneDark);
  fillRect(ctx, 25, 52, 10, 6, palette.stoneMid);
  fillRect(ctx, 25, 52, 10, 1, palette.stoneCrack);

  // 6. VẼ MẮT & VÂN NĂNG LƯỢNG PHÁT SÁNG (alpha = 254)
  const imgData = ctx.getImageData(0, 0, 64, 64);
  const { data } = imgData;

  // Hai mắt sáng trên mặt trước của Đầu (x=9..10 và x=13..14, y=32)
  setGlowPixel(data, 9, 32, palette.glowCore);
  setGlowPixel(data, 10, 32, palette.glowCore);
  setGlowPixel(data, 13, 32, palette.glowCore);
  setGlowPixel(data, 14, 32, palette.glowCore);
  // Ấn ký trán
  setGlowPixel(data, 11, 29, palette.glowSoft);
  setGlowPixel(data, 12, 29, palette.glowSoft);

  // Lõi năng lượng & vân bùa trên mặt trước Ngực (x=8..23, y=8..19)
  for (let gx = 14; gx <= 17; gx++) {
    for (let gy = 12; gy <= 15; gy++) {
      setGlowPixel(data, gx, gy, palette.glowCore);
    }
  }
  // Tia vân bùa lan ra hai vai & sau lưng ngực
  const chestVeins: Array<[number, number]> = [
    [12, 11], [13, 12], [18, 12], [19, 11],
    [11, 14], [12, 14], [19, 14], [20, 14],
    [13, 16], [12, 17], [18, 16], [19, 17],
    // Vân sau lưng ngực (x=32..47, y=8..19)
    [39, 12], [40, 12], [39, 13], [40, 13],
    [38, 14], [41, 14], [37, 15], [42, 15],
  ];
  for (const [vx, vy] of chestVeins) {
    setGlowPixel(data, vx, vy, palette.glowSoft);
  }

  // Vân phát sáng dọc cẳng tay (x=49..53, y=25..46)
  const armVeins: Array<[number, number]> = [
    [51, 30], [51, 31], [51, 34], [51, 35],
    [50, 38], [52, 38], [51, 39], [51, 40],
  ];
  for (const [vx, vy] of armVeins) {
    setGlowPixel(data, vx, vy, palette.glowCore);
  }

  // Vân phát sáng nhẹ ở đầu gối & eo
  setGlowPixel(data, 7, 56, palette.glowSoft);
  setGlowPixel(data, 8, 56, palette.glowSoft);
  setGlowPixel(data, 29, 55, palette.glowSoft);
  setGlowPixel(data, 30, 55, palette.glowSoft);

  ctx.putImageData(imgData, 0, 0);
}

export function drawCuBlueOnCanvas(canvas: HTMLCanvasElement): void {
  drawStoneGolemTexture(canvas, BLUE_GOLEM_PALETTE);
}

export function drawCuRedOnCanvas(canvas: HTMLCanvasElement): void {
  drawStoneGolemTexture(canvas, RED_GOLEM_PALETTE);
}

export const LUFFY_TEXTURE_PATH = 'RP/textures/entity/luffy.png';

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

export function drawLuffySkinOnCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, 64, 64);

  // Bảng màu Luffy
  const SKIN = '#F3C29B';
  const SKIN_SHADE = '#DFA67C';
  const HAIR = '#18181B';
  const HAIR_HIGHLIGHT = '#27272A';
  const EYE_WHITE = '#F8FAFC';
  const EYE_DARK = '#111827';
  const SCAR = '#7F1D1D';
  const MOUTH = '#9A3412';
  const STRAW = '#F4D056';
  const STRAW_MID = '#E2B63B';
  const STRAW_DARK = '#C69724';
  const HAT_BAND = '#DC2626';
  const VEST = '#DC2626';
  const VEST_SHADE = '#B91C1C';
  const SASH = '#FACC15';
  const SHORTS = '#2563EB';
  const SHORTS_SHADE = '#1D4ED8';
  const SHORTS_CUFF = '#F8FAFC';
  const SANDAL = '#92400E';
  const SANDAL_LIGHT = '#D97706';

  // 1. ĐẦU (Head uv: [0,0], size 8x8x8)
  fillRect(ctx, 8, 0, 16, 8, HAIR); // Top & Bottom hair base
  fillRect(ctx, 16, 0, 8, 8, SKIN); // Bottom chin
  fillRect(ctx, 0, 8, 32, 8, SKIN); // Sides + Front + Back base
  // Tóc mặt sau & hai bên
  fillRect(ctx, 24, 8, 8, 8, HAIR); // Back
  fillRect(ctx, 0, 8, 8, 4, HAIR); // Right side top
  fillRect(ctx, 0, 12, 3, 4, HAIR); // Right sideburn back
  fillRect(ctx, 16, 8, 8, 4, HAIR); // Left side top
  fillRect(ctx, 21, 12, 3, 4, HAIR); // Left sideburn back
  px(ctx, 10, 2, HAIR_HIGHLIGHT);
  px(ctx, 26, 10, HAIR_HIGHLIGHT);

  // Tóc mái mặt trước [8,8,8,8]
  fillRect(ctx, 8, 8, 8, 2, HAIR);
  px(ctx, 8, 10, HAIR);
  px(ctx, 10, 10, HAIR);
  px(ctx, 13, 10, HAIR);
  px(ctx, 15, 10, HAIR);

  // Mắt (x=9..10 mắt phải, x=13..14 mắt trái theo góc nhìn trước)
  px(ctx, 9, 12, EYE_WHITE);
  px(ctx, 10, 12, EYE_DARK);
  px(ctx, 13, 12, EYE_DARK);
  px(ctx, 14, 12, EYE_WHITE);

  // Vết sẹo dưới mắt trái (phía bên phải mặt trước x=13..14, y=13..14)
  px(ctx, 13, 13, SCAR);
  px(ctx, 14, 13, SCAR);
  px(ctx, 13, 14, SCAR);

  // Miệng cười nhẹ
  px(ctx, 11, 14, MOUTH);
  px(ctx, 12, 14, MOUTH);

  // 2. LỚP MŨ RƠM (Hat overlay uv: [32,0], size 8x8x8)
  fillRect(ctx, 40, 0, 8, 8, STRAW); // Top crown
  fillRect(ctx, 41, 2, 6, 4, STRAW_MID);
  fillRect(ctx, 48, 0, 8, 8, STRAW_DARK); // Underside
  // Phần thân mũ và dải băng đỏ (chỉ phủ nửa trên để lộ mặt)
  fillRect(ctx, 32, 8, 32, 1, STRAW);
  fillRect(ctx, 32, 9, 32, 1, HAT_BAND);
  fillRect(ctx, 32, 10, 32, 1, STRAW_MID);
  // Điểm sáng rơm nhẹ
  px(ctx, 42, 8, STRAW_MID);
  px(ctx, 45, 10, STRAW);
  px(ctx, 56, 10, STRAW_DARK);

  // 3. THÂN (Body uv: [16,16], size 8x12x4) - Áo vest đỏ hở ngực + đai vàng
  fillRect(ctx, 20, 16, 8, 4, SKIN); // Top
  fillRect(ctx, 28, 16, 8, 4, SHORTS); // Bottom
  fillRect(ctx, 16, 20, 24, 10, VEST); // Sides + Front + Back red vest
  fillRect(ctx, 16, 20, 4, 10, VEST_SHADE); // Right side shade
  fillRect(ctx, 28, 20, 4, 10, VEST_SHADE); // Left side shade
  fillRect(ctx, 32, 20, 8, 2, VEST_SHADE); // Back collar shade

  // Ngực hở ở giữa mặt trước [20,20,8,12]
  fillRect(ctx, 22, 20, 4, 10, SKIN);
  px(ctx, 23, 22, SKIN_SHADE);
  px(ctx, 24, 22, SKIN_SHADE);
  px(ctx, 23, 25, SKIN_SHADE);
  // Cúc vàng trên vạt áo
  px(ctx, 21, 22, SASH);
  px(ctx, 21, 25, SASH);
  px(ctx, 21, 28, SASH);

  // Đai lưng vàng (y=30..31)
  fillRect(ctx, 16, 30, 24, 2, SASH);

  // Lớp áo ngoài nhẹ (Jacket overlay uv: [16,32], size 8x12x4)
  fillRect(ctx, 20, 36, 2, 10, VEST);
  fillRect(ctx, 26, 36, 2, 10, VEST);
  fillRect(ctx, 20, 46, 8, 2, SASH);

  // 4. TAY PHẢI (RightArm uv: [40,16], size 4x12x4) & TAY TRÁI (LeftArm uv: [32,48], size 4x12x4)
  // Tay phải
  fillRect(ctx, 44, 16, 4, 4, VEST); // Top shoulder
  fillRect(ctx, 48, 16, 4, 4, SKIN); // Bottom hand
  fillRect(ctx, 40, 20, 16, 4, VEST); // Tay áo đỏ
  fillRect(ctx, 40, 20, 4, 4, VEST_SHADE);
  fillRect(ctx, 40, 24, 16, 8, SKIN); // Cẳng tay & bàn tay
  fillRect(ctx, 40, 30, 16, 2, SKIN_SHADE);

  // Tay trái
  fillRect(ctx, 36, 48, 4, 4, VEST);
  fillRect(ctx, 40, 48, 4, 4, SKIN);
  fillRect(ctx, 32, 52, 16, 4, VEST);
  fillRect(ctx, 40, 52, 4, 4, VEST_SHADE);
  fillRect(ctx, 32, 56, 16, 8, SKIN);
  fillRect(ctx, 32, 62, 16, 2, SKIN_SHADE);

  // 5. CHÂN PHẢI (RightLeg uv: [0,16], size 4x12x4) & CHÂN TRÁI (LeftLeg uv: [16,48], size 4x12x4)
  // Chân phải
  fillRect(ctx, 4, 16, 4, 4, SHORTS); // Top
  fillRect(ctx, 8, 16, 4, 4, SANDAL); // Sole
  fillRect(ctx, 0, 20, 16, 6, SHORTS); // Quần short xanh
  fillRect(ctx, 0, 20, 4, 6, SHORTS_SHADE);
  fillRect(ctx, 0, 26, 16, 1, SHORTS_CUFF); // Viền trắng quần short
  fillRect(ctx, 0, 27, 16, 3, SKIN); // Cẳng chân
  fillRect(ctx, 0, 30, 16, 2, SANDAL); // Dép xăng-đan
  fillRect(ctx, 5, 30, 2, 1, SANDAL_LIGHT);

  // Chân trái
  fillRect(ctx, 20, 48, 4, 4, SHORTS);
  fillRect(ctx, 24, 48, 4, 4, SANDAL);
  fillRect(ctx, 16, 52, 16, 6, SHORTS);
  fillRect(ctx, 24, 52, 4, 6, SHORTS_SHADE);
  fillRect(ctx, 16, 58, 16, 1, SHORTS_CUFF);
  fillRect(ctx, 16, 59, 16, 3, SKIN);
  fillRect(ctx, 16, 62, 16, 2, SANDAL);
  fillRect(ctx, 21, 62, 2, 1, SANDAL_LIGHT);
}

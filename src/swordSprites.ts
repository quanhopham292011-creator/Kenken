export interface SwordSpriteSpec {
  id: 'kiem_lua' | 'kiem_bang' | 'katana' | 'yoru' | 'florentino' | 'saber';
  label: string;
  texturePath: string;
  pixels: string[];
  palette: Record<string, string>;
}

export const SWORD_SPRITES: SwordSpriteSpec[] = [
  {
    id: 'kiem_lua',
    label: 'Kiếm Lửa',
    texturePath: 'RP/textures/items/kiem_lua.png',
    pixels: [
      '.............Rrr',
      '............RoYR',
      '...........RoYOr',
      '..........RoyOr.',
      '.........RoyOr..',
      '........RoyOr...',
      '.......RoyOr....',
      '......RoyOr.....',
      '..dg.RoyOr......',
      '..dgloyOr.......',
      '...dglgd........',
      '...glgdg........',
      '..dgd.dg........',
      '.dgl............',
      '.gd.............',
      '................',
    ],
    palette: {
      d: '#8A5400',
      g: '#D99B16',
      l: '#FFE047',
      r: '#B81D13',
      R: '#E03118',
      o: '#FF6B1A',
      O: '#FF981A',
      y: '#FFE633',
      Y: '#FFF59D',
    },
  },
  {
    id: 'kiem_bang',
    label: 'Kiếm Băng',
    texturePath: 'RP/textures/items/kiem_bang.png',
    pixels: [
      '.............cbb',
      '............bcWi',
      '...........bcWib',
      '..........bcWib.',
      '.........bcWib..',
      '........bcWib...',
      '.......bcWib....',
      '......bcWib.....',
      '..ks.bcWib......',
      '..kswciib.......',
      '...kswsk........',
      '...swsks........',
      '..ksk.ks........',
      '.ksw............',
      '.sk.............',
      '................',
    ],
    palette: {
      k: '#334155',
      s: '#94A3B8',
      w: '#E2E8F0',
      b: '#0284C7',
      c: '#38BDF8',
      i: '#BAE6FD',
      W: '#FFFFFF',
    },
  },
  {
    id: 'katana',
    label: 'Katana',
    texturePath: 'RP/textures/items/katana.png',
    pixels: [
      '.............dse',
      '............dse.',
      '...........dse..',
      '..........dse...',
      '.........dse....',
      '........dse.....',
      '.......dse......',
      '......dse.......',
      '.....dse........',
      '...ygse.........',
      '...gyy..........',
      '..hwy...........',
      '..wh............',
      '.hw.............',
      '.h..............',
      '................',
    ],
    palette: {
      h: '#1E293B',
      w: '#475569',
      g: '#CA8A04',
      y: '#FACC15',
      d: '#64748B',
      s: '#CBD5E1',
      e: '#F8FAFC',
    },
  },
  {
    id: 'yoru',
    label: 'Hắc Kiếm Yoru',
    texturePath: 'RP/textures/items/yoru.png',
    pixels: [
      '............kkkv',
      '...........kvpvk',
      '..........kvpvk.',
      '.........kvpvk..',
      '........kvpvk...',
      '.......kvpvk....',
      '......kvpvk.....',
      '..g..kvpvk......',
      '..lykvpvk.......',
      '...lyeyk........',
      '....gygl........',
      '...hg.yg........',
      '..gh...g........',
      '.ghl............',
      '.hg.............',
      '................',
    ],
    palette: {
      k: '#09090B',
      v: '#1E1B4B',
      p: '#5B21B6',
      g: '#A16207',
      y: '#EAB308',
      l: '#FEF08A',
      e: '#10B981',
      h: '#27272A',
    },
  },
  {
    id: 'florentino',
    label: 'Florentino',
    texturePath: 'RP/textures/items/florentino.png',
    pixels: [
      '.............prr',
      '............rpwr',
      '...........rpwpr',
      '..........rpwpr.',
      '.........rpwpr..',
      '........rpwpr...',
      '.......rpwpr....',
      '......rpwpr.....',
      '..yg.rpwpr......',
      '..ygypppr.......',
      '...ygydr........',
      '...hygyg........',
      '..hgh.yg........',
      '.hgy............',
      '.gh.............',
      '................',
    ],
    palette: {
      d: '#881337',
      r: '#E11D48',
      p: '#FB7185',
      w: '#FFE4E6',
      g: '#CA8A04',
      y: '#FACC15',
      h: '#4C0519',
    },
  },
  {
    id: 'saber',
    label: 'Saber',
    texturePath: 'RP/textures/items/saber.png',
    pixels: [
      '...........sssW.',
      '..........ssWWs.',
      '.........ssWWs..',
      '........ssWWs...',
      '.......ssWWs....',
      '......ssWWs.....',
      '.....ssWWs......',
      '....ssWWs.......',
      '..y.sWWs........',
      '.gYysWs.........',
      '..gyrg..........',
      '..yryg..........',
      '.grgy...........',
      '.ryg............',
      '.gr.............',
      '................',
    ],
    palette: {
      s: '#94A3B8',
      W: '#F8FAFC',
      g: '#A16207',
      y: '#EAB308',
      Y: '#FEF08A',
      r: '#DC2626',
    },
  },
];

export function drawSwordSpriteOnCanvas(
  canvas: HTMLCanvasElement,
  sprite: SwordSpriteSpec
): void {
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, 16, 16);

  for (let y = 0; y < 16; y++) {
    const row = sprite.pixels[y];
    for (let x = 0; x < 16; x++) {
      const ch = row[x];
      const color = sprite.palette[ch];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}

export function canvasToPngBytes(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Không thể tạo file PNG từ canvas.'));
        return;
      }
      blob
        .arrayBuffer()
        .then((buf) => resolve(new Uint8Array(buf)))
        .catch(reject);
    }, 'image/png');
  });
}

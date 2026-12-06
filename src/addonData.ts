export interface AddonTextFile {
  path: string;
  content: string;
}

export const TEXT_FILES: AddonTextFile[] = [
  {
    path: 'BP/manifest.json',
    content: `{
  "format_version": 2,
  "header": {
    "name": "Kiem Dau Tien BP",
    "description": "Kiem Lua",
    "uuid": "3f6c1a52-8b7e-4d19-a2c4-5e9d0b7f1a36",
    "version": [1, 0, 0],
    "min_engine_version": [1, 21, 0]
  },
  "modules": [
    {
      "type": "data",
      "uuid": "9a2e4c71-5d38-4f60-b1e7-c3a8d6f20b94",
      "version": [1, 0, 0]
    }
  ]
}
`,
  },
  {
    path: 'BP/items/kiem_lua.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:kiem_lua",
      "menu_category": {
        "category": "equipment",
        "group": "itemGroup.name.sword"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "kiem_lua"
        }
      },
      "minecraft:display_name": {
        "value": "Kiem Lua"
      },
      "minecraft:max_stack_size": 1,
      "minecraft:hand_equipped": true,
      "minecraft:damage": 8,
      "minecraft:durability": {
        "max_durability": 2341
      },
      "minecraft:fire_resistant": {
        "value": true
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      }
    }
  }
}
`,
  },
  {
    path: 'BP/recipes/kiem_lua_recipe.json',
    content: `{
  "format_version": "1.20.10",
  "minecraft:recipe_shaped": {
    "description": {
      "identifier": "kiem:kiem_lua_recipe"
    },
    "tags": ["crafting_table"],
    "pattern": [
      "FFM",
      "GMF",
      "WGN"
    ],
    "key": {
      "F": { "item": "minecraft:fire_charge" },
      "M": { "item": "minecraft:magma" },
      "G": { "item": "minecraft:gold_block" },
      "W": { "tag": "minecraft:planks" },
      "N": { "item": "minecraft:nether_star" }
    },
    "unlock": [
      { "item": "minecraft:fire_charge" }
    ],
    "result": {
      "item": "kiem:kiem_lua"
    }
  }
}
`,
  },
  {
    path: 'RP/manifest.json',
    content: `{
  "format_version": 2,
  "header": {
    "name": "Kiem Dau Tien RP",
    "description": "Hinh anh Kiem Lua",
    "uuid": "b7d41e08-2c95-4a63-8f1d-6e0a93c5d247",
    "version": [1, 0, 0],
    "min_engine_version": [1, 21, 0]
  },
  "modules": [
    {
      "type": "resources",
      "uuid": "e1a86f34-7b0c-4592-9d3e-48c2f5a7b160",
      "version": [1, 0, 0]
    }
  ]
}
`,
  },
  {
    path: 'RP/textures/item_texture.json',
    content: `{
  "resource_pack_name": "kiem_dau_tien",
  "texture_name": "atlas.items",
  "texture_data": {
    "kiem_lua": {
      "textures": "textures/items/kiem_lua"
    }
  }
}
`,
  },
];

export const TEXTURE_PATH = 'RP/textures/items/kiem_lua.png';

// 16x16 pixel art grid (bottom-left gold hilt -> top-right red-orange-yellow flame blade)
// '.' = transparent
// 'd' = dark gold (#8A5400)
// 'g' = mid gold (#D99B16)
// 'l' = bright gold (#FFE047)
// 'r' = deep crimson red (#B81D13)
// 'R' = fiery red (#E03118)
// 'o' = bright orange (#FF6B1A)
// 'O' = light orange (#FF981A)
// 'y' = bright yellow (#FFE633)
// 'Y' = hot core yellow (#FFF59D)
const SWORD_PIXELS: string[] = [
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
];

const PALETTE: Record<string, string> = {
  d: '#8A5400',
  g: '#D99B16',
  l: '#FFE047',
  r: '#B81D13',
  R: '#E03118',
  o: '#FF6B1A',
  O: '#FF981A',
  y: '#FFE633',
  Y: '#FFF59D',
};

export function drawDefaultSwordOnCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, 16, 16);

  for (let y = 0; y < 16; y++) {
    const row = SWORD_PIXELS[y];
    for (let x = 0; x < 16; x++) {
      const ch = row[x];
      const color = PALETTE[ch];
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

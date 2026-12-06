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
    },
    {
      "type": "script",
      "language": "javascript",
      "uuid": "c4f9b218-6e3a-4b8d-91c7-2d5a8f0e4b12",
      "version": [1, 0, 0],
      "entry": "scripts/main.js"
    }
  ],
  "dependencies": [
    {
      "module_name": "@minecraft/server",
      "version": "2.14.0-beta"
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
      "minecraft:damage": 9,
      "minecraft:durability": {
        "max_durability": 2340
      },
      "minecraft:fire_resistant": {
        "value": true
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      },
      "minecraft:repairable": {
        "repair_items": [
          {
            "items": [
              "kiem:kiem_lua"
            ],
            "repair_amount": "context.other->q.remaining_durability + 0.05 * context.other->q.max_durability"
          }
        ]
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
    path: 'BP/scripts/main.js',
    content: `import {
  EntityComponentTypes,
  EntityDamageCause,
  EquipmentSlot,
  Player,
  system,
  world,
} from "@minecraft/server";

const SWORD_ID = "kiem:kiem_lua";
const RING_RADIUS = 4;
const RING_DURATION_TICKS = 5 * 20;
const RING_COOLDOWN_TICKS = 15 * 20;
const RING_DAMAGE = 2;
const BURN_SECONDS = 2;

// Lưu thời điểm hết hồi chiêu và vòng lửa đang bật theo player.id
const cooldownUntilTick = new Map();
const activeRings = new Map();

// Kiểm tra người chơi đang cầm kiếm lửa ở tay chính
function isHoldingFlameSword(player) {
  const equippable = player.getComponent(EntityComponentTypes.Equippable);
  if (!equippable) return false;
  const mainhand = equippable.getEquipment(EquipmentSlot.Mainhand);
  return mainhand?.typeId === SWORD_ID;
}

// Chỉ chọn sinh vật sống (loại trừ vật phẩm rơi, ngọc kinh nghiệm, giá đỡ giáp)
function isLivingEntity(entity) {
  if (!entity || !entity.isValid) return false;
  if (
    entity.typeId === "minecraft:item" ||
    entity.typeId === "minecraft:xp_orb" ||
    entity.typeId === "minecraft:armor_stand"
  ) {
    return false;
  }
  const health = entity.getComponent(EntityComponentTypes.Health);
  return Boolean(health && health.currentValue > 0);
}

// 1. Thiêu đốt 2 giây khi đánh trúng sinh vật sống bằng kiếm lửa
world.afterEvents.entityHitEntity.subscribe((event) => {
  const { damagingEntity, hitEntity } = event;
  if (!(damagingEntity instanceof Player)) return;
  if (!hitEntity || hitEntity.id === damagingEntity.id) return;
  if (!isHoldingFlameSword(damagingEntity)) return;
  if (!isLivingEntity(hitEntity)) return;

  try {
    hitEntity.setOnFire(BURN_SECONDS, true);
  } catch {
    // Bỏ qua nếu thực thể vừa biến mất hoặc không hợp lệ
  }
});

// 2. Kích hoạt Hỏa Luân khi chạm dùng kiếm lửa
world.afterEvents.itemUse.subscribe((event) => {
  const { source, itemStack } = event;
  if (!(source instanceof Player)) return;
  if (itemStack?.typeId !== SWORD_ID) return;

  const now = system.currentTick;
  const untilTick = cooldownUntilTick.get(source.id) ?? 0;

  if (now < untilTick) {
    const remainingSeconds = Math.ceil((untilTick - now) / 20);
    source.onScreenDisplay.setActionBar(
      \`Hồi chiêu Hỏa Luân: \${remainingSeconds} giây\`
    );
    return;
  }

  cooldownUntilTick.set(source.id, now + RING_COOLDOWN_TICKS);
  activeRings.set(source.id, {
    player: source,
    endTick: now + RING_DURATION_TICKS,
    nextDamageTick: now,
  });
});

// Tắt vòng lửa ngay khi người dùng chết hoặc thoát game
world.afterEvents.entityDie.subscribe((event) => {
  activeRings.delete(event.deadEntity.id);
});

world.afterEvents.playerLeave.subscribe((event) => {
  activeRings.delete(event.playerId);
});

// Vòng lặp cập nhật hạt lửa (mỗi 4 tick) và gây sát thương mỗi giây
system.runInterval(() => {
  if (activeRings.size === 0) return;
  const now = system.currentTick;

  for (const [playerId, ring] of activeRings.entries()) {
    const owner = ring.player;
    const health = owner.isValid
      ? owner.getComponent(EntityComponentTypes.Health)
      : undefined;

    if (!owner.isValid || !health || health.currentValue <= 0 || now >= ring.endTick) {
      activeRings.delete(playerId);
      continue;
    }

    const center = owner.location;
    const dim = owner.dimension;

    // Vẽ vòng tròn hạt lửa bán kính 4 ô bám theo người chơi
    const particleCount = 20;
    const spin = (now * 0.15) % (Math.PI * 2);
    for (let i = 0; i < particleCount; i++) {
      const angle = spin + (i / particleCount) * Math.PI * 2;
      const x = center.x + Math.cos(angle) * RING_RADIUS;
      const z = center.z + Math.sin(angle) * RING_RADIUS;
      try {
        dim.spawnParticle("minecraft:basic_flame_particle", {
          x,
          y: center.y + 0.25,
          z,
        });
      } catch {
        // Bỏ qua nếu tọa độ nằm ngoài giới hạn chiều không gian
      }
    }

    // Mỗi 20 tick (1 giây) gây 2 sát thương lửa và đốt mọi sinh vật trong vòng (trừ người dùng)
    if (now >= ring.nextDamageTick) {
      ring.nextDamageTick += 20;

      const entities = dim.getEntities({
        location: center,
        maxDistance: RING_RADIUS,
        excludeTypes: ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand"],
      });

      for (const target of entities) {
        if (target.id === owner.id) continue;
        if (!isLivingEntity(target)) continue;

        try {
          target.applyDamage(RING_DAMAGE, {
            cause: EntityDamageCause.fire,
            damagingEntity: owner,
          });
          target.setOnFire(BURN_SECONDS, true);
        } catch {
          // Bỏ qua nếu thực thể không nhận sát thương được
        }
      }
    }
  }
}, 4);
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

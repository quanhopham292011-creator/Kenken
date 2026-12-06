import { LOOT_TABLE_FILES } from './lootTables';
export {
  SWORD_SPRITES,
  canvasToPngBytes,
  drawSwordSpriteOnCanvas,
  type SwordSpriteSpec,
} from './swordSprites';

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
    path: 'BP/items/kiem_bang.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:kiem_bang",
      "menu_category": {
        "category": "equipment",
        "group": "itemGroup.name.sword"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "kiem_bang"
        }
      },
      "minecraft:display_name": {
        "value": "Kiếm Băng"
      },
      "minecraft:max_stack_size": 1,
      "minecraft:hand_equipped": true,
      "minecraft:damage": 8,
      "minecraft:durability": {
        "max_durability": 1800
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      },
      "minecraft:repairable": {
        "repair_items": [
          {
            "items": [
              "kiem:kiem_bang"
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
    path: 'BP/items/katana.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:katana",
      "menu_category": {
        "category": "equipment",
        "group": "itemGroup.name.sword"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "katana"
        }
      },
      "minecraft:display_name": {
        "value": "Katana"
      },
      "minecraft:max_stack_size": 1,
      "minecraft:hand_equipped": true,
      "minecraft:damage": 7,
      "minecraft:durability": {
        "max_durability": 1100
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      },
      "minecraft:repairable": {
        "repair_items": [
          {
            "items": [
              "kiem:katana"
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
    path: 'BP/items/yoru.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:yoru",
      "menu_category": {
        "category": "equipment",
        "group": "itemGroup.name.sword"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "yoru"
        }
      },
      "minecraft:display_name": {
        "value": "Hắc Kiếm Yoru"
      },
      "minecraft:max_stack_size": 1,
      "minecraft:hand_equipped": true,
      "minecraft:damage": 12,
      "minecraft:durability": {
        "max_durability": 3000
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      },
      "minecraft:repairable": {
        "repair_items": [
          {
            "items": [
              "kiem:yoru"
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
    path: 'BP/items/florentino.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:florentino",
      "menu_category": {
        "category": "equipment",
        "group": "itemGroup.name.sword"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "florentino"
        }
      },
      "minecraft:display_name": {
        "value": "Thanh Kiếm Florentino"
      },
      "minecraft:max_stack_size": 1,
      "minecraft:hand_equipped": true,
      "minecraft:damage": 5,
      "minecraft:durability": {
        "max_durability": 1100
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      },
      "minecraft:repairable": {
        "repair_items": [
          {
            "items": [
              "kiem:florentino"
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
    path: 'BP/recipes/kiem_bang_recipe.json',
    content: `{
  "format_version": "1.20.10",
  "minecraft:recipe_shaped": {
    "description": {
      "identifier": "kiem:kiem_bang_recipe"
    },
    "tags": ["crafting_table"],
    "pattern": [
      " B ",
      "BDB",
      " S "
    ],
    "key": {
      "B": { "item": "minecraft:blue_ice" },
      "D": { "item": "minecraft:diamond" },
      "S": { "item": "minecraft:stick" }
    },
    "unlock": [
      { "item": "minecraft:blue_ice" }
    ],
    "result": {
      "item": "kiem:kiem_bang"
    }
  }
}
`,
  },
  {
    path: 'BP/recipes/katana_recipe.json',
    content: `{
  "format_version": "1.20.10",
  "minecraft:recipe_shaped": {
    "description": {
      "identifier": "kiem:katana_recipe"
    },
    "tags": ["crafting_table"],
    "pattern": [
      "I  ",
      " I ",
      " SI"
    ],
    "key": {
      "I": { "item": "minecraft:iron_ingot" },
      "S": { "item": "minecraft:stick" }
    },
    "unlock": [
      { "item": "minecraft:iron_ingot" }
    ],
    "result": {
      "item": "kiem:katana"
    }
  }
}
`,
  },
  {
    path: 'BP/recipes/yoru_recipe.json',
    content: `{
  "format_version": "1.20.10",
  "minecraft:recipe_shaped": {
    "description": {
      "identifier": "kiem:yoru_recipe"
    },
    "tags": ["crafting_table"],
    "pattern": [
      "DND",
      " T ",
      " S "
    ],
    "key": {
      "D": { "item": "minecraft:diamond" },
      "N": { "item": "minecraft:nether_star" },
      "T": { "item": "minecraft:netherite_ingot" },
      "S": { "item": "minecraft:stick" }
    },
    "unlock": [
      { "item": "minecraft:nether_star" }
    ],
    "result": {
      "item": "kiem:yoru"
    }
  }
}
`,
  },
  {
    path: 'BP/recipes/florentino_recipe.json',
    content: `{
  "format_version": "1.20.10",
  "minecraft:recipe_shaped": {
    "description": {
      "identifier": "kiem:florentino_recipe"
    },
    "tags": ["crafting_table"],
    "pattern": [
      "I  ",
      " D ",
      " SI"
    ],
    "key": {
      "I": { "item": "minecraft:iron_ingot" },
      "D": { "item": "minecraft:diamond" },
      "S": { "item": "minecraft:stick" }
    },
    "unlock": [
      { "item": "minecraft:diamond" }
    ],
    "result": {
      "item": "kiem:florentino"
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

// Định danh 4 thanh kiếm
const FIRE_SWORD_ID = "kiem:kiem_lua";
const ICE_SWORD_ID = "kiem:kiem_bang";
const KATANA_ID = "kiem:katana";
const YORU_ID = "kiem:yoru";

// Thông số Kiếm Lửa (giữ nguyên)
const RING_RADIUS = 4;
const RING_DURATION_TICKS = 5 * 20;
const RING_COOLDOWN_TICKS = 15 * 20;
const RING_DAMAGE = 2;
const HIT_BURN_SECONDS = 4;
const RING_BURN_SECONDS = 3;

// Thông số Kiếm Băng
const ICE_HIT_SLOW_TICKS = 3 * 20;
const ICE_WAVE_RADIUS = 4;
const ICE_WAVE_DAMAGE = 4;
const ICE_FREEZE_TICKS = 2 * 20;
const ICE_COOLDOWN_TICKS = 15 * 20;

// Thông số Katana
const KATANA_RANGE = 5;
const KATANA_DAMAGE = 10;
const KATANA_COOLDOWN_TICKS = 12 * 20;

// Thông số Hắc Kiếm Yoru
const YORU_RANGE = 8;
const YORU_DAMAGE = 16;
const YORU_COOLDOWN_TICKS = 20 * 20;

// Hồi chiêu riêng cho từng kỹ năng theo player.id
const fireCooldownUntilTick = new Map();
const iceCooldownUntilTick = new Map();
const katanaCooldownUntilTick = new Map();
const yoruCooldownUntilTick = new Map();

// Trạng thái kỹ năng đang hoạt động
const activeRings = new Map();
const activeSlashes = [];

function getMainhandItemId(player) {
  const equippable = player.getComponent(EntityComponentTypes.Equippable);
  if (!equippable) return undefined;
  return equippable.getEquipment(EquipmentSlot.Mainhand)?.typeId;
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

// Kiểm tra hồi chiêu chung cho mọi kỹ năng
function checkAndConsumeCooldown(cooldownMap, player, cooldownTicks, skillName) {
  const now = system.currentTick;
  const untilTick = cooldownMap.get(player.id) ?? 0;

  if (now < untilTick) {
    const remainingSeconds = Math.ceil((untilTick - now) / 20);
    player.onScreenDisplay.setActionBar(
      \`Hồi chiêu \${skillName}: \${remainingSeconds} giây\`
    );
    return false;
  }

  cooldownMap.set(player.id, now + cooldownTicks);
  return true;
}

// Tính khoảng cách tới khối rắn đầu tiên theo hướng nhìn (tránh xuyên tường)
function getMaxUnobstructedDistance(dimension, origin, direction, maxDistance) {
  try {
    const hit = dimension.getBlockFromRay(origin, direction, {
      maxDistance,
      includePassableBlocks: false,
      includeLiquidBlocks: false,
    });
    if (!hit) return maxDistance;

    const hitWorldX = hit.block.location.x + hit.faceLocation.x;
    const hitWorldY = hit.block.location.y + hit.faceLocation.y;
    const hitWorldZ = hit.block.location.z + hit.faceLocation.z;
    const dist = Math.hypot(
      hitWorldX - origin.x,
      hitWorldY - origin.y,
      hitWorldZ - origin.z
    );
    return Math.max(0, Math.min(maxDistance, dist - 0.3));
  } catch {
    return maxDistance;
  }
}

// Kiểm tra có tường chắn giữa 2 điểm hay không
function hasWallBetween(dimension, fromPos, toPos) {
  const dx = toPos.x - fromPos.x;
  const dy = toPos.y - fromPos.y;
  const dz = toPos.z - fromPos.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 0.25) return false;

  const dir = { x: dx / dist, y: dy / dist, z: dz / dist };
  try {
    const hit = dimension.getBlockFromRay(fromPos, dir, {
      maxDistance: dist,
      includePassableBlocks: false,
      includeLiquidBlocks: false,
    });
    return Boolean(hit);
  } catch {
    return false;
  }
}

function isRingActive(playerId, ring, now) {
  const owner = ring.player;
  const health = owner.isValid
    ? owner.getComponent(EntityComponentTypes.Health)
    : undefined;

  if (!owner.isValid || !health || health.currentValue <= 0 || now >= ring.endTick) {
    activeRings.delete(playerId);
    return false;
  }
  return true;
}

// Đánh thường: Kiếm Lửa (đốt 4 giây) và Kiếm Băng (làm chậm 3 giây)
world.afterEvents.entityHitEntity.subscribe((event) => {
  const { damagingEntity, hitEntity } = event;
  if (!(damagingEntity instanceof Player)) return;
  if (!hitEntity || hitEntity.id === damagingEntity.id) return;
  if (!isLivingEntity(hitEntity)) return;

  const heldId = getMainhandItemId(damagingEntity);
  if (heldId === FIRE_SWORD_ID) {
    try {
      hitEntity.setOnFire(HIT_BURN_SECONDS, true);
    } catch {
      // Bỏ qua nếu thực thể không hợp lệ
    }
  } else if (heldId === ICE_SWORD_ID) {
    try {
      hitEntity.addEffect("slowness", ICE_HIT_SLOW_TICKS, {
        amplifier: 1,
        showParticles: true,
      });
    } catch {
      // Bỏ qua nếu thực thể miễn nhiễm hiệu ứng
    }
  }
});

// Kỹ năng Băng Chấn (Kiếm Băng)
function castIceShockwave(player) {
  if (!checkAndConsumeCooldown(iceCooldownUntilTick, player, ICE_COOLDOWN_TICKS, "Băng Chấn")) {
    return;
  }

  const center = player.location;
  const dim = player.dimension;

  // Vẽ sóng băng 2 vòng hạt nhẹ cho điện thoại
  const rings = [
    { radius: 2, count: 12 },
    { radius: ICE_WAVE_RADIUS, count: 20 },
  ];
  for (const r of rings) {
    for (let i = 0; i < r.count; i++) {
      const angle = (i / r.count) * Math.PI * 2;
      const x = center.x + Math.cos(angle) * r.radius;
      const z = center.z + Math.sin(angle) * r.radius;
      try {
        dim.spawnParticle(
          i % 2 === 0 ? "minecraft:snowflake_particle" : "minecraft:blue_flame_particle",
          { x, y: center.y + 0.35, z }
        );
      } catch {
        // Bỏ qua nếu tọa độ ngoài giới hạn
      }
    }
  }

  const targets = dim.getEntities({
    location: center,
    maxDistance: ICE_WAVE_RADIUS,
    excludeTypes: ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand"],
  });

  for (const target of targets) {
    if (target.id === player.id) continue;
    if (!isLivingEntity(target)) continue;

    try {
      target.applyDamage(ICE_WAVE_DAMAGE, {
        cause: EntityDamageCause.freezing,
        damagingEntity: player,
      });
      // Bedrock Script API không có hàm đóng băng tuyết trực tiếp -> dùng Slowness mức cao 2 giây
      target.addEffect("slowness", ICE_FREEZE_TICKS, {
        amplifier: 10,
        showParticles: true,
      });
    } catch {
      // Bỏ qua nếu thực thể không nhận sát thương
    }
  }
}

// Kỹ năng Nhất Thiểm (Katana)
function castKatanaDash(player) {
  if (!checkAndConsumeCooldown(katanaCooldownUntilTick, player, KATANA_COOLDOWN_TICKS, "Nhất Thiểm")) {
    return;
  }

  const dim = player.dimension;
  const eyeLoc = player.getHeadLocation();
  const feetLoc = player.location;
  const dir = player.getViewDirection();

  const maxSlashDist = getMaxUnobstructedDistance(dim, eyeLoc, dir, KATANA_RANGE);
  const hitIds = new Set();

  // Chém dọc theo tia phía trước, dừng trước tường
  const stepSize = 0.8;
  for (let d = stepSize; d <= Math.max(stepSize, maxSlashDist); d += stepSize) {
    const dist = Math.min(d, maxSlashDist);
    const point = {
      x: eyeLoc.x + dir.x * dist,
      y: eyeLoc.y + dir.y * dist,
      z: eyeLoc.z + dir.z * dist,
    };

    if (Math.abs(dist - Math.round(dist)) < 0.45) {
      try {
        dim.spawnParticle("minecraft:critical_hit_emitter", point);
      } catch {
        // Bỏ qua nếu ngoài giới hạn
      }
    }

    const nearby = dim.getEntities({
      location: point,
      maxDistance: 1.6,
      excludeTypes: ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand"],
    });

    for (const target of nearby) {
      if (target.id === player.id || hitIds.has(target.id)) continue;
      if (!isLivingEntity(target)) continue;

      const targetCenter = {
        x: target.location.x,
        y: target.location.y + 0.9,
        z: target.location.z,
      };
      if (hasWallBetween(dim, eyeLoc, targetCenter)) continue;

      hitIds.add(target.id);
      try {
        target.applyDamage(KATANA_DAMAGE, {
          cause: EntityDamageCause.entityAttack,
          damagingEntity: player,
        });
      } catch {
        // Bỏ qua nếu không thể gây sát thương
      }
    }

    if (dist >= maxSlashDist) break;
  }

  // Lướt nhanh theo hướng ngang, không xuyên tường và không kẹt khối
  const horizLen = Math.hypot(dir.x, dir.z);
  if (horizLen > 0.05) {
    const hDir = { x: dir.x / horizLen, y: 0, z: dir.z / horizLen };
    const waistOrigin = { x: feetLoc.x, y: feetLoc.y + 0.9, z: feetLoc.z };
    const safeHorizMax = Math.min(
      maxSlashDist,
      getMaxUnobstructedDistance(dim, waistOrigin, hDir, KATANA_RANGE)
    );

    for (let d = Math.floor(safeHorizMax * 2) / 2; d >= 1; d -= 0.5) {
      const dest = {
        x: feetLoc.x + hDir.x * d,
        y: feetLoc.y,
        z: feetLoc.z + hDir.z * d,
      };
      try {
        if (player.tryTeleport(dest, { checkForBlocks: true })) {
          break;
        }
      } catch {
        // Thử khoảng cách ngắn hơn nếu bị vướng
      }
    }
  }
}

// Kỹ năng Hắc Nguyệt Trảm (Hắc Kiếm Yoru)
function castYoruSlash(player) {
  if (!checkAndConsumeCooldown(yoruCooldownUntilTick, player, YORU_COOLDOWN_TICKS, "Hắc Nguyệt Trảm")) {
    return;
  }

  const eyeLoc = player.getHeadLocation();
  const origin = { x: eyeLoc.x, y: eyeLoc.y - 0.3, z: eyeLoc.z };
  const dir = player.getViewDirection();
  const horizLen = Math.hypot(dir.x, dir.z);
  const right =
    horizLen > 0.001
      ? { x: -dir.z / horizLen, y: 0, z: dir.x / horizLen }
      : { x: 1, y: 0, z: 0 };

  activeSlashes.push({
    owner: player,
    ownerId: player.id,
    dimension: player.dimension,
    origin,
    dir,
    right,
    step: 0,
    maxSteps: YORU_RANGE,
    hitIds: new Set(),
  });
}

// Kích hoạt kỹ năng khi chạm dùng kiếm
world.afterEvents.itemUse.subscribe((event) => {
  const { source, itemStack } = event;
  if (!(source instanceof Player) || !itemStack) return;

  const id = itemStack.typeId;
  if (id === FIRE_SWORD_ID) {
    if (!checkAndConsumeCooldown(fireCooldownUntilTick, source, RING_COOLDOWN_TICKS, "Hỏa Luân")) {
      return;
    }
    const now = system.currentTick;
    activeRings.set(source.id, {
      player: source,
      endTick: now + RING_DURATION_TICKS,
      hitsDone: 0,
    });
  } else if (id === ICE_SWORD_ID) {
    castIceShockwave(source);
  } else if (id === KATANA_ID) {
    castKatanaDash(source);
  } else if (id === YORU_ID) {
    castYoruSlash(source);
  }
});

// Dọn vòng lửa và kiếm khí khi người chơi chết hoặc thoát game
world.afterEvents.entityDie.subscribe((event) => {
  activeRings.delete(event.deadEntity.id);
});

world.afterEvents.playerLeave.subscribe((event) => {
  activeRings.delete(event.playerId);
  for (let i = activeSlashes.length - 1; i >= 0; i--) {
    if (activeSlashes[i].ownerId === event.playerId) {
      activeSlashes.splice(i, 1);
    }
  }
});

// Vòng lặp Kiếm Lửa 1 (mỗi 4 tick): chỉ vẽ hiệu ứng hạt lửa
system.runInterval(() => {
  if (activeRings.size === 0) return;
  const now = system.currentTick;

  for (const [playerId, ring] of activeRings.entries()) {
    if (!isRingActive(playerId, ring, now)) continue;

    const owner = ring.player;
    const center = owner.location;
    const dim = owner.dimension;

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
        // Bỏ qua nếu ngoài giới hạn
      }
    }
  }
}, 4);

// Vòng lặp Kiếm Lửa 2 (mỗi 20 tick = 1 giây): gây 2 sát thương lửa và đốt 3 giây
system.runInterval(() => {
  if (activeRings.size === 0) return;
  const now = system.currentTick;

  for (const [playerId, ring] of activeRings.entries()) {
    const owner = ring.player;
    const health = owner.isValid
      ? owner.getComponent(EntityComponentTypes.Health)
      : undefined;

    if (!owner.isValid || !health || health.currentValue <= 0) {
      activeRings.delete(playerId);
      continue;
    }

    if (now > ring.endTick || ring.hitsDone >= 5) {
      if (now >= ring.endTick) {
        activeRings.delete(playerId);
      }
      continue;
    }

    ring.hitsDone += 1;
    const center = owner.location;
    const dim = owner.dimension;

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
        target.setOnFire(RING_BURN_SECONDS, true);
      } catch {
        // Bỏ qua nếu thực thể không nhận sát thương
      }
    }

    if (now >= ring.endTick) {
      activeRings.delete(playerId);
    }
  }
}, 20);

// Vòng lặp kiếm khí Hắc Nguyệt Trảm (chỉ chạy khi có đường chém đang bay)
system.runInterval(() => {
  if (activeSlashes.length === 0) return;

  for (let i = activeSlashes.length - 1; i >= 0; i--) {
    const slash = activeSlashes[i];
    if (!slash.owner.isValid || slash.step >= slash.maxSteps) {
      activeSlashes.splice(i, 1);
      continue;
    }

    const prevPos = {
      x: slash.origin.x + slash.dir.x * slash.step,
      y: slash.origin.y + slash.dir.y * slash.step,
      z: slash.origin.z + slash.dir.z * slash.step,
    };

    // Dừng ngay nếu gặp tường chắn phía trước (không xuyên tường)
    try {
      const wallHit = slash.dimension.getBlockFromRay(prevPos, slash.dir, {
        maxDistance: 1.05,
        includePassableBlocks: false,
        includeLiquidBlocks: false,
      });
      if (wallHit) {
        activeSlashes.splice(i, 1);
        continue;
      }
    } catch {
      activeSlashes.splice(i, 1);
      continue;
    }

    slash.step += 1;
    const currPos = {
      x: slash.origin.x + slash.dir.x * slash.step,
      y: slash.origin.y + slash.dir.y * slash.step,
      z: slash.origin.z + slash.dir.z * slash.step,
    };

    // Vẽ hình trăng khuyết đen tím
    const offsets = [-1.2, -0.6, 0, 0.6, 1.2];
    for (const offset of offsets) {
      const curveBack = 0.22 * offset * offset;
      const px = currPos.x + slash.right.x * offset - slash.dir.x * curveBack;
      const py = currPos.y;
      const pz = currPos.z + slash.right.z * offset - slash.dir.z * curveBack;
      try {
        slash.dimension.spawnParticle("minecraft:obsidian_glow_dust_particle", {
          x: px,
          y: py,
          z: pz,
        });
        if (offset === -0.6 || offset === 0 || offset === 0.6) {
          slash.dimension.spawnParticle("minecraft:dragon_breath_trail", {
            x: px,
            y: py,
            z: pz,
          });
        }
      } catch {
        // Bỏ qua nếu ngoài giới hạn
      }
    }

    // Đánh trúng nhiều sinh vật trong phạm vi kiếm khí, mỗi mục tiêu 1 lần
    const targets = slash.dimension.getEntities({
      location: currPos,
      maxDistance: 2.2,
      excludeTypes: ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand"],
    });

    for (const target of targets) {
      if (target.id === slash.ownerId || slash.hitIds.has(target.id)) continue;
      if (!isLivingEntity(target)) continue;

      const targetCenter = {
        x: target.location.x,
        y: target.location.y + 0.9,
        z: target.location.z,
      };
      if (hasWallBetween(slash.dimension, prevPos, targetCenter)) continue;

      slash.hitIds.add(target.id);
      try {
        target.applyDamage(YORU_DAMAGE, {
          cause: EntityDamageCause.entityAttack,
          damagingEntity: slash.owner,
        });
      } catch {
        // Bỏ qua nếu không thể gây sát thương
      }
    }

    if (slash.step >= slash.maxSteps) {
      activeSlashes.splice(i, 1);
    }
  }
}, 1);
`,
  },
  ...LOOT_TABLE_FILES,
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
    },
    "kiem_bang": {
      "textures": "textures/items/kiem_bang"
    },
    "katana": {
      "textures": "textures/items/katana"
    },
    "yoru": {
      "textures": "textures/items/yoru"
    },
    "florentino": {
      "textures": "textures/items/florentino"
    }
  }
}
`,
  },
];

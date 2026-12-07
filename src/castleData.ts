export interface AddonTextFileLike {
  path: string;
  content: string;
}

export const CASTLE_BP_RP_FILES: AddonTextFileLike[] = [
  {
    path: 'BP/items/saber.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:saber",
      "menu_category": {
        "category": "equipment",
        "group": "itemGroup.name.sword"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "saber"
        }
      },
      "minecraft:display_name": {
        "value": "Saber"
      },
      "minecraft:max_stack_size": 1,
      "minecraft:hand_equipped": true,
      "minecraft:damage": 13,
      "minecraft:durability": {
        "max_durability": 3600
      },
      "minecraft:enchantable": {
        "value": 10,
        "slot": "sword"
      },
      "minecraft:repairable": {
        "repair_items": [
          {
            "items": [
              "kiem:saber"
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
    path: 'BP/entities/boss_xanh.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:entity": {
    "description": {
      "identifier": "kiem:boss_xanh",
      "is_spawnable": true,
      "is_summonable": true,
      "is_experimental": false
    },
    "components": {
      "minecraft:type_family": {
        "family": ["boss_xanh", "boss", "mob"]
      },
      "minecraft:collision_box": {
        "width": 2.4,
        "height": 4.5
      },
      "minecraft:health": {
        "value": 1200,
        "max": 1200
      },
      "minecraft:attack": {
        "damage": 16
      },
      "minecraft:follow_range": {
        "value": 48
      },
      "minecraft:movement": {
        "value": 0.28
      },
      "minecraft:knockback_resistance": {
        "value": 1.0
      },
      "minecraft:movement.basic": {},
      "minecraft:jump.static": {},
      "minecraft:navigation.walk": {
        "avoid_water": true,
        "can_path_over_water": true,
        "avoid_damage_blocks": true
      },
      "minecraft:physics": {},
      "minecraft:pushable": {
        "is_pushable": true,
        "is_pushable_by_piston": true
      },
      "minecraft:persistent": {},
      "minecraft:nameable": {},
      "minecraft:loot": {
        "table": "loot_tables/entities/boss_xanh.json"
      },
      "minecraft:conditional_bandwidth_optimization": {},
      "minecraft:behavior.float": {
        "priority": 0
      },
      "minecraft:behavior.hurt_by_target": {
        "priority": 1,
        "entity_types": {
          "filters": {
            "test": "is_family",
            "subject": "other",
            "value": "player"
          }
        }
      },
      "minecraft:behavior.nearest_attackable_target": {
        "priority": 2,
        "must_see": false,
        "reselect_targets": true,
        "within_radius": 48.0,
        "entity_types": [
          {
            "filters": {
              "test": "is_family",
              "subject": "other",
              "value": "player"
            },
            "max_dist": 48
          }
        ]
      },
      "minecraft:behavior.melee_box_attack": {
        "priority": 3,
        "speed_multiplier": 1.1,
        "track_target": true
      },
      "minecraft:behavior.random_stroll": {
        "priority": 6,
        "speed_multiplier": 0.7
      },
      "minecraft:behavior.look_at_player": {
        "priority": 7,
        "look_distance": 12.0
      },
      "minecraft:behavior.random_look_around": {
        "priority": 8
      }
    }
  }
}
`,
  },
  {
    path: 'BP/entities/castle_marker.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:entity": {
    "description": {
      "identifier": "kiem:castle_marker",
      "is_spawnable": true,
      "is_summonable": true,
      "is_experimental": false
    },
    "components": {
      "minecraft:type_family": {
        "family": ["castle_marker"]
      },
      "minecraft:collision_box": {
        "width": 0.1,
        "height": 0.1
      },
      "minecraft:health": {
        "value": 1,
        "max": 1
      },
      "minecraft:physics": {
        "has_gravity": false,
        "has_collision": false
      },
      "minecraft:damage_sensor": {
        "triggers": {
          "cause": "all",
          "deals_damage": "no"
        }
      },
      "minecraft:conditional_bandwidth_optimization": {}
    }
  }
}
`,
  },
  {
    path: 'BP/loot_tables/entities/boss_xanh.json',
    content: `{
  "pools": [
    {
      "rolls": 1,
      "entries": [
        {
          "type": "item",
          "name": "kiem:saber",
          "weight": 1
        }
      ]
    }
  ]
}
`,
  },
  {
    path: 'RP/models/entity/boss_xanh.geo.json',
    content: `{
  "format_version": "1.12.0",
  "minecraft:geometry": [
    {
      "description": {
        "identifier": "geometry.boss_xanh",
        "texture_width": 128,
        "texture_height": 128,
        "visible_bounds_width": 4,
        "visible_bounds_height": 5.5,
        "visible_bounds_offset": [0, 2.25, 0]
      },
      "bones": [
        {
          "name": "body",
          "pivot": [0, 21, 0],
          "cubes": [
            {
              "origin": [-7, 16, -3.5],
              "size": [14, 5, 7],
              "uv": [62, 0]
            },
            {
              "origin": [-10, 21, -5],
              "size": [20, 15, 10],
              "uv": [0, 0]
            },
            {
              "origin": [-6, 33, -6],
              "size": [12, 3, 2],
              "uv": [62, 14]
            }
          ]
        },
        {
          "name": "head",
          "pivot": [0, 36, 0],
          "cubes": [
            {
              "origin": [-5, 36, -5],
              "size": [10, 10, 10],
              "uv": [0, 27]
            },
            {
              "origin": [-1.5, 45, -5.5],
              "size": [3, 3, 11],
              "uv": [42, 27]
            }
          ]
        },
        {
          "name": "leftArm",
          "pivot": [13.5, 33, 0],
          "cubes": [
            {
              "origin": [10, 30, -4.5],
              "size": [7, 7, 9],
              "uv": [72, 27],
              "mirror": true
            },
            {
              "origin": [10.5, 11, -3],
              "size": [6, 20, 6],
              "uv": [0, 49],
              "mirror": true
            }
          ]
        },
        {
          "name": "rightArm",
          "pivot": [-13.5, 33, 0],
          "cubes": [
            {
              "origin": [-17, 30, -4.5],
              "size": [7, 7, 9],
              "uv": [72, 27]
            },
            {
              "origin": [-16.5, 11, -3],
              "size": [6, 20, 6],
              "uv": [0, 49]
            }
          ]
        },
        {
          "name": "saber",
          "parent": "rightArm",
          "pivot": [-13.5, 12.5, -5],
          "cubes": [
            {
              "origin": [-14.5, 11.5, -6],
              "size": [2, 2, 7],
              "uv": [52, 49]
            },
            {
              "origin": [-15.5, 9.5, -8],
              "size": [4, 6, 2],
              "uv": [52, 60]
            },
            {
              "origin": [-14.5, 11.5, -19],
              "size": [2, 3, 11],
              "uv": [72, 49]
            },
            {
              "origin": [-14.5, 13, -25],
              "size": [2, 3, 7],
              "uv": [99, 49]
            }
          ]
        },
        {
          "name": "rightLeg",
          "pivot": [-5, 16, 0],
          "cubes": [
            {
              "origin": [-8, 0, -3],
              "size": [6, 16, 6],
              "uv": [26, 49]
            }
          ]
        },
        {
          "name": "leftLeg",
          "pivot": [5, 16, 0],
          "cubes": [
            {
              "origin": [2, 0, -3],
              "size": [6, 16, 6],
              "uv": [26, 49],
              "mirror": true
            }
          ]
        }
      ]
    }
  ]
}
`,
  },
  {
    path: 'RP/animations/boss_xanh.animation.json',
    content: `{
  "format_version": "1.8.0",
  "animations": {
    "animation.boss_xanh.look_at": {
      "loop": true,
      "bones": {
        "head": {
          "rotation": [
            "query.target_x_rotation",
            "query.target_y_rotation",
            0
          ]
        }
      }
    },
    "animation.boss_xanh.move": {
      "loop": true,
      "bones": {
        "leftLeg": {
          "rotation": [
            "math.cos(query.modified_distance_moved * 38.17) * 45.0 * query.modified_move_speed",
            0,
            0
          ]
        },
        "rightLeg": {
          "rotation": [
            "-math.cos(query.modified_distance_moved * 38.17) * 45.0 * query.modified_move_speed",
            0,
            0
          ]
        },
        "leftArm": {
          "rotation": [
            "-math.cos(query.modified_distance_moved * 38.17) * 35.0 * query.modified_move_speed",
            0,
            0
          ]
        },
        "rightArm": {
          "rotation": [
            "math.cos(query.modified_distance_moved * 38.17) * 28.0 * query.modified_move_speed",
            0,
            0
          ]
        }
      }
    },
    "animation.boss_xanh.attack": {
      "loop": true,
      "bones": {
        "body": {
          "rotation": [
            0,
            "math.sin(query.attack_time * 180.0) * 20.0",
            0
          ]
        },
        "leftArm": {
          "rotation": [
            "-math.sin(query.attack_time * 180.0) * 25.0",
            0,
            0
          ]
        },
        "rightArm": {
          "rotation": [
            "-math.sin(query.attack_time * 180.0) * 125.0",
            "-math.sin(query.attack_time * 180.0) * 24.0",
            "math.sin(query.attack_time * 180.0) * 10.0"
          ]
        },
        "saber": {
          "rotation": [
            "-math.sin(query.attack_time * 180.0) * 25.0",
            0,
            0
          ]
        }
      }
    }
  }
}
`,
  },
  {
    path: 'RP/entity/boss_xanh.entity.json',
    content: `{
  "format_version": "1.10.0",
  "minecraft:client_entity": {
    "description": {
      "identifier": "kiem:boss_xanh",
      "materials": {
        "default": "entity_alphatest"
      },
      "textures": {
        "default": "textures/entity/boss_xanh"
      },
      "geometry": {
        "default": "geometry.boss_xanh"
      },
      "spawn_egg": {
        "base_color": "#059669",
        "overlay_color": "#38BDF8"
      },
      "scripts": {
        "scale": "1.5",
        "animate": [
          "look_at",
          "move",
          {
            "attack": "query.attack_time > 0.0"
          }
        ]
      },
      "animations": {
        "look_at": "animation.boss_xanh.look_at",
        "move": "animation.boss_xanh.move",
        "attack": "animation.boss_xanh.attack"
      },
      "render_controllers": [
        "controller.render.default"
      ]
    }
  }
}
`,
  },
  {
    path: 'RP/entity/castle_marker.entity.json',
    content: `{
  "format_version": "1.10.0",
  "minecraft:client_entity": {
    "description": {
      "identifier": "kiem:castle_marker",
      "materials": {
        "default": "entity_alphatest"
      },
      "textures": {
        "default": "textures/entity/castle_marker"
      },
      "geometry": {
        "default": "geometry.humanoid.custom"
      },
      "spawn_egg": {
        "base_color": "#64748B",
        "overlay_color": "#FACC15"
      },
      "scripts": {
        "scale": "0.01"
      },
      "render_controllers": [
        "controller.render.default"
      ]
    }
  }
}
`,
  },
  {
    path: 'BP/scripts/castle.js',
    content: `import {
  BlockVolume,
  EntityComponentTypes,
  EntityDamageCause,
  Player,
  system,
  world,
} from "@minecraft/server";

const OVERWORLD_ID = "minecraft:overworld";
const DIMENSIONS = ["minecraft:overworld", "minecraft:nether", "minecraft:the_end"];

const CASTLE_MARKER_ID = "kiem:castle_marker";
const BOSS_TYPE_ID = "kiem:boss_xanh";

const CASTLES_PROP = "kiem:castles_v1";
const BOSS_ID_PROP = "kiem:boss_xanh_id";
const BOSS_DIM_PROP = "kiem:boss_xanh_dim";
const BOSS_POS_PROP = "kiem:boss_xanh_pos";

const EXPLORE_CHECK_TICKS = 200; // ~10 giây
const EXPLORE_SPAWN_CHANCE = 0.05; // 5%
const FIRST_CASTLE_SPAWN_MIN_DIST = 250;
const MIN_CASTLE_SPACING = 500;
const CANDIDATE_MIN_DIST = 48;
const CANDIDATE_MAX_DIST = 100;
const MAX_TERRAIN_HEIGHT_DIFF = 4;
const MAX_BLOCKS_PER_TICK = 280;
const SCAN_COLUMNS_PER_TICK = 32;
const CASTLE_HALF = 15; // 31x31 (-15..+15)

const pendingBossRemovalInfo = new Map();
let isSummoningBossXanh = false;
let warnedMissingTickingArea = false;

const buildQueue = [];
let activeBuild = null;
let activeExploreScan = null;
let buildIntervalId = undefined;
let exploreScanIntervalId = undefined;

// =========================================================================
// 1. QUẢN LÝ BOSS XANH (TỐI ĐA 1 BOSS TRONG THẾ GIỚI, KHÔNG KHÓA BỞI PROP CŨ)
// =========================================================================
function isBossAlive(ent) {
  if (!ent || !ent.isValid || ent.typeId !== BOSS_TYPE_ID) return false;
  try {
    const health = ent.getComponent(EntityComponentTypes.Health);
    if (health && health.currentValue <= 0) return false;
  } catch {
    // Bỏ qua nếu không đọc được thành phần máu
  }
  return true;
}

function saveBossState(entity) {
  if (!isBossAlive(entity)) return;
  world.setDynamicProperty(BOSS_ID_PROP, entity.id);
  world.setDynamicProperty(BOSS_DIM_PROP, entity.dimension.id);
  world.setDynamicProperty(BOSS_POS_PROP, entity.location);
}

function clearBossState() {
  world.setDynamicProperty(BOSS_ID_PROP, undefined);
  world.setDynamicProperty(BOSS_DIM_PROP, undefined);
  world.setDynamicProperty(BOSS_POS_PROP, undefined);
}

function getSafeBoss(id) {
  if (typeof id !== "string" || id.length === 0) return undefined;
  try {
    const ent = world.getEntity(id);
    if (isBossAlive(ent)) {
      return ent;
    }
  } catch {
    // Bỏ qua nếu ID không hợp lệ
  }
  return undefined;
}

function findLoadedBosses() {
  const list = [];
  for (const dimId of DIMENSIONS) {
    try {
      const dim = world.getDimension(dimId);
      const found = dim.getEntities({ type: BOSS_TYPE_ID });
      for (const e of found) {
        if (isBossAlive(e)) list.push(e);
      }
    } catch {
      // Bỏ qua nếu chiều chưa sẵn sàng
    }
  }
  return list;
}

function isBossChunkLoaded() {
  const dimId = world.getDynamicProperty(BOSS_DIM_PROP);
  const pos = world.getDynamicProperty(BOSS_POS_PROP);
  if (typeof dimId !== "string" || !pos || typeof pos !== "object") {
    return false;
  }
  try {
    const dim = world.getDimension(dimId);
    if (typeof dim.isChunkLoaded === "function") {
      return dim.isChunkLoaded(pos);
    }
    return Boolean(dim.getBlock(pos));
  } catch {
    return false;
  }
}

function formatDimensionName(dimId) {
  if (dimId === "minecraft:overworld") return "Overworld";
  if (dimId === "minecraft:nether") return "Nether";
  if (dimId === "minecraft:the_end") return "The End";
  return dimId || "không rõ";
}

function formatBossLocationText(boss) {
  const x = Math.floor(boss.location.x);
  const y = Math.floor(boss.location.y);
  const z = Math.floor(boss.location.z);
  const dimName = formatDimensionName(boss.dimension?.id);
  return \`(\${x}, \${y}, \${z}) ở \${dimName}\`;
}

function getConfirmedActiveBoss(excludeId) {
  const loaded = findLoadedBosses().filter((e) => e.id !== excludeId);
  const savedId = world.getDynamicProperty(BOSS_ID_PROP);

  if (loaded.length > 0) {
    const preferred =
      typeof savedId === "string" && savedId !== excludeId
        ? loaded.find((e) => e.id === savedId) ?? loaded[0]
        : loaded[0];
    if (!excludeId) {
      saveBossState(preferred);
    }
    return preferred;
  }

  if (typeof savedId === "string" && savedId.length > 0 && savedId !== excludeId) {
    const savedEntity = getSafeBoss(savedId);
    if (savedEntity) {
      if (!excludeId) {
        saveBossState(savedEntity);
      }
      return savedEntity;
    }
    if (isBossChunkLoaded()) {
      clearBossState();
    }
  }

  return undefined;
}

export function hasActiveBossXanh() {
  return Boolean(getConfirmedActiveBoss());
}

function notifyNearLocation(dimension, pos, message) {
  let sent = false;
  try {
    for (const p of world.getAllPlayers()) {
      if (!p || !p.isValid) continue;
      if (p.dimension.id !== dimension.id) continue;
      const dist = Math.hypot(
        p.location.x - pos.x,
        p.location.y - pos.y,
        p.location.z - pos.z
      );
      if (dist <= 64) {
        p.sendMessage(message);
        sent = true;
      }
    }
  } catch {
    // Bỏ qua
  }
  if (!sent) {
    try {
      world.sendMessage(message);
    } catch {
      // Bỏ qua
    }
  }
}

function reconcileBossOnReady() {
  const loaded = findLoadedBosses();
  const savedId = world.getDynamicProperty(BOSS_ID_PROP);

  if (loaded.length > 0) {
    const keeper = loaded.find((e) => e.id === savedId) ?? loaded[0];
    saveBossState(keeper);
    for (const e of loaded) {
      if (e.id !== keeper.id) {
        try {
          e.remove();
        } catch {
          // Bỏ qua
        }
      }
    }
    return;
  }

  if (typeof savedId === "string" && isBossChunkLoaded()) {
    clearBossState();
  }
}

world.afterEvents.entitySpawn.subscribe((event) => {
  const { entity } = event;
  if (!entity || !entity.isValid) return;

  if (entity.typeId === CASTLE_MARKER_ID) {
    handleCastleMarkerSpawn(entity);
    return;
  }

  if (entity.typeId !== BOSS_TYPE_ID) return;

  if (isSummoningBossXanh) {
    saveBossState(entity);
    return;
  }

  const existingBoss = getConfirmedActiveBoss(entity.id);
  if (existingBoss) {
    const dim = entity.dimension;
    const loc = { x: entity.location.x, y: entity.location.y, z: entity.location.z };
    const existingInfo = formatBossLocationText(existingBoss);
    try {
      entity.remove();
    } catch {
      // Bỏ qua
    }
    notifyNearLocation(
      dim,
      loc,
      \`Boss Xanh đã tồn tại tại \${existingInfo}! Chỉ có thể tồn tại tối đa 1 Boss Xanh.\`
    );
    return;
  }

  saveBossState(entity);
});

world.afterEvents.entityLoad.subscribe((event) => {
  const { entity } = event;
  if (!isBossAlive(entity)) return;

  const savedId = world.getDynamicProperty(BOSS_ID_PROP);
  if (typeof savedId === "string" && savedId === entity.id) {
    saveBossState(entity);
    const duplicates = findLoadedBosses().filter((e) => e.id !== entity.id);
    for (const dup of duplicates) {
      try {
        dup.remove();
      } catch {
        // Bỏ qua
      }
    }
    return;
  }

  const existingBoss = getConfirmedActiveBoss(entity.id);
  if (existingBoss) {
    try {
      entity.remove();
    } catch {
      // Bỏ qua
    }
    return;
  }

  saveBossState(entity);
});

world.afterEvents.entityDie.subscribe((event) => {
  const { deadEntity } = event;
  if (!deadEntity || deadEntity.typeId !== BOSS_TYPE_ID) return;

  cleanupBossSkillState(deadEntity.id);
  pendingBossRemovalInfo.delete(deadEntity.id);
  const savedId = world.getDynamicProperty(BOSS_ID_PROP);
  if (savedId === deadEntity.id || typeof savedId !== "string") {
    const remaining = findLoadedBosses().filter((e) => e.id !== deadEntity.id);
    if (remaining.length > 0) {
      saveBossState(remaining[0]);
    } else {
      clearBossState();
    }
  }
});

world.beforeEvents.entityRemove.subscribe((event) => {
  const { removedEntity } = event;
  if (!removedEntity || removedEntity.typeId !== BOSS_TYPE_ID) return;
  pendingBossRemovalInfo.set(removedEntity.id, {
    dimId: removedEntity.dimension.id,
    pos: {
      x: removedEntity.location.x,
      y: removedEntity.location.y,
      z: removedEntity.location.z,
    },
  });
});

world.afterEvents.entityRemove.subscribe((event) => {
  const removedId = event.removedEntityId;
  const info = pendingBossRemovalInfo.get(removedId);
  pendingBossRemovalInfo.delete(removedId);
  if (!info && event.typeId !== BOSS_TYPE_ID) return;

  cleanupBossSkillState(removedId);

  system.run(() => {
    if (world.getAllPlayers().length === 0) return;

    const savedId = world.getDynamicProperty(BOSS_ID_PROP);
    if (savedId !== removedId) return;
    if (getSafeBoss(removedId)) return;

    if (info) {
      world.setDynamicProperty(BOSS_DIM_PROP, info.dimId);
      world.setDynamicProperty(BOSS_POS_PROP, info.pos);
    }

    if (isBossChunkLoaded()) {
      const remaining = findLoadedBosses();
      if (remaining.length > 0) {
        saveBossState(remaining[0]);
      } else {
        clearBossState();
      }
    }
  });
});

// =========================================================================
// 1B. KỸ NĂNG SABER CỦA BOSS XANH: BÁ VƯƠNG KHÍ & ĐỠ ĐÒN (TỰ ĐỘNG, ĐỘC LẬP)
// =========================================================================
const BOSS_HAKI_RADIUS = 6;
const BOSS_HAKI_DAMAGE = 4;
const BOSS_HAKI_SLOW_TICKS = 30; // 1,5 giây
const BOSS_HAKI_COOLDOWN_TICKS = 15 * 20; // 15 giây

const BOSS_PARRY_DURATION_TICKS = 30; // 1,5 giây
const BOSS_PARRY_DAMAGE = 10;
const BOSS_PARRY_COOLDOWN_TICKS = 20 * 20; // 20 giây
const BOSS_PARRY_COUNTER_INTERVAL_TICKS = 10;
const BOSS_SKILL_LOOP_TICKS = 10; // Kiểm tra mỗi 0,5 giây để tối ưu hiệu năng Android

const bossHakiCooldownUntilTick = new Map();
const bossParryCooldownUntilTick = new Map();
const bossParryUntilTick = new Map();
const bossParryCounterCooldownUntilTick = new Map();
let isBossSkillApplyingDamage = false;

function cleanupBossSkillState(bossId) {
  if (typeof bossId !== "string" || bossId.length === 0) return;
  bossHakiCooldownUntilTick.delete(bossId);
  bossParryCooldownUntilTick.delete(bossId);
  bossParryUntilTick.delete(bossId);
  bossParryCounterCooldownUntilTick.delete(bossId);
}

function isBossAllyOrSelf(boss, other) {
  if (!other || !other.isValid) return true;
  if (boss && other.id === boss.id) return true;
  if (other.typeId === BOSS_TYPE_ID || other.typeId === CASTLE_MARKER_ID) return true;
  return false;
}

function isLivingPlayerTarget(entity) {
  if (!(entity instanceof Player) || !entity.isValid) return false;
  try {
    if (typeof entity.getGameMode === "function") {
      const mode = String(entity.getGameMode()).toLowerCase();
      if (mode === "spectator") return false;
    }
    const health = entity.getComponent(EntityComponentTypes.Health);
    return Boolean(health && health.currentValue > 0);
  } catch {
    return false;
  }
}

function showActionBarNearBoss(boss, radius, text) {
  if (!boss || !boss.isValid) return;
  try {
    for (const p of world.getAllPlayers()) {
      if (!p || !p.isValid) continue;
      if (p.dimension.id !== boss.dimension.id) continue;
      const dist = Math.hypot(
        p.location.x - boss.location.x,
        p.location.y - boss.location.y,
        p.location.z - boss.location.z
      );
      if (dist <= radius) {
        try {
          p.onScreenDisplay.setActionBar(text);
        } catch {
          // Bỏ qua
        }
      }
    }
  } catch {
    // Bỏ qua
  }
}

function castBossHaki(boss) {
  if (!isBossAlive(boss)) return;

  const now = system.currentTick;
  const untilTick = bossHakiCooldownUntilTick.get(boss.id) ?? 0;
  if (now < untilTick) return;

  const dim = boss.dimension;
  const center = boss.location;
  const targets = [];

  try {
    for (const p of world.getAllPlayers()) {
      if (!isLivingPlayerTarget(p)) continue;
      if (p.dimension.id !== dim.id) continue;
      if (isBossAllyOrSelf(boss, p)) continue;
      const dist = Math.hypot(
        p.location.x - center.x,
        p.location.y - center.y,
        p.location.z - center.z
      );
      if (dist <= BOSS_HAKI_RADIUS) {
        targets.push(p);
      }
    }
  } catch {
    return;
  }

  if (targets.length === 0) return;

  // Đặt hồi chiêu riêng 15 giây ngay trước khi tung chiêu -> không kích hoạt liên tục
  bossHakiCooldownUntilTick.set(boss.id, now + BOSS_HAKI_COOLDOWN_TICKS);

  // Hiệu ứng vòng khí đỏ đen nhẹ cho điện thoại (24 hạt)
  const hakiRings = [
    { radius: 3, count: 10 },
    { radius: BOSS_HAKI_RADIUS, count: 14 },
  ];
  for (const r of hakiRings) {
    for (let i = 0; i < r.count; i++) {
      const angle = (i / r.count) * Math.PI * 2;
      const x = center.x + Math.cos(angle) * r.radius;
      const z = center.z + Math.sin(angle) * r.radius;
      try {
        dim.spawnParticle(
          i % 2 === 0 ? "minecraft:lava_particle" : "minecraft:obsidian_glow_dust_particle",
          { x, y: center.y + 0.6, z }
        );
      } catch {
        // Bỏ qua nếu ngoài giới hạn
      }
    }
  }

  try {
    dim.playSound("random.explode", center);
  } catch {
    // Bỏ qua
  }

  showActionBarNearBoss(boss, 12, "Boss Xanh tung Bá Vương Khí!");

  for (const target of targets) {
    if (!isLivingPlayerTarget(target) || isBossAllyOrSelf(boss, target)) continue;

    const dx = target.location.x - center.x;
    const dz = target.location.z - center.z;
    const len = Math.hypot(dx, dz);
    const ux = len > 0.01 ? dx / len : 1;
    const uz = len > 0.01 ? dz / len : 0;

    try {
      target.applyKnockback({ x: ux * 1.6, z: uz * 1.6 }, 0.45);
    } catch {
      // Bỏ qua nếu mục tiêu miễn nhiễm đẩy lùi
    }

    try {
      target.addEffect("slowness", BOSS_HAKI_SLOW_TICKS, {
        amplifier: 4,
        showParticles: true,
      });
    } catch {
      // Bỏ qua nếu mục tiêu miễn nhiễm hiệu ứng
    }

    isBossSkillApplyingDamage = true;
    try {
      target.applyDamage(BOSS_HAKI_DAMAGE, {
        cause: EntityDamageCause.entityAttack,
        damagingEntity: boss,
      });
    } catch {
      // Bỏ qua nếu không thể gây sát thương
    } finally {
      isBossSkillApplyingDamage = false;
    }
  }
}

function playBossParryStartEffect(boss) {
  if (!isBossAlive(boss)) return;
  const dim = boss.dimension;
  const center = boss.location;

  try {
    dim.playSound("item.shield.block", center);
  } catch {
    // Bỏ qua
  }

  // Vòng tia phòng thủ nhẹ (8 hạt)
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    try {
      dim.spawnParticle("minecraft:blue_flame_particle", {
        x: center.x + Math.cos(angle) * 1.6,
        y: center.y + 1.8,
        z: center.z + Math.sin(angle) * 1.6,
      });
    } catch {
      // Bỏ qua
    }
  }

  showActionBarNearBoss(boss, 12, "Boss Xanh kích hoạt Đỡ Đòn (1,5 giây)!");
}

function applyBossParryCounter(boss, attacker) {
  if (!isBossAlive(boss)) return;
  if (!isLivingPlayerTarget(attacker) || isBossAllyOrSelf(boss, attacker)) return;
  if (boss.dimension.id !== attacker.dimension.id) return;

  const dx = attacker.location.x - boss.location.x;
  const dz = attacker.location.z - boss.location.z;
  const len = Math.hypot(dx, dz);
  const ux = len > 0.01 ? dx / len : 1;
  const uz = len > 0.01 ? dz / len : 0;

  try {
    attacker.applyKnockback({ x: ux * 1.8, z: uz * 1.8 }, 0.45);
  } catch {
    // Bỏ qua
  }

  isBossSkillApplyingDamage = true;
  try {
    attacker.applyDamage(BOSS_PARRY_DAMAGE, {
      cause: EntityDamageCause.entityAttack,
      damagingEntity: boss,
    });
  } catch {
    // Bỏ qua nếu không thể phản sát thương
  } finally {
    isBossSkillApplyingDamage = false;
  }

  try {
    boss.dimension.playSound("random.anvil_land", boss.location);
  } catch {
    // Bỏ qua
  }

  try {
    attacker.onScreenDisplay.setActionBar("Boss Xanh Đỡ Đòn! Phản 10 sát thương");
  } catch {
    // Bỏ qua
  }
}

const hasBossBeforeEntityHurt = Boolean(world.beforeEvents && world.beforeEvents.entityHurt);

if (hasBossBeforeEntityHurt) {
  world.beforeEvents.entityHurt.subscribe((event) => {
    if (isBossSkillApplyingDamage) return;
    const { hurtEntity, damageSource } = event;
    if (!isBossAlive(hurtEntity)) return;
    if (!damageSource || damageSource.cause !== EntityDamageCause.entityAttack) return;
    if (damageSource.damagingProjectile) return;

    const attacker = damageSource.damagingEntity;
    if (isBossAllyOrSelf(hurtEntity, attacker)) return;
    if (!isLivingPlayerTarget(attacker)) return;

    const now = system.currentTick;
    const parryUntil = bossParryUntilTick.get(hurtEntity.id) ?? -1;

    if (now <= parryUntil) {
      event.cancel = true;
      const counterReady = bossParryCounterCooldownUntilTick.get(hurtEntity.id) ?? 0;
      if (now >= counterReady) {
        bossParryCounterCooldownUntilTick.set(
          hurtEntity.id,
          now + BOSS_PARRY_COUNTER_INTERVAL_TICKS
        );
        system.run(() => {
          applyBossParryCounter(hurtEntity, attacker);
        });
      }
      return;
    }

    const parryCooldownUntil = bossParryCooldownUntilTick.get(hurtEntity.id) ?? 0;
    if (now >= parryCooldownUntil) {
      bossParryUntilTick.set(hurtEntity.id, now + BOSS_PARRY_DURATION_TICKS);
      bossParryCooldownUntilTick.set(hurtEntity.id, now + BOSS_PARRY_COOLDOWN_TICKS);
      system.run(() => {
        playBossParryStartEffect(hurtEntity);
      });
    }
  });
} else {
  world.afterEvents.entityHurt.subscribe((event) => {
    if (isBossSkillApplyingDamage) return;
    const { hurtEntity, damageSource } = event;
    if (!isBossAlive(hurtEntity)) return;
    if (!damageSource || damageSource.cause !== EntityDamageCause.entityAttack) return;
    if (damageSource.damagingProjectile) return;

    const attacker = damageSource.damagingEntity;
    if (isBossAllyOrSelf(hurtEntity, attacker)) return;
    if (!isLivingPlayerTarget(attacker)) return;

    const now = system.currentTick;
    const parryUntil = bossParryUntilTick.get(hurtEntity.id) ?? -1;

    if (now <= parryUntil) {
      const counterReady = bossParryCounterCooldownUntilTick.get(hurtEntity.id) ?? 0;
      if (now >= counterReady) {
        bossParryCounterCooldownUntilTick.set(
          hurtEntity.id,
          now + BOSS_PARRY_COUNTER_INTERVAL_TICKS
        );
        applyBossParryCounter(hurtEntity, attacker);
      }
      return;
    }

    const parryCooldownUntil = bossParryCooldownUntilTick.get(hurtEntity.id) ?? 0;
    if (now >= parryCooldownUntil) {
      bossParryUntilTick.set(hurtEntity.id, now + BOSS_PARRY_DURATION_TICKS);
      bossParryCooldownUntilTick.set(hurtEntity.id, now + BOSS_PARRY_COOLDOWN_TICKS);
      try {
        hurtEntity.addEffect("resistance", BOSS_PARRY_DURATION_TICKS, {
          amplifier: 255,
          showParticles: false,
        });
      } catch {
        // Bỏ qua
      }
      playBossParryStartEffect(hurtEntity);
    }
  });
}

// Vòng lặp tự động quyết định Bá Vương Khí cho Boss Xanh khi có người chơi trong 6 block
system.runInterval(() => {
  const loadedBosses = findLoadedBosses();
  if (loadedBosses.length === 0) return;

  for (const boss of loadedBosses) {
    castBossHaki(boss);
  }
}, BOSS_SKILL_LOOP_TICKS);

// =========================================================================
// 2. LƯU TRỮ LÂU ĐÀI & HỆ TỌA ĐỘ XOAY 4 HƯỚNG
// =========================================================================
function readCastles() {
  const raw = world.getDynamicProperty(CASTLES_PROP);
  if (typeof raw === "string" && raw.length > 0) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((c) => c && typeof c === "object" && typeof c.id === "string");
      }
    } catch {
      // Bỏ qua dữ liệu hỏng
    }
  }
  return [];
}

function saveCastles(list) {
  world.setDynamicProperty(CASTLES_PROP, JSON.stringify(list));
}

function addCastleRecord(record) {
  const list = readCastles();
  if (!list.some((c) => c.id === record.id)) {
    list.push(record);
    saveCastles(list);
  }
}

function markCastleCompleted(castleId) {
  const list = readCastles();
  let changed = false;
  for (const item of list) {
    if (item.id === castleId && !item.completed) {
      item.completed = true;
      changed = true;
    }
  }
  if (changed) {
    saveCastles(list);
  }
}

function localToWorld(cx, baseY, cz, facing, lx, dy, lz) {
  let wx = cx;
  let wz = cz;
  if (facing === 0) {
    wx = cx + lx;
    wz = cz + lz;
  } else if (facing === 1) {
    wx = cx - lz;
    wz = cz + lx;
  } else if (facing === 2) {
    wx = cx - lx;
    wz = cz - lz;
  } else {
    wx = cx + lz;
    wz = cz - lx;
  }
  return { x: wx, y: baseY + dy, z: wz };
}

function createCastleRecord(cx, baseY, cz, facing) {
  const p1 = localToWorld(cx, baseY, cz, facing, -2, 0, -7);
  const p2 = localToWorld(cx, baseY, cz, facing, 2, 5, -3);
  const bossWorld = localToWorld(cx, baseY, cz, facing, 0, 1, -7);

  return {
    id: "c_" + system.currentTick + "_" + Math.floor(Math.random() * 10000),
    cx,
    baseY,
    cz,
    facing,
    completed: false,
    minX: cx - CASTLE_HALF,
    maxX: cx + CASTLE_HALF,
    minY: baseY - 6,
    maxY: baseY + 18,
    minZ: cz - CASTLE_HALF,
    maxZ: cz + CASTLE_HALF,
    summonZone: {
      minX: Math.min(p1.x, p2.x),
      maxX: Math.max(p1.x, p2.x),
      minY: Math.min(p1.y, p2.y),
      maxY: Math.max(p1.y, p2.y),
      minZ: Math.min(p1.z, p2.z),
      maxZ: Math.max(p1.z, p2.z),
    },
    bossSpawn: {
      x: bossWorld.x + 0.5,
      y: bossWorld.y,
      z: bossWorld.z + 0.5,
    },
  };
}

// =========================================================================
// 3. TẠO DANH SÁCH LỆNH XÂY LÂU ĐÀI 31x31 (CHIA NHỎ <= 280 KHỐI/TICK)
// =========================================================================
function pushSlicedFill(ops, cx, baseY, cz, facing, lx1, dy1, lz1, lx2, dy2, lz2, blockId) {
  const a = localToWorld(cx, baseY, cz, facing, lx1, dy1, lz1);
  const b = localToWorld(cx, baseY, cz, facing, lx2, dy2, lz2);
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.max(-64, Math.min(a.y, b.y));
  const maxY = Math.min(319, Math.max(a.y, b.y));
  const minZ = Math.min(a.z, b.z);
  const maxZ = Math.max(a.z, b.z);
  if (minY > maxY) return;

  const sizeX = maxX - minX + 1;
  const sizeY = maxY - minY + 1;
  const sizeZ = maxZ - minZ + 1;

  if (sizeX * sizeY * sizeZ <= MAX_BLOCKS_PER_TICK) {
    ops.push({
      kind: "fill",
      from: { x: minX, y: minY, z: minZ },
      to: { x: maxX, y: maxY, z: maxZ },
      block: blockId,
      cost: sizeX * sizeY * sizeZ,
    });
    return;
  }

  for (let y = minY; y <= maxY; y++) {
    const stripZ = Math.max(1, Math.floor(MAX_BLOCKS_PER_TICK / sizeX));
    for (let z = minZ; z <= maxZ; z += stripZ) {
      const zEnd = Math.min(maxZ, z + stripZ - 1);
      ops.push({
        kind: "fill",
        from: { x: minX, y, z },
        to: { x: maxX, y, z: zEnd },
        block: blockId,
        cost: sizeX * (zEnd - z + 1),
      });
    }
  }
}

function pushTowerOps(ops, cx, baseY, cz, facing, tx, tz, doorLocalX, doorLocalZ) {
  const x1 = tx - 3;
  const x2 = tx + 3;
  const z1 = tz - 3;
  const z2 = tz + 3;

  // Tường 4 mặt tháp (cao 1..15)
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 1, z1, x2, 15, z1, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 1, z2, x2, 15, z2, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 1, z1, x1, 15, z2, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, x2, 1, z1, x2, 15, z2, "minecraft:stone_bricks");

  // Chân tháp bằng cobblestone
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 1, z1, x2, 2, z1, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 1, z2, x2, 2, z2, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 1, z1, x1, 2, z2, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, x2, 1, z1, x2, 2, z2, "minecraft:cobblestone");

  // Sàn tầng tháp
  pushSlicedFill(ops, cx, baseY, cz, facing, x1 + 1, 6, z1 + 1, x2 - 1, 6, z2 - 1, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, x1 + 1, 15, z1 + 1, x2 - 1, 15, z2 - 1, "minecraft:stone_bricks");

  // Lỗ châu mai trên đỉnh tháp (dy = 16)
  for (let lx = x1; lx <= x2; lx++) {
    for (let lz = z1; lz <= z2; lz++) {
      if (lx !== x1 && lx !== x2 && lz !== z1 && lz !== z2) continue;
      if ((lx + lz) % 2 === 0) {
        pushSlicedFill(ops, cx, baseY, cz, facing, lx, 16, lz, lx, 16, lz, "minecraft:stone_bricks");
      }
    }
  }

  // Cửa vào tháp từ sân & cửa sổ song sắt
  pushSlicedFill(ops, cx, baseY, cz, facing, doorLocalX, 1, doorLocalZ, doorLocalX, 3, doorLocalZ, "minecraft:air");
  pushSlicedFill(ops, cx, baseY, cz, facing, tx, 9, z1, tx, 10, z1, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, tx, 9, z2, tx, 10, z2, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, x1, 9, tz, x1, 10, tz, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, x2, 9, tz, x2, 10, tz, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, tx, 4, tz, tx, 4, tz, "minecraft:lantern");
}

function buildCastleOps(record) {
  const { cx, baseY, cz, facing } = record;
  const ops = [];

  // 1. San phẳng & dọn không gian phía trên (1..18)
  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, -15, 15, 18, 15, "minecraft:air");

  // 2. Lấp móng phía dưới (dy = -1..-6 nếu đang là không khí/chất lỏng)
  const columns = [];
  for (let lx = -CASTLE_HALF; lx <= CASTLE_HALF; lx++) {
    for (let lz = -CASTLE_HALF; lz <= CASTLE_HALF; lz++) {
      const p = localToWorld(cx, baseY, cz, facing, lx, 0, lz);
      columns.push({ x: p.x, z: p.z });
    }
  }
  for (let i = 0; i < columns.length; i += 40) {
    ops.push({
      kind: "foundation",
      baseY,
      columns: columns.slice(i, i + 40),
    });
  }

  // 3. Nền sân & viền thành (dy = 0)
  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 0, -15, 15, 0, 15, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, -13, 0, 1, 13, 0, 13, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -12, 0, 2, 12, 0, 12, "minecraft:cobblestone");
  // Lối đi trung tâm từ cổng vào Đại sảnh
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 0, 1, 2, 0, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -1, 0, 1, 1, 0, 15, "minecraft:mossy_stone_bricks");

  // 4. Tường thành bao quanh (cao 1..8, mặt ngoài dày 2)
  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, 14, -4, 8, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 4, 1, 14, 15, 8, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, 15, -4, 2, 15, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, 4, 1, 15, 15, 2, 15, "minecraft:cobblestone");

  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, -15, 15, 8, -14, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, -15, 15, 2, -15, "minecraft:cobblestone");

  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, -15, -14, 8, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -15, 1, -15, -15, 2, 15, "minecraft:cobblestone");

  pushSlicedFill(ops, cx, baseY, cz, facing, 14, 1, -15, 15, 8, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 15, 1, -15, 15, 2, 15, "minecraft:cobblestone");

  // Lỗ châu mai trên tường thành (dy = 9, ngoài tháp & cổng)
  for (let lx = -8; lx <= 8; lx++) {
    if (Math.abs(lx) > 3 && (lx + 15) % 2 === 0) {
      pushSlicedFill(ops, cx, baseY, cz, facing, lx, 9, 15, lx, 9, 15, "minecraft:stone_bricks");
    }
    if ((lx - 15) % 2 === 0) {
      pushSlicedFill(ops, cx, baseY, cz, facing, lx, 9, -15, lx, 9, -15, "minecraft:stone_bricks");
    }
  }
  for (let lz = -8; lz <= 8; lz++) {
    if ((-15 + lz) % 2 === 0) {
      pushSlicedFill(ops, cx, baseY, cz, facing, -15, 9, lz, -15, 9, lz, "minecraft:stone_bricks");
    }
    if ((15 + lz) % 2 === 0) {
      pushSlicedFill(ops, cx, baseY, cz, facing, 15, 9, lz, 15, 9, lz, "minecraft:stone_bricks");
    }
  }

  // 5. Cổng chính (lx = -4..4, lz = 14..15)
  pushSlicedFill(ops, cx, baseY, cz, facing, -4, 1, 14, -3, 10, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 3, 1, 14, 4, 10, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -4, 11, 14, -3, 11, 15, "minecraft:chiseled_stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 3, 11, 14, 4, 11, 15, "minecraft:chiseled_stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 6, 14, 2, 9, 15, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 5, 15, 2, 5, 15, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 1, 14, 2, 4, 15, "minecraft:air");
  pushSlicedFill(ops, cx, baseY, cz, facing, -3, 3, 13, -3, 3, 13, "minecraft:lantern");
  pushSlicedFill(ops, cx, baseY, cz, facing, 3, 3, 13, 3, 3, 13, "minecraft:lantern");

  // 6. 4 tháp canh 7x7 ở 4 góc
  pushTowerOps(ops, cx, baseY, cz, facing, -12, -12, -9, -11);
  pushTowerOps(ops, cx, baseY, cz, facing, 12, -12, 9, -11);
  pushTowerOps(ops, cx, baseY, cz, facing, -12, 12, -9, 11);
  pushTowerOps(ops, cx, baseY, cz, facing, 12, 12, 9, 11);

  // Đèn sân trong
  pushSlicedFill(ops, cx, baseY, cz, facing, -5, 1, 6, -5, 3, 6, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, -5, 4, 6, -5, 4, 6, "minecraft:lantern");
  pushSlicedFill(ops, cx, baseY, cz, facing, 5, 1, 6, 5, 3, 6, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, 5, 4, 6, 5, 4, 6, "minecraft:lantern");

  // 7. Đại sảnh (lx = -10..10, lz = -13..0, trần cao dy = 12..15)
  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 0, -13, 10, 0, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -9, 0, -12, -9, 0, -1, "minecraft:mossy_stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 9, 0, -12, 9, 0, -1, "minecraft:mossy_stone_bricks");

  // Tường Đại sảnh (1..11)
  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 1, 0, -3, 11, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 3, 1, 0, 10, 11, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 6, 0, 2, 11, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 1, 0, 2, 5, 0, "minecraft:air");

  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 1, -13, -10, 11, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, 10, 1, -13, 10, 11, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 1, -13, 10, 11, -13, "minecraft:stone_bricks");

  // Cửa sổ song sắt Đại sảnh
  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 4, -8, -10, 7, -7, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 4, -4, -10, 7, -3, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, 10, 4, -8, 10, 7, -7, "minecraft:iron_bars");
  pushSlicedFill(ops, cx, baseY, cz, facing, 10, 4, -4, 10, 7, -3, "minecraft:iron_bars");

  // Mái bậc thang Đại sảnh (cao đến 15)
  pushSlicedFill(ops, cx, baseY, cz, facing, -10, 12, -13, 10, 12, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -8, 13, -13, 8, 13, 0, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -5, 14, -13, 5, 14, 0, "minecraft:cobblestone");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 15, -13, 2, 15, 0, "minecraft:chiseled_stone_bricks");

  // 4 cột trụ & đèn bên trong Đại sảnh
  for (const [px, pz] of [[-6, -4], [6, -4], [-6, -9], [6, -9]]) {
    pushSlicedFill(ops, cx, baseY, cz, facing, px, 1, pz, px, 11, pz, "minecraft:stone_bricks");
    pushSlicedFill(ops, cx, baseY, cz, facing, px, 1, pz, px, 1, pz, "minecraft:chiseled_stone_bricks");
    pushSlicedFill(ops, cx, baseY, cz, facing, px, 11, pz, px, 11, pz, "minecraft:chiseled_stone_bricks");
    const lampX = px < 0 ? px + 1 : px - 1;
    pushSlicedFill(ops, cx, baseY, cz, facing, lampX, 6, pz, lampX, 6, pz, "minecraft:lantern");
  }

  // Thảm đỏ dẫn vào khu triệu hồi
  pushSlicedFill(ops, cx, baseY, cz, facing, -1, 0, -2, 1, 0, 0, "minecraft:red_wool");

  // 8. Khu triệu hồi 5x5 chiseled_stone_bricks trước ngai (lx = -2..2, lz = -7..-3, trống 5 block phía trên)
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 0, -7, 2, 0, -3, "minecraft:chiseled_stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 1, -7, 2, 5, -3, "minecraft:air");

  // 9. Ngai vàng (lz = -12..-9)
  pushSlicedFill(ops, cx, baseY, cz, facing, -3, 1, -12, 3, 1, -9, "minecraft:stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -3, 1, -9, 3, 1, -9, "minecraft:chiseled_stone_bricks");
  pushSlicedFill(ops, cx, baseY, cz, facing, -1, 2, -11, 1, 2, -10, "minecraft:gold_block");
  pushSlicedFill(ops, cx, baseY, cz, facing, -2, 2, -11, -2, 3, -10, "minecraft:gold_block");
  pushSlicedFill(ops, cx, baseY, cz, facing, 2, 2, -11, 2, 3, -10, "minecraft:gold_block");
  pushSlicedFill(ops, cx, baseY, cz, facing, 0, 2, -10, 0, 2, -10, "minecraft:red_wool");
  pushSlicedFill(ops, cx, baseY, cz, facing, -1, 3, -11, 1, 5, -11, "minecraft:gold_block");
  pushSlicedFill(ops, cx, baseY, cz, facing, 0, 6, -11, 0, 6, -11, "minecraft:gold_block");
  pushSlicedFill(ops, cx, baseY, cz, facing, -3, 2, -9, -3, 2, -9, "minecraft:lantern");
  pushSlicedFill(ops, cx, baseY, cz, facing, 3, 2, -9, 3, 2, -9, "minecraft:lantern");

  return ops;
}

// =========================================================================
// 4. TICKING AREA & BỘ XÂY LÂU ĐÀI THEO LÔ (<= 280 KHỐI/TICK)
// =========================================================================
function hasTickingAreaApi() {
  return Boolean(
    world.tickingAreaManager &&
      typeof world.tickingAreaManager.createTickingArea === "function" &&
      typeof world.tickingAreaManager.removeTickingArea === "function"
  );
}

function getTickingAreaId(castleId) {
  return "kiem_castle_" + castleId;
}

function isRegionReadable(dim, record) {
  const sampleCoords = [-15, -7, 0, 7, 15];
  const sampleYs = [
    Math.max(-64, record.baseY - 4),
    Math.max(-64, Math.min(319, record.baseY)),
    Math.min(319, record.baseY + 16),
  ];
  for (const dx of sampleCoords) {
    for (const dz of sampleCoords) {
      for (const y of sampleYs) {
        try {
          const blk = dim.getBlock({ x: record.cx + dx, y, z: record.cz + dz });
          if (!blk) return false;
        } catch {
          return false;
        }
      }
    }
  }
  return true;
}

function ensureBuildLoop() {
  if (buildIntervalId !== undefined) return;
  buildIntervalId = system.runInterval(() => {
    tickBuildQueue();
  }, 1);
}

function stopBuildLoop() {
  if (buildIntervalId !== undefined) {
    system.clearRun(buildIntervalId);
    buildIntervalId = undefined;
  }
}

function cleanupTickingArea(areaId) {
  if (!areaId || !hasTickingAreaApi()) return;
  try {
    world.tickingAreaManager.removeTickingArea(areaId);
  } catch {
    // Bỏ qua nếu đã xóa trước đó
  }
}

function startNextQueuedBuild() {
  if (activeBuild || buildQueue.length === 0) return;

  const job = buildQueue.shift();
  const areaId = getTickingAreaId(job.record.id);

  activeBuild = {
    record: job.record,
    ops: buildCastleOps(job.record),
    opIndex: 0,
    areaId,
    areaReady: false,
    areaPending: false,
    waitTicks: 0,
    isEgg: Boolean(job.isEgg),
  };

  if (hasTickingAreaApi()) {
    activeBuild.areaPending = true;
    try {
      const overworld = world.getDimension(OVERWORLD_ID);
      const promise = world.tickingAreaManager.createTickingArea(areaId, {
        dimension: overworld,
        from: {
          x: job.record.minX,
          y: Math.max(-64, job.record.minY),
          z: job.record.minZ,
        },
        to: {
          x: job.record.maxX,
          y: Math.min(319, job.record.maxY),
          z: job.record.maxZ,
        },
      });
      Promise.resolve(promise)
        .then(() => {
          if (activeBuild && activeBuild.record.id === job.record.id) {
            activeBuild.areaReady = true;
            activeBuild.areaPending = false;
          }
        })
        .catch(() => {
          if (activeBuild && activeBuild.record.id === job.record.id) {
            activeBuild.areaPending = false;
            activeBuild.areaReady = false;
          }
        });
    } catch {
      activeBuild.areaPending = false;
      activeBuild.areaReady = false;
    }
  } else if (!warnedMissingTickingArea) {
    warnedMissingTickingArea = true;
    try {
      world.sendMessage("[Lâu Đài] API tickingAreaManager không khả dụng, chuyển sang kiểm tra vùng đã tải trước khi xây.");
    } catch {
      // Bỏ qua
    }
  }
}

function executeFoundationColumns(dim, op) {
  let placed = 0;
  for (const col of op.columns) {
    for (let dy = -1; dy >= -6; dy--) {
      const y = op.baseY + dy;
      if (y < -64) break;
      const blk = dim.getBlock({ x: col.x, y, z: col.z });
      if (!blk) {
        throw new Error("ChunkUnloaded");
      }
      if (
        blk.isAir ||
        blk.isLiquid ||
        blk.typeId === "minecraft:water" ||
        blk.typeId === "minecraft:flowing_water" ||
        blk.typeId === "minecraft:lava" ||
        blk.typeId === "minecraft:flowing_lava" ||
        blk.typeId === "minecraft:short_grass" ||
        blk.typeId === "minecraft:tall_grass" ||
        blk.typeId === "minecraft:snow_layer"
      ) {
        blk.setType("minecraft:cobblestone");
        placed += 1;
      } else {
        break;
      }
    }
  }
  return Math.max(op.columns.length, placed);
}

function tickBuildQueue() {
  if (!activeBuild) {
    startNextQueuedBuild();
    if (!activeBuild) {
      stopBuildLoop();
      return;
    }
  }

  if (activeBuild.areaPending) {
    return;
  }

  let overworld;
  try {
    overworld = world.getDimension(OVERWORLD_ID);
  } catch {
    return;
  }

  if (!activeBuild.areaReady && !isRegionReadable(overworld, activeBuild.record)) {
    activeBuild.waitTicks += 1;
    return;
  }

  let budget = MAX_BLOCKS_PER_TICK;
  while (activeBuild.opIndex < activeBuild.ops.length && budget > 0) {
    const op = activeBuild.ops[activeBuild.opIndex];
    try {
      if (op.kind === "fill") {
        overworld.fillBlocks(new BlockVolume(op.from, op.to), op.block);
        budget -= op.cost;
      } else if (op.kind === "foundation") {
        const cost = executeFoundationColumns(overworld, op);
        budget -= cost;
      }
      activeBuild.opIndex += 1;
      activeBuild.waitTicks = 0;
    } catch {
      // Nếu chunk tạm thời chưa tải hoặc lỗi tạm thời -> tạm dừng đợi tick sau, không dừng giữa chừng
      activeBuild.waitTicks += 1;
      return;
    }
  }

  if (activeBuild.opIndex >= activeBuild.ops.length) {
    const finished = activeBuild;
    activeBuild = null;
    markCastleCompleted(finished.record.id);
    cleanupTickingArea(finished.areaId);

    const msg = finished.isEgg
      ? "Đã xây xong Lâu Đài tại (" + finished.record.cx + ", " + finished.record.baseY + ", " + finished.record.cz + ")!"
      : "Một Lâu Đài cổ đại đã xuất hiện ở gần bạn!";
    notifyNearLocation(overworld, {
      x: finished.record.cx,
      y: finished.record.baseY,
      z: finished.record.cz,
    }, msg);

    if (buildQueue.length === 0) {
      stopBuildLoop();
    }
  }
}

function enqueueCastleBuild(record, isEgg) {
  if (activeBuild && activeBuild.record.id === record.id) return;
  if (buildQueue.some((j) => j.record.id === record.id)) return;
  addCastleRecord(record);
  buildQueue.push({ record, isEgg });
  ensureBuildLoop();
}

function resumeIncompleteCastles() {
  if (hasTickingAreaApi()) {
    try {
      const existingAreas = world.tickingAreaManager.getAllTickingAreas?.() ?? [];
      for (const area of existingAreas) {
        const areaId = typeof area === "string" ? area : area?.identifier;
        if (typeof areaId === "string" && areaId.startsWith("kiem_castle_")) {
          cleanupTickingArea(areaId);
        }
      }
    } catch {
      // Bỏ qua
    }
  }

  const castles = readCastles();
  for (const record of castles) {
    if (!record.completed) {
      enqueueCastleBuild(record, false);
    }
  }
}

// =========================================================================
// 5. TRỨNG LÂU ĐÀI & TỰ XUẤT HIỆN KHI KHÁM PHÁ (CHỈ OVERWORLD)
// =========================================================================
function findNearestOverworldPlayer(pos) {
  let nearest = undefined;
  let best = Infinity;
  for (const p of world.getAllPlayers()) {
    if (!p || !p.isValid || p.dimension.id !== OVERWORLD_ID) continue;
    const d = Math.hypot(p.location.x - pos.x, p.location.y - pos.y, p.location.z - pos.z);
    if (d < best) {
      best = d;
      nearest = p;
    }
  }
  return nearest;
}

function getFacingFromDelta(dx, dz) {
  if (Math.abs(dx) >= Math.abs(dz)) {
    return dx >= 0 ? 3 : 1; // +X (3) hoặc -X (1)
  }
  return dz >= 0 ? 0 : 2; // +Z (0) hoặc -Z (2)
}

function handleCastleMarkerSpawn(entity) {
  const dim = entity.dimension;
  const loc = {
    x: Math.floor(entity.location.x),
    y: Math.floor(entity.location.y),
    z: Math.floor(entity.location.z),
  };

  try {
    entity.remove();
  } catch {
    // Bỏ qua
  }

  if (dim.id !== OVERWORLD_ID) {
    notifyNearLocation(dim, loc, "Chỉ dùng được ở Overworld");
    return;
  }

  const nearest = findNearestOverworldPlayer(loc);
  const facing = nearest
    ? getFacingFromDelta(nearest.location.x - loc.x, nearest.location.z - loc.z)
    : 0;
  const clampedY = Math.max(-50, Math.min(250, loc.y));
  const record = createCastleRecord(loc.x, clampedY, loc.z, facing);

  if (nearest) {
    nearest.sendMessage("Đang xây Lâu Đài...");
  }
  enqueueCastleBuild(record, true);
}

const NATURAL_EXACT_BLOCKS = new Set([
  "minecraft:dirt",
  "minecraft:grass_block",
  "minecraft:coarse_dirt",
  "minecraft:rooted_dirt",
  "minecraft:podzol",
  "minecraft:mycelium",
  "minecraft:mud",
  "minecraft:muddy_mangrove_roots",
  "minecraft:stone",
  "minecraft:deepslate",
  "minecraft:granite",
  "minecraft:diorite",
  "minecraft:andesite",
  "minecraft:tuff",
  "minecraft:calcite",
  "minecraft:dripstone_block",
  "minecraft:pointed_dripstone",
  "minecraft:sand",
  "minecraft:red_sand",
  "minecraft:sandstone",
  "minecraft:red_sandstone",
  "minecraft:gravel",
  "minecraft:clay",
  "minecraft:terracotta",
  "minecraft:snow",
  "minecraft:snow_layer",
  "minecraft:ice",
  "minecraft:packed_ice",
  "minecraft:blue_ice",
  "minecraft:moss_block",
  "minecraft:moss_carpet",
  "minecraft:azalea",
  "minecraft:flowering_azalea",
  "minecraft:short_grass",
  "minecraft:tall_grass",
  "minecraft:fern",
  "minecraft:large_fern",
  "minecraft:dead_bush",
  "minecraft:sugar_cane",
  "minecraft:cactus",
  "minecraft:bamboo",
  "minecraft:vine",
  "minecraft:glow_lichen",
  "minecraft:pumpkin",
  "minecraft:melon_block",
  "minecraft:cocoa",
  "minecraft:brown_mushroom",
  "minecraft:red_mushroom",
  "minecraft:dandelion",
  "minecraft:poppy",
  "minecraft:blue_orchid",
  "minecraft:allium",
  "minecraft:azure_bluet",
  "minecraft:red_tulip",
  "minecraft:orange_tulip",
  "minecraft:white_tulip",
  "minecraft:pink_tulip",
  "minecraft:oxeye_daisy",
  "minecraft:cornflower",
  "minecraft:lily_of_the_valley",
  "minecraft:sunflower",
  "minecraft:lilac",
  "minecraft:rose_bush",
  "minecraft:peony",
  "minecraft:pink_petals",
  "minecraft:sweet_berry_bush",
  "minecraft:leaf_litter",
  "minecraft:wildflowers",
  "minecraft:bush",
  "minecraft:bedrock",
  "minecraft:bee_nest",
  "minecraft:pale_moss_block",
  "minecraft:pale_moss_carpet",
  "minecraft:pale_hanging_moss",
]);

function isNaturalBlockId(typeId) {
  if (NATURAL_EXACT_BLOCKS.has(typeId)) return true;
  if (
    typeId.endsWith("_log") ||
    typeId.endsWith("_wood") ||
    typeId.endsWith("_leaves") ||
    typeId.endsWith("_ore") ||
    typeId.endsWith("_sapling") ||
    typeId.endsWith("_terracotta") ||
    typeId.endsWith("_mushroom_block") ||
    typeId === "minecraft:mushroom_stem"
  ) {
    return true;
  }
  return false;
}

function isTreeOrFoliageOrAir(typeId) {
  return (
    typeId === "minecraft:air" ||
    typeId === "minecraft:snow_layer" ||
    typeId === "minecraft:short_grass" ||
    typeId === "minecraft:tall_grass" ||
    typeId === "minecraft:fern" ||
    typeId === "minecraft:large_fern" ||
    typeId === "minecraft:dead_bush" ||
    typeId === "minecraft:vine" ||
    typeId === "minecraft:glow_lichen" ||
    typeId === "minecraft:leaf_litter" ||
    typeId === "minecraft:wildflowers" ||
    typeId === "minecraft:bush" ||
    typeId === "minecraft:pink_petals" ||
    typeId.endsWith("_log") ||
    typeId.endsWith("_wood") ||
    typeId.endsWith("_leaves") ||
    typeId.endsWith("_sapling") ||
    typeId.endsWith("_mushroom_block") ||
    typeId === "minecraft:mushroom_stem"
  );
}

function stopExploreScanLoop() {
  activeExploreScan = null;
  if (exploreScanIntervalId !== undefined) {
    system.clearRun(exploreScanIntervalId);
    exploreScanIntervalId = undefined;
  }
}

function tickExploreScan() {
  if (!activeExploreScan) {
    stopExploreScanLoop();
    return;
  }

  let overworld;
  try {
    overworld = world.getDimension(OVERWORLD_ID);
  } catch {
    stopExploreScanLoop();
    return;
  }

  const scan = activeExploreScan;
  const endIdx = Math.min(scan.columns.length, scan.index + SCAN_COLUMNS_PER_TICK);

  for (let i = scan.index; i < endIdx; i++) {
    const col = scan.columns[i];
    let topBlock;
    try {
      topBlock = overworld.getTopmostBlock({ x: col.x, z: col.z });
    } catch {
      stopExploreScanLoop();
      return;
    }

    if (!topBlock) {
      stopExploreScanLoop();
      return;
    }

    const topY = topBlock.location.y;
    let groundY = topY;
    let foundGround = false;

    // Bước xuống qua lá cây/thân cây/tuyết/cỏ để tìm mặt đất thật và kiểm tra mọi khối tự nhiên
    for (let y = topY; y >= Math.max(-60, topY - 28); y--) {
      let blk;
      try {
        blk = overworld.getBlock({ x: col.x, y, z: col.z });
      } catch {
        stopExploreScanLoop();
        return;
      }
      if (!blk) {
        stopExploreScanLoop();
        return;
      }
      if (blk.isAir) continue;
      if (
        blk.isLiquid ||
        blk.typeId === "minecraft:water" ||
        blk.typeId === "minecraft:flowing_water" ||
        blk.typeId === "minecraft:lava" ||
        blk.typeId === "minecraft:flowing_lava"
      ) {
        stopExploreScanLoop();
        return;
      }
      if (!isNaturalBlockId(blk.typeId)) {
        stopExploreScanLoop();
        return;
      }
      if (!isTreeOrFoliageOrAir(blk.typeId)) {
        groundY = y;
        foundGround = true;
        break;
      }
    }

    if (!foundGround) {
      stopExploreScanLoop();
      return;
    }

    scan.minY = Math.min(scan.minY, groundY);
    scan.maxY = Math.max(scan.maxY, groundY);
    if (scan.maxY - scan.minY > MAX_TERRAIN_HEIGHT_DIFF) {
      stopExploreScanLoop();
      return;
    }
    scan.sumY += groundY;
    scan.count += 1;

    // Kiểm tra thêm mọi khối từ groundY+1 lên đến 20 block (nếu đỉnh khối cao hơn 20 block)
    const maxCheckY = Math.min(319, Math.min(topY, groundY + 24));
    for (let y = groundY + 1; y <= maxCheckY; y++) {
      let blk;
      try {
        blk = overworld.getBlock({ x: col.x, y, z: col.z });
      } catch {
        stopExploreScanLoop();
        return;
      }
      if (!blk) {
        stopExploreScanLoop();
        return;
      }
      if (!blk.isAir && !isNaturalBlockId(blk.typeId)) {
        stopExploreScanLoop();
        return;
      }
    }
  }

  scan.index = endIdx;
  if (scan.index >= scan.columns.length) {
    const baseY = Math.max(-50, Math.min(250, Math.round(scan.sumY / Math.max(1, scan.count))));
    const record = createCastleRecord(scan.cx, baseY, scan.cz, scan.facing);
    stopExploreScanLoop();
    enqueueCastleBuild(record, false);
  }
}

function startExploreScan(cx, cz, facing) {
  const columns = [];
  for (let lx = -CASTLE_HALF; lx <= CASTLE_HALF; lx++) {
    for (let lz = -CASTLE_HALF; lz <= CASTLE_HALF; lz++) {
      columns.push({ x: cx + lx, z: cz + lz });
    }
  }

  activeExploreScan = {
    cx,
    cz,
    facing,
    columns,
    index: 0,
    minY: 999,
    maxY: -999,
    sumY: 0,
    count: 0,
  };

  if (exploreScanIntervalId === undefined) {
    exploreScanIntervalId = system.runInterval(() => {
      tickExploreScan();
    }, 1);
  }
}

function isFarFromAllCastles(cx, cz, castles) {
  for (const c of castles) {
    const dist = Math.hypot(cx - c.cx, cz - c.cz);
    if (dist < MIN_CASTLE_SPACING) return false;
  }
  return true;
}

function tryExploreCastleSpawn() {
  if (activeExploreScan || activeBuild || buildQueue.length > 0) return;

  let overworld;
  try {
    overworld = world.getDimension(OVERWORLD_ID);
  } catch {
    return;
  }

  const players = world
    .getAllPlayers()
    .filter((p) => p && p.isValid && p.dimension.id === OVERWORLD_ID);
  if (players.length === 0) return;

  let worldSpawn = { x: 0, y: 64, z: 0 };
  try {
    worldSpawn = world.getDefaultSpawnLocation();
  } catch {
    // Dự phòng (0, 0)
  }

  const castles = readCastles();

  for (const player of players) {
    const distFromWorldSpawn = Math.hypot(
      player.location.x - worldSpawn.x,
      player.location.z - worldSpawn.z
    );
    const mustSpawnFirst = castles.length === 0 && distFromWorldSpawn >= FIRST_CASTLE_SPAWN_MIN_DIST;
    if (!mustSpawnFirst && Math.random() >= EXPLORE_SPAWN_CHANCE) {
      continue;
    }

    const angle = Math.random() * Math.PI * 2;
    const dist =
      CANDIDATE_MIN_DIST + Math.random() * (CANDIDATE_MAX_DIST - CANDIDATE_MIN_DIST);
    const cx = Math.floor(player.location.x + Math.cos(angle) * dist);
    const cz = Math.floor(player.location.z + Math.sin(angle) * dist);

    if (!isFarFromAllCastles(cx, cz, castles)) {
      continue;
    }

    // Đảm bảo khu vực ứng viên nằm trong vùng đã tải trước khi quét
    let loaded = true;
    for (const [ox, oz] of [[0, 0], [-15, -15], [15, -15], [-15, 15], [15, 15]]) {
      try {
        if (!overworld.getTopmostBlock({ x: cx + ox, z: cz + oz })) {
          loaded = false;
          break;
        }
      } catch {
        loaded = false;
        break;
      }
    }
    if (!loaded) continue;

    const facing = getFacingFromDelta(player.location.x - cx, player.location.z - cz);
    startExploreScan(cx, cz, facing);
    return;
  }
}

system.runInterval(() => {
  tryExploreCastleSpawn();
}, EXPLORE_CHECK_TICKS);

// =========================================================================
// 6. TRIỆU HỒI BOSS XANH TẠI KHU TRIỆU HỒI LÂU ĐÀI
// =========================================================================
function isPointInZone(x, y, z, zone) {
  return (
    x >= zone.minX &&
    x <= zone.maxX &&
    y >= zone.minY &&
    y <= zone.maxY &&
    z >= zone.minZ &&
    z <= zone.maxZ
  );
}

function getBlockIdSafe(dim, x, y, z) {
  try {
    return dim.getBlock({ x, y, z })?.typeId;
  } catch {
    return undefined;
  }
}

function checkAltarPatternAtBase(dim, bx, by, bz, axis, zone) {
  const positions =
    axis === "x"
      ? [
          { x: bx - 1, y: by, z: bz, type: "minecraft:emerald_block" },
          { x: bx, y: by, z: bz, type: "minecraft:emerald_block" },
          { x: bx + 1, y: by, z: bz, type: "minecraft:emerald_block" },
          { x: bx, y: by + 1, z: bz, type: "minecraft:emerald_block" },
          { x: bx, y: by + 2, z: bz, type: "minecraft:beacon" },
        ]
      : [
          { x: bx, y: by, z: bz - 1, type: "minecraft:emerald_block" },
          { x: bx, y: by, z: bz, type: "minecraft:emerald_block" },
          { x: bx, y: by, z: bz + 1, type: "minecraft:emerald_block" },
          { x: bx, y: by + 1, z: bz, type: "minecraft:emerald_block" },
          { x: bx, y: by + 2, z: bz, type: "minecraft:beacon" },
        ];

  for (const p of positions) {
    if (!isPointInZone(p.x, p.y, p.z, zone)) return null;
    if (getBlockIdSafe(dim, p.x, p.y, p.z) !== p.type) return null;
  }
  return positions;
}

function getEffectiveSummonZone(castle) {
  const z = castle.summonZone;
  const baseMinY = typeof castle.baseY === "number" ? castle.baseY : z.minY;
  const baseMaxY = typeof castle.baseY === "number" ? castle.baseY + 5 : z.maxY;
  return {
    minX: z.minX,
    maxX: z.maxX,
    minY: Math.min(z.minY, baseMinY),
    maxY: Math.max(z.maxY, baseMaxY),
    minZ: z.minZ,
    maxZ: z.maxZ,
  };
}

function restoreAltarBlocks(dimension, blocks) {
  for (const p of blocks) {
    try {
      dimension.getBlock({ x: p.x, y: p.y, z: p.z })?.setType(p.type);
    } catch {
      // Bỏ qua
    }
  }
}

world.afterEvents.playerPlaceBlock.subscribe((event) => {
  const { block, dimension, player } = event;
  if (!block || !dimension || !(player instanceof Player) || !player.isValid) return;
  if (dimension.id !== OVERWORLD_ID) return;

  const placedId = block.typeId;
  if (placedId !== "minecraft:beacon" && placedId !== "minecraft:emerald_block") return;

  const bx = block.location.x;
  const by = block.location.y;
  const bz = block.location.z;

  const castles = readCastles();
  let matchingCastle = undefined;
  let effectiveZone = undefined;
  for (const c of castles) {
    if (!c.completed || !c.summonZone) continue;
    const zone = getEffectiveSummonZone(c);
    if (isPointInZone(bx, by, bz, zone)) {
      matchingCastle = c;
      effectiveZone = zone;
      break;
    }
  }
  if (!matchingCastle || !effectiveZone) return;

  const baseCandidates =
    placedId === "minecraft:beacon"
      ? [{ x: bx, y: by - 2, z: bz }]
      : [
          { x: bx, y: by - 1, z: bz },
          { x: bx, y: by, z: bz },
          { x: bx - 1, y: by, z: bz },
          { x: bx + 1, y: by, z: bz },
          { x: bx, y: by, z: bz - 1 },
          { x: bx, y: by, z: bz + 1 },
        ];

  let matchedBlocks = null;
  for (const base of baseCandidates) {
    matchedBlocks =
      checkAltarPatternAtBase(dimension, base.x, base.y, base.z, "x", effectiveZone) ??
      checkAltarPatternAtBase(dimension, base.x, base.y, base.z, "z", effectiveZone);
    if (matchedBlocks) break;
  }
  if (!matchedBlocks) return;

  const existingBoss = getConfirmedActiveBoss();
  if (existingBoss) {
    player.sendMessage(
      \`Boss Xanh đã tồn tại tại \${formatBossLocationText(existingBoss)}! Không thể triệu hồi thêm.\`
    );
    return;
  }

  const spawnLoc = matchingCastle.bossSpawn ?? { x: bx + 0.5, y: by, z: bz + 0.5 };
  for (const p of matchedBlocks) {
    try {
      dimension.getBlock({ x: p.x, y: p.y, z: p.z })?.setType("minecraft:air");
    } catch {
      restoreAltarBlocks(dimension, matchedBlocks);
      player.sendMessage("Không thể tiêu thụ vật liệu triệu hồi tại vị trí này.");
      return;
    }
  }

  isSummoningBossXanh = true;
  let spawned = false;
  try {
    const boss = dimension.spawnEntity(BOSS_TYPE_ID, spawnLoc);
    if (isBossAlive(boss)) {
      spawned = true;
      saveBossState(boss);
      try {
        dimension.playSound("mob.wither.spawn", spawnLoc);
      } catch {
        // Bỏ qua nếu không phát được âm thanh
      }
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        try {
          dimension.spawnParticle("minecraft:totem_particle", {
            x: spawnLoc.x + Math.cos(angle) * 1.5,
            y: spawnLoc.y + 1.5,
            z: spawnLoc.z + Math.sin(angle) * 1.5,
          });
        } catch {
          // Bỏ qua
        }
      }
      notifyNearLocation(dimension, spawnLoc, "Boss Xanh đã được triệu hồi tại Đại sảnh!");
    } else {
      try {
        boss?.remove();
      } catch {
        // Bỏ qua
      }
    }
  } catch {
    spawned = false;
  } finally {
    isSummoningBossXanh = false;
  }

  if (!spawned) {
    restoreAltarBlocks(dimension, matchedBlocks);
    player.sendMessage("Không thể triệu hồi Boss Xanh tại vị trí này.");
  }
});

world.afterEvents.worldLoad.subscribe(() => {
  reconcileBossOnReady();
  resumeIncompleteCastles();
});

world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    reconcileBossOnReady();
    resumeIncompleteCastles();
  }
});
`,
  },
];

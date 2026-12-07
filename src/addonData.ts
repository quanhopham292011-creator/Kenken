import { LOOT_TABLE_FILES } from './lootTables';
import { CASTLE_BP_RP_FILES } from './castleData';
export {
  SWORD_SPRITES,
  canvasToPngBytes,
  drawSwordSpriteOnCanvas,
  type SwordSpriteSpec,
} from './swordSprites';
export { LUFFY_TEXTURE_PATH, drawLuffySkinOnCanvas } from './luffySkin';
export { DOLLAR_TEXTURE_PATH, drawDollarSpriteOnCanvas } from './dollarSprite';
export {
  CU_BLUE_TEXTURE_PATH,
  CU_RED_TEXTURE_PATH,
  drawCuBlueOnCanvas,
  drawCuRedOnCanvas,
} from './golemSprites';
export {
  BOSS_XANH_TEXTURE_PATH,
  BOSS_XANH_SPAWN_EGG_TEXTURE_PATH,
  CASTLE_MARKER_TEXTURE_PATH,
  drawBossXanhOnCanvas,
  drawBossXanhSpawnEggOnCanvas,
  drawTransparentMarkerOnCanvas,
} from './bossSprites';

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
    },
    {
      "module_name": "@minecraft/server-ui",
      "version": "2.6.0-beta"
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
    path: 'BP/items/do_la.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:item": {
    "description": {
      "identifier": "kiem:do_la",
      "menu_category": {
        "category": "items"
      }
    },
    "components": {
      "minecraft:icon": {
        "textures": {
          "default": "do_la"
        }
      },
      "minecraft:display_name": {
        "value": "Đô la"
      },
      "minecraft:max_stack_size": 64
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
    path: 'BP/entities/luffy.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:entity": {
    "description": {
      "identifier": "kiem:luffy",
      "is_spawnable": true,
      "is_summonable": true,
      "is_experimental": false
    },
    "component_groups": {
      "luffy:friendly_interact": {
        "minecraft:interact": {
          "interactions": [
            {
              "on_interact": {
                "filters": {
                  "test": "is_family",
                  "subject": "other",
                  "value": "player"
                }
              },
              "interact_text": "action.interact.luffy_shop",
              "swing": false
            }
          ]
        }
      },
      "luffy:hostile": {
        "minecraft:attack": {
          "damage": 3
        },
        "minecraft:behavior.melee_box_attack": {
          "priority": 2,
          "speed_multiplier": 0.75,
          "track_target": true
        }
      }
    },
    "components": {
      "minecraft:type_family": {
        "family": ["luffy", "mob"]
      },
      "minecraft:collision_box": {
        "width": 0.6,
        "height": 1.8
      },
      "minecraft:health": {
        "value": 300,
        "max": 300
      },
      "minecraft:follow_range": {
        "value": 16
      },
      "minecraft:movement": {
        "value": 0.45
      },
      "minecraft:movement.basic": {},
      "minecraft:jump.static": {},
      "minecraft:can_climb": {},
      "minecraft:navigation.walk": {
        "avoid_water": true,
        "can_open_doors": true,
        "can_pass_doors": true,
        "can_path_over_water": true
      },
      "minecraft:physics": {},
      "minecraft:pushable": {
        "is_pushable": true,
        "is_pushable_by_piston": true
      },
      "minecraft:persistent": {},
      "minecraft:nameable": {},
      "minecraft:loot": {
        "table": "loot_tables/entities/luffy.json"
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
      "minecraft:behavior.random_stroll": {
        "priority": 6,
        "speed_multiplier": 0.6
      },
      "minecraft:behavior.look_at_player": {
        "priority": 7,
        "look_distance": 8.0
      },
      "minecraft:behavior.random_look_around": {
        "priority": 8
      }
    },
    "events": {
      "minecraft:entity_spawned": {
        "add": {
          "component_groups": ["luffy:friendly_interact"]
        },
        "remove": {
          "component_groups": ["luffy:hostile"]
        }
      },
      "luffy:become_cautious": {
        "remove": {
          "component_groups": ["luffy:friendly_interact", "luffy:hostile"]
        }
      },
      "luffy:become_hostile": {
        "add": {
          "component_groups": ["luffy:hostile"]
        },
        "remove": {
          "component_groups": ["luffy:friendly_interact"]
        }
      },
      "luffy:become_friendly": {
        "add": {
          "component_groups": ["luffy:friendly_interact"]
        },
        "remove": {
          "component_groups": ["luffy:hostile"]
        }
      }
    }
  }
}
`,
  },
  {
    path: 'BP/entities/cu_blue.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:entity": {
    "description": {
      "identifier": "kiem:cu_blue",
      "is_spawnable": true,
      "is_summonable": true,
      "is_experimental": false
    },
    "components": {
      "minecraft:type_family": {
        "family": ["cu_blue", "golem", "mob"]
      },
      "minecraft:collision_box": {
        "width": 1.82,
        "height": 3.5
      },
      "minecraft:health": {
        "value": 120,
        "max": 120
      },
      "minecraft:attack": {
        "damage": 8
      },
      "minecraft:follow_range": {
        "value": 24
      },
      "minecraft:movement": {
        "value": 0.22
      },
      "minecraft:knockback_resistance": {
        "value": 0.85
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
      "minecraft:despawn": {
        "despawn_from_distance": {}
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
      "minecraft:behavior.melee_box_attack": {
        "priority": 2,
        "speed_multiplier": 1.1,
        "track_target": true
      },
      "minecraft:behavior.random_stroll": {
        "priority": 6,
        "speed_multiplier": 0.7
      },
      "minecraft:behavior.look_at_player": {
        "priority": 7,
        "look_distance": 8.0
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
    path: 'BP/entities/cu_red.json',
    content: `{
  "format_version": "1.21.0",
  "minecraft:entity": {
    "description": {
      "identifier": "kiem:cu_red",
      "is_spawnable": true,
      "is_summonable": true,
      "is_experimental": false
    },
    "components": {
      "minecraft:type_family": {
        "family": ["cu_red", "golem", "mob"]
      },
      "minecraft:collision_box": {
        "width": 1.82,
        "height": 3.5
      },
      "minecraft:health": {
        "value": 140,
        "max": 140
      },
      "minecraft:attack": {
        "damage": 10
      },
      "minecraft:follow_range": {
        "value": 24
      },
      "minecraft:movement": {
        "value": 0.22
      },
      "minecraft:knockback_resistance": {
        "value": 0.85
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
      "minecraft:despawn": {
        "despawn_from_distance": {}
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
      "minecraft:behavior.melee_box_attack": {
        "priority": 2,
        "speed_multiplier": 1.1,
        "track_target": true
      },
      "minecraft:behavior.random_stroll": {
        "priority": 6,
        "speed_multiplier": 0.7
      },
      "minecraft:behavior.look_at_player": {
        "priority": 7,
        "look_distance": 8.0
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
    path: 'BP/spawn_rules/cu_blue.json',
    content: `{
  "format_version": "1.8.0",
  "minecraft:spawn_rules": {
    "description": {
      "identifier": "kiem:cu_blue",
      "population_control": "monster"
    },
    "conditions": [
      {
        "minecraft:spawns_on_surface": {},
        "minecraft:brightness_filter": {
          "min": 0,
          "max": 15,
          "adjust_for_weather": false
        },
        "minecraft:weight": {
          "default": 4
        },
        "minecraft:herd": {
          "min_size": 1,
          "max_size": 1
        },
        "minecraft:density_limit": {
          "surface": 1,
          "underground": 0
        },
        "minecraft:biome_filter": {
          "any_of": [
            {
              "all_of": [
                {
                  "test": "has_biome_tag",
                  "operator": "==",
                  "value": "forest"
                },
                {
                  "test": "has_biome_tag",
                  "operator": "!=",
                  "value": "taiga"
                },
                {
                  "test": "has_biome_tag",
                  "operator": "!=",
                  "value": "jungle"
                },
                {
                  "test": "has_biome_tag",
                  "operator": "!=",
                  "value": "roofed"
                }
              ]
            },
            {
              "test": "has_biome_tag",
              "operator": "==",
              "value": "birch"
            },
            {
              "test": "has_biome_tag",
              "operator": "==",
              "value": "plains"
            },
            {
              "test": "has_biome_tag",
              "operator": "==",
              "value": "mountain"
            },
            {
              "test": "has_biome_tag",
              "operator": "==",
              "value": "extreme_hills"
            }
          ]
        }
      }
    ]
  }
}
`,
  },
  {
    path: 'BP/spawn_rules/cu_red.json',
    content: `{
  "format_version": "1.8.0",
  "minecraft:spawn_rules": {
    "description": {
      "identifier": "kiem:cu_red",
      "population_control": "monster"
    },
    "conditions": [
      {
        "minecraft:spawns_on_surface": {},
        "minecraft:brightness_filter": {
          "min": 0,
          "max": 15,
          "adjust_for_weather": false
        },
        "minecraft:weight": {
          "default": 5
        },
        "minecraft:herd": {
          "min_size": 1,
          "max_size": 1
        },
        "minecraft:density_limit": {
          "surface": 1,
          "underground": 1
        },
        "minecraft:biome_filter": {
          "test": "has_biome_tag",
          "operator": "==",
          "value": "savanna"
        }
      },
      {
        "minecraft:spawns_underground": {},
        "minecraft:brightness_filter": {
          "min": 0,
          "max": 15,
          "adjust_for_weather": false
        },
        "minecraft:weight": {
          "default": 4
        },
        "minecraft:herd": {
          "min_size": 1,
          "max_size": 1
        },
        "minecraft:density_limit": {
          "surface": 1,
          "underground": 1
        },
        "minecraft:biome_filter": {
          "test": "has_biome_tag",
          "operator": "==",
          "value": "overworld"
        }
      }
    ]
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
import "./luffy.js";
import "./castle.js";
import { getSkillCooldownMultiplier } from "./golem_buffs.js";

// Định danh các thanh kiếm
const FIRE_SWORD_ID = "kiem:kiem_lua";
const ICE_SWORD_ID = "kiem:kiem_bang";
const KATANA_ID = "kiem:katana";
const YORU_ID = "kiem:yoru";
const FLORENTINO_ID = "kiem:florentino";
const SABER_ID = "kiem:saber";

// Thông số Kiếm Lửa (giữ nguyên)
const RING_RADIUS = 4;
const RING_DURATION_TICKS = 5 * 20;
const RING_COOLDOWN_TICKS = 15 * 20;
const RING_DAMAGE = 2;
const HIT_BURN_SECONDS = 4;
const RING_BURN_SECONDS = 3;

// Thông số Kiếm Băng
const ICE_HIT_SLOW_TICKS = 3 * 20;
const ICE_WAVE_RADIUS = 6;
const ICE_WAVE_DAMAGE = 4;
const ICE_FREEZE_TICKS = 2 * 20;
const ICE_COOLDOWN_TICKS = 15 * 20;

// Thông số Katana
const KATANA_RANGE = 5;
const KATANA_DAMAGE = 10;
const KATANA_COOLDOWN_TICKS = 12 * 20;

// Thông số Hắc Kiếm Yoru
const YORU_RANGE = 12;
const YORU_DAMAGE = 16;
const YORU_COOLDOWN_TICKS = 20 * 20;

// Thông số Thanh Kiếm Florentino
const FLORENTINO_RANGE = 4;
const FLORENTINO_DAMAGE = 5;
const FLORENTINO_MISS_COOLDOWN_TICKS = 10 * 20;
const FLORENTINO_ONE_HIT_COOLDOWN_TICKS = 3 * 20;

// Thông số Saber
const SABER_HAKI_RADIUS = 6;
const SABER_HAKI_DAMAGE = 4;
const SABER_HAKI_SLOW_TICKS = 30; // 1,5 giây
const SABER_HAKI_COOLDOWN_TICKS = 15 * 20;
const SABER_PARRY_DURATION_TICKS = 30; // 1,5 giây
const SABER_PARRY_DAMAGE = 10;
const SABER_PARRY_COOLDOWN_TICKS = 20 * 20;

// Hồi chiêu riêng cho từng kỹ năng theo player.id
const fireCooldownUntilTick = new Map();
const iceCooldownUntilTick = new Map();
const katanaCooldownUntilTick = new Map();
const yoruCooldownUntilTick = new Map();
const florentinoCooldownUntilTick = new Map();
const saberHakiCooldownUntilTick = new Map();
const saberParryCooldownUntilTick = new Map();
const saberParryUntilTick = new Map();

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

  const cooldownMultiplier = getSkillCooldownMultiplier(player);
  const adjustedTicks = Math.max(1, Math.round(cooldownTicks * cooldownMultiplier));
  cooldownMap.set(player.id, now + adjustedTicks);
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
    { radius: ICE_WAVE_RADIUS, count: 28 },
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

// Kỹ năng Lướt (Thanh Kiếm Florentino)
function castFlorentinoDash(player) {
  // Bước 1: Kiểm tra hồi chiêu riêng (chưa đặt hồi chiêu)
  const now = system.currentTick;
  const untilTick = florentinoCooldownUntilTick.get(player.id) ?? 0;
  if (now < untilTick) {
    const remainingSeconds = Math.ceil((untilTick - now) / 20);
    player.onScreenDisplay.setActionBar(
      \`Hồi chiêu Lướt: \${remainingSeconds} giây\`
    );
    return;
  }

  const dim = player.dimension;
  const startFeet = player.location;
  const dir = player.getViewDirection();
  const horizLen = Math.hypot(dir.x, dir.z);
  if (horizLen <= 0.001) {
    player.onScreenDisplay.setActionBar("Bị vật cản");
    return;
  }

  // Lướt theo mặt phẳng ngang XZ
  const hDir = { x: dir.x / horizLen, y: 0, z: dir.z / horizLen };
  const ankleOrigin = { x: startFeet.x, y: startFeet.y + 0.45, z: startFeet.z };
  const waistOrigin = { x: startFeet.x, y: startFeet.y + 0.9, z: startFeet.z };
  const headOrigin = { x: startFeet.x, y: startFeet.y + 1.6, z: startFeet.z };

  const safeHorizMax = Math.min(
    getMaxUnobstructedDistance(dim, ankleOrigin, hDir, FLORENTINO_RANGE),
    getMaxUnobstructedDistance(dim, waistOrigin, hDir, FLORENTINO_RANGE),
    getMaxUnobstructedDistance(dim, headOrigin, hDir, FLORENTINO_RANGE)
  );

  let dashedDist = 0;
  for (let d = Math.floor(safeHorizMax * 2) / 2; d >= 1; d -= 0.5) {
    const dest = {
      x: startFeet.x + hDir.x * d,
      y: startFeet.y,
      z: startFeet.z + hDir.z * d,
    };
    try {
      if (player.tryTeleport(dest, { checkForBlocks: true })) {
        dashedDist = d;
        break;
      }
    } catch {
      // Thử khoảng cách ngắn hơn nếu bị vướng
    }
  }

  // Bị chắn ngay, không lướt được -> không làm gì và không tính hồi chiêu
  if (dashedDist <= 0) {
    player.onScreenDisplay.setActionBar("Bị vật cản");
    return;
  }

  // Gây 5 sát thương cho tất cả sinh vật sống trên đường lướt (mỗi mục tiêu 1 lần)
  const hitIds = new Set();
  let hitCount = 0;
  const stepSize = 0.5;

  for (let d = stepSize; d <= dashedDist + 0.001; d += stepSize) {
    const dist = Math.min(d, dashedDist);
    const point = {
      x: waistOrigin.x + hDir.x * dist,
      y: waistOrigin.y,
      z: waistOrigin.z + hDir.z * dist,
    };

    const nearby = dim.getEntities({
      location: point,
      maxDistance: 1.4,
      excludeTypes: ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand"],
    });

    for (const target of nearby) {
      if (target.id === player.id || hitIds.has(target.id)) continue;
      if (!isLivingEntity(target)) continue;

      const forwardProj =
        (target.location.x - startFeet.x) * hDir.x +
        (target.location.z - startFeet.z) * hDir.z;
      if (forwardProj < -0.2 || forwardProj > dashedDist + 0.8) continue;

      const targetCenter = {
        x: target.location.x,
        y: target.location.y + 0.5,
        z: target.location.z,
      };
      if (hasWallBetween(dim, point, targetCenter)) continue;

      hitIds.add(target.id);
      try {
        const applied = target.applyDamage(FLORENTINO_DAMAGE, {
          cause: EntityDamageCause.entityAttack,
          damagingEntity: player,
        });
        if (applied !== false) {
          hitCount += 1;
        }
      } catch {
        // Bỏ qua nếu không thể gây sát thương
      }
    }

    if (dist >= dashedDist) break;
  }

  // Bước 2: Đặt hồi chiêu SAU khi biết kết quả lướt
  const cooldownMultiplier = getSkillCooldownMultiplier(player);
  if (hitCount === 0) {
    florentinoCooldownUntilTick.set(
      player.id,
      now + Math.max(1, Math.round(FLORENTINO_MISS_COOLDOWN_TICKS * cooldownMultiplier))
    );
  } else if (hitCount === 1) {
    florentinoCooldownUntilTick.set(
      player.id,
      now + Math.max(1, Math.round(FLORENTINO_ONE_HIT_COOLDOWN_TICKS * cooldownMultiplier))
    );
  } else {
    florentinoCooldownUntilTick.delete(player.id);
  }
}

// Kỹ năng 1 Saber: Bá Vương Khí (chạm giữ, không ngồi)
function castSaberHaki(player) {
  if (!checkAndConsumeCooldown(saberHakiCooldownUntilTick, player, SABER_HAKI_COOLDOWN_TICKS, "Bá Vương Khí")) {
    return;
  }

  try {
    player.onScreenDisplay.setActionBar("Bá Vương Khí!");
  } catch {
    // Bỏ qua
  }

  const center = player.location;
  const dim = player.dimension;

  // Tối đa 24 hạt đỏ-đen nhẹ cho điện thoại
  const hakiRings = [
    { radius: 3, count: 10 },
    { radius: SABER_HAKI_RADIUS, count: 14 },
  ];
  for (const r of hakiRings) {
    for (let i = 0; i < r.count; i++) {
      const angle = (i / r.count) * Math.PI * 2;
      const x = center.x + Math.cos(angle) * r.radius;
      const z = center.z + Math.sin(angle) * r.radius;
      try {
        dim.spawnParticle(
          i % 2 === 0 ? "minecraft:lava_particle" : "minecraft:obsidian_glow_dust_particle",
          { x, y: center.y + 0.5, z }
        );
      } catch {
        // Bỏ qua nếu ngoài giới hạn
      }
    }
  }

  const targets = dim.getEntities({
    location: center,
    maxDistance: SABER_HAKI_RADIUS,
    excludeTypes: ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand"],
  });

  for (const target of targets) {
    if (target.id === player.id) continue;
    if (!isLivingEntity(target)) continue;

    const dx = target.location.x - center.x;
    const dz = target.location.z - center.z;
    const len = Math.hypot(dx, dz);
    const ux = len > 0.01 ? dx / len : 1;
    const uz = len > 0.01 ? dz / len : 0;

    try {
      target.applyKnockback({ x: ux * 1.6, z: uz * 1.6 }, 0.45);
    } catch {
      // Bỏ qua nếu thực thể miễn nhiễm đẩy lùi
    }

    try {
      target.addEffect("slowness", SABER_HAKI_SLOW_TICKS, {
        amplifier: 4,
        showParticles: true,
      });
    } catch {
      // Bỏ qua nếu thực thể miễn nhiễm hiệu ứng
    }

    try {
      target.applyDamage(SABER_HAKI_DAMAGE, {
        cause: EntityDamageCause.entityAttack,
        damagingEntity: player,
      });
    } catch {
      // Bỏ qua nếu không thể gây sát thương
    }
  }
}

const hasBeforeEntityHurt = Boolean(world.beforeEvents && world.beforeEvents.entityHurt);

function applySaberParryCounter(defender, attacker) {
  if (!defender || !defender.isValid) return;

  if (!hasBeforeEntityHurt && typeof defender.removeEffect === "function") {
    try {
      defender.removeEffect("resistance");
    } catch {
      // Bỏ qua
    }
  }

  if (attacker && attacker.isValid && attacker.id !== defender.id && isLivingEntity(attacker)) {
    const dx = attacker.location.x - defender.location.x;
    const dz = attacker.location.z - defender.location.z;
    const len = Math.hypot(dx, dz);
    const ux = len > 0.01 ? dx / len : 1;
    const uz = len > 0.01 ? dz / len : 0;

    try {
      attacker.applyKnockback({ x: ux * 1.8, z: uz * 1.8 }, 0.45);
    } catch {
      // Bỏ qua nếu mục tiêu kháng đẩy lùi (ví dụ Boss Xanh)
    }

    try {
      attacker.applyDamage(SABER_PARRY_DAMAGE, {
        cause: EntityDamageCause.entityAttack,
        damagingEntity: defender,
      });
    } catch {
      // Bỏ qua nếu không thể phản sát thương
    }
  }

  try {
    defender.dimension.playSound("random.anvil_land", defender.location);
  } catch {
    // Bỏ qua
  }
  try {
    defender.onScreenDisplay.setActionBar("Đỡ Đòn! Phản 10 sát thương");
  } catch {
    // Bỏ qua
  }
}

// Kỹ năng 2 Saber: Đỡ Đòn (ngồi xuống + chạm giữ)
function castSaberParry(player) {
  if (!checkAndConsumeCooldown(saberParryCooldownUntilTick, player, SABER_PARRY_COOLDOWN_TICKS, "Đỡ Đòn")) {
    return;
  }

  saberParryUntilTick.set(player.id, system.currentTick + SABER_PARRY_DURATION_TICKS);

  if (!hasBeforeEntityHurt) {
    try {
      player.addEffect("resistance", SABER_PARRY_DURATION_TICKS, {
        amplifier: 255,
        showParticles: false,
      });
    } catch {
      // Bỏ qua
    }
  }

  try {
    player.onScreenDisplay.setActionBar("Đỡ Đòn (1,5 giây)");
  } catch {
    // Bỏ qua
  }
}

if (hasBeforeEntityHurt) {
  world.beforeEvents.entityHurt.subscribe((event) => {
    const { hurtEntity, damageSource } = event;
    if (!(hurtEntity instanceof Player)) return;

    const untilTick = saberParryUntilTick.get(hurtEntity.id);
    if (untilTick === undefined || system.currentTick > untilTick) return;
    if (!damageSource || damageSource.cause !== EntityDamageCause.entityAttack) return;
    if (damageSource.damagingProjectile) return;

    const attacker = damageSource.damagingEntity;
    if (!attacker || attacker.id === hurtEntity.id) return;

    event.cancel = true;
    saberParryUntilTick.delete(hurtEntity.id);
    system.run(() => {
      applySaberParryCounter(hurtEntity, attacker);
    });
  });
} else {
  world.afterEvents.entityHurt.subscribe((event) => {
    const { hurtEntity, damageSource } = event;
    if (!(hurtEntity instanceof Player)) return;

    const untilTick = saberParryUntilTick.get(hurtEntity.id);
    if (untilTick === undefined || system.currentTick > untilTick) return;
    if (!damageSource || damageSource.cause !== EntityDamageCause.entityAttack) return;
    if (damageSource.damagingProjectile) return;

    const attacker = damageSource.damagingEntity;
    if (!attacker || attacker.id === hurtEntity.id) return;

    saberParryUntilTick.delete(hurtEntity.id);
    applySaberParryCounter(hurtEntity, attacker);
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
  } else if (id === FLORENTINO_ID) {
    castFlorentinoDash(source);
  } else if (id === SABER_ID) {
    if (source.isSneaking) {
      castSaberParry(source);
    } else {
      castSaberHaki(source);
    }
  }
});

// Dọn vòng lửa và kiếm khí khi người chơi chết hoặc thoát game
world.afterEvents.entityDie.subscribe((event) => {
  activeRings.delete(event.deadEntity.id);
  saberParryUntilTick.delete(event.deadEntity.id);
});

world.afterEvents.playerLeave.subscribe((event) => {
  activeRings.delete(event.playerId);
  saberParryUntilTick.delete(event.playerId);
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
  {
    path: 'BP/scripts/golem_buffs.js',
    content: `import { EntityComponentTypes, Player, system, world } from "@minecraft/server";

const CU_BLUE_ID = "kiem:cu_blue";
const CU_RED_ID = "kiem:cu_red";
const BLUE_BUFF_PROP = "kiem:blue_buff_ticks";

const BLUE_BUFF_DURATION_TICKS = 300 * 20; // 300 giây
const BLUE_BUFF_MULTIPLIER = 0.7; // Giảm 30% hồi chiêu
const RED_BUFF_HEAL_HP = 12; // 6 trái tim = 12 máu
const RED_BUFF_REGEN_TICKS = 30 * 20; // Regeneration I 30 giây
const RED_BUFF_STRENGTH_TICKS = 60 * 20; // Strength I 60 giây
const RECENT_HIT_EXPIRE_TICKS = 10 * 20;

const blueBuffTicksByPlayerId = new Map();
const recentGolemAttackers = new Map();
let blueBuffIntervalId = undefined;

function stopBlueBuffLoop() {
  if (blueBuffIntervalId !== undefined) {
    system.clearRun(blueBuffIntervalId);
    blueBuffIntervalId = undefined;
  }
}

function ensureBlueBuffLoop() {
  if (blueBuffIntervalId !== undefined || blueBuffTicksByPlayerId.size === 0) return;

  blueBuffIntervalId = system.runInterval(() => {
    if (blueBuffTicksByPlayerId.size === 0) {
      stopBlueBuffLoop();
      return;
    }

    for (const [playerId, remaining] of blueBuffTicksByPlayerId.entries()) {
      let player;
      try {
        const ent = world.getEntity(playerId);
        if (ent instanceof Player && ent.isValid) {
          player = ent;
        }
      } catch {
        player = undefined;
      }

      // Nếu người chơi đã thoát game: ngừng đếm trong RAM, giữ nguyên thời gian đã lưu trong dynamic property
      if (!player) {
        blueBuffTicksByPlayerId.delete(playerId);
        continue;
      }

      const health = player.getComponent(EntityComponentTypes.Health);
      if (!health || health.currentValue <= 0) {
        blueBuffTicksByPlayerId.delete(playerId);
        player.setDynamicProperty(BLUE_BUFF_PROP, undefined);
        continue;
      }

      const nextTicks = remaining - 20;
      if (nextTicks <= 0) {
        blueBuffTicksByPlayerId.delete(playerId);
        player.setDynamicProperty(BLUE_BUFF_PROP, undefined);
        try {
          player.onScreenDisplay.setActionBar("Bùa Xanh đã hết hiệu lực");
        } catch {
          // Bỏ qua
        }
      } else {
        blueBuffTicksByPlayerId.set(playerId, nextTicks);
        player.setDynamicProperty(BLUE_BUFF_PROP, nextTicks);
      }
    }

    if (blueBuffTicksByPlayerId.size === 0) {
      stopBlueBuffLoop();
    }
  }, 20);
}

function syncOnlinePlayerBlueBuff(player) {
  if (!(player instanceof Player) || !player.isValid) return;

  const health = player.getComponent(EntityComponentTypes.Health);
  if (!health || health.currentValue <= 0) {
    blueBuffTicksByPlayerId.delete(player.id);
    player.setDynamicProperty(BLUE_BUFF_PROP, undefined);
    return;
  }

  const saved = player.getDynamicProperty(BLUE_BUFF_PROP);
  if (typeof saved === "number" && saved > 0) {
    blueBuffTicksByPlayerId.set(player.id, saved);
    ensureBlueBuffLoop();
  } else {
    blueBuffTicksByPlayerId.delete(player.id);
  }
}

function clearAllBuffsOnPlayer(player) {
  if (!(player instanceof Player) || !player.isValid) return;

  blueBuffTicksByPlayerId.delete(player.id);
  player.setDynamicProperty(BLUE_BUFF_PROP, undefined);

  if (typeof player.removeEffect === "function") {
    try {
      player.removeEffect("regeneration");
      player.removeEffect("strength");
    } catch {
      // Bỏ qua nếu không có hiệu ứng hoặc phiên bản không hỗ trợ
    }
  }
}

// Hàm dùng chung lấy hệ số hồi chiêu cho các skill kiếm (0.7 khi có Bùa Xanh, 1 khi không)
export function getSkillCooldownMultiplier(player) {
  if (!(player instanceof Player) || !player.isValid) return 1;

  const activeTicks = blueBuffTicksByPlayerId.get(player.id);
  if (typeof activeTicks === "number" && activeTicks > 0) {
    return BLUE_BUFF_MULTIPLIER;
  }

  const saved = player.getDynamicProperty(BLUE_BUFF_PROP);
  if (typeof saved === "number" && saved > 0) {
    blueBuffTicksByPlayerId.set(player.id, saved);
    ensureBlueBuffLoop();
    return BLUE_BUFF_MULTIPLIER;
  }

  return 1;
}

function resolveAttackerPlayer(damageSource) {
  const direct = damageSource?.damagingEntity;
  if (direct instanceof Player && direct.isValid) {
    return direct;
  }

  const projectile = damageSource?.damagingProjectile;
  if (projectile && projectile.isValid) {
    try {
      const projComp = projectile.getComponent("minecraft:projectile");
      const owner = projComp?.owner;
      if (owner instanceof Player && owner.isValid) {
        return owner;
      }
    } catch {
      // Bỏ qua nếu không đọc được chủ thể đạn
    }
  }
  return undefined;
}

function grantBlueBuff(player) {
  blueBuffTicksByPlayerId.set(player.id, BLUE_BUFF_DURATION_TICKS);
  player.setDynamicProperty(BLUE_BUFF_PROP, BLUE_BUFF_DURATION_TICKS);
  ensureBlueBuffLoop();
  try {
    player.onScreenDisplay.setActionBar("Nhận Bùa Xanh: -30% hồi chiêu (300 giây)");
  } catch {
    // Bỏ qua
  }
}

function grantRedBuff(player) {
  const health = player.getComponent(EntityComponentTypes.Health);
  if (health && health.currentValue > 0 && health.currentValue < health.effectiveMax) {
    try {
      health.setCurrentValue(
        Math.min(health.effectiveMax, health.currentValue + RED_BUFF_HEAL_HP)
      );
    } catch {
      // Bỏ qua nếu không thể chỉnh máu
    }
  }

  try {
    player.addEffect("regeneration", RED_BUFF_REGEN_TICKS, {
      amplifier: 0,
      showParticles: true,
    });
    player.addEffect("strength", RED_BUFF_STRENGTH_TICKS, {
      amplifier: 0,
      showParticles: true,
    });
    player.onScreenDisplay.setActionBar("Nhận Bùa Đỏ: +6 tim, Hồi phục & Sức mạnh");
  } catch {
    // Bỏ qua nếu thực thể không nhận hiệu ứng
  }
}

world.afterEvents.worldLoad.subscribe(() => {
  for (const player of world.getAllPlayers()) {
    syncOnlinePlayerBlueBuff(player);
  }
});

world.afterEvents.playerSpawn.subscribe((event) => {
  const { player, initialSpawn } = event;
  if (!player || !player.isValid) return;

  if (initialSpawn) {
    syncOnlinePlayerBlueBuff(player);
  } else {
    // Hồi sinh sau khi chết: đảm bảo không tự khôi phục bùa
    clearAllBuffsOnPlayer(player);
  }
});

world.afterEvents.entityHurt.subscribe((event) => {
  const { hurtEntity, damageSource } = event;
  if (!hurtEntity || !hurtEntity.isValid) return;
  if (hurtEntity.typeId !== CU_BLUE_ID && hurtEntity.typeId !== CU_RED_ID) return;

  const attacker = resolveAttackerPlayer(damageSource);
  if (!attacker) return;

  recentGolemAttackers.set(hurtEntity.id, {
    playerId: attacker.id,
    tick: system.currentTick,
  });
});

world.afterEvents.entityDie.subscribe((event) => {
  const { deadEntity, damageSource } = event;
  if (!deadEntity) return;

  if (deadEntity instanceof Player) {
    clearAllBuffsOnPlayer(deadEntity);
    return;
  }

  if (deadEntity.typeId !== CU_BLUE_ID && deadEntity.typeId !== CU_RED_ID) return;

  const recent = recentGolemAttackers.get(deadEntity.id);
  recentGolemAttackers.delete(deadEntity.id);

  let killer = resolveAttackerPlayer(damageSource);
  if (!killer && recent && system.currentTick - recent.tick <= RECENT_HIT_EXPIRE_TICKS) {
    try {
      const candidate = world.getEntity(recent.playerId);
      if (candidate instanceof Player && candidate.isValid) {
        killer = candidate;
      }
    } catch {
      killer = undefined;
    }
  }

  if (!killer) return;
  const killerHealth = killer.getComponent(EntityComponentTypes.Health);
  if (!killerHealth || killerHealth.currentValue <= 0) return;

  if (deadEntity.typeId === CU_BLUE_ID) {
    grantBlueBuff(killer);
  } else if (deadEntity.typeId === CU_RED_ID) {
    grantRedBuff(killer);
  }
});
`,
  },
  {
    path: 'BP/scripts/luffy_shop.js',
    content: `import { EntityComponentTypes, ItemStack, world } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

// =========================================================================
// BẢNG CẤU HÌNH CỬA HÀNG LUFFY (CHỈ CẦN SỬA TẠI ĐÂY)
// weight: tỷ lệ xuất hiện (6 = hay gặp, 3 = vừa, 1 = hiếm)
// =========================================================================
export const DOLLAR_ITEM_ID = "kiem:do_la";
export const SHOP_OFFER_COUNT = 6;
const SHOP_PROP_KEY = "kiem:luffy_shop";

export const SHOP_ITEMS = [
  // Tỷ lệ 6
  { id: "minecraft:ink_sac", name: "Túi mực", price: 15, weight: 6 },
  { id: "minecraft:tripwire_hook", name: "Móc bẫy dây", price: 12, weight: 6 },
  { id: "minecraft:leather_boots", name: "Giày da", price: 20, weight: 6 },
  { id: "minecraft:nautilus_shell", name: "Vỏ ốc anh vũ", price: 40, weight: 6 },
  { id: "minecraft:name_tag", name: "Thẻ tên", price: 50, weight: 6 },
  { id: "minecraft:saddle", name: "Yên cưỡi", price: 60, weight: 6 },
  // Tỷ lệ 3
  { id: "minecraft:totem_of_undying", name: "Vật tổ bất tử", price: 150, weight: 3 },
  { id: "minecraft:heart_of_the_sea", name: "Trái tim biển cả", price: 120, weight: 3 },
  { id: "kiem:kiem_bang", name: "Kiếm Băng", price: 120, weight: 3 },
  { id: "kiem:kiem_lua", name: "Kiếm Lửa", price: 200, weight: 3 },
  // Tỷ lệ 1
  { id: "minecraft:elytra", name: "Cánh cứng (Elytra)", price: 300, weight: 1 },
  { id: "kiem:yoru", name: "Hắc Kiếm Yoru", price: 400, weight: 1 },
];

// Hội thoại của Luffy (ngẫu nhiên, không lặp lại câu ngay trước đó)
const DIALOGUE_LINES = {
  meet: [
    "Này! Muốn mua gì không?",
    "Hôm nay có nhiều đồ hay lắm đấy, xem thử đi!",
    "Tớ mới kiếm được mấy món xịn nè, lại đây coi không?",
  ],
  openShop: [
    "Xem hàng đi! Có nhiều món thú vị đấy!",
    "Cứ chọn thoải mái đi, món nào cũng đáng tiền cả!",
    "Hàng tuyển đấy nhé, ưng món nào thì lấy luôn!",
  ],
  buySuccess: [
    "Shishishi! Giao dịch thành công!",
    "Cảm ơn nhé! Dùng cẩn thận đấy!",
    "Tuyệt vời! Chúc cậu đi phiêu lưu vui vẻ!",
  ],
  notEnoughMoney: [
    "Hết tiền rồi à?",
    "Chưa đủ Đô la rồi! Đi kiếm thêm rồi quay lại nhé!",
    "Thiếu mất một ít tiền rồi nè, cố thêm chút nữa!",
  ],
  attackedFirst: [
    "Này! Cậu đang làm gì vậy?!",
    "Đau đấy nhé! Sao tự dưng lại đánh tớ?!",
    "Này! Dừng tay lại đi, tớ không đùa đâu!",
  ],
};

const lastDialogueIndex = new Map();
const activeShopPlayers = new Set();
const SHOP_ITEM_MAP = new Map(SHOP_ITEMS.map((item) => [item.id, item]));

export function sayLuffyDialogue(player, situationKey) {
  if (!player || !player.isValid) return;
  const list = DIALOGUE_LINES[situationKey];
  if (!list || list.length === 0) return;

  const prevIdx = lastDialogueIndex.get(situationKey);
  let nextIdx = Math.floor(Math.random() * list.length);
  if (list.length > 1 && nextIdx === prevIdx) {
    nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
  }
  lastDialogueIndex.set(situationKey, nextIdx);

  try {
    player.sendMessage("[Luffy] " + list[nextIdx]);
  } catch {
    // Hội thoại không bao giờ làm gián đoạn giao dịch
  }
}

function rollWeightedOffers() {
  const pool = [...SHOP_ITEMS];
  const picked = [];
  const count = Math.min(SHOP_OFFER_COUNT, pool.length);

  for (let i = 0; i < count; i++) {
    let totalWeight = 0;
    for (const entry of pool) {
      totalWeight += Math.max(0, Number(entry.weight) || 0);
    }
    if (totalWeight <= 0) break;

    let roll = Math.random() * totalWeight;
    let chosenIdx = pool.length - 1;
    for (let j = 0; j < pool.length; j++) {
      roll -= Math.max(0, Number(pool[j].weight) || 0);
      if (roll <= 0) {
        chosenIdx = j;
        break;
      }
    }

    const [chosen] = pool.splice(chosenIdx, 1);
    picked.push({ id: chosen.id, bought: false });
  }

  return picked;
}

function hydrateOffers(rawList) {
  if (!Array.isArray(rawList)) return null;
  const seen = new Set();
  const offers = [];

  for (const entry of rawList) {
    if (!entry || typeof entry.id !== "string" || seen.has(entry.id)) continue;
    const config = SHOP_ITEM_MAP.get(entry.id);
    if (!config) continue;
    seen.add(entry.id);
    offers.push({
      id: config.id,
      name: config.name,
      price: config.price,
      bought: Boolean(entry.bought),
    });
  }

  return offers.length > 0 ? offers : null;
}

function saveOffers(offers) {
  const minimal = offers.map((o) => ({ id: o.id, bought: Boolean(o.bought) }));
  world.setDynamicProperty(SHOP_PROP_KEY, JSON.stringify(minimal));
}

export function ensureLuffyShop() {
  const raw = world.getDynamicProperty(SHOP_PROP_KEY);
  if (typeof raw === "string" && raw.length > 0) {
    try {
      const parsed = hydrateOffers(JSON.parse(raw));
      if (parsed && parsed.length === Math.min(SHOP_OFFER_COUNT, SHOP_ITEMS.length)) {
        return parsed;
      }
    } catch {
      // Dữ liệu hỏng sẽ tạo lại
    }
  }

  const fresh = hydrateOffers(rollWeightedOffers()) ?? [];
  saveOffers(fresh);
  return fresh;
}

export function resetLuffyShop() {
  const fresh = hydrateOffers(rollWeightedOffers()) ?? [];
  saveOffers(fresh);
  return fresh;
}

export function clearLuffyShop() {
  world.setDynamicProperty(SHOP_PROP_KEY, undefined);
}

function countDollars(container) {
  let total = 0;
  for (let i = 0; i < container.size; i++) {
    const item = container.getItem(i);
    if (item && item.typeId === DOLLAR_ITEM_ID) {
      total += item.amount;
    }
  }
  return total;
}

function canFitPurchasedItem(container, itemStack, dollarPrice) {
  if (container.emptySlotsCount > 0) return true;

  let freedDollarSlot = false;
  let remainingPrice = dollarPrice;

  for (let i = 0; i < container.size; i++) {
    const slotItem = container.getItem(i);
    if (!slotItem) return true;

    if (
      slotItem.typeId === itemStack.typeId &&
      slotItem.amount < slotItem.maxAmount &&
      slotItem.isStackableWith(itemStack)
    ) {
      return true;
    }

    if (remainingPrice > 0 && slotItem.typeId === DOLLAR_ITEM_ID) {
      if (slotItem.amount <= remainingPrice) {
        freedDollarSlot = true;
      }
      remainingPrice -= Math.min(slotItem.amount, remainingPrice);
    }
  }

  return freedDollarSlot;
}

function deductDollars(container, amount) {
  let remaining = amount;
  for (let i = 0; i < container.size && remaining > 0; i++) {
    const item = container.getItem(i);
    if (!item || item.typeId !== DOLLAR_ITEM_ID) continue;

    if (item.amount <= remaining) {
      remaining -= item.amount;
      container.getSlot(i).setItem(undefined);
    } else {
      item.amount -= remaining;
      remaining = 0;
      container.getSlot(i).setItem(item);
    }
  }
  return remaining === 0;
}

function refundDollars(container, amount, player) {
  let remaining = amount;
  while (remaining > 0) {
    const batch = Math.min(64, remaining);
    remaining -= batch;
    const leftover = container.addItem(new ItemStack(DOLLAR_ITEM_ID, batch));
    if (leftover) {
      try {
        player.dimension.spawnItem(leftover, player.location);
      } catch {
        // Bỏ qua nếu không thể thả item
      }
    }
  }
}

export async function openLuffyShop(player, luffy, isFriendlyFn) {
  if (!player || !player.isValid) return;
  if (!luffy || !luffy.isValid || !isFriendlyFn()) return;
  if (activeShopPlayers.has(player.id)) return;

  activeShopPlayers.add(player.id);
  try {
    const inventoryComp = player.getComponent(EntityComponentTypes.Inventory);
    const container = inventoryComp?.container;
    if (!container) return;

    const offers = ensureLuffyShop();
    const balance = countDollars(container);

    const form = new ActionFormData()
      .title("Cửa Hàng Của Luffy")
      .body(
        "Đô la hiện có: " +
          balance +
          "$\\nChọn món muốn mua (mỗi lần Luffy xuất hiện chỉ mua 1 lần/món):"
      );

    for (const offer of offers) {
      if (offer.bought) {
        form.button(offer.name + " - Hết hàng");
      } else {
        form.button(offer.name + " - " + offer.price + "$");
      }
    }

    sayLuffyDialogue(player, "openShop");

    const response = await form.show(player);
    if (response.canceled || response.selection === undefined) return;

    // Kiểm tra lại sau khi đóng form đề phòng Luffy đổi thái độ hoặc chết lúc đang mở
    if (!player.isValid || !luffy.isValid || !isFriendlyFn()) {
      player.sendMessage("[Luffy] Bây giờ không thể giao dịch!");
      return;
    }

    const latestOffers = ensureLuffyShop();
    const chosen = latestOffers[response.selection];
    if (!chosen) return;

    if (chosen.bought) {
      player.sendMessage("[Luffy] Món " + chosen.name + " đã hết hàng rồi!");
      return;
    }

    const latestContainer = player.getComponent(EntityComponentTypes.Inventory)?.container;
    if (!latestContainer) return;

    const currentBalance = countDollars(latestContainer);
    if (currentBalance < chosen.price) {
      sayLuffyDialogue(player, "notEnoughMoney");
      player.sendMessage(
        "Không đủ Đô la! Cần " + chosen.price + "$, bạn hiện có " + currentBalance + "$."
      );
      return;
    }

    let rewardStack;
    try {
      rewardStack = new ItemStack(chosen.id, 1);
    } catch {
      player.sendMessage("Không thể tạo vật phẩm " + chosen.name + ".");
      return;
    }

    if (!canFitPurchasedItem(latestContainer, rewardStack, chosen.price)) {
      player.sendMessage("Túi đồ đã đầy! Hãy dọn trống ít nhất 1 ô trước khi mua.");
      return;
    }

    const paid = deductDollars(latestContainer, chosen.price);
    if (!paid) {
      player.sendMessage("Giao dịch bị hủy do không thể trừ Đô la an toàn.");
      return;
    }

    const leftover = latestContainer.addItem(rewardStack);
    if (leftover) {
      refundDollars(latestContainer, chosen.price, player);
      player.sendMessage("Túi đồ không đủ chỗ, đã hoàn lại " + chosen.price + "$ cho bạn.");
      return;
    }

    chosen.bought = true;
    saveOffers(latestOffers);
    sayLuffyDialogue(player, "buySuccess");
  } finally {
    activeShopPlayers.delete(player.id);
  }
}
`,
  },
  {
    path: 'BP/scripts/luffy_quest.js',
    content: `import { EntityComponentTypes, ItemStack, Player, system, world } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { DOLLAR_ITEM_ID, openLuffyShop } from "./luffy_shop.js";

// =========================================================================
// CẤU HÌNH NHIỆM VỤ CỦA LUFFY (CHỈ CẦN SỬA TẠI ĐÂY)
// =========================================================================
export const QUEST_UNLOCK_SHOP_COUNT = 5;
const PLAYER_QUEST_PROP = "kiem:luffy_quests";
const LUFFY_WORLD_ID_PROP = "kiem:luffy_id";
const RECENT_ATTACK_EXPIRE_TICKS = 10 * 20;

export const RARITY_CONFIG = {
  common: { key: "common", label: "Thường", weight: 55, minReward: 3, maxReward: 8 },
  rare: { key: "rare", label: "Hiếm", weight: 30, minReward: 10, maxReward: 25 },
  very_rare: { key: "very_rare", label: "Rất hiếm", weight: 12, minReward: 34, maxReward: 68 },
  ultra_rare: { key: "ultra_rare", label: "Cực hiếm", weight: 3, minReward: 113, maxReward: 160 },
};

// Chỉ sử dụng các ID vật phẩm & quái vật thực sự tồn tại trong Minecraft Bedrock vanilla
export const QUEST_POOL = [
  // Thường (3 - 8$)
  { id: "c_cobble", type: "collect", rarity: "common", targetId: "minecraft:cobblestone", targetName: "Đá cuội", targetAmount: 24 },
  { id: "c_oak_log", type: "collect", rarity: "common", targetId: "minecraft:oak_log", targetName: "Gỗ sồi", targetAmount: 12 },
  { id: "c_coal", type: "collect", rarity: "common", targetId: "minecraft:coal", targetName: "Than", targetAmount: 10 },
  { id: "c_apple", type: "collect", rarity: "common", targetId: "minecraft:apple", targetName: "Táo", targetAmount: 4 },
  { id: "c_beef", type: "collect", rarity: "common", targetId: "minecraft:cooked_beef", targetName: "Thịt bò nướng", targetAmount: 6 },
  { id: "h_zombie", type: "hunt", rarity: "common", targetId: "minecraft:zombie", targetName: "Thây ma (Zombie)", targetAmount: 5 },
  { id: "h_skeleton", type: "hunt", rarity: "common", targetId: "minecraft:skeleton", targetName: "Bộ xương (Skeleton)", targetAmount: 5 },
  { id: "h_spider", type: "hunt", rarity: "common", targetId: "minecraft:spider", targetName: "Nhện", targetAmount: 5 },

  // Hiếm (10 - 25$)
  { id: "c_iron", type: "collect", rarity: "rare", targetId: "minecraft:iron_ingot", targetName: "Thỏi sắt", targetAmount: 8 },
  { id: "c_gold", type: "collect", rarity: "rare", targetId: "minecraft:gold_ingot", targetName: "Thỏi vàng", targetAmount: 6 },
  { id: "c_lapis", type: "collect", rarity: "rare", targetId: "minecraft:lapis_lazuli", targetName: "Ngọc lưu ly", targetAmount: 10 },
  { id: "c_pearl", type: "collect", rarity: "rare", targetId: "minecraft:ender_pearl", targetName: "Ngọc Ender", targetAmount: 3 },
  { id: "h_creeper", type: "hunt", rarity: "rare", targetId: "minecraft:creeper", targetName: "Creeper", targetAmount: 4 },
  { id: "h_enderman", type: "hunt", rarity: "rare", targetId: "minecraft:enderman", targetName: "Enderman", targetAmount: 3 },
  { id: "h_witch", type: "hunt", rarity: "rare", targetId: "minecraft:witch", targetName: "Phù thủy (Witch)", targetAmount: 2 },

  // Rất hiếm (34 - 68$)
  { id: "c_diamond", type: "collect", rarity: "very_rare", targetId: "minecraft:diamond", targetName: "Kim cương", targetAmount: 3 },
  { id: "c_emerald", type: "collect", rarity: "very_rare", targetId: "minecraft:emerald", targetName: "Ngọc lục bảo", targetAmount: 4 },
  { id: "c_blaze_rod", type: "collect", rarity: "very_rare", targetId: "minecraft:blaze_rod", targetName: "Que quỷ lửa", targetAmount: 4 },
  { id: "h_blaze", type: "hunt", rarity: "very_rare", targetId: "minecraft:blaze", targetName: "Quỷ lửa (Blaze)", targetAmount: 5 },
  { id: "h_wither_skel", type: "hunt", rarity: "very_rare", targetId: "minecraft:wither_skeleton", targetName: "Bộ xương Wither", targetAmount: 4 },
  { id: "h_ghast", type: "hunt", rarity: "very_rare", targetId: "minecraft:ghast", targetName: "Ma địa ngục (Ghast)", targetAmount: 2 },

  // Cực hiếm (>= 113$)
  { id: "c_diamond_block", type: "collect", rarity: "ultra_rare", targetId: "minecraft:diamond_block", targetName: "Khối kim cương", targetAmount: 1 },
  { id: "c_debris", type: "collect", rarity: "ultra_rare", targetId: "minecraft:ancient_debris", targetName: "Mảnh vỡ cổ đại", targetAmount: 2 },
  { id: "c_nether_star", type: "collect", rarity: "ultra_rare", targetId: "minecraft:nether_star", targetName: "Ngôi sao Nether", targetAmount: 1 },
  { id: "h_ravager", type: "hunt", rarity: "ultra_rare", targetId: "minecraft:ravager", targetName: "Quái thú Ravager", targetAmount: 2 },
  { id: "h_elder_guardian", type: "hunt", rarity: "ultra_rare", targetId: "minecraft:elder_guardian", targetName: "Vệ binh cổ đại", targetAmount: 1 },
];

const activeQuestPlayers = new Set();
const recentMobAttackers = new Map();

function randomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function isEntityAliveInWorld(entityId) {
  if (typeof entityId !== "string" || entityId.length === 0) return false;
  try {
    const ent = world.getEntity(entityId);
    return Boolean(ent && ent.isValid);
  } catch {
    return false;
  }
}

function readPlayerQuestStore(player) {
  const raw = player.getDynamicProperty(PLAYER_QUEST_PROP);
  if (typeof raw === "string" && raw.length > 0) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.byLuffy && typeof parsed.byLuffy === "object") {
        return parsed;
      }
    } catch {
      // Dữ liệu hỏng sẽ tạo mới sạch
    }
  }
  return { byLuffy: {} };
}

function savePlayerQuestStore(player, store) {
  const activeWorldLuffyId = world.getDynamicProperty(LUFFY_WORLD_ID_PROP);
  const pruned = {};
  for (const [id, rec] of Object.entries(store.byLuffy)) {
    if (!rec || typeof rec !== "object") continue;
    if (id === activeWorldLuffyId || isEntityAliveInWorld(id)) {
      pruned[id] = rec;
    }
  }
  player.setDynamicProperty(PLAYER_QUEST_PROP, JSON.stringify({ byLuffy: pruned }));
}

function getOrCreatePairRecord(player, luffyId) {
  const store = readPlayerQuestStore(player);
  let record = store.byLuffy[luffyId];
  if (!record || typeof record !== "object") {
    record = {
      luffyId,
      playerId: player.id,
      completedCount: 0,
      shopUnlocked: false,
      activeQuest: null,
    };
    store.byLuffy[luffyId] = record;
    savePlayerQuestStore(player, store);
  }
  record.luffyId = luffyId;
  record.playerId = player.id;
  record.completedCount = Math.max(0, Math.floor(Number(record.completedCount) || 0));
  record.shopUnlocked = Boolean(record.shopUnlocked || record.completedCount >= QUEST_UNLOCK_SHOP_COUNT);
  return { store, record };
}

function rollWeightedRarityKey() {
  const entries = Object.values(RARITY_CONFIG);
  let totalWeight = 0;
  for (const r of entries) {
    totalWeight += Math.max(0, Number(r.weight) || 0);
  }
  let roll = Math.random() * totalWeight;
  for (const r of entries) {
    roll -= Math.max(0, Number(r.weight) || 0);
    if (roll <= 0) return r.key;
  }
  return "common";
}

function createRandomQuest() {
  const rarityKey = rollWeightedRarityKey();
  const candidates = QUEST_POOL.filter((q) => q.rarity === rarityKey);
  const pool = candidates.length > 0 ? candidates : QUEST_POOL;
  const tpl = pool[Math.floor(Math.random() * pool.length)];
  const rarityInfo = RARITY_CONFIG[tpl.rarity] ?? RARITY_CONFIG.common;
  const reward = randomInt(rarityInfo.minReward, rarityInfo.maxReward);

  return {
    id: tpl.id + "_" + system.currentTick,
    type: tpl.type,
    targetId: tpl.targetId,
    targetName: tpl.targetName,
    targetAmount: tpl.targetAmount,
    progress: 0,
    rarity: rarityInfo.key,
    rarityLabel: rarityInfo.label,
    reward,
    status: "active",
    rewardClaimed: false,
  };
}

function countItemsInContainer(container, itemId) {
  let total = 0;
  for (let i = 0; i < container.size; i++) {
    const item = container.getItem(i);
    if (item && item.typeId === itemId) {
      total += item.amount;
    }
  }
  return total;
}

function canFitDollarReward(container, dollarReward, deductItemId, deductAmount) {
  let remainingToDeduct = deductAmount;
  let freeSlots = 0;
  let partialDollarSpace = 0;

  for (let i = 0; i < container.size; i++) {
    const slotItem = container.getItem(i);
    if (!slotItem) {
      freeSlots += 1;
      continue;
    }

    if (deductItemId && remainingToDeduct > 0 && slotItem.typeId === deductItemId) {
      if (slotItem.amount <= remainingToDeduct) {
        freeSlots += 1;
        remainingToDeduct -= slotItem.amount;
      } else {
        remainingToDeduct = 0;
      }
      continue;
    }

    if (slotItem.typeId === DOLLAR_ITEM_ID && slotItem.amount < 64) {
      partialDollarSpace += 64 - slotItem.amount;
    }
  }

  return partialDollarSpace + freeSlots * 64 >= dollarReward;
}

function deductItemsFromContainer(container, itemId, amount) {
  let remaining = amount;
  for (let i = 0; i < container.size && remaining > 0; i++) {
    const item = container.getItem(i);
    if (!item || item.typeId !== itemId) continue;

    if (item.amount <= remaining) {
      remaining -= item.amount;
      container.getSlot(i).setItem(undefined);
    } else {
      item.amount -= remaining;
      remaining = 0;
      container.getSlot(i).setItem(item);
    }
  }
  return remaining === 0;
}

function grantDollars(container, amount, player) {
  let remaining = amount;
  let dropped = 0;
  while (remaining > 0) {
    const batch = Math.min(64, remaining);
    remaining -= batch;
    const leftover = container.addItem(new ItemStack(DOLLAR_ITEM_ID, batch));
    if (leftover) {
      dropped += leftover.amount;
      try {
        player.dimension.spawnItem(leftover, player.location);
      } catch {
        // Bỏ qua nếu không thể thả vật phẩm
      }
    }
  }
  return dropped;
}

function formatQuestBody(record, liveProgress, justAssigned) {
  const q = record.activeQuest;
  const typeLabel = q.type === "collect" ? "Thu thập vật phẩm" : "Săn quái vật";
  const progressText =
    q.type === "collect"
      ? liveProgress + "/" + q.targetAmount + " (hiện có trong túi)"
      : liveProgress + "/" + q.targetAmount + " đã hạ";

  const lines = [];
  if (justAssigned) {
    lines.push("Luffy giao cho bạn một nhiệm vụ mới!");
  } else {
    lines.push("Bạn đang làm nhiệm vụ cho Luffy này.");
  }
  lines.push("Tiến độ mở Cửa hàng: " + record.completedCount + "/" + QUEST_UNLOCK_SHOP_COUNT + " nhiệm vụ");
  lines.push("");
  lines.push("Loại: " + typeLabel);
  lines.push("Mục tiêu: " + q.targetName + " x" + q.targetAmount);
  lines.push("Tiến độ: " + progressText);
  lines.push("Độ hiếm: " + q.rarityLabel);
  lines.push("Phần thưởng: " + q.reward + "$ (Đô la)");
  return lines.join("\\n");
}

function resolveKillerPlayer(damageSource) {
  const direct = damageSource?.damagingEntity;
  if (direct instanceof Player && direct.isValid) {
    return direct;
  }

  const projectile = damageSource?.damagingProjectile;
  if (projectile && projectile.isValid) {
    try {
      const projComp = projectile.getComponent("minecraft:projectile");
      const owner = projComp?.owner;
      if (owner instanceof Player && owner.isValid) {
        return owner;
      }
    } catch {
      // Bỏ qua nếu không đọc được chủ thể đạn
    }
  }
  return undefined;
}

// Theo dõi nguồn sát thương gần nhất để đếm đúng cả khi quái chết vì cháy (Kiếm Lửa) hoặc đòn đánh kỹ năng
world.afterEvents.entityHurt.subscribe((event) => {
  const { hurtEntity, damageSource } = event;
  if (!hurtEntity || !hurtEntity.isValid || hurtEntity instanceof Player) return;

  const attacker = resolveKillerPlayer(damageSource);
  if (!attacker) return;

  recentMobAttackers.set(hurtEntity.id, {
    playerId: attacker.id,
    tick: system.currentTick,
  });
});

world.afterEvents.entityDie.subscribe((event) => {
  const { deadEntity, damageSource } = event;
  if (!deadEntity || deadEntity instanceof Player) return;

  const mobId = deadEntity.id;
  const mobType = deadEntity.typeId;
  const recent = recentMobAttackers.get(mobId);
  recentMobAttackers.delete(mobId);

  let killer = resolveKillerPlayer(damageSource);
  if (!killer && recent && system.currentTick - recent.tick <= RECENT_ATTACK_EXPIRE_TICKS) {
    try {
      const candidate = world.getEntity(recent.playerId);
      if (candidate instanceof Player && candidate.isValid) {
        killer = candidate;
      }
    } catch {
      killer = undefined;
    }
  }

  if (!killer) return;

  const store = readPlayerQuestStore(killer);
  const activeWorldLuffyId = world.getDynamicProperty(LUFFY_WORLD_ID_PROP);
  let changed = false;

  for (const [luffyId, record] of Object.entries(store.byLuffy)) {
    if (!record || record.shopUnlocked || record.completedCount >= QUEST_UNLOCK_SHOP_COUNT) continue;
    const q = record.activeQuest;
    if (!q || q.status !== "active" || q.rewardClaimed) continue;
    if (q.type !== "hunt" || q.targetId !== mobType) continue;
    if (luffyId !== activeWorldLuffyId && !isEntityAliveInWorld(luffyId)) continue;

    if (q.progress < q.targetAmount) {
      q.progress = Math.min(q.targetAmount, (Number(q.progress) || 0) + 1);
      changed = true;

      try {
        if (q.progress >= q.targetAmount) {
          killer.sendMessage(
            "[Luffy] Đã hạ đủ " + q.targetAmount + "/" + q.targetAmount + " " + q.targetName + "! Quay lại gặp Luffy để nhận " + q.reward + "$."
          );
        } else {
          killer.sendMessage(
            "[Nhiệm vụ Luffy] Hạ " + q.targetName + ": " + q.progress + "/" + q.targetAmount
          );
        }
      } catch {
        // Bỏ qua nếu không gửi được chat
      }
    }
  }

  if (changed) {
    savePlayerQuestStore(killer, store);
  }
});

world.afterEvents.playerLeave.subscribe((event) => {
  activeQuestPlayers.delete(event.playerId);
});

export async function handleLuffyInteraction(player, luffy, isFriendlyFn) {
  if (!player || !player.isValid) return;
  if (!luffy || !luffy.isValid || !isFriendlyFn()) return;

  const { record: initialRecord } = getOrCreatePairRecord(player, luffy.id);

  // Đủ mốc 5 nhiệm vụ bất kỳ -> chuyển sang cơ chế Cửa hàng trao đổi hiện có
  if (initialRecord.shopUnlocked || initialRecord.completedCount >= QUEST_UNLOCK_SHOP_COUNT) {
    await openLuffyShop(player, luffy, isFriendlyFn);
    return;
  }

  if (activeQuestPlayers.has(player.id)) return;
  activeQuestPlayers.add(player.id);

  try {
    const invContainer = player.getComponent(EntityComponentTypes.Inventory)?.container;
    if (!invContainer) return;

    const { store, record } = getOrCreatePairRecord(player, luffy.id);
    let justAssigned = false;

    if (!record.activeQuest) {
      record.activeQuest = createRandomQuest();
      savePlayerQuestStore(player, store);
      justAssigned = true;
    }

    const q = record.activeQuest;
    const liveProgress =
      q.type === "collect"
        ? countItemsInContainer(invContainer, q.targetId)
        : Math.min(q.targetAmount, Number(q.progress) || 0);

    const form = new ActionFormData()
      .title("Nhiệm Vụ Của Luffy")
      .body(formatQuestBody(record, liveProgress, justAssigned));

    if (justAssigned) {
      form.button("Bắt đầu làm nhiệm vụ");
      await form.show(player);
      return;
    }

    form.button("Xác nhận hoàn thành & Nhận thưởng");
    form.button("Đóng");

    const response = await form.show(player);
    if (response.canceled || response.selection !== 0) return;

    // Kiểm tra lại trạng thái Luffy và dữ liệu nhiệm vụ để chống nhận thưởng 2 lần hoặc lỗi trạng thái
    if (!player.isValid || !luffy.isValid || !isFriendlyFn()) {
      player.sendMessage("[Luffy] Bây giờ không thể xác nhận nhiệm vụ!");
      return;
    }

    const { store: latestStore, record: latestRecord } = getOrCreatePairRecord(player, luffy.id);
    const activeQuest = latestRecord.activeQuest;

    if (
      latestRecord.shopUnlocked ||
      latestRecord.completedCount >= QUEST_UNLOCK_SHOP_COUNT ||
      !activeQuest ||
      activeQuest.status !== "active" ||
      activeQuest.rewardClaimed
    ) {
      player.sendMessage("[Luffy] Nhiệm vụ này đã được xử lý trước đó rồi!");
      return;
    }

    const latestContainer = player.getComponent(EntityComponentTypes.Inventory)?.container;
    if (!latestContainer) return;

    if (activeQuest.type === "collect") {
      const currentCount = countItemsInContainer(latestContainer, activeQuest.targetId);
      if (currentCount < activeQuest.targetAmount) {
        const missing = activeQuest.targetAmount - currentCount;
        player.sendMessage(
          "[Luffy] Chưa đủ " +
            activeQuest.targetName +
            "! Hiện có " +
            currentCount +
            "/" +
            activeQuest.targetAmount +
            " (còn thiếu " +
            missing +
            ")."
        );
        return;
      }

      if (!canFitDollarReward(latestContainer, activeQuest.reward, activeQuest.targetId, activeQuest.targetAmount)) {
        player.sendMessage(
          "[Luffy] Túi đồ quá đầy để nhận " + activeQuest.reward + "$! Hãy dọn trống túi rồi quay lại xác nhận."
        );
        return;
      }

      const deducted = deductItemsFromContainer(
        latestContainer,
        activeQuest.targetId,
        activeQuest.targetAmount
      );
      if (!deducted) {
        player.sendMessage("[Luffy] Không thể trừ đủ vật phẩm nhiệm vụ một cách an toàn.");
        return;
      }
    } else {
      const killsDone = Number(activeQuest.progress) || 0;
      if (killsDone < activeQuest.targetAmount) {
        const remainingKills = activeQuest.targetAmount - killsDone;
        player.sendMessage(
          "[Luffy] Chưa săn đủ " +
            activeQuest.targetName +
            "! Tiến độ: " +
            killsDone +
            "/" +
            activeQuest.targetAmount +
            " (còn " +
            remainingKills +
            ")."
        );
        return;
      }

      if (!canFitDollarReward(latestContainer, activeQuest.reward, undefined, 0)) {
        player.sendMessage(
          "[Luffy] Túi đồ quá đầy để nhận " + activeQuest.reward + "$! Hãy dọn trống túi rồi quay lại nhận thưởng."
        );
        return;
      }
    }

    // Khóa chống nhận thưởng lặp trước khi cộng tiền và lưu ngay lập tức
    activeQuest.rewardClaimed = true;
    activeQuest.status = "completed";

    const dropped = grantDollars(latestContainer, activeQuest.reward, player);

    latestRecord.completedCount += 1;
    latestRecord.shopUnlocked = latestRecord.completedCount >= QUEST_UNLOCK_SHOP_COUNT;
    latestRecord.activeQuest = null;
    savePlayerQuestStore(player, latestStore);

    player.sendMessage(
      "[Luffy] Shishishi! Hoàn thành nhiệm vụ (" +
        latestRecord.completedCount +
        "/" +
        QUEST_UNLOCK_SHOP_COUNT +
        ")! Nhận +" +
        activeQuest.reward +
        "$ Đô la."
    );
    if (dropped > 0) {
      player.sendMessage("[Luffy] Một phần Đô la (" + dropped + "$) đã được thả xuống chân bạn do túi vừa đầy.");
    }
    if (latestRecord.shopUnlocked) {
      player.sendMessage(
        "[Luffy] Tuyệt vời! Cậu đã hoàn thành đủ " +
          QUEST_UNLOCK_SHOP_COUNT +
          " nhiệm vụ rồi! Từ giờ nói chuyện với tớ để mở Cửa Hàng nhé!"
      );
    }
  } finally {
    activeQuestPlayers.delete(player.id);
  }
}
`,
  },
  {
    path: 'BP/scripts/luffy.js',
    content: `import {
  EntityComponentTypes,
  EntityDamageCause,
  Player,
  system,
  world,
} from "@minecraft/server";
import {
  clearLuffyShop,
  ensureLuffyShop,
  resetLuffyShop,
  sayLuffyDialogue,
} from "./luffy_shop.js";
import { handleLuffyInteraction } from "./luffy_quest.js";

const LUFFY_TYPE_ID = "kiem:luffy";
const LUFFY_ID_PROP = "kiem:luffy_id";
const LUFFY_DIM_PROP = "kiem:luffy_dim";
const LUFFY_POS_PROP = "kiem:luffy_pos";
const LUFFY_LAST_DEATH_TIME_PROP = "kiem:luffy_last_death_time";
const OVERWORLD_ID = "minecraft:overworld";
const DIMENSIONS = ["minecraft:overworld", "minecraft:nether", "minecraft:the_end"];

// Thông số tự sinh ra ở làng (chỉnh nhanh tại đây)
const SPAWN_CHECK_TICKS = 1200; // 1 phút
const SPAWN_CHANCE = 0.1; // 10%
const RESPAWN_COOLDOWN_TICKS = 36000; // 30 phút trong game
const VILLAGER_SEARCH_RADIUS = 48;
const VILLAGER_SPAWN_MIN_DIST = 5;
const VILLAGER_SPAWN_MAX_DIST = 15;
const PLAYER_MIN_SPAWN_DIST = 20;
const MAX_SPAWN_ATTEMPTS = 10;

// Thông số chiến đấu Giai đoạn 2
const CALM_DELAY_TICKS = 30 * 20;
const MAX_AGGRO_DISTANCE = 16;
const MELEE_RANGE = 3;
const RANGED_MAX_RANGE = 5;
const RANGED_DAMAGE = 4; // Sát thương tương đương Skeleton (Normal)
const RANGED_COOLDOWN_TICKS = 30; // 1,5 giây
const COMBAT_CHECK_INTERVAL_TICKS = 10;

// Thông số chào hỏi Giai đoạn 3A (chỉ chạy 20 tick khi Luffy tồn tại và Thân thiện)
const GREET_CHECK_INTERVAL_TICKS = 20;
const GREET_RADIUS = 5;
const GREET_COOLDOWN_TICKS = 60 * 20;

// Lưu vị trí ngay trước khi thực thể bị gỡ để phân biệt chunk unload và bị xóa thật
const pendingRemovalInfo = new Map();
const lastGreetTickByPlayer = new Map();

// Trạng thái chiến đấu trong bộ nhớ (chỉ chạy vòng lặp 10 tick khi Thù địch)
let combatState = {
  luffyId: null,
  state: "friendly", // "friendly" | "cautious" | "hostile"
  hitCount: 0,
  targetPlayerId: null,
  lastHitTick: 0,
  nextRangedTick: 0,
};
let cautiousTimeoutId = undefined;
let combatIntervalId = undefined;
let greetIntervalId = undefined;
let isNaturalSpawningLuffy = false;

function saveLuffyState(entity) {
  world.setDynamicProperty(LUFFY_ID_PROP, entity.id);
  world.setDynamicProperty(LUFFY_DIM_PROP, entity.dimension.id);
  world.setDynamicProperty(LUFFY_POS_PROP, entity.location);
}

function clearLuffyState() {
  world.setDynamicProperty(LUFFY_ID_PROP, undefined);
  world.setDynamicProperty(LUFFY_DIM_PROP, undefined);
  world.setDynamicProperty(LUFFY_POS_PROP, undefined);
  stopGreetLoop();
  clearLuffyShop();
}

function findLoadedLuffies() {
  const list = [];
  for (const dimId of DIMENSIONS) {
    try {
      const dim = world.getDimension(dimId);
      const found = dim.getEntities({ type: LUFFY_TYPE_ID });
      for (const e of found) {
        if (e.isValid) list.push(e);
      }
    } catch {
      // Bỏ qua nếu dimension chưa sẵn sàng
    }
  }
  return list;
}

function isSavedChunkLoaded() {
  const dimId = world.getDynamicProperty(LUFFY_DIM_PROP);
  const pos = world.getDynamicProperty(LUFFY_POS_PROP);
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

function getSafeEntity(id) {
  if (typeof id !== "string" || id.length === 0) return undefined;
  try {
    const ent = world.getEntity(id);
    if (ent && ent.isValid && ent.typeId === LUFFY_TYPE_ID) {
      return ent;
    }
  } catch {
    // Bỏ qua nếu ID không hợp lệ
  }
  return undefined;
}

function getAlivePlayer(playerId) {
  if (typeof playerId !== "string" || playerId.length === 0) return undefined;
  try {
    const ent = world.getEntity(playerId);
    if (!(ent instanceof Player) || !ent.isValid) return undefined;
    const health = ent.getComponent(EntityComponentTypes.Health);
    if (!health || health.currentValue <= 0) return undefined;
    return ent;
  } catch {
    return undefined;
  }
}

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

function isLuffyFriendly(luffyId) {
  if (combatState.luffyId === luffyId && combatState.state !== "friendly") {
    return false;
  }
  return true;
}

function stopGreetLoop() {
  if (greetIntervalId !== undefined) {
    system.clearRun(greetIntervalId);
    greetIntervalId = undefined;
  }
}

function startGreetLoop() {
  if (greetIntervalId !== undefined) return;

  greetIntervalId = system.runInterval(() => {
    if (combatState.state !== "friendly") {
      stopGreetLoop();
      return;
    }

    const savedId = world.getDynamicProperty(LUFFY_ID_PROP);
    const luffy = getSafeEntity(savedId) ?? findLoadedLuffies()[0];
    if (!luffy) {
      stopGreetLoop();
      return;
    }

    const luffyHealth = luffy.getComponent(EntityComponentTypes.Health);
    if (!luffyHealth || luffyHealth.currentValue <= 0) {
      stopGreetLoop();
      return;
    }

    const now = system.currentTick;
    for (const player of world.getAllPlayers()) {
      if (!player || !player.isValid) continue;
      if (player.dimension.id !== luffy.dimension.id) continue;

      const dist = Math.hypot(
        player.location.x - luffy.location.x,
        player.location.y - luffy.location.y,
        player.location.z - luffy.location.z
      );
      if (dist > GREET_RADIUS) continue;

      const lastGreet = lastGreetTickByPlayer.get(player.id);
      if (lastGreet === undefined || now - lastGreet >= GREET_COOLDOWN_TICKS) {
        lastGreetTickByPlayer.set(player.id, now);
        sayLuffyDialogue(player, "meet");
      }
    }
  }, GREET_CHECK_INTERVAL_TICKS);
}

function stopCombatTimers() {
  if (cautiousTimeoutId !== undefined) {
    system.clearRun(cautiousTimeoutId);
    cautiousTimeoutId = undefined;
  }
  if (combatIntervalId !== undefined) {
    system.clearRun(combatIntervalId);
    combatIntervalId = undefined;
  }
}

function resetToFriendly(luffy) {
  stopCombatTimers();
  combatState = {
    luffyId: null,
    state: "friendly",
    hitCount: 0,
    targetPlayerId: null,
    lastHitTick: 0,
    nextRangedTick: 0,
  };
  if (luffy && luffy.isValid) {
    try {
      luffy.triggerEvent("luffy:become_friendly");
    } catch {
      // Bỏ qua nếu thực thể không còn hợp lệ
    }
    startGreetLoop();
  } else {
    stopGreetLoop();
  }
}

function startHostileCombatLoop() {
  if (combatIntervalId !== undefined) {
    system.clearRun(combatIntervalId);
    combatIntervalId = undefined;
  }

  combatIntervalId = system.runInterval(() => {
    if (combatState.state !== "hostile") {
      stopCombatTimers();
      return;
    }

    const luffy = getSafeEntity(combatState.luffyId);
    if (!luffy) {
      resetToFriendly(undefined);
      return;
    }

    const luffyHealth = luffy.getComponent(EntityComponentTypes.Health);
    if (!luffyHealth || luffyHealth.currentValue <= 0) {
      resetToFriendly(undefined);
      return;
    }

    const now = system.currentTick;
    if (now - combatState.lastHitTick >= CALM_DELAY_TICKS) {
      resetToFriendly(luffy);
      return;
    }

    const target = getAlivePlayer(combatState.targetPlayerId);
    if (!target || target.dimension.id !== luffy.dimension.id) {
      resetToFriendly(luffy);
      return;
    }

    const dist = Math.hypot(
      target.location.x - luffy.location.x,
      target.location.y - luffy.location.y,
      target.location.z - luffy.location.z
    );

    if (dist > MAX_AGGRO_DISTANCE) {
      resetToFriendly(luffy);
      return;
    }

    // Cao su viễn kích: từ 3 đến 5 block, không bị tường chắn, hồi chiêu 1,5 giây
    if (dist >= MELEE_RANGE && dist <= RANGED_MAX_RANGE && now >= combatState.nextRangedTick) {
      const luffyEye = {
        x: luffy.location.x,
        y: luffy.location.y + 1.5,
        z: luffy.location.z,
      };
      const targetBody = {
        x: target.location.x,
        y: target.location.y + 1.1,
        z: target.location.z,
      };

      if (!hasWallBetween(luffy.dimension, luffyEye, targetBody)) {
        try {
          target.applyDamage(RANGED_DAMAGE, {
            cause: EntityDamageCause.entityAttack,
            damagingEntity: luffy,
          });
        } catch {
          // Bỏ qua nếu mục tiêu không nhận sát thương
        }
        combatState.nextRangedTick = now + RANGED_COOLDOWN_TICKS;
      }
    }
  }, COMBAT_CHECK_INTERVAL_TICKS);
}

// Đồng bộ trạng thái khi vào thế giới để tránh nhân bản hoặc kẹt trạng thái
function reconcileLuffyOnReady() {
  const loadedLuffies = findLoadedLuffies();
  const savedId = world.getDynamicProperty(LUFFY_ID_PROP);

  if (loadedLuffies.length > 0) {
    const keeper = loadedLuffies.find((e) => e.id === savedId) ?? loadedLuffies[0];
    saveLuffyState(keeper);
    ensureLuffyShop();

    if (combatState.luffyId !== keeper.id || combatState.state !== "hostile") {
      try {
        keeper.triggerEvent("luffy:become_friendly");
      } catch {
        // Bỏ qua
      }
      if (combatState.state === "friendly") {
        startGreetLoop();
      }
    }

    for (const e of loadedLuffies) {
      if (e.id !== keeper.id) {
        try {
          e.remove();
        } catch {
          // Bỏ qua nếu không thể xóa
        }
      }
    }
    return;
  }

  if (typeof savedId === "string" && isSavedChunkLoaded()) {
    clearLuffyState();
  }
}

world.afterEvents.worldLoad.subscribe(() => {
  reconcileLuffyOnReady();
});

world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    reconcileLuffyOnReady();
  }
});

// Kiểm tra ngay khi sinh ra một Luffy mới
world.afterEvents.entitySpawn.subscribe((event) => {
  const { entity } = event;
  if (!entity || !entity.isValid || entity.typeId !== LUFFY_TYPE_ID) return;

  const loadedOthers = findLoadedLuffies().filter((e) => e.id !== entity.id);
  const savedId = world.getDynamicProperty(LUFFY_ID_PROP);

  let alreadyExists = loadedOthers.length > 0;

  if (!alreadyExists && typeof savedId === "string" && savedId !== entity.id) {
    const savedEntity = getSafeEntity(savedId);
    if (savedEntity) {
      alreadyExists = true;
    } else if (!isSavedChunkLoaded()) {
      alreadyExists = true;
    } else {
      clearLuffyState();
    }
  }

  if (alreadyExists) {
    try {
      entity.remove();
    } catch {
      // Bỏ qua nếu thực thể đã bị xóa
    }
    if (!isNaturalSpawningLuffy) {
      world.sendMessage("Luffy đã tồn tại trong thế giới");
    }
    return;
  }

  saveLuffyState(entity);
  resetLuffyShop();
  if (combatState.state === "friendly") {
    startGreetLoop();
  }
});

// Đồng bộ khi chunk chứa Luffy được tải lại
world.afterEvents.entityLoad.subscribe((event) => {
  const { entity } = event;
  if (!entity || !entity.isValid || entity.typeId !== LUFFY_TYPE_ID) return;

  const savedId = world.getDynamicProperty(LUFFY_ID_PROP);

  if (typeof savedId !== "string" || savedId === entity.id) {
    saveLuffyState(entity);
    ensureLuffyShop();
    if (combatState.luffyId !== entity.id || combatState.state !== "hostile") {
      try {
        entity.triggerEvent("luffy:become_friendly");
      } catch {
        // Bỏ qua
      }
      if (combatState.state === "friendly") {
        startGreetLoop();
      }
    }
    return;
  }

  const savedEntity = getSafeEntity(savedId);
  if (savedEntity) {
    try {
      entity.remove();
    } catch {
      // Bỏ qua
    }
    return;
  }

  if (isSavedChunkLoaded()) {
    saveLuffyState(entity);
    ensureLuffyShop();
    if (combatState.state === "friendly") {
      startGreetLoop();
    }
  } else {
    try {
      entity.remove();
    } catch {
      // Bỏ qua
    }
  }
});

// Mở luồng nhiệm vụ (hoặc cửa hàng sau khi hoàn thành 5 nhiệm vụ) khi tương tác với Luffy ở trạng thái Thân thiện
world.afterEvents.playerInteractWithEntity.subscribe((event) => {
  const { player, target } = event;
  if (!(player instanceof Player) || !player.isValid) return;
  if (!target || !target.isValid || target.typeId !== LUFFY_TYPE_ID) return;

  const luffyHealth = target.getComponent(EntityComponentTypes.Health);
  if (!luffyHealth || luffyHealth.currentValue <= 0) return;

  if (!isLuffyFriendly(target.id)) return;

  handleLuffyInteraction(player, target, () => isLuffyFriendly(target.id));
});

// Xử lý 3 thái độ chiến đấu khi Luffy bị người chơi đánh
world.afterEvents.entityHurt.subscribe((event) => {
  const { hurtEntity, damageSource } = event;
  if (!hurtEntity || !hurtEntity.isValid || hurtEntity.typeId !== LUFFY_TYPE_ID) return;

  const attacker = damageSource?.damagingEntity;
  if (!(attacker instanceof Player) || !attacker.isValid) return;

  const luffyHealth = hurtEntity.getComponent(EntityComponentTypes.Health);
  if (!luffyHealth || luffyHealth.currentValue <= 0) return;

  const attackerHealth = attacker.getComponent(EntityComponentTypes.Health);
  if (!attackerHealth || attackerHealth.currentValue <= 0) return;

  const now = system.currentTick;

  if (combatState.luffyId !== hurtEntity.id) {
    resetToFriendly(hurtEntity);
  }

  if (combatState.state === "friendly") {
    // Lần đánh 1: Cảnh giác (chưa đánh trả)
    combatState.luffyId = hurtEntity.id;
    combatState.state = "cautious";
    combatState.hitCount = 1;
    combatState.targetPlayerId = attacker.id;
    combatState.lastHitTick = now;

    stopGreetLoop();
    try {
      hurtEntity.triggerEvent("luffy:become_cautious");
    } catch {
      // Bỏ qua
    }
    sayLuffyDialogue(attacker, "attackedFirst");

    cautiousTimeoutId = system.runTimeout(() => {
      cautiousTimeoutId = undefined;
      if (combatState.state === "cautious" && combatState.luffyId === hurtEntity.id) {
        resetToFriendly(getSafeEntity(hurtEntity.id));
      }
    }, CALM_DELAY_TICKS);
  } else if (combatState.state === "cautious") {
    // Lần đánh 2: Thù địch
    if (cautiousTimeoutId !== undefined) {
      system.clearRun(cautiousTimeoutId);
      cautiousTimeoutId = undefined;
    }

    combatState.luffyId = hurtEntity.id;
    combatState.state = "hostile";
    combatState.hitCount = 2;
    combatState.targetPlayerId = attacker.id;
    combatState.lastHitTick = now;
    combatState.nextRangedTick = now + 10;

    stopGreetLoop();
    try {
      hurtEntity.triggerEvent("luffy:become_hostile");
    } catch {
      // Bỏ qua
    }
    startHostileCombatLoop();
  } else {
    // Đang Thù địch: làm mới mốc 30 giây và giữ/cập nhật mục tiêu là người chơi vừa đánh
    combatState.hitCount += 1;
    combatState.targetPlayerId = attacker.id;
    combatState.lastHitTick = now;
  }
});

// Tự xóa trạng thái khi Luffy chết hoặc mục tiêu chết
world.afterEvents.entityDie.subscribe((event) => {
  const { deadEntity } = event;
  if (!deadEntity) return;

  if (deadEntity.id === combatState.targetPlayerId) {
    resetToFriendly(getSafeEntity(combatState.luffyId));
  }

  if (deadEntity.typeId !== LUFFY_TYPE_ID) return;

  // Lưu thời điểm Luffy chết để chờ hồi sinh tự nhiên (36000 tick)
  world.setDynamicProperty(LUFFY_LAST_DEATH_TIME_PROP, world.getAbsoluteTime());

  if (combatState.luffyId === deadEntity.id) {
    resetToFriendly(undefined);
  }

  const savedId = world.getDynamicProperty(LUFFY_ID_PROP);
  if (savedId === deadEntity.id || typeof savedId !== "string") {
    const remaining = findLoadedLuffies().filter((e) => e.id !== deadEntity.id);
    if (remaining.length > 0) {
      saveLuffyState(remaining[0]);
      resetLuffyShop();
    } else {
      clearLuffyState();
    }
  }
});

// Dừng thù địch ngay khi người chơi mục tiêu thoát game
world.afterEvents.playerLeave.subscribe((event) => {
  lastGreetTickByPlayer.delete(event.playerId);
  if (event.playerId === combatState.targetPlayerId) {
    resetToFriendly(getSafeEntity(combatState.luffyId));
  }
});

// Phân biệt chunk unload / thoát thế giới với việc thực thể biến mất thật sự
world.beforeEvents.entityRemove.subscribe((event) => {
  const { removedEntity } = event;
  if (!removedEntity || removedEntity.typeId !== LUFFY_TYPE_ID) return;
  pendingRemovalInfo.set(removedEntity.id, {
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
  const info = pendingRemovalInfo.get(removedId);
  pendingRemovalInfo.delete(removedId);

  if (!info && event.typeId !== LUFFY_TYPE_ID) return;

  stopGreetLoop();

  if (combatState.luffyId === removedId) {
    stopCombatTimers();
    combatState = {
      luffyId: null,
      state: "friendly",
      hitCount: 0,
      targetPlayerId: null,
      lastHitTick: 0,
      nextRangedTick: 0,
    };
  }

  system.run(() => {
    if (world.getAllPlayers().length === 0) return;

    const savedId = world.getDynamicProperty(LUFFY_ID_PROP);
    if (savedId !== removedId) return;
    if (getSafeEntity(removedId)) return;

    if (info) {
      world.setDynamicProperty(LUFFY_DIM_PROP, info.dimId);
      world.setDynamicProperty(LUFFY_POS_PROP, info.pos);
    }

    if (isSavedChunkLoaded()) {
      const remaining = findLoadedLuffies();
      if (remaining.length > 0) {
        saveLuffyState(remaining[0]);
        resetLuffyShop();
      } else {
        clearLuffyState();
      }
    }
  });
});

// =========================================================================
// LUFFY TỰ SINH RA Ở LÀNG (CHỈ OVERWORLD, MỖI 1200 TICK)
// =========================================================================
function doesLuffyExistAnywhere() {
  if (findLoadedLuffies().length > 0) return true;

  const savedId = world.getDynamicProperty(LUFFY_ID_PROP);
  if (typeof savedId !== "string" || savedId.length === 0) {
    return false;
  }

  if (getSafeEntity(savedId)) return true;
  if (!isSavedChunkLoaded()) return true;

  // Chunk đã tải mà không còn Luffy -> dọn dấu vết cũ để cho phép sinh lại
  clearLuffyState();
  return false;
}

function isRespawnCooldownFinished() {
  const lastDeathTime = world.getDynamicProperty(LUFFY_LAST_DEATH_TIME_PROP);
  if (typeof lastDeathTime !== "number") return true;

  const now = world.getAbsoluteTime();
  if (now < lastDeathTime) {
    world.setDynamicProperty(LUFFY_LAST_DEATH_TIME_PROP, undefined);
    return true;
  }

  return now - lastDeathTime >= RESPAWN_COOLDOWN_TICKS;
}

function findVillagersNear(dimension, center, maxDistance) {
  const results = [];
  const seenIds = new Set();
  for (const villagerType of ["minecraft:villager_v2", "minecraft:villager"]) {
    try {
      const found = dimension.getEntities({
        type: villagerType,
        location: center,
        maxDistance,
      });
      for (const v of found) {
        if (v && v.isValid && !seenIds.has(v.id)) {
          seenIds.add(v.id);
          results.push(v);
        }
      }
    } catch {
      // Bỏ qua nếu không thể truy vấn loại thực thể này
    }
  }
  return results;
}

function findSafeGroundY(dimension, bx, bz, centerY) {
  const baseY = Math.floor(centerY);
  const yOffsets = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5];

  for (const dy of yOffsets) {
    const feetY = baseY + dy;
    try {
      const ground = dimension.getBlock({ x: bx, y: feetY - 1, z: bz });
      const feet = dimension.getBlock({ x: bx, y: feetY, z: bz });
      const head = dimension.getBlock({ x: bx, y: feetY + 1, z: bz });
      if (!ground || !feet || !head) continue;

      if (ground.isAir || ground.isLiquid || ground.isSolid === false) continue;
      if (
        ground.typeId === "minecraft:water" ||
        ground.typeId === "minecraft:flowing_water" ||
        ground.typeId === "minecraft:lava" ||
        ground.typeId === "minecraft:flowing_lava"
      ) {
        continue;
      }

      if (feet.isAir && head.isAir) {
        return feetY;
      }
    } catch {
      // Chunk chưa tải hoặc ngoài giới hạn độ cao
    }
  }
  return undefined;
}

function findSafeSpawnNearVillagers(dimension, villagers, overworldPlayers) {
  for (let attempt = 0; attempt < MAX_SPAWN_ATTEMPTS; attempt++) {
    const anchor = villagers[Math.floor(Math.random() * villagers.length)];
    if (!anchor || !anchor.isValid) continue;

    const angle = Math.random() * Math.PI * 2;
    const dist =
      VILLAGER_SPAWN_MIN_DIST +
      Math.random() * (VILLAGER_SPAWN_MAX_DIST - VILLAGER_SPAWN_MIN_DIST);

    const bx = Math.floor(anchor.location.x + Math.cos(angle) * dist);
    const bz = Math.floor(anchor.location.z + Math.sin(angle) * dist);
    const safeY = findSafeGroundY(dimension, bx, bz, anchor.location.y);
    if (safeY === undefined) continue;

    const candidate = { x: bx + 0.5, y: safeY, z: bz + 0.5 };

    let tooCloseToPlayer = false;
    for (const p of overworldPlayers) {
      const playerDist = Math.hypot(
        candidate.x - p.location.x,
        candidate.y - p.location.y,
        candidate.z - p.location.z
      );
      if (playerDist < PLAYER_MIN_SPAWN_DIST) {
        tooCloseToPlayer = true;
        break;
      }
    }
    if (tooCloseToPlayer) continue;

    return candidate;
  }
  return undefined;
}

function findNearestPlayer(players, location) {
  let nearest = undefined;
  let minDist = Infinity;
  for (const p of players) {
    if (!p || !p.isValid) continue;
    const d = Math.hypot(
      p.location.x - location.x,
      p.location.y - location.y,
      p.location.z - location.z
    );
    if (d < minDist) {
      minDist = d;
      nearest = p;
    }
  }
  return nearest;
}

function tryNaturalLuffySpawn() {
  if (doesLuffyExistAnywhere()) return;
  if (!isRespawnCooldownFinished()) return;

  let overworld;
  try {
    overworld = world.getDimension(OVERWORLD_ID);
  } catch {
    return;
  }

  const overworldPlayers = world
    .getAllPlayers()
    .filter((p) => p && p.isValid && p.dimension.id === OVERWORLD_ID);
  if (overworldPlayers.length === 0) return;

  for (const player of overworldPlayers) {
    if (doesLuffyExistAnywhere()) return;

    const villagers = findVillagersNear(
      overworld,
      player.location,
      VILLAGER_SEARCH_RADIUS
    );
    if (villagers.length === 0) continue;

    if (Math.random() >= SPAWN_CHANCE) continue;

    const spawnPos = findSafeSpawnNearVillagers(
      overworld,
      villagers,
      overworldPlayers
    );
    if (!spawnPos) continue;

    isNaturalSpawningLuffy = true;
    try {
      const spawned = overworld.spawnEntity(LUFFY_TYPE_ID, spawnPos);
      if (spawned && spawned.isValid) {
        const nearest = findNearestPlayer(overworldPlayers, spawnPos);
        if (nearest) {
          nearest.sendMessage("Có một người lạ đội mũ rơm vừa xuất hiện gần làng...");
        }
      }
    } catch {
      // Bỏ qua nếu vị trí vừa thay đổi hoặc chưa thể spawn
    } finally {
      isNaturalSpawningLuffy = false;
    }
    return;
  }
}

system.runInterval(() => {
  tryNaturalLuffySpawn();
}, SPAWN_CHECK_TICKS);
`,
  },
  {
    path: 'BP/loot_tables/entities/luffy.json',
    content: `{
  "pools": [
    {
      "rolls": 1,
      "conditions": [
        {
          "condition": "killed_by_player"
        },
        {
          "condition": "random_chance",
          "chance": 0.25
        }
      ],
      "entries": [
        {
          "type": "item",
          "name": "minecraft:nether_star",
          "weight": 1
        }
      ]
    }
  ]
}
`,
  },
  ...LOOT_TABLE_FILES,
  ...CASTLE_BP_RP_FILES,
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
    },
    "saber": {
      "textures": "textures/items/saber"
    },
    "do_la": {
      "textures": "textures/items/do_la"
    },
    "boss_xanh_spawn_egg": {
      "textures": "textures/items/boss_xanh_spawn_egg"
    }
  }
}
`,
  },
  {
    path: 'RP/entity/luffy.entity.json',
    content: `{
  "format_version": "1.10.0",
  "minecraft:client_entity": {
    "description": {
      "identifier": "kiem:luffy",
      "materials": {
        "default": "entity_alphatest"
      },
      "textures": {
        "default": "textures/entity/luffy"
      },
      "geometry": {
        "default": "geometry.humanoid.custom"
      },
      "spawn_egg": {
        "base_color": "#D92B2B",
        "overlay_color": "#F5C443"
      },
      "scripts": {
        "scale": "0.9375",
        "initialize": [
          "variable.gliding_speed_value = 1.0;"
        ],
        "pre_animation": [
          "variable.tcos0 = (math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / (variable.gliding_speed_value ?? 1.0)) * 57.3;"
        ],
        "animate": [
          "look_at_target_controller",
          "move_controller",
          "bob_controller"
        ]
      },
      "animations": {
        "look_at_target_default": "animation.humanoid.look_at_target.default",
        "look_at_target_gliding": "animation.humanoid.look_at_target.gliding",
        "look_at_target_swimming": "animation.humanoid.look_at_target.swimming",
        "move": "animation.humanoid.move",
        "bob": "animation.humanoid.bob",
        "look_at_target_controller": "controller.animation.humanoid.look_at_target",
        "move_controller": "controller.animation.humanoid.move",
        "bob_controller": "controller.animation.humanoid.bob"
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
    path: 'RP/models/entity/cu_golem.geo.json',
    content: `{
  "format_version": "1.12.0",
  "minecraft:geometry": [
    {
      "description": {
        "identifier": "geometry.cu_golem",
        "texture_width": 64,
        "texture_height": 64,
        "visible_bounds_width": 3,
        "visible_bounds_height": 4.5,
        "visible_bounds_offset": [0, 1.75, 0]
      },
      "bones": [
        {
          "name": "body",
          "pivot": [0, 20, 0],
          "cubes": [
            {
              "origin": [-5, 14, -2.5],
              "size": [10, 6, 5],
              "uv": [20, 47]
            },
            {
              "origin": [-8, 20, -4],
              "size": [16, 12, 8],
              "uv": [0, 0]
            }
          ]
        },
        {
          "name": "head",
          "pivot": [0, 32, 0],
          "cubes": [
            {
              "origin": [-4, 32, -4],
              "size": [8, 9, 8],
              "uv": [0, 20]
            }
          ]
        },
        {
          "name": "rightArm",
          "pivot": [-10.5, 30, 0],
          "cubes": [
            {
              "origin": [-13, 10, -2.5],
              "size": [5, 22, 5],
              "uv": [44, 20]
            }
          ]
        },
        {
          "name": "leftArm",
          "pivot": [10.5, 30, 0],
          "cubes": [
            {
              "origin": [8, 10, -2.5],
              "size": [5, 22, 5],
              "uv": [44, 20],
              "mirror": true
            }
          ]
        },
        {
          "name": "rightLeg",
          "pivot": [-4.5, 14, 0],
          "cubes": [
            {
              "origin": [-7, 0, -2.5],
              "size": [5, 14, 5],
              "uv": [0, 45]
            }
          ]
        },
        {
          "name": "leftLeg",
          "pivot": [4.5, 14, 0],
          "cubes": [
            {
              "origin": [2, 0, -2.5],
              "size": [5, 14, 5],
              "uv": [0, 45],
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
    path: 'RP/entity/cu_blue.entity.json',
    content: `{
  "format_version": "1.10.0",
  "minecraft:client_entity": {
    "description": {
      "identifier": "kiem:cu_blue",
      "materials": {
        "default": "entity_emissive_alpha"
      },
      "textures": {
        "default": "textures/entity/cu_blue"
      },
      "geometry": {
        "default": "geometry.cu_golem"
      },
      "spawn_egg": {
        "base_color": "#334155",
        "overlay_color": "#38BDF8"
      },
      "scripts": {
        "scale": "1.3",
        "initialize": [
          "variable.gliding_speed_value = 1.0;"
        ],
        "pre_animation": [
          "variable.tcos0 = (math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / (variable.gliding_speed_value ?? 1.0)) * 57.3;"
        ],
        "animate": [
          "look_at_target_controller",
          "move_controller",
          "bob_controller"
        ]
      },
      "animations": {
        "look_at_target_default": "animation.humanoid.look_at_target.default",
        "look_at_target_gliding": "animation.humanoid.look_at_target.gliding",
        "look_at_target_swimming": "animation.humanoid.look_at_target.swimming",
        "move": "animation.humanoid.move",
        "bob": "animation.humanoid.bob",
        "look_at_target_controller": "controller.animation.humanoid.look_at_target",
        "move_controller": "controller.animation.humanoid.move",
        "bob_controller": "controller.animation.humanoid.bob"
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
    path: 'RP/entity/cu_red.entity.json',
    content: `{
  "format_version": "1.10.0",
  "minecraft:client_entity": {
    "description": {
      "identifier": "kiem:cu_red",
      "materials": {
        "default": "entity_emissive_alpha"
      },
      "textures": {
        "default": "textures/entity/cu_red"
      },
      "geometry": {
        "default": "geometry.cu_golem"
      },
      "spawn_egg": {
        "base_color": "#292524",
        "overlay_color": "#EF4444"
      },
      "scripts": {
        "scale": "1.3",
        "initialize": [
          "variable.gliding_speed_value = 1.0;"
        ],
        "pre_animation": [
          "variable.tcos0 = (math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / (variable.gliding_speed_value ?? 1.0)) * 57.3;"
        ],
        "animate": [
          "look_at_target_controller",
          "move_controller",
          "bob_controller"
        ]
      },
      "animations": {
        "look_at_target_default": "animation.humanoid.look_at_target.default",
        "look_at_target_gliding": "animation.humanoid.look_at_target.gliding",
        "look_at_target_swimming": "animation.humanoid.look_at_target.swimming",
        "move": "animation.humanoid.move",
        "bob": "animation.humanoid.bob",
        "look_at_target_controller": "controller.animation.humanoid.look_at_target",
        "move_controller": "controller.animation.humanoid.move",
        "bob_controller": "controller.animation.humanoid.bob"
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
    path: 'RP/texts/en_US.lang',
    content: `entity.kiem:luffy.name=Luffy
item.spawn_egg.entity.kiem:luffy.name=Luffy Spawn Egg
action.interact.luffy_shop=Talk
entity.kiem:cu_blue.name=Cu Blue
item.spawn_egg.entity.kiem:cu_blue.name=Cu Blue Spawn Egg
entity.kiem:cu_red.name=Cu Red
item.spawn_egg.entity.kiem:cu_red.name=Cu Red Spawn Egg
item.kiem:saber.name=Saber
entity.kiem:boss_xanh.name=Boss Xanh
item.spawn_egg.entity.kiem:boss_xanh.name=Boss Xanh Spawn Egg
entity.kiem:castle_marker.name=Castle Egg
item.spawn_egg.entity.kiem:castle_marker.name=Castle Egg
`,
  },
  {
    path: 'RP/texts/vi_VN.lang',
    content: `entity.kiem:luffy.name=Luffy
item.spawn_egg.entity.kiem:luffy.name=Trứng gọi Luffy
action.interact.luffy_shop=Nói chuyện
entity.kiem:cu_blue.name=Cu Blue
item.spawn_egg.entity.kiem:cu_blue.name=Trứng gọi Cu Blue
entity.kiem:cu_red.name=Cu Red
item.spawn_egg.entity.kiem:cu_red.name=Trứng gọi Cu Red
item.kiem:saber.name=Saber
entity.kiem:boss_xanh.name=Boss Xanh
item.spawn_egg.entity.kiem:boss_xanh.name=Trứng gọi Boss Xanh
entity.kiem:castle_marker.name=Trứng Lâu Đài
item.spawn_egg.entity.kiem:castle_marker.name=Trứng Lâu Đài
`,
  },
];

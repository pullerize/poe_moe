/**
 * Pre-made meta builds for PoE2 Patch 0.3.0
 * These are curated builds that AI can recommend based on user preferences
 * Each build includes full gear setup, gem links, and passive tree priorities
 */

import { ParsedBuild, GemSetup, BuildEquipment } from '../parser/types';

export const META_BUILDS: ParsedBuild[] = [
  // ==================== WARRIOR BUILDS ====================

  {
    id: 'boneshatter_titan_starter',
    name: 'Boneshatter Titan',
    nameRu: 'Сокрушитель костей Титан',
    class: 'Warrior',
    ascendancy: 'Titan',
    mainSkill: 'boneshatter',
    supportingSkills: ['leap_slam', 'shield_charge'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'boneshatter',
        supportGems: ['melee_physical_damage', 'multistrike', 'added_fire_damage', 'chance_to_bleed', 'concentrated_effect'],
        priority: 1,
        notes: 'Main damage setup. Use Ruthless instead of Multistrike for boss killing.',
      },
      {
        slot: 'helmet',
        mainGem: 'leap_slam',
        supportGems: ['faster_attacks'],
        priority: 3,
        notes: 'Movement skill',
      },
      {
        slot: 'gloves',
        mainGem: 'ancestral_protector',
        supportGems: ['melee_physical_damage', 'faster_attacks'],
        priority: 2,
        notes: 'Totem for attack speed buff and extra damage',
      },
    ],
    equipment: {
      weapon1: {
        rareRequirements: {
          baseType: 'Mace',
          requiredMods: ['increased Physical Damage', 'adds Physical Damage', 'increased Attack Speed'],
          optionalMods: ['increased Critical Strike Chance'],
          minTier: 3,
        },
        priority: 'required',
        budget: 'budget',
        alternatives: ['brightbeak'],
        notes: 'Look for high pDPS mace. Starter: any 300+ pDPS mace',
      },
      weapon2: {
        rareRequirements: {
          baseType: 'Shield',
          requiredMods: ['maximum Life', 'Elemental Resistances'],
          optionalMods: ['increased Armour', 'Block Chance'],
        },
        priority: 'required',
        budget: 'starter',
      },
      helmet: {
        uniqueItem: 'starkonja',
        priority: 'important',
        budget: 'budget',
        alternatives: ['devoto'],
        notes: 'Starkonja gives good life and crit, Devoto for more speed',
      },
      body: {
        uniqueItem: 'belly_of_the_beast',
        priority: 'important',
        budget: 'budget',
        alternatives: ['kaoms_heart'],
        notes: 'Belly for balanced stats, Kaoms for max life (no sockets)',
      },
      gloves: {
        uniqueItem: 'tombfist',
        priority: 'nice_to_have',
        budget: 'medium',
        notes: 'Intimidate is huge damage boost',
      },
      boots: {
        rareRequirements: {
          requiredMods: ['30% Movement Speed', 'maximum Life', 'Elemental Resistances'],
          optionalMods: [],
        },
        priority: 'required',
        budget: 'starter',
      },
      belt: {
        uniqueItem: 'ryslatha_coil',
        priority: 'important',
        budget: 'medium',
        notes: 'Best in slot for physical damage',
      },
      amulet: {
        uniqueItem: 'impresence_physical',
        priority: 'nice_to_have',
        budget: 'expensive',
        notes: 'Free Vulnerability curse',
      },
      ring1: {
        uniqueItem: 'circle_of_guilt',
        priority: 'nice_to_have',
        budget: 'medium',
      },
      ring2: {
        rareRequirements: {
          requiredMods: ['maximum Life', 'Elemental Resistances', 'adds Physical Damage to Attacks'],
          optionalMods: ['increased Mana Regeneration'],
        },
        priority: 'required',
        budget: 'starter',
      },
    },
    targetStats: {
      life: 6000,
      armour: 20000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 2000000,
      clearSpeed: 7,
      bossKilling: 9,
      survivability: 9,
    },
    budget: 'budget',
    estimatedCost: { min: 5, max: 20, currency: 'divine' },
    levelingGuide: [
      { level: 1, skills: ['ground_slam'], passivesPriority: ['life', 'melee_damage'], notes: 'Use any melee skill' },
      { level: 12, skills: ['boneshatter'], passivesPriority: ['life', 'melee_damage', 'stun'], notes: 'Switch to Boneshatter' },
      { level: 28, skills: ['boneshatter', 'leap_slam'], passivesPriority: ['life', 'melee_damage', 'attack_speed'], notes: 'Add movement skill' },
      { level: 60, skills: ['boneshatter', 'leap_slam', 'ancestral_protector'], passivesPriority: ['life', 'melee_damage', 'crit'], notes: 'Full setup' },
    ],
    tags: ['melee', 'stun', 'tank', 'league_starter', 'beginner_friendly', 'physical'],
    playstyle: ['melee', 'slam'],
    contentFocus: ['mapping', 'bossing', 'league_start'],
    difficulty: 'beginner',
    author: 'Community Meta',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  {
    id: 'bleed_lacerate_warbringer',
    name: 'Bleed Lacerate Warbringer',
    nameRu: 'Кровоточащее Рассечение Воитель',
    class: 'Warrior',
    ascendancy: 'Warbringer',
    mainSkill: 'lacerate',
    supportingSkills: ['leap_slam', 'blood_rage'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'lacerate',
        supportGems: ['chance_to_bleed', 'deadly_ailments', 'melee_physical_damage', 'faster_attacks', 'multistrike'],
        priority: 1,
        notes: 'Focus on bleed damage, not hit damage',
      },
    ],
    equipment: {
      weapon1: {
        uniqueItem: 'disfavour',
        priority: 'important',
        budget: 'expensive',
        notes: 'Best in slot for bleed with +2 supports',
      },
      body: {
        uniqueItem: 'belly_of_the_beast',
        priority: 'important',
        budget: 'budget',
      },
    },
    targetStats: {
      life: 6500,
      armour: 15000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 3000000,
      clearSpeed: 8,
      bossKilling: 8,
      survivability: 8,
    },
    budget: 'medium',
    estimatedCost: { min: 30, max: 80, currency: 'divine' },
    tags: ['melee', 'bleed', 'dot', 'physical', 'axe'],
    playstyle: ['melee', 'dot'],
    contentFocus: ['mapping', 'bossing'],
    difficulty: 'intermediate',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  // ==================== RANGER BUILDS ====================

  {
    id: 'lightning_arrow_deadeye',
    name: 'Lightning Arrow Deadeye',
    nameRu: 'Грозовая Стрела Снайпер',
    class: 'Ranger',
    ascendancy: 'Deadeye',
    mainSkill: 'lightning_arrow',
    supportingSkills: ['barrage', 'whirling_blades'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'lightning_arrow',
        supportGems: ['greater_multiple_projectiles', 'elemental_damage_with_attacks', 'added_lightning_damage', 'faster_attacks', 'increased_critical_damage'],
        priority: 1,
        notes: 'Main clear skill. Swap GMP for Slower Projectiles on bosses.',
      },
      {
        slot: 'weapon1',
        mainGem: 'barrage',
        supportGems: ['elemental_damage_with_attacks', 'added_lightning_damage', 'increased_critical_damage'],
        priority: 2,
        notes: 'Single target skill for bosses',
      },
    ],
    equipment: {
      weapon1: {
        uniqueItem: 'windripper',
        priority: 'important',
        budget: 'medium',
        alternatives: ['deaths_opus'],
        notes: 'Windripper for MF, Death\'s Opus for pure damage',
      },
      helmet: {
        uniqueItem: 'starkonja',
        priority: 'important',
        budget: 'budget',
      },
      body: {
        rareRequirements: {
          baseType: 'Evasion Body Armour',
          requiredMods: ['maximum Life', 'Elemental Resistances'],
          optionalMods: ['increased Evasion', 'additional Curse'],
        },
        priority: 'required',
        budget: 'budget',
      },
      boots: {
        uniqueItem: 'atziri_step',
        priority: 'important',
        budget: 'budget',
      },
      amulet: {
        rareRequirements: {
          requiredMods: ['adds Lightning Damage to Attacks', 'Critical Strike Multiplier', 'maximum Life'],
          optionalMods: ['increased Elemental Damage'],
        },
        priority: 'required',
        budget: 'medium',
      },
      flask1: {
        uniqueItem: 'dying_sun',
        priority: 'important',
        budget: 'medium',
        notes: '+2 projectiles is massive for clear',
      },
    },
    targetStats: {
      life: 5000,
      evasion: 30000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 5000000,
      clearSpeed: 10,
      bossKilling: 6,
      survivability: 5,
    },
    budget: 'medium',
    estimatedCost: { min: 20, max: 50, currency: 'divine' },
    tags: ['ranged', 'bow', 'lightning', 'elemental', 'speed_clear', 'projectile'],
    playstyle: ['ranged', 'projectile'],
    contentFocus: ['mapping', 'speed_farming'],
    difficulty: 'intermediate',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  {
    id: 'poison_pathfinder',
    name: 'Poison Pathfinder',
    nameRu: 'Отравляющий Следопыт',
    class: 'Ranger',
    ascendancy: 'Pathfinder',
    mainSkill: 'viper_strike',
    supportingSkills: ['whirling_blades', 'plague_bearer'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'viper_strike',
        supportGems: ['deadly_ailments', 'melee_physical_damage', 'faster_attacks', 'added_chaos_damage'],
        priority: 1,
        notes: 'Stack poison damage, hit damage doesn\'t matter',
      },
    ],
    equipment: {
      weapon1: {
        rareRequirements: {
          baseType: 'Claw',
          requiredMods: ['adds Chaos Damage', 'increased Attack Speed', 'chance to Poison'],
          optionalMods: ['increased Damage with Poison'],
        },
        priority: 'required',
        budget: 'budget',
      },
      weapon2: {
        rareRequirements: {
          baseType: 'Claw',
          requiredMods: ['adds Chaos Damage', 'increased Attack Speed'],
          optionalMods: ['chance to Poison'],
        },
        priority: 'required',
        budget: 'budget',
      },
    },
    targetStats: {
      life: 5500,
      evasion: 25000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 60 },
      dps: 4000000,
      clearSpeed: 8,
      bossKilling: 8,
      survivability: 7,
    },
    budget: 'starter',
    estimatedCost: { min: 0, max: 5, currency: 'divine' },
    tags: ['melee', 'poison', 'dot', 'chaos', 'league_starter', 'budget'],
    playstyle: ['melee', 'dot'],
    contentFocus: ['league_start', 'mapping', 'bossing'],
    difficulty: 'beginner',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  // ==================== SORCERESS BUILDS ====================

  {
    id: 'spark_stormweaver',
    name: 'Spark Stormweaver',
    nameRu: 'Искра Грозовой Ткач',
    class: 'Sorceress',
    ascendancy: 'Stormweaver',
    mainSkill: 'spark',
    supportingSkills: ['arc', 'flame_dash'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'spark',
        supportGems: ['spell_echo', 'greater_multiple_projectiles', 'added_lightning_damage', 'increased_critical_damage', 'faster_casting'],
        priority: 1,
        notes: 'Projectile speed helps sparks hit more. Pierce is good for indoor maps.',
      },
      {
        slot: 'helmet',
        mainGem: 'arc',
        supportGems: ['spell_echo', 'added_lightning_damage'],
        priority: 2,
        notes: 'Secondary skill for single target or when sparks struggle',
      },
    ],
    equipment: {
      weapon1: {
        uniqueItem: 'void_battery',
        priority: 'important',
        budget: 'medium',
        notes: 'Power charge stacking is amazing for Spark',
      },
      weapon2: {
        uniqueItem: 'void_battery',
        priority: 'important',
        budget: 'medium',
        notes: 'Dual wield for max power charges',
      },
      body: {
        uniqueItem: 'shavronne_wrappings',
        priority: 'nice_to_have',
        budget: 'expensive',
        notes: 'Enables Low Life for more auras. Use rare ES chest if budget.',
      },
      ring1: {
        uniqueItem: 'mark_of_the_shaper',
        priority: 'important',
        budget: 'medium',
        notes: 'Pair with Elder ring in other slot',
      },
    },
    targetStats: {
      life: 3500,
      energyShield: 6000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 3500000,
      clearSpeed: 9,
      bossKilling: 7,
      survivability: 6,
    },
    budget: 'budget',
    estimatedCost: { min: 10, max: 30, currency: 'divine' },
    levelingGuide: [
      { level: 1, skills: ['spark'], passivesPriority: ['spell_damage', 'lightning_damage'], notes: 'Spark works from level 1' },
      { level: 12, skills: ['spark', 'arc'], passivesPriority: ['spell_damage', 'lightning_damage', 'cast_speed'], notes: 'Add Arc for utility' },
      { level: 38, skills: ['spark', 'arc'], passivesPriority: ['critical', 'power_charges'], notes: 'Transition to crit' },
    ],
    tags: ['spell', 'lightning', 'projectile', 'league_starter', 'beginner_friendly'],
    playstyle: ['spell', 'projectile'],
    contentFocus: ['mapping', 'league_start'],
    difficulty: 'beginner',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  {
    id: 'fireball_ignite_infernalist',
    name: 'Fireball Ignite Infernalist',
    nameRu: 'Огненный Шар Поджигатель',
    class: 'Witch',
    ascendancy: 'Infernalist',
    mainSkill: 'fireball',
    supportingSkills: ['flame_wall', 'flame_dash'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'fireball',
        supportGems: ['deadly_ailments', 'greater_multiple_projectiles', 'combustion', 'fire_penetration'],
        priority: 1,
        notes: 'Focus on ignite damage. Hit damage is secondary.',
      },
      {
        slot: 'gloves',
        mainGem: 'flame_wall',
        supportGems: ['concentrated_effect'],
        priority: 2,
        notes: 'Flame Wall adds extra fire to projectiles passing through',
      },
    ],
    equipment: {
      weapon1: {
        rareRequirements: {
          baseType: 'Wand',
          requiredMods: ['Fire Damage over Time Multiplier', 'increased Fire Damage', 'increased Spell Damage'],
          optionalMods: ['+1 to Level of all Fire Spell Skill Gems'],
        },
        priority: 'required',
        budget: 'budget',
      },
      body: {
        rareRequirements: {
          baseType: 'Energy Shield Body Armour',
          requiredMods: ['maximum Life', 'increased Energy Shield'],
          optionalMods: ['Elemental Resistances'],
        },
        priority: 'required',
        budget: 'starter',
      },
    },
    targetStats: {
      life: 4500,
      energyShield: 2000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 2500000,
      clearSpeed: 8,
      bossKilling: 7,
      survivability: 6,
    },
    budget: 'starter',
    estimatedCost: { min: 0, max: 5, currency: 'divine' },
    tags: ['spell', 'fire', 'dot', 'ignite', 'league_starter', 'budget'],
    playstyle: ['spell', 'dot'],
    contentFocus: ['league_start', 'mapping'],
    difficulty: 'beginner',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  // ==================== WITCH BUILDS ====================

  {
    id: 'summon_skeleton_lich',
    name: 'Summon Skeleton Lich',
    nameRu: 'Скелеты Лича',
    class: 'Witch',
    ascendancy: 'Lich',
    mainSkill: 'summon_skeleton',
    supportingSkills: ['raise_zombie', 'summon_raging_spirit'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'summon_skeleton',
        supportGems: ['minion_damage', 'melee_physical_damage', 'multistrike', 'added_fire_damage'],
        priority: 1,
        notes: 'Main damage minions. Keep summoning during boss fights.',
      },
      {
        slot: 'helmet',
        mainGem: 'raise_zombie',
        supportGems: ['minion_damage', 'melee_physical_damage'],
        priority: 2,
        notes: 'Zombies are tanky meatshields',
      },
      {
        slot: 'gloves',
        mainGem: 'summon_raging_spirit',
        supportGems: ['minion_damage'],
        priority: 3,
        notes: 'Extra damage for bosses',
      },
    ],
    equipment: {
      weapon1: {
        rareRequirements: {
          baseType: 'Wand',
          requiredMods: ['+1 to Level of all Minion Skill Gems', 'increased Minion Damage'],
          optionalMods: ['Minions have increased Attack Speed'],
        },
        priority: 'required',
        budget: 'budget',
      },
      weapon2: {
        rareRequirements: {
          baseType: 'Shield',
          requiredMods: ['maximum Life', '+1 to Level of all Minion Skill Gems'],
          optionalMods: ['Elemental Resistances'],
        },
        priority: 'important',
        budget: 'medium',
      },
    },
    targetStats: {
      life: 5500,
      energyShield: 1500,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 3000000,
      clearSpeed: 7,
      bossKilling: 8,
      survivability: 8,
    },
    budget: 'starter',
    estimatedCost: { min: 0, max: 5, currency: 'divine' },
    tags: ['minion', 'summoner', 'league_starter', 'beginner_friendly', 'safe'],
    playstyle: ['minion'],
    contentFocus: ['league_start', 'mapping', 'bossing'],
    difficulty: 'beginner',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  {
    id: 'essence_drain_contagion_blood_mage',
    name: 'Essence Drain Contagion Blood Mage',
    nameRu: 'Похищение Сущности Маг Крови',
    class: 'Witch',
    ascendancy: 'Blood_Mage',
    mainSkill: 'essence_drain',
    supportingSkills: ['contagion', 'flame_dash'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'essence_drain',
        supportGems: ['deadly_ailments', 'faster_casting', 'concentrated_effect', 'added_chaos_damage'],
        priority: 1,
        notes: 'ED does the damage. Cast on rare monsters.',
      },
      {
        slot: 'helmet',
        mainGem: 'contagion',
        supportGems: ['increased_area_of_effect', 'faster_casting'],
        priority: 1,
        notes: 'Contagion spreads ED. Cast before ED on packs.',
      },
    ],
    equipment: {
      weapon1: {
        rareRequirements: {
          baseType: 'Wand',
          requiredMods: ['+1 to Level of all Chaos Spell Skill Gems', 'Chaos Damage over Time Multiplier'],
          optionalMods: ['increased Spell Damage', 'increased Cast Speed'],
        },
        priority: 'required',
        budget: 'budget',
      },
    },
    targetStats: {
      life: 5000,
      energyShield: 3000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 60 },
      dps: 2000000,
      clearSpeed: 9,
      bossKilling: 6,
      survivability: 7,
    },
    budget: 'starter',
    estimatedCost: { min: 0, max: 5, currency: 'divine' },
    tags: ['spell', 'chaos', 'dot', 'league_starter', 'beginner_friendly', 'safe'],
    playstyle: ['spell', 'dot'],
    contentFocus: ['league_start', 'mapping'],
    difficulty: 'beginner',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  // ==================== MERCENARY BUILDS ====================

  {
    id: 'crossbow_witchhunter',
    name: 'Crossbow Witchhunter',
    nameRu: 'Арбалетчик Охотник на Ведьм',
    class: 'Mercenary',
    ascendancy: 'Witchhunter',
    mainSkill: 'power_shot',
    supportingSkills: ['rapid_shot', 'flash_grenade'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'power_shot',
        supportGems: ['greater_multiple_projectiles', 'elemental_damage_with_attacks', 'added_lightning_damage', 'increased_critical_damage'],
        priority: 1,
        notes: 'Main crossbow skill',
      },
    ],
    equipment: {
      weapon1: {
        rareRequirements: {
          baseType: 'Crossbow',
          requiredMods: ['adds Physical Damage', 'Critical Strike Chance', 'Attack Speed'],
          optionalMods: ['adds Elemental Damage'],
        },
        priority: 'required',
        budget: 'budget',
      },
    },
    targetStats: {
      life: 5000,
      evasion: 20000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 3500000,
      clearSpeed: 8,
      bossKilling: 7,
      survivability: 6,
    },
    budget: 'budget',
    estimatedCost: { min: 5, max: 20, currency: 'divine' },
    tags: ['ranged', 'crossbow', 'physical', 'elemental'],
    playstyle: ['ranged', 'projectile'],
    contentFocus: ['mapping', 'bossing'],
    difficulty: 'intermediate',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },

  // ==================== MONK BUILDS ====================

  {
    id: 'unarmed_invoker',
    name: 'Unarmed Invoker',
    nameRu: 'Безоружный Призыватель',
    class: 'Monk',
    ascendancy: 'Invoker',
    mainSkill: 'tempest_strike',
    supportingSkills: ['dash', 'ice_armor'],
    passiveNodes: [],
    masteryChoices: {},
    gemSetups: [
      {
        slot: 'body',
        mainGem: 'tempest_strike',
        supportGems: ['elemental_damage_with_attacks', 'added_cold_damage', 'added_lightning_damage', 'faster_attacks'],
        priority: 1,
        notes: 'Unarmed elemental damage build',
      },
    ],
    equipment: {
      gloves: {
        rareRequirements: {
          baseType: 'Gloves',
          requiredMods: ['adds Elemental Damage to Unarmed Attacks', 'Attack Speed'],
          optionalMods: ['increased Damage with Unarmed Attacks'],
        },
        priority: 'required',
        budget: 'medium',
        notes: 'Gloves are your "weapon" for unarmed builds',
      },
    },
    targetStats: {
      life: 5500,
      armour: 15000,
      evasion: 15000,
      resistances: { fire: 75, cold: 75, lightning: 75, chaos: 0 },
      dps: 2500000,
      clearSpeed: 8,
      bossKilling: 7,
      survivability: 7,
    },
    budget: 'medium',
    estimatedCost: { min: 15, max: 40, currency: 'divine' },
    tags: ['melee', 'unarmed', 'elemental', 'unique_playstyle'],
    playstyle: ['melee'],
    contentFocus: ['mapping', 'bossing'],
    difficulty: 'advanced',
    patch: '0.3.0',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01'),
  },
];

// Build lookup and filtering helpers
export function getBuildById(id: string): ParsedBuild | undefined {
  return META_BUILDS.find(build => build.id === id);
}

export function getBuildsByClass(className: string): ParsedBuild[] {
  return META_BUILDS.filter(build => build.class.toLowerCase() === className.toLowerCase());
}

export function getBuildsByAscendancy(ascendancy: string): ParsedBuild[] {
  return META_BUILDS.filter(build => build.ascendancy.toLowerCase() === ascendancy.toLowerCase());
}

export function getBuildsByBudget(budget: 'starter' | 'budget' | 'medium' | 'expensive' | 'mirror'): ParsedBuild[] {
  const budgetOrder = ['starter', 'budget', 'medium', 'expensive', 'mirror'];
  const maxIndex = budgetOrder.indexOf(budget);
  return META_BUILDS.filter(build => budgetOrder.indexOf(build.budget) <= maxIndex);
}

export function getBuildsByTag(tag: string): ParsedBuild[] {
  return META_BUILDS.filter(build => build.tags.includes(tag.toLowerCase()));
}

export function getBuildsByPlaystyle(playstyle: string): ParsedBuild[] {
  return META_BUILDS.filter(build => build.playstyle.includes(playstyle.toLowerCase()));
}

export function getBuildsByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'): ParsedBuild[] {
  return META_BUILDS.filter(build => build.difficulty === difficulty);
}

export function getLeagueStarterBuilds(): ParsedBuild[] {
  return META_BUILDS.filter(build =>
    build.tags.includes('league_starter') || build.budget === 'starter'
  );
}

export function searchBuilds(query: string): ParsedBuild[] {
  const lower = query.toLowerCase();
  return META_BUILDS.filter(build =>
    build.name.toLowerCase().includes(lower) ||
    build.nameRu?.toLowerCase().includes(lower) ||
    build.mainSkill.toLowerCase().includes(lower) ||
    build.class.toLowerCase().includes(lower) ||
    build.ascendancy.toLowerCase().includes(lower) ||
    build.tags.some(t => t.toLowerCase().includes(lower))
  );
}

export function getRecommendedBuilds(preferences: {
  playstyle?: string[];
  budget?: string;
  difficulty?: string;
  contentFocus?: string[];
}): ParsedBuild[] {
  let builds = [...META_BUILDS];

  if (preferences.playstyle?.length) {
    builds = builds.filter(b =>
      preferences.playstyle!.some(p => b.playstyle.includes(p.toLowerCase()))
    );
  }

  if (preferences.budget) {
    const budgetOrder = ['starter', 'budget', 'medium', 'expensive', 'mirror'];
    const maxIndex = budgetOrder.indexOf(preferences.budget);
    builds = builds.filter(b => budgetOrder.indexOf(b.budget) <= maxIndex);
  }

  if (preferences.difficulty) {
    const difficultyOrder = ['beginner', 'intermediate', 'advanced', 'expert'];
    const maxIndex = difficultyOrder.indexOf(preferences.difficulty);
    builds = builds.filter(b => difficultyOrder.indexOf(b.difficulty) <= maxIndex);
  }

  if (preferences.contentFocus?.length) {
    builds = builds.filter(b =>
      preferences.contentFocus!.some(c => b.contentFocus.includes(c.toLowerCase()))
    );
  }

  // Sort by clear speed + boss killing for general usefulness
  builds.sort((a, b) => {
    const scoreA = a.targetStats.clearSpeed + a.targetStats.bossKilling;
    const scoreB = b.targetStats.clearSpeed + b.targetStats.bossKilling;
    return scoreB - scoreA;
  });

  return builds;
}

/**
 * Types for poe2db parser
 * All data structures for game information extraction
 */

// ==================== SKILL GEMS ====================

export interface ParsedSkillGem {
  id: string;
  name: string;
  nameRu?: string;
  type: 'active' | 'support' | 'meta';
  tags: string[];
  description: string;
  descriptionRu?: string;

  // Requirements
  requirements: {
    level: number;
    strength?: number;
    dexterity?: number;
    intelligence?: number;
  };

  // Gem attributes
  attribute: 'strength' | 'dexterity' | 'intelligence' | 'none';

  // Scaling per level
  levelScaling: GemLevelData[];

  // Quality bonuses
  qualityBonus: string;
  qualityBonusValue: number;

  // Skill-specific stats
  baseStats: Record<string, number | string>;

  // For active gems
  activeSkillData?: {
    damageTypes: string[];
    baseDamage?: { min: number; max: number };
    critChance?: number;
    attackSpeed?: number;
    castTime?: number;
    manaCost?: number;
    spiritCost?: number;
    cooldown?: number;
    radius?: number;
    projectileCount?: number;
    chainCount?: number;
    pierceCount?: number;
  };

  // For support gems
  supportData?: {
    supportedTypes: string[];
    multipliers: Record<string, number>;
    addedDamage?: { type: string; min: number; max: number };
    moreMultipliers: Record<string, number>;
  };

  // Source info
  dropSources: string[];
  questReward?: { act: number; quest: string; classes: string[] };
  vendorReward?: { act: number; npc: string; classes: string[] };

  // Meta
  poe2dbUrl: string;
  iconUrl?: string;
}

export interface GemLevelData {
  level: number;
  requiredLevel: number;
  mana?: number;
  spirit?: number;
  damage?: { min: number; max: number };
  damageEffectiveness?: number;
  critChance?: number;
  attackSpeed?: number;
  stats: Record<string, number | string>;
}

// ==================== ITEMS ====================

export interface ParsedBaseItem {
  id: string;
  name: string;
  nameRu?: string;
  itemClass: string; // "One Hand Sword", "Body Armour", etc.
  category: ItemCategory;
  subCategory?: string;

  // Base stats
  baseStats: {
    // Weapons
    physicalDamage?: { min: number; max: number };
    elementalDamage?: { type: string; min: number; max: number }[];
    attackSpeed?: number;
    criticalChance?: number;
    range?: number;

    // Armour
    armour?: number;
    evasion?: number;
    energyShield?: number;
    block?: number;

    // General
    movementSpeed?: number;
  };

  // Requirements
  requirements: {
    level: number;
    strength?: number;
    dexterity?: number;
    intelligence?: number;
  };

  // Implicit modifiers
  implicits: ItemModifier[];

  // Item level and drop info
  dropLevel: number;
  dropAreas?: string[];

  // Visual
  iconUrl?: string;
  poe2dbUrl: string;
}

export interface ParsedUniqueItem {
  id: string;
  name: string;
  nameRu?: string;
  baseType: string; // Base item name
  itemClass: string;
  category: ItemCategory;

  // Flavor text
  flavorText?: string;
  flavorTextRu?: string;

  // Fixed stats (same as base)
  baseStats: {
    physicalDamage?: { min: number; max: number };
    elementalDamage?: { type: string; min: number; max: number }[];
    attackSpeed?: number;
    criticalChance?: number;
    range?: number;
    armour?: number;
    evasion?: number;
    energyShield?: number;
    block?: number;
  };

  // Requirements
  requirements: {
    level: number;
    strength?: number;
    dexterity?: number;
    intelligence?: number;
  };

  // Unique modifiers (explicit + implicit)
  implicits: ItemModifier[];
  explicits: ItemModifier[];

  // Special properties
  specialMechanics?: string[];

  // Build synergies (для AI рекомендаций)
  synergies: {
    skills: string[];
    damageTypes: string[];
    archetypes: string[];
    ascendancies: string[];
  };

  // Economy
  rarity: 'common_unique' | 'rare_unique' | 'very_rare' | 'boss_drop';
  dropSources: string[];
  estimatedPrice?: {
    min: number;
    max: number;
    currency: 'chaos' | 'divine' | 'exalt';
  };

  // Meta
  poe2dbUrl: string;
  iconUrl?: string;
}

export interface ItemModifier {
  id: string;
  text: string;
  textRu?: string;
  type: 'implicit' | 'explicit' | 'crafted' | 'enchant' | 'corrupted';
  tier?: number;
  values?: {
    min: number;
    max: number;
    current?: number;
  };
  tags: string[];
}

export type ItemCategory =
  | 'weapon'
  | 'armour'
  | 'accessory'
  | 'jewel'
  | 'flask'
  | 'currency'
  | 'map'
  | 'other';

// ==================== PASSIVE TREE ====================

export interface ParsedPassiveNode {
  id: string;
  name: string;
  nameRu?: string;
  type: 'normal' | 'notable' | 'keystone' | 'mastery' | 'ascendancy' | 'socket';

  // Position on tree
  position: { x: number; y: number };
  group?: number;
  orbit?: number;
  orbitIndex?: number;

  // Stats
  stats: PassiveStat[];

  // For keystones
  drawbacks?: PassiveStat[];

  // For masteries
  masteryOptions?: PassiveStat[][];

  // Connections
  connections: string[]; // Node IDs

  // Requirements
  ascendancyRequired?: string;
  classRequired?: string;

  // Visual
  iconUrl?: string;
  poe2dbUrl?: string;
}

export interface PassiveStat {
  text: string;
  textRu?: string;
  value?: number;
  type: 'flat' | 'increased' | 'more' | 'reduced' | 'less' | 'other';
  affectedStat?: string;
}

// ==================== MODIFIERS ====================

export interface ParsedModifier {
  id: string;
  name: string;
  text: string;
  textRu?: string;

  group: string; // "prefix", "suffix"
  domain: string; // "item", "flask", "jewel", "map"
  type: string; // "life", "resistance", etc.

  tiers: ModifierTier[];

  spawnWeights: {
    tag: string;
    weight: number;
  }[];

  requiredLevel: number;
  tags: string[];
}

export interface ModifierTier {
  tier: number;
  name?: string;
  values: { min: number; max: number };
  requiredLevel: number;
  weight: number;
}

// ==================== MONSTERS & BOSSES ====================

export interface ParsedMonster {
  id: string;
  name: string;
  nameRu?: string;
  type: 'normal' | 'magic' | 'rare' | 'unique' | 'boss' | 'pinnacle';

  // Stats
  life: number;
  damage: number;
  resistances: {
    physical: number;
    fire: number;
    cold: number;
    lightning: number;
    chaos: number;
  };

  // Abilities
  skills: string[];

  // Location
  areas: string[];

  // Drops
  drops: {
    itemId: string;
    dropChance?: number;
    isGuaranteed?: boolean;
  }[];

  poe2dbUrl: string;
}

// ==================== BUILDS ====================

export interface ParsedBuild {
  id: string;
  name: string;
  nameRu?: string;

  // Class info
  class: string;
  ascendancy: string;

  // Core info
  mainSkill: string;
  supportingSkills: string[];

  // Passive tree
  passiveNodes: string[];
  masteryChoices: Record<string, string>;

  // Gems
  gemSetups: GemSetup[];

  // Equipment
  equipment: BuildEquipment;

  // Stats
  targetStats: {
    life: number;
    energyShield?: number;
    armour?: number;
    evasion?: number;
    resistances: {
      fire: number;
      cold: number;
      lightning: number;
      chaos: number;
    };
    dps: number;
    clearSpeed: number; // 1-10
    bossKilling: number; // 1-10
    survivability: number; // 1-10
  };

  // Budget
  budget: 'starter' | 'budget' | 'medium' | 'expensive' | 'mirror';
  estimatedCost: {
    min: number;
    max: number;
    currency: 'divine';
  };

  // Leveling guide
  levelingGuide?: LevelingStep[];

  // Meta
  tags: string[];
  playstyle: string[];
  contentFocus: string[]; // "mapping", "bossing", "delve", etc.
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';

  // Source
  author?: string;
  source?: string;
  videoGuide?: string;
  poeNinjaUrl?: string;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  patch: string;
}

export interface GemSetup {
  slot: 'weapon1' | 'weapon2' | 'helmet' | 'body' | 'gloves' | 'boots' | 'amulet' | 'ring1' | 'ring2';
  mainGem: string;
  supportGems: string[];
  priority: number; // 1 = main skill, 2 = secondary, etc.
  notes?: string;
}

export interface BuildEquipment {
  weapon1?: EquipmentSlot;
  weapon2?: EquipmentSlot;
  helmet?: EquipmentSlot;
  body?: EquipmentSlot;
  gloves?: EquipmentSlot;
  boots?: EquipmentSlot;
  belt?: EquipmentSlot;
  amulet?: EquipmentSlot;
  ring1?: EquipmentSlot;
  ring2?: EquipmentSlot;
  flask1?: EquipmentSlot;
  flask2?: EquipmentSlot;
  flask3?: EquipmentSlot;
  flask4?: EquipmentSlot;
  flask5?: EquipmentSlot;
}

export interface EquipmentSlot {
  // Ideal unique
  uniqueItem?: string;

  // Or rare requirements
  rareRequirements?: {
    baseType?: string;
    requiredMods: string[];
    optionalMods: string[];
    minTier?: number;
  };

  priority: 'required' | 'important' | 'nice_to_have';
  budget: 'starter' | 'budget' | 'medium' | 'expensive';
  alternatives?: string[];
  notes?: string;
}

export interface LevelingStep {
  level: number;
  skills: string[];
  passivesPriority: string[];
  gearCheckpoints?: string[];
  notes?: string;
}

// ==================== PARSER CONFIG ====================

export interface ParserConfig {
  baseUrl: string;
  rateLimit: number; // requests per second
  retryAttempts: number;
  retryDelay: number; // ms
  userAgent: string;
  outputDir: string;
  cacheDir: string;
  cacheTTL: number; // hours
}

export interface ParserProgress {
  category: string;
  total: number;
  completed: number;
  failed: number;
  errors: string[];
}

// ==================== AI RECOMMENDATION ====================

export interface AIBuildRequest {
  // User preferences
  class?: string;
  ascendancy?: string;
  playstyle: string[]; // "melee", "ranged", "spell", "minion", "totem", etc.
  damageType?: string[]; // "physical", "fire", "cold", "lightning", "chaos", "poison", "bleed"

  // Budget
  budget: 'starter' | 'budget' | 'medium' | 'expensive' | 'unlimited';

  // Content focus
  contentFocus: string[]; // "mapping", "bossing", "league_start", "delve", "heist"

  // Skill level
  playerExperience: 'new' | 'casual' | 'experienced' | 'veteran';

  // Specific requirements
  requiredSkill?: string;
  requiredUnique?: string;
  avoidMechanics?: string[]; // "flask_piano", "button_heavy", "standing_still"

  // Performance
  minClearSpeed?: number; // 1-10
  minBossKilling?: number; // 1-10
  minSurvivability?: number; // 1-10
}

export interface AIBuildRecommendation {
  build: ParsedBuild;
  matchScore: number; // 0-100
  matchReasons: string[];
  warnings?: string[];
  alternatives: {
    buildId: string;
    reason: string;
  }[];
}

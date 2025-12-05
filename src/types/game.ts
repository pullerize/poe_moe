// ==================== Core Game Types ====================

export type Attribute = 'STRENGTH' | 'DEXTERITY' | 'INTELLIGENCE';

export type DamageType =
  | 'physical'
  | 'fire'
  | 'cold'
  | 'lightning'
  | 'chaos';

export type DefenseType =
  | 'armour'
  | 'evasion'
  | 'energyShield'
  | 'ward';

// ==================== Classes ====================

export interface GameClass {
  id: string;
  name: string;
  nameRu: string;
  description: string;
  primaryAttr: Attribute;
  secondaryAttr?: Attribute;
  iconUrl?: string;
  ascendancies: Ascendancy[];
}

export interface Ascendancy {
  id: string;
  name: string;
  nameRu: string;
  description: string;
  iconUrl?: string;
  classId: string;
  nodes: AscendancyNode[];
}

export interface AscendancyNode {
  id: string;
  name: string;
  description: string;
  iconUrl?: string;
  isNotable: boolean;
  stats: StatModifier[];
}

// ==================== Passive Tree ====================

export type PassiveNodeType =
  | 'NORMAL'
  | 'NOTABLE'
  | 'KEYSTONE'
  | 'MASTERY'
  | 'JEWEL_SOCKET'
  | 'CLUSTER'
  | 'ASCENDANCY';

export interface PassiveNode {
  id: string;
  externalId: string;
  name: string;
  description?: string;
  iconUrl?: string;
  nodeType: PassiveNodeType;
  isNotable: boolean;
  isKeystone: boolean;
  isMastery: boolean;
  posX: number;
  posY: number;
  group?: number;
  orbit?: number;
  orbitIndex?: number;
  stats: StatModifier[];
  connections: string[]; // IDs of connected nodes
  startingClass?: string;
}

export interface PassiveTree {
  nodes: PassiveNode[];
  classStartingNodes: Record<string, string>; // className -> nodeId
  version: string;
}

// ==================== Skill Gems ====================

export type GemType =
  | 'ACTIVE'
  | 'SUPPORT'
  | 'AURA'
  | 'HERALD'
  | 'CURSE'
  | 'MOVEMENT'
  | 'GUARD'
  | 'MINION'
  | 'TOTEM'
  | 'TRAP'
  | 'MINE'
  | 'WARCRY'
  | 'META';

export type GemColor = 'RED' | 'GREEN' | 'BLUE' | 'WHITE';

export interface SkillGem {
  id: string;
  externalId: string;
  name: string;
  nameRu?: string;
  description?: string;
  iconUrl?: string;
  gemType: GemType;
  gemColor: GemColor;
  reqLevel: number;
  reqStr: number;
  reqDex: number;
  reqInt: number;
  tags: string[];
  baseStats: GemStat[];
  levelScaling: LevelScaling[];
  qualityBonus?: QualityBonus[];
  maxSupportSlots: number;
  canSupport?: string[]; // For support gems
}

export interface GemStat {
  stat: string;
  value: number | string;
  type: 'flat' | 'percent' | 'multiplier';
}

export interface LevelScaling {
  level: number;
  stats: GemStat[];
  manaCost?: number;
  spiritCost?: number;
  cooldown?: number;
}

export interface QualityBonus {
  stat: string;
  valuePerQuality: number;
}

export interface GemSetup {
  mainSkill: SkillGem;
  supports: SkillGem[];
  gemLevels: Record<string, number>;
  gemQualities: Record<string, number>;
}

// ==================== Items ====================

export type ItemClass =
  // Weapons
  | 'ONE_HAND_SWORD' | 'TWO_HAND_SWORD'
  | 'ONE_HAND_AXE' | 'TWO_HAND_AXE'
  | 'ONE_HAND_MACE' | 'TWO_HAND_MACE'
  | 'BOW' | 'CROSSBOW'
  | 'STAFF' | 'SCEPTRE' | 'WAND'
  | 'DAGGER' | 'CLAW' | 'FLAIL'
  | 'SPEAR' | 'QUARTERSTAFF'
  // Armor
  | 'HELMET' | 'BODY_ARMOUR' | 'GLOVES' | 'BOOTS'
  | 'SHIELD' | 'FOCUS'
  // Accessories
  | 'AMULET' | 'RING' | 'BELT' | 'CHARM'
  // Other
  | 'JEWEL' | 'FLASK' | 'QUIVER';

export type ItemSlot =
  | 'WEAPON_MAIN' | 'WEAPON_OFF'
  | 'HELMET' | 'BODY' | 'GLOVES' | 'BOOTS'
  | 'AMULET' | 'RING_LEFT' | 'RING_RIGHT' | 'BELT'
  | 'CHARM_1' | 'CHARM_2' | 'CHARM_3'
  | 'FLASK_1' | 'FLASK_2' | 'FLASK_3' | 'FLASK_4' | 'FLASK_5'
  | 'JEWEL';

export type ItemRarity = 'normal' | 'magic' | 'rare' | 'unique';

export interface BaseItem {
  id: string;
  externalId: string;
  name: string;
  nameRu?: string;
  itemClass: ItemClass;
  itemSlot: ItemSlot;
  reqLevel: number;
  reqStr: number;
  reqDex: number;
  reqInt: number;
  baseStats: ItemStat[];
  // Weapon stats
  attackSpeed?: number;
  critChance?: number;
  damageMin?: number;
  damageMax?: number;
  range?: number;
  // Armor stats
  armour?: number;
  evasion?: number;
  energyShield?: number;
  iconUrl?: string;
}

export interface ItemStat {
  stat: string;
  min: number;
  max: number;
}

export interface ItemModifier {
  id: string;
  text: string;
  tier?: number;
  values: number[];
  type: 'implicit' | 'explicit' | 'crafted' | 'fractured' | 'enchant';
}

export interface UniqueItem extends BaseItem {
  flavorText?: string;
  implicitMods: ItemModifier[];
  explicitMods: ItemModifier[];
  dropLevel?: number;
  dropSource?: string;
  estimatedPrice?: number;
  artUrl?: string;
}

export interface Item {
  id: string;
  baseItem: BaseItem;
  rarity: ItemRarity;
  name?: string;
  implicitMods: ItemModifier[];
  explicitMods: ItemModifier[];
  sockets?: number;
  quality?: number;
  corrupted?: boolean;
  uniqueItem?: UniqueItem;
}

// ==================== Character Stats ====================

export interface StatModifier {
  stat: string;
  value: number;
  type: 'flat' | 'increased' | 'more' | 'reduced' | 'less';
  source?: string;
}

export interface CharacterStats {
  // Attributes
  strength: number;
  dexterity: number;
  intelligence: number;

  // Life & Mana
  life: number;
  mana: number;
  energyShield: number;
  spirit: number;

  // Defenses
  armour: number;
  evasion: number;
  blockChance: number;
  spellBlockChance: number;
  dodgeChance: number;

  // Resistances
  fireRes: number;
  coldRes: number;
  lightningRes: number;
  chaosRes: number;

  // Offense
  attackSpeed: number;
  castSpeed: number;
  critChance: number;
  critMulti: number;
  accuracy: number;

  // Movement
  movementSpeed: number;
}

// ==================== Damage Calculation ====================

export interface DamageBreakdown {
  physical: DamageRange;
  fire: DamageRange;
  cold: DamageRange;
  lightning: DamageRange;
  chaos: DamageRange;
  total: DamageRange;
}

export interface DamageRange {
  min: number;
  max: number;
  average: number;
}

export interface DPSResult {
  hit: DamageBreakdown;
  dps: number;
  critDps: number;
  effectiveCritChance: number;
  hitsPerSecond: number;
  // DoT
  dotDps?: number;
  poisonDps?: number;
  bleedDps?: number;
  igniteDps?: number;
  // Total
  totalDps: number;
}

// ==================== Build Types ====================

export type Playstyle =
  | 'MELEE' | 'RANGED' | 'SPELL_CASTER' | 'SUMMONER'
  | 'TOTEM' | 'TRAP_MINE' | 'DOT' | 'CRIT'
  | 'ATTACK' | 'ELEMENTAL' | 'PHYSICAL' | 'CHAOS'
  | 'TANK' | 'SPEED_CLEAR' | 'BOSS_KILLER'
  | 'LEAGUE_STARTER' | 'ALL_ROUNDER';

export type Difficulty = 'BEGINNER' | 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';

export type BudgetTier =
  | 'STARTER'      // 0-5 Divine
  | 'BUDGET'       // 5-20 Divine
  | 'MEDIUM'       // 20-50 Divine
  | 'EXPENSIVE'    // 50-150 Divine
  | 'MIRROR_TIER'; // 150+ Divine

export type ContentType =
  | 'mapping'
  | 'bossing'
  | 'delving'
  | 'heist'
  | 'expedition'
  | 'breach'
  | 'delirium'
  | 'sanctum'
  | 'pinnacle';

export interface BuildRatings {
  clearSpeed: number;     // 1-10
  bossKilling: number;    // 1-10
  survivability: number;  // 1-10
  budget: number;         // 1-10 (10 = very cheap)
  difficulty: number;     // 1-10 (10 = very hard)
}

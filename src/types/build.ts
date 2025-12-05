import {
  GameClass,
  Ascendancy,
  SkillGem,
  Item,
  CharacterStats,
  DPSResult,
  Playstyle,
  Difficulty,
  BudgetTier,
  BuildRatings,
  GemSetup,
  ContentType,
} from './game';

// ==================== Build Configuration ====================

export interface Build {
  id: string;
  name: string;
  description?: string;

  // Author info
  authorId?: string;
  authorName?: string;
  sourceUrl?: string;

  // Class & Ascendancy
  gameClass: GameClass;
  ascendancy?: Ascendancy;

  // Build meta
  playstyles: Playstyle[];
  difficulty: Difficulty;
  budgetTier: BudgetTier;
  ratings: BuildRatings;

  // Cost estimation
  minBudget?: number; // Divine Orbs
  maxBudget?: number;

  // Performance
  estimatedDps?: number;
  estimatedLife?: number;
  estimatedEs?: number;

  // Content suitability
  suitableContent: ContentType[];

  // Configuration
  passiveTree: PassiveTreeConfig;
  gems: GemConfiguration;
  equipment: EquipmentConfig;

  // Guides
  levelingGuide?: LevelingGuide;
  gearProgression?: GearProgression;

  // Metadata
  gameVersion: string;
  lastTestedPatch?: string;
  tags: string[];

  // Stats
  views: number;
  likes: number;
  isPublished: boolean;
  isFeatured: boolean;

  createdAt: Date;
  updatedAt: Date;
}

// ==================== Passive Tree ====================

export interface PassiveTreeConfig {
  allocatedNodes: string[]; // Node IDs
  ascendancyNodes: string[];
  keystones: string[];
  jewels: JewelSocket[];
  totalPoints: number;
  url?: string; // Link to external planner
}

export interface JewelSocket {
  nodeId: string;
  jewel?: JewelConfig;
}

export interface JewelConfig {
  id: string;
  name: string;
  type: 'normal' | 'abyss' | 'cluster' | 'timeless' | 'unique';
  stats: string[];
}

// ==================== Gem Configuration ====================

export interface GemConfiguration {
  mainSkills: SkillGemSetup[];
  auras: SkillGemSetup[];
  utility: SkillGemSetup[];
  movement: SkillGemSetup[];
  guard: SkillGemSetup[];
}

export interface SkillGemSetup {
  id: string;
  name: string;
  mainGem: GemEntry;
  supports: GemEntry[];
  slot: GemSlotType;
  priority: number;
  notes?: string;
}

export interface GemEntry {
  gemId: string;
  gemName: string;
  level: number;
  quality: number;
  isAwakened?: boolean;
  isVaal?: boolean;
  alternateQuality?: 'anomalous' | 'divergent' | 'phantasmal';
}

export type GemSlotType =
  | 'weapon_main'
  | 'weapon_off'
  | 'helmet'
  | 'body'
  | 'gloves'
  | 'boots';

// ==================== Equipment ====================

export interface EquipmentConfig {
  weapon: ItemSlotConfig;
  offhand?: ItemSlotConfig;
  helmet: ItemSlotConfig;
  bodyArmour: ItemSlotConfig;
  gloves: ItemSlotConfig;
  boots: ItemSlotConfig;
  amulet: ItemSlotConfig;
  ringLeft: ItemSlotConfig;
  ringRight: ItemSlotConfig;
  belt: ItemSlotConfig;
  charms: ItemSlotConfig[];
  flasks: FlaskConfig[];
}

export interface ItemSlotConfig {
  slot: string;
  recommendedUnique?: UniqueRecommendation;
  rareRequirements?: RareItemRequirements;
  budgetOptions?: ItemOption[];
  priority: 'core' | 'important' | 'optional' | 'luxury';
  notes?: string;
}

export interface UniqueRecommendation {
  itemId: string;
  itemName: string;
  reason: string;
  estimatedPrice?: number;
}

export interface RareItemRequirements {
  requiredMods: ModRequirement[];
  preferredMods: ModRequirement[];
  minItemLevel?: number;
  baseTypes?: string[];
}

export interface ModRequirement {
  modType: string;
  minValue?: number;
  maxValue?: number;
  tier?: number;
  weight: number; // Priority 1-10
}

export interface ItemOption {
  name: string;
  type: 'unique' | 'rare';
  estimatedPrice: number;
  description: string;
}

export interface FlaskConfig {
  slot: number;
  flaskType: string;
  prefix?: string;
  suffix?: string;
  unique?: string;
  notes?: string;
}

// ==================== Leveling Guide ====================

export interface LevelingGuide {
  acts: ActGuide[];
  skillProgression: SkillProgressionStep[];
  passiveProgression: PassiveProgressionStep[];
  gearCheckpoints: GearCheckpoint[];
}

export interface ActGuide {
  act: number;
  title: string;
  tips: string[];
  importantQuests: string[];
  labyrinth?: LabyrinthInfo;
}

export interface SkillProgressionStep {
  level: number;
  mainSkill: string;
  supports: string[];
  notes?: string;
}

export interface PassiveProgressionStep {
  level: number;
  pointsSpent: number;
  priority: string[];
  notes?: string;
}

export interface GearCheckpoint {
  level: number;
  act: number;
  recommendations: {
    slot: string;
    options: string[];
  }[];
}

export interface LabyrinthInfo {
  difficulty: 'normal' | 'cruel' | 'merciless' | 'eternal';
  whenToRun: string;
  ascendancyPoints: string[];
}

// ==================== Gear Progression ====================

export interface GearProgression {
  phases: GearPhase[];
}

export interface GearPhase {
  name: string;
  budget: string;
  requirements: string;
  items: {
    slot: string;
    item: string;
    estimatedPrice?: number;
    notes?: string;
  }[];
  expectedStats: {
    life?: number;
    es?: number;
    dps?: number;
    resistances?: string;
  };
}

// ==================== Build Filters ====================

export interface BuildFilters {
  classes?: string[];
  ascendancies?: string[];
  playstyles?: Playstyle[];
  budgetTiers?: BudgetTier[];
  difficulties?: Difficulty[];
  contentTypes?: ContentType[];
  minRating?: number;
  searchQuery?: string;
  sortBy?: BuildSortOption;
  sortOrder?: 'asc' | 'desc';
}

export type BuildSortOption =
  | 'popularity'
  | 'rating'
  | 'budget'
  | 'clearSpeed'
  | 'bossing'
  | 'survivability'
  | 'newest'
  | 'updated';

// ==================== Build Comparison ====================

export interface BuildComparison {
  builds: Build[];
  metrics: ComparisonMetric[];
}

export interface ComparisonMetric {
  name: string;
  values: {
    buildId: string;
    value: number | string;
  }[];
}

// ==================== Build Import/Export ====================

export interface BuildExport {
  version: string;
  build: Build;
  passiveTreeUrl: string;
  pobCode?: string; // Path of Building code if available
}

export interface BuildImportResult {
  success: boolean;
  build?: Build;
  errors?: string[];
  warnings?: string[];
}

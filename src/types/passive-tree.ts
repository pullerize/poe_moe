// Types for Path of Exile 2 Passive Tree Data

export interface PassiveTreeConnection {
  orbit: number;
  id: number;
}

export interface PassiveTreeNode {
  skill: number;
  name?: string;
  icon?: string;
  stats?: string[];
  group?: number;
  orbit?: number;
  orbitIndex?: number;
  connections?: PassiveTreeConnection[];
  isNotable?: boolean;
  isKeystone?: boolean;
  isMastery?: boolean;
  isJewelSocket?: boolean;
  isAscendancyStart?: boolean;
  ascendancyName?: string;
  classStartIndex?: number;
  grantedStrength?: number;
  grantedDexterity?: number;
  grantedIntelligence?: number;
  grantedPassivePoints?: number;
  flavourText?: string[];
  reminderText?: string[];
}

export interface PassiveTreeGroup {
  x: number;
  y: number;
  orbits?: number[];
  nodes?: number[];
  background?: {
    image: string;
    isHalfImage?: boolean;
  };
}

export interface AscendancyBackground {
  x: number;
  y: number;
  image: string;
  width: number;
  height: number;
  section: string;
}

export interface Ascendancy {
  id: string;
  name: string;
  internalId: string;
  background?: AscendancyBackground;
}

export interface PassiveTreeClass {
  name?: string;
  base_str?: number;
  base_dex?: number;
  base_int?: number;
  ascendancies: Ascendancy[];
}

export interface PassiveTreeConstants {
  classes: Record<string, number>;
  orbitRadii: number[];
  skillsPerOrbit: number[];
  orbitAnglesByOrbit: number[][];
  characterAttributes: {
    Strength: number;
    Dexterity: number;
    Intelligence: number;
  };
  PSSCentreInnerRadius: number;
}

export interface PassiveTreeData {
  tree: string;
  nodes: Record<string, PassiveTreeNode>;
  groups: (PassiveTreeGroup | null)[];
  classes: PassiveTreeClass[];
  constants: PassiveTreeConstants;
  min_x: number;
  max_x: number;
  min_y: number;
  max_y: number;
  jewelSlots?: number[];
  assets?: Record<string, Record<string, string>>;
  ddsCoords?: Record<string, Record<string, number>>;
}

// Computed node with position
export interface ComputedPassiveNode {
  id: string;
  skill: number;
  name: string;
  x: number;
  y: number;
  type: 'start' | 'small' | 'notable' | 'keystone' | 'mastery' | 'jewel' | 'ascendancy';
  stats: string[];
  connections: string[];
  allocated: boolean;
  icon?: string;
  ascendancyName?: string;
  classStartIndex?: number;
}

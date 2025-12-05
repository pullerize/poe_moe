import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import {
  Build,
  BuildFilters,
  PassiveTreeConfig,
  GemConfiguration,
  EquipmentConfig,
  SkillGemSetup,
  ItemSlotConfig,
  GemEntry,
} from '@/types/build';
import {
  GameClass,
  Ascendancy,
  CharacterStats,
  DPSResult,
  Playstyle,
  Difficulty,
  BudgetTier,
} from '@/types/game';
import { POE2_CLASSES, getClassById, getAscendancyById } from '@/lib/data/classes';

// ==================== Build Editor State ====================

interface BuildEditorState {
  // Current build being edited
  currentBuild: Partial<Build> | null;
  isDirty: boolean;
  lastSaved: Date | null;

  // Selected class/ascendancy
  selectedClass: GameClass | null;
  selectedAscendancy: Ascendancy | null;

  // Passive tree state
  allocatedNodes: Set<string>;
  hoveredNode: string | null;

  // Gem configuration
  gemSetups: SkillGemSetup[];
  activeGemSetup: string | null;

  // Equipment
  equipment: Partial<EquipmentConfig>;

  // Calculated stats
  calculatedStats: CharacterStats | null;
  dpsResult: DPSResult | null;

  // UI state
  activeTab: 'overview' | 'passives' | 'gems' | 'items' | 'stats';
  showImportModal: boolean;
  showExportModal: boolean;
}

interface BuildEditorActions {
  // Build management
  newBuild: () => void;
  loadBuild: (build: Build) => void;
  saveBuild: () => Promise<void>;
  updateBuildField: <K extends keyof Build>(field: K, value: Build[K]) => void;

  // Class selection
  selectClass: (classId: string) => void;
  selectAscendancy: (ascendancyId: string) => void;

  // Passive tree
  allocateNode: (nodeId: string) => void;
  deallocateNode: (nodeId: string) => void;
  resetPassives: () => void;
  setHoveredNode: (nodeId: string | null) => void;
  importPassiveTree: (nodes: string[]) => void;

  // Gems
  addGemSetup: (setup: SkillGemSetup) => void;
  updateGemSetup: (setupId: string, updates: Partial<SkillGemSetup>) => void;
  removeGemSetup: (setupId: string) => void;
  setActiveGemSetup: (setupId: string | null) => void;
  addSupportGem: (setupId: string, gem: GemEntry) => void;
  removeSupportGem: (setupId: string, gemIndex: number) => void;

  // Equipment
  updateEquipmentSlot: (slot: keyof EquipmentConfig, config: ItemSlotConfig) => void;
  clearEquipmentSlot: (slot: keyof EquipmentConfig) => void;

  // Stats calculation
  recalculateStats: () => void;

  // UI
  setActiveTab: (tab: BuildEditorState['activeTab']) => void;
  toggleImportModal: () => void;
  toggleExportModal: () => void;
}

// ==================== Build Browser State ====================

interface BuildBrowserState {
  builds: Build[];
  filteredBuilds: Build[];
  isLoading: boolean;
  error: string | null;

  // Filters
  filters: BuildFilters;

  // Pagination
  page: number;
  pageSize: number;
  totalBuilds: number;

  // Selected build for preview
  previewBuild: Build | null;
}

interface BuildBrowserActions {
  fetchBuilds: (filters?: BuildFilters) => Promise<void>;
  setFilter: <K extends keyof BuildFilters>(filter: K, value: BuildFilters[K]) => void;
  clearFilters: () => void;
  setPage: (page: number) => void;
  setPreviewBuild: (build: Build | null) => void;
}

// ==================== Combined Store ====================

type BuildStore = BuildEditorState & BuildEditorActions & BuildBrowserState & BuildBrowserActions;

const initialEditorState: BuildEditorState = {
  currentBuild: null,
  isDirty: false,
  lastSaved: null,
  selectedClass: null,
  selectedAscendancy: null,
  allocatedNodes: new Set(),
  hoveredNode: null,
  gemSetups: [],
  activeGemSetup: null,
  equipment: {},
  calculatedStats: null,
  dpsResult: null,
  activeTab: 'overview',
  showImportModal: false,
  showExportModal: false,
};

const initialBrowserState: BuildBrowserState = {
  builds: [],
  filteredBuilds: [],
  isLoading: false,
  error: null,
  filters: {},
  page: 1,
  pageSize: 20,
  totalBuilds: 0,
  previewBuild: null,
};

const defaultCharacterStats: CharacterStats = {
  strength: 10,
  dexterity: 10,
  intelligence: 10,
  life: 50,
  mana: 40,
  energyShield: 0,
  spirit: 0,
  armour: 0,
  evasion: 0,
  blockChance: 0,
  spellBlockChance: 0,
  dodgeChance: 0,
  fireRes: 0,
  coldRes: 0,
  lightningRes: 0,
  chaosRes: 0,
  attackSpeed: 1,
  castSpeed: 1,
  critChance: 5,
  critMulti: 150,
  accuracy: 100,
  movementSpeed: 100,
};

export const useBuildStore = create<BuildStore>()(
  devtools(
    persist(
      immer((set, get) => ({
        // Initial state
        ...initialEditorState,
        ...initialBrowserState,

        // ==================== Build Management ====================

        newBuild: () => {
          set((state) => {
            state.currentBuild = {
              name: 'New Build',
              playstyles: [],
              difficulty: 'MEDIUM',
              budgetTier: 'BUDGET',
              suitableContent: [],
              tags: [],
              views: 0,
              likes: 0,
              isPublished: false,
              isFeatured: false,
              gameVersion: '0.3.0',
            };
            state.isDirty = true;
            state.selectedClass = null;
            state.selectedAscendancy = null;
            state.allocatedNodes = new Set();
            state.gemSetups = [];
            state.equipment = {};
            state.calculatedStats = { ...defaultCharacterStats };
          });
        },

        loadBuild: (build) => {
          set((state) => {
            state.currentBuild = build;
            state.isDirty = false;
            state.selectedClass = build.gameClass;
            state.selectedAscendancy = build.ascendancy || null;
            state.allocatedNodes = new Set(build.passiveTree?.allocatedNodes || []);
            state.gemSetups = [
              ...build.gems.mainSkills,
              ...build.gems.auras,
              ...build.gems.utility,
              ...build.gems.movement,
              ...build.gems.guard,
            ];
            state.equipment = build.equipment;
          });
          get().recalculateStats();
        },

        saveBuild: async () => {
          const { currentBuild } = get();
          if (!currentBuild) return;

          // TODO: Implement API call
          set((state) => {
            state.isDirty = false;
            state.lastSaved = new Date();
          });
        },

        updateBuildField: (field, value) => {
          set((state) => {
            if (state.currentBuild) {
              (state.currentBuild as any)[field] = value;
              state.isDirty = true;
            }
          });
        },

        // ==================== Class Selection ====================

        selectClass: (classId) => {
          const gameClass = getClassById(classId);
          if (!gameClass) return;

          set((state) => {
            state.selectedClass = gameClass;
            state.selectedAscendancy = null;
            state.isDirty = true;
            if (state.currentBuild) {
              state.currentBuild.gameClass = gameClass;
              state.currentBuild.ascendancy = undefined;
            }
          });
          get().recalculateStats();
        },

        selectAscendancy: (ascendancyId) => {
          const ascendancy = getAscendancyById(ascendancyId);
          if (!ascendancy) return;

          set((state) => {
            state.selectedAscendancy = ascendancy;
            state.isDirty = true;
            if (state.currentBuild) {
              state.currentBuild.ascendancy = ascendancy;
            }
          });
          get().recalculateStats();
        },

        // ==================== Passive Tree ====================

        allocateNode: (nodeId) => {
          set((state) => {
            state.allocatedNodes.add(nodeId);
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        deallocateNode: (nodeId) => {
          set((state) => {
            state.allocatedNodes.delete(nodeId);
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        resetPassives: () => {
          set((state) => {
            state.allocatedNodes = new Set();
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        setHoveredNode: (nodeId) => {
          set((state) => {
            state.hoveredNode = nodeId;
          });
        },

        importPassiveTree: (nodes) => {
          set((state) => {
            state.allocatedNodes = new Set(nodes);
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        // ==================== Gems ====================

        addGemSetup: (setup) => {
          set((state) => {
            state.gemSetups.push(setup);
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        updateGemSetup: (setupId, updates) => {
          set((state) => {
            const index = state.gemSetups.findIndex((s) => s.id === setupId);
            if (index !== -1) {
              state.gemSetups[index] = { ...state.gemSetups[index], ...updates };
              state.isDirty = true;
            }
          });
          get().recalculateStats();
        },

        removeGemSetup: (setupId) => {
          set((state) => {
            state.gemSetups = state.gemSetups.filter((s) => s.id !== setupId);
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        setActiveGemSetup: (setupId) => {
          set((state) => {
            state.activeGemSetup = setupId;
          });
        },

        addSupportGem: (setupId, gem) => {
          set((state) => {
            const setup = state.gemSetups.find((s) => s.id === setupId);
            if (setup && setup.supports.length < 5) {
              setup.supports.push(gem);
              state.isDirty = true;
            }
          });
          get().recalculateStats();
        },

        removeSupportGem: (setupId, gemIndex) => {
          set((state) => {
            const setup = state.gemSetups.find((s) => s.id === setupId);
            if (setup) {
              setup.supports.splice(gemIndex, 1);
              state.isDirty = true;
            }
          });
          get().recalculateStats();
        },

        // ==================== Equipment ====================

        updateEquipmentSlot: (slot, config) => {
          set((state) => {
            (state.equipment as any)[slot] = config;
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        clearEquipmentSlot: (slot) => {
          set((state) => {
            delete (state.equipment as any)[slot];
            state.isDirty = true;
          });
          get().recalculateStats();
        },

        // ==================== Stats Calculation ====================

        recalculateStats: () => {
          const { selectedClass, allocatedNodes, gemSetups, equipment } = get();

          // Start with base stats from class
          let stats = { ...defaultCharacterStats };

          if (selectedClass) {
            // Add class base stats
            switch (selectedClass.primaryAttr) {
              case 'STRENGTH':
                stats.strength += 20;
                stats.life += 12;
                break;
              case 'DEXTERITY':
                stats.dexterity += 20;
                stats.evasion += 50;
                break;
              case 'INTELLIGENCE':
                stats.intelligence += 20;
                stats.mana += 20;
                break;
            }
          }

          // TODO: Add passive node stats
          // TODO: Add gem stats
          // TODO: Add equipment stats
          // TODO: Calculate DPS

          set((state) => {
            state.calculatedStats = stats;
          });
        },

        // ==================== UI ====================

        setActiveTab: (tab) => {
          set((state) => {
            state.activeTab = tab;
          });
        },

        toggleImportModal: () => {
          set((state) => {
            state.showImportModal = !state.showImportModal;
          });
        },

        toggleExportModal: () => {
          set((state) => {
            state.showExportModal = !state.showExportModal;
          });
        },

        // ==================== Build Browser ====================

        fetchBuilds: async (filters) => {
          set((state) => {
            state.isLoading = true;
            state.error = null;
            if (filters) {
              state.filters = filters;
            }
          });

          try {
            // TODO: Implement API call
            const response = await fetch('/api/builds?' + new URLSearchParams({
              ...get().filters as any,
              page: String(get().page),
              pageSize: String(get().pageSize),
            }));

            if (!response.ok) throw new Error('Failed to fetch builds');

            const data = await response.json();

            set((state) => {
              state.builds = data.builds;
              state.filteredBuilds = data.builds;
              state.totalBuilds = data.total;
              state.isLoading = false;
            });
          } catch (error) {
            set((state) => {
              state.error = (error as Error).message;
              state.isLoading = false;
            });
          }
        },

        setFilter: (filter, value) => {
          set((state) => {
            state.filters[filter] = value;
            state.page = 1;
          });
          get().fetchBuilds();
        },

        clearFilters: () => {
          set((state) => {
            state.filters = {};
            state.page = 1;
          });
          get().fetchBuilds();
        },

        setPage: (page) => {
          set((state) => {
            state.page = page;
          });
          get().fetchBuilds();
        },

        setPreviewBuild: (build) => {
          set((state) => {
            state.previewBuild = build;
          });
        },
      })),
      {
        name: 'poe2-build-store',
        partialize: (state) => ({
          // Only persist these fields
          currentBuild: state.currentBuild,
          allocatedNodes: Array.from(state.allocatedNodes),
          gemSetups: state.gemSetups,
          equipment: state.equipment,
        }),
      }
    ),
    { name: 'BuildStore' }
  )
);

// Selector hooks for better performance
export const useCurrentBuild = () => useBuildStore((state) => state.currentBuild);
export const useSelectedClass = () => useBuildStore((state) => state.selectedClass);
export const useSelectedAscendancy = () => useBuildStore((state) => state.selectedAscendancy);
export const useCalculatedStats = () => useBuildStore((state) => state.calculatedStats);
export const useAllocatedNodes = () => useBuildStore((state) => state.allocatedNodes);
export const useGemSetups = () => useBuildStore((state) => state.gemSetups);

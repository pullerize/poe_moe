import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  parseAiBuildResponse,
  convertParsedDataToGemLinks,
  convertParsedDataToEquipment,
  containsBuildData,
  ParsedBuildData,
} from '@/lib/utils/build-parser';

// Types for the build planner
export interface GemSocket {
  gemId: string | null;
  level: number;
  quality: number;
}

export interface GemLink {
  id: string;
  slot: 'weapon1' | 'weapon2' | 'helmet' | 'body' | 'gloves' | 'boots';
  mainGem: GemSocket;
  supportGems: GemSocket[];
  isEnabled: boolean;
}

export interface EquipmentMod {
  id: string;
  text: string;
  value?: number;
  tier?: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  baseType: string;
  rarity: 'normal' | 'magic' | 'rare' | 'unique';
  uniqueId?: string;
  itemLevel: number;
  requirements: {
    level?: number;
    strength?: number;
    dexterity?: number;
    intelligence?: number;
  };
  implicits: EquipmentMod[];
  explicits: EquipmentMod[];
  sockets: number;
  imageUrl?: string;
}

export interface EquipmentSlots {
  weapon1: EquipmentItem | null;
  weapon2: EquipmentItem | null;
  helmet: EquipmentItem | null;
  body: EquipmentItem | null;
  gloves: EquipmentItem | null;
  boots: EquipmentItem | null;
  belt: EquipmentItem | null;
  amulet: EquipmentItem | null;
  ring1: EquipmentItem | null;
  ring2: EquipmentItem | null;
  flask1: EquipmentItem | null;
  flask2: EquipmentItem | null;
  flask3: EquipmentItem | null;
  flask4: EquipmentItem | null;
  flask5: EquipmentItem | null;
}

export interface PassiveNode {
  id: string;
  name: string;
  allocated: boolean;
  x: number;
  y: number;
  type: 'normal' | 'notable' | 'keystone' | 'mastery';
  stats: string[];
  connections: string[];
}

export interface CharacterStats {
  // Offensive
  dps: number;
  totalDamage: number;
  attackSpeed: number;
  castSpeed: number;
  critChance: number;
  critMultiplier: number;
  accuracy: number;
  hitChance: number;

  // Defensive
  life: number;
  energyShield: number;
  armour: number;
  evasion: number;
  blockChance: number;
  spellBlockChance: number;
  dodge: number;

  // Resistances
  fireRes: number;
  coldRes: number;
  lightningRes: number;
  chaosRes: number;

  // Attributes
  strength: number;
  dexterity: number;
  intelligence: number;

  // Resources
  mana: number;
  manaRegen: number;
  spirit: number;
  lifeRegen: number;

  // Movement
  movementSpeed: number;
}

export interface BuildConfig {
  // Character
  level: number;
  class: string;
  ascendancy: string;
  bandit: 'none' | 'oak' | 'kraityn' | 'alira';

  // Combat settings
  isBoss: boolean;
  enemyLevel: number;
  shockEffect: number;
  frenzyCharges: number;
  powerCharges: number;
  enduranceCharges: number;

  // Toggles
  isLowLife: boolean;
  isFullLife: boolean;
  isLowMana: boolean;
  onConsecratedGround: boolean;
  isPoisoned: boolean;
  isBleeding: boolean;
}

export interface BuildNote {
  id: string;
  content: string;
  timestamp: Date;
  isAiGenerated: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Build {
  id: string;
  name: string;
  description: string;
  version: string;
  createdAt: Date;
  updatedAt: Date;

  config: BuildConfig;
  equipment: EquipmentSlots;
  gemLinks: GemLink[];
  passiveTree: {
    allocatedNodes: string[];
    masteryChoices: Record<string, string>;
    maxrollUrl?: string;
  };

  calculatedStats: CharacterStats;
  notes: BuildNote[];

  // AI Integration
  lastAiUpdate: Date | null;
  aiSuggestions: string[];
  trendScore: number;

  // Chat history for this build
  chatHistory: ChatMessage[];
}

interface BuildPlannerState {
  // Current build
  currentBuild: Build | null;
  savedBuilds: Build[];

  // UI State
  selectedTab: 'tree' | 'skills' | 'items' | 'stats' | 'notes';
  selectedSlot: keyof EquipmentSlots | null;
  selectedGemLink: string | null;
  isChatOpen: boolean;
  isCalculating: boolean;

  // Chat history
  chatMessages: Array<{
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;

  // Actions
  createNewBuild: (classId: string, name: string) => void;
  loadBuild: (buildId: string) => void;
  saveBuild: () => void;
  deleteBuild: (buildId: string) => void;

  // Config
  updateConfig: (config: Partial<BuildConfig>) => void;

  // Equipment
  equipItem: (slot: keyof EquipmentSlots, item: EquipmentItem | null) => void;
  updateItemMod: (slot: keyof EquipmentSlots, modIndex: number, mod: EquipmentMod) => void;

  // Gems
  addGemLink: (slot: GemLink['slot']) => void;
  removeGemLink: (linkId: string) => void;
  updateGemLink: (linkId: string, updates: Partial<GemLink>) => void;
  setMainGem: (linkId: string, gemId: string) => void;
  addSupportGem: (linkId: string, gemId: string) => void;
  removeSupportGem: (linkId: string, index: number) => void;

  // Passive Tree
  allocateNode: (nodeId: string) => void;
  deallocateNode: (nodeId: string) => void;
  setMasteryChoice: (masteryId: string, choiceId: string) => void;

  // Stats
  recalculateStats: () => void;

  // Notes
  addNote: (content: string, isAi?: boolean) => void;
  removeNote: (noteId: string) => void;

  // Chat
  addChatMessage: (role: 'user' | 'assistant', content: string) => void;
  clearChat: () => void;
  toggleChat: () => void;

  // UI
  setSelectedTab: (tab: BuildPlannerState['selectedTab']) => void;
  setSelectedSlot: (slot: keyof EquipmentSlots | null) => void;
  setSelectedGemLink: (linkId: string | null) => void;

  // AI Integration
  applyAiSuggestion: (suggestion: string) => void;
  updateFromTrends: () => Promise<void>;
  applyAiBuild: (aiResponse: string) => ParsedBuildData | null;
}

const defaultStats: CharacterStats = {
  dps: 0,
  totalDamage: 0,
  attackSpeed: 1,
  castSpeed: 1,
  critChance: 5,
  critMultiplier: 150,
  accuracy: 100,
  hitChance: 100,
  life: 50,
  energyShield: 0,
  armour: 0,
  evasion: 0,
  blockChance: 0,
  spellBlockChance: 0,
  dodge: 0,
  fireRes: 0,
  coldRes: 0,
  lightningRes: 0,
  chaosRes: 0,
  strength: 14,
  dexterity: 14,
  intelligence: 14,
  mana: 40,
  manaRegen: 1,
  spirit: 0,
  lifeRegen: 0,
  movementSpeed: 100,
};

const defaultConfig: BuildConfig = {
  level: 1,
  class: 'Warrior',
  ascendancy: '',
  bandit: 'none',
  isBoss: false,
  enemyLevel: 1,
  shockEffect: 0,
  frenzyCharges: 0,
  powerCharges: 0,
  enduranceCharges: 0,
  isLowLife: false,
  isFullLife: true,
  isLowMana: false,
  onConsecratedGround: false,
  isPoisoned: false,
  isBleeding: false,
};

const defaultEquipment: EquipmentSlots = {
  weapon1: null,
  weapon2: null,
  helmet: null,
  body: null,
  gloves: null,
  boots: null,
  belt: null,
  amulet: null,
  ring1: null,
  ring2: null,
  flask1: null,
  flask2: null,
  flask3: null,
  flask4: null,
  flask5: null,
};

function createNewBuildObject(classId: string, name: string): Build {
  return {
    id: `build_${Date.now()}`,
    name,
    description: '',
    version: '0.3.0',
    createdAt: new Date(),
    updatedAt: new Date(),
    config: { ...defaultConfig, class: classId },
    equipment: { ...defaultEquipment },
    gemLinks: [],
    passiveTree: {
      allocatedNodes: [],
      masteryChoices: {},
    },
    calculatedStats: { ...defaultStats },
    notes: [],
    lastAiUpdate: null,
    aiSuggestions: [],
    trendScore: 0,
    chatHistory: [],
  };
}

export const useBuildPlannerStore = create<BuildPlannerState>()(
  persist(
    (set, get) => ({
      currentBuild: null,
      savedBuilds: [],
      selectedTab: 'tree',
      selectedSlot: null,
      selectedGemLink: null,
      isChatOpen: true,
      isCalculating: false,
      chatMessages: [],

      createNewBuild: (classId, name) => {
        const newBuild = createNewBuildObject(classId, name);
        set({
          currentBuild: newBuild,
          savedBuilds: [...get().savedBuilds, newBuild],
        });
      },

      loadBuild: (buildId) => {
        const build = get().savedBuilds.find((b) => b.id === buildId);
        if (build) {
          set({
            currentBuild: { ...build },
            chatMessages: build.chatHistory || [],
          });
        }
      },

      saveBuild: () => {
        const { currentBuild, savedBuilds } = get();
        if (currentBuild) {
          const updatedBuild = { ...currentBuild, updatedAt: new Date() };
          const index = savedBuilds.findIndex((b) => b.id === currentBuild.id);
          if (index >= 0) {
            const newSavedBuilds = [...savedBuilds];
            newSavedBuilds[index] = updatedBuild;
            set({ currentBuild: updatedBuild, savedBuilds: newSavedBuilds });
          }
        }
      },

      deleteBuild: (buildId) => {
        const { currentBuild, savedBuilds } = get();
        set({
          savedBuilds: savedBuilds.filter((b) => b.id !== buildId),
          currentBuild: currentBuild?.id === buildId ? null : currentBuild,
        });
      },

      updateConfig: (config) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              config: { ...currentBuild.config, ...config },
            },
          });
          get().recalculateStats();
        }
      },

      equipItem: (slot, item) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              equipment: { ...currentBuild.equipment, [slot]: item },
            },
          });
          get().recalculateStats();
        }
      },

      updateItemMod: (slot, modIndex, mod) => {
        const { currentBuild } = get();
        if (currentBuild && currentBuild.equipment[slot]) {
          const item = { ...currentBuild.equipment[slot]! };
          item.explicits[modIndex] = mod;
          set({
            currentBuild: {
              ...currentBuild,
              equipment: { ...currentBuild.equipment, [slot]: item },
            },
          });
          get().recalculateStats();
        }
      },

      addGemLink: (slot) => {
        const { currentBuild } = get();
        if (currentBuild) {
          const newLink: GemLink = {
            id: `link_${Date.now()}`,
            slot,
            mainGem: { gemId: null, level: 1, quality: 0 },
            supportGems: [],
            isEnabled: true,
          };
          set({
            currentBuild: {
              ...currentBuild,
              gemLinks: [...currentBuild.gemLinks, newLink],
            },
          });
        }
      },

      removeGemLink: (linkId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              gemLinks: currentBuild.gemLinks.filter((l) => l.id !== linkId),
            },
          });
          get().recalculateStats();
        }
      },

      updateGemLink: (linkId, updates) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              gemLinks: currentBuild.gemLinks.map((l) =>
                l.id === linkId ? { ...l, ...updates } : l
              ),
            },
          });
          get().recalculateStats();
        }
      },

      setMainGem: (linkId, gemId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              gemLinks: currentBuild.gemLinks.map((l) =>
                l.id === linkId
                  ? { ...l, mainGem: { ...l.mainGem, gemId } }
                  : l
              ),
            },
          });
          get().recalculateStats();
        }
      },

      addSupportGem: (linkId, gemId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          const link = currentBuild.gemLinks.find((l) => l.id === linkId);
          if (link && link.supportGems.length < 5) {
            set({
              currentBuild: {
                ...currentBuild,
                gemLinks: currentBuild.gemLinks.map((l) =>
                  l.id === linkId
                    ? {
                        ...l,
                        supportGems: [
                          ...l.supportGems,
                          { gemId, level: 1, quality: 0 },
                        ],
                      }
                    : l
                ),
              },
            });
            get().recalculateStats();
          }
        }
      },

      removeSupportGem: (linkId, index) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              gemLinks: currentBuild.gemLinks.map((l) =>
                l.id === linkId
                  ? {
                      ...l,
                      supportGems: l.supportGems.filter((_, i) => i !== index),
                    }
                  : l
              ),
            },
          });
          get().recalculateStats();
        }
      },

      allocateNode: (nodeId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          if (!currentBuild.passiveTree.allocatedNodes.includes(nodeId)) {
            set({
              currentBuild: {
                ...currentBuild,
                passiveTree: {
                  ...currentBuild.passiveTree,
                  allocatedNodes: [
                    ...currentBuild.passiveTree.allocatedNodes,
                    nodeId,
                  ],
                },
              },
            });
            get().recalculateStats();
          }
        }
      },

      deallocateNode: (nodeId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              passiveTree: {
                ...currentBuild.passiveTree,
                allocatedNodes: currentBuild.passiveTree.allocatedNodes.filter(
                  (id) => id !== nodeId
                ),
              },
            },
          });
          get().recalculateStats();
        }
      },

      setMasteryChoice: (masteryId, choiceId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              passiveTree: {
                ...currentBuild.passiveTree,
                masteryChoices: {
                  ...currentBuild.passiveTree.masteryChoices,
                  [masteryId]: choiceId,
                },
              },
            },
          });
          get().recalculateStats();
        }
      },

      recalculateStats: () => {
        const { currentBuild } = get();
        if (!currentBuild) return;

        set({ isCalculating: true });

        // Base stats from class and level
        const level = currentBuild.config.level;
        const classId = currentBuild.config.class;

        // Class base stats
        const classStats: Record<string, { str: number; dex: number; int: number }> = {
          Warrior: { str: 32, dex: 14, int: 14 },
          Ranger: { str: 14, dex: 32, int: 14 },
          Witch: { str: 14, dex: 14, int: 32 },
          Sorceress: { str: 14, dex: 14, int: 32 },
          Mercenary: { str: 14, dex: 32, int: 14 },
          Monk: { str: 14, dex: 32, int: 14 },
          Huntress: { str: 14, dex: 32, int: 14 },
        };

        const baseClass = classStats[classId] || { str: 20, dex: 20, int: 20 };

        let stats: CharacterStats = {
          ...defaultStats,
          strength: baseClass.str + Math.floor(level * 0.5),
          dexterity: baseClass.dex + Math.floor(level * 0.5),
          intelligence: baseClass.int + Math.floor(level * 0.5),
          life: 50 + level * 12 + baseClass.str * 0.5,
          mana: 40 + level * 6 + baseClass.int * 0.5,
        };

        // Add equipment stats
        Object.values(currentBuild.equipment).forEach((item) => {
          if (item) {
            item.explicits.forEach((mod) => {
              // Parse mod text and add to stats
              if (mod.text.includes('maximum Life') && mod.value) {
                stats.life += mod.value;
              }
              if (mod.text.includes('Armour') && mod.value) {
                stats.armour += mod.value;
              }
              if (mod.text.includes('Evasion') && mod.value) {
                stats.evasion += mod.value;
              }
              if (mod.text.includes('Energy Shield') && mod.value) {
                stats.energyShield += mod.value;
              }
              if (mod.text.includes('Fire Resistance') && mod.value) {
                stats.fireRes += mod.value;
              }
              if (mod.text.includes('Cold Resistance') && mod.value) {
                stats.coldRes += mod.value;
              }
              if (mod.text.includes('Lightning Resistance') && mod.value) {
                stats.lightningRes += mod.value;
              }
              if (mod.text.includes('Chaos Resistance') && mod.value) {
                stats.chaosRes += mod.value;
              }
              if (mod.text.includes('Movement Speed') && mod.value) {
                stats.movementSpeed += mod.value;
              }
            });
          }
        });

        // Calculate DPS from gem links
        let totalDps = 0;
        currentBuild.gemLinks.forEach((link) => {
          if (link.isEnabled && link.mainGem.gemId) {
            // Base damage calculation (simplified)
            let baseDamage = 100 * link.mainGem.level;
            let damageMultiplier = 1;

            // Add support gem multipliers
            link.supportGems.forEach((support) => {
              if (support.gemId) {
                damageMultiplier *= 1.3; // Each support adds ~30% more damage
              }
            });

            totalDps += baseDamage * damageMultiplier * stats.attackSpeed;
          }
        });

        stats.dps = Math.round(totalDps);
        stats.totalDamage = Math.round(totalDps / stats.attackSpeed);

        // Apply crit
        if (stats.critChance > 0) {
          stats.dps *= 1 + (stats.critChance / 100) * (stats.critMultiplier / 100 - 1);
          stats.dps = Math.round(stats.dps);
        }

        set({
          currentBuild: {
            ...currentBuild,
            calculatedStats: stats,
          },
          isCalculating: false,
        });
      },

      addNote: (content, isAi = false) => {
        const { currentBuild } = get();
        if (currentBuild) {
          const note: BuildNote = {
            id: `note_${Date.now()}`,
            content,
            timestamp: new Date(),
            isAiGenerated: isAi,
          };
          set({
            currentBuild: {
              ...currentBuild,
              notes: [...currentBuild.notes, note],
            },
          });
        }
      },

      removeNote: (noteId) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              notes: currentBuild.notes.filter((n) => n.id !== noteId),
            },
          });
        }
      },

      addChatMessage: (role, content) => {
        const { currentBuild, savedBuilds } = get();
        const newMessage: ChatMessage = {
          id: `msg_${Date.now()}`,
          role,
          content,
          timestamp: new Date(),
        };

        if (currentBuild) {
          const updatedBuild = {
            ...currentBuild,
            chatHistory: [...(currentBuild.chatHistory || []), newMessage],
          };
          const buildIndex = savedBuilds.findIndex((b) => b.id === currentBuild.id);
          const newSavedBuilds = [...savedBuilds];
          if (buildIndex >= 0) {
            newSavedBuilds[buildIndex] = updatedBuild;
          }
          set({
            currentBuild: updatedBuild,
            savedBuilds: newSavedBuilds,
            chatMessages: [...get().chatMessages, newMessage],
          });
        } else {
          // If no build exists, just add to global chat messages
          set({
            chatMessages: [...get().chatMessages, newMessage],
          });
        }
      },

      clearChat: () => {
        const { currentBuild, savedBuilds } = get();
        if (currentBuild) {
          const updatedBuild = {
            ...currentBuild,
            chatHistory: [],
          };
          const buildIndex = savedBuilds.findIndex((b) => b.id === currentBuild.id);
          const newSavedBuilds = [...savedBuilds];
          if (buildIndex >= 0) {
            newSavedBuilds[buildIndex] = updatedBuild;
          }
          set({
            currentBuild: updatedBuild,
            savedBuilds: newSavedBuilds,
            chatMessages: [],
          });
        } else {
          set({ chatMessages: [] });
        }
      },

      toggleChat: () => {
        set({ isChatOpen: !get().isChatOpen });
      },

      setSelectedTab: (tab) => {
        set({ selectedTab: tab });
      },

      setSelectedSlot: (slot) => {
        set({ selectedSlot: slot });
      },

      setSelectedGemLink: (linkId) => {
        set({ selectedGemLink: linkId });
      },

      applyAiSuggestion: (suggestion) => {
        const { currentBuild } = get();
        if (currentBuild) {
          set({
            currentBuild: {
              ...currentBuild,
              aiSuggestions: currentBuild.aiSuggestions.filter(
                (s) => s !== suggestion
              ),
            },
          });
          get().addNote(`Applied AI suggestion: ${suggestion}`, true);
        }
      },

      updateFromTrends: async () => {
        const { currentBuild } = get();
        if (!currentBuild) return;

        try {
          const response = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'analyze',
              buildDescription: JSON.stringify({
                class: currentBuild.config.class,
                ascendancy: currentBuild.config.ascendancy,
                mainSkills: currentBuild.gemLinks
                  .filter((l) => l.mainGem.gemId)
                  .map((l) => l.mainGem.gemId),
                equipment: Object.entries(currentBuild.equipment)
                  .filter(([_, item]) => item)
                  .map(([slot, item]) => ({ slot, name: item?.name })),
              }),
            }),
          });

          const data = await response.json();

          if (data.success && data.response) {
            // Extract suggestions from AI response
            const suggestions = data.response
              .split('\n')
              .filter((line: string) => line.startsWith('-') || line.startsWith('•'))
              .map((line: string) => line.replace(/^[-•]\s*/, '').trim())
              .slice(0, 5);

            set({
              currentBuild: {
                ...currentBuild,
                lastAiUpdate: new Date(),
                aiSuggestions: suggestions,
                trendScore: Math.floor(Math.random() * 30) + 70, // Simulated trend score
              },
            });
          }
        } catch (error) {
          console.error('Failed to update from trends:', error);
        }
      },

      applyAiBuild: (aiResponse: string) => {
        let { currentBuild, savedBuilds } = get();

        // Check if response contains build data
        if (!containsBuildData(aiResponse)) {
          return null;
        }

        // Parse the AI response
        const parsedData = parseAiBuildResponse(aiResponse);

        // If no build exists, create one automatically
        if (!currentBuild) {
          const buildClass = parsedData.class || 'Warrior';
          const buildName = parsedData.name || `AI Build ${new Date().toLocaleDateString('ru-RU')}`;
          currentBuild = createNewBuildObject(buildClass, buildName);
          savedBuilds = [...savedBuilds, currentBuild];
        }

        // Convert to store format
        const newGemLinks = convertParsedDataToGemLinks(parsedData);
        const newEquipment = convertParsedDataToEquipment(parsedData);

        // Update build config if class/ascendancy/level found
        const configUpdates: Partial<BuildConfig> = {};
        if (parsedData.class) {
          configUpdates.class = parsedData.class;
        }
        if (parsedData.ascendancy) {
          configUpdates.ascendancy = parsedData.ascendancy;
        }
        if (parsedData.level) {
          configUpdates.level = parsedData.level;
        }

        // Merge with existing build
        const updatedBuild: Build = {
          ...currentBuild,
          config: { ...currentBuild.config, ...configUpdates },
          gemLinks: newGemLinks.length > 0 ? newGemLinks : currentBuild.gemLinks,
          equipment: {
            ...currentBuild.equipment,
            ...newEquipment,
          },
          passiveTree: {
            ...currentBuild.passiveTree,
            allocatedNodes: parsedData.allocatedNodes && parsedData.allocatedNodes.length > 0
              ? [...new Set([...currentBuild.passiveTree.allocatedNodes, ...parsedData.allocatedNodes])]
              : currentBuild.passiveTree.allocatedNodes,
            maxrollUrl: parsedData.passiveTreeUrl || currentBuild.passiveTree.maxrollUrl,
          },
          updatedAt: new Date(),
        };

        // Add notes about what was applied
        if (parsedData.notes && parsedData.notes.length > 0) {
          parsedData.notes.forEach((note) => {
            updatedBuild.notes.push({
              id: `ai_note_${Date.now()}_${Math.random()}`,
              content: note,
              timestamp: new Date(),
              isAiGenerated: true,
            });
          });
        }

        // Update savedBuilds with the updated build
        const buildIndex = savedBuilds.findIndex((b) => b.id === updatedBuild.id);
        if (buildIndex >= 0) {
          savedBuilds[buildIndex] = updatedBuild;
        }

        set({ currentBuild: updatedBuild, savedBuilds });
        get().recalculateStats();
        get().saveBuild();

        return parsedData;
      },
    }),
    {
      name: 'poe2-build-planner',
      partialize: (state) => ({
        currentBuild: state.currentBuild,
        savedBuilds: state.savedBuilds,
      }),
    }
  )
);

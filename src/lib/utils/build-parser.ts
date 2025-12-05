/**
 * AI Build Parser - parses AI responses and converts to build data
 * Used for auto-filling the build planner from AI chat responses
 */

import { ALL_SKILL_GEMS, getGemById, searchGems } from '@/lib/data/all-skill-gems';
import { UNIQUE_ITEMS, searchUniques } from '@/lib/data/unique-items';
import {
  Build,
  GemLink,
  EquipmentItem,
  EquipmentSlots,
  BuildConfig,
} from '@/lib/stores/build-planner-store';

export interface ParsedBuildData {
  name?: string;
  class?: string;
  ascendancy?: string;
  level?: number;
  mainSkill?: string;
  gemLinks: Array<{
    slot: GemLink['slot'];
    mainGem: string;
    supports: string[];
  }>;
  equipment: Partial<Record<keyof EquipmentSlots, string>>;
  passiveTreeUrl?: string;
  allocatedNodes?: string[];
  notes?: string[];
}

/**
 * Parse AI response text to extract build information
 */
export function parseAiBuildResponse(response: string): ParsedBuildData {
  const result: ParsedBuildData = {
    gemLinks: [],
    equipment: {},
    notes: [],
  };

  const lines = response.split('\n');
  let currentSection = '';

  // Patterns for different data
  const classPatterns = [
    /класс[:\s]+(\w+)/i,
    /class[:\s]+(\w+)/i,
    /играть за (\w+)/i,
    /выбрать (\w+)/i,
  ];

  const ascendancyPatterns = [
    /восхождение[:\s]+(\w+)/i,
    /ascendancy[:\s]+(\w+)/i,
    /аскенденси[:\s]+(\w+)/i,
  ];

  const levelPatterns = [
    /уровень[:\s]+(\d+)/i,
    /level[:\s]+(\d+)/i,
    /lvl[:\s]+(\d+)/i,
  ];

  // Extract class
  for (const pattern of classPatterns) {
    const match = response.match(pattern);
    if (match) {
      result.class = normalizeClassName(match[1]);
      break;
    }
  }

  // Extract ascendancy
  for (const pattern of ascendancyPatterns) {
    const match = response.match(pattern);
    if (match) {
      result.ascendancy = match[1];
      break;
    }
  }

  // Extract level
  for (const pattern of levelPatterns) {
    const match = response.match(pattern);
    if (match) {
      result.level = parseInt(match[1]);
      break;
    }
  }

  // Parse gem links from various formats
  result.gemLinks = parseGemLinks(response);

  // Parse equipment
  result.equipment = parseEquipment(response);

  // Parse passive tree URL (Maxroll format)
  const passiveTreePatterns = [
    /https:\/\/maxroll\.gg\/poe2\/passive-tree\/[a-zA-Z0-9_-]+/gi,
    /maxroll\.gg\/poe2\/passive-tree\/([a-zA-Z0-9_-]+)/gi,
    /passive[- ]?tree[:\s]+https?:\/\/[^\s]+/gi,
    /дерево[:\s]+https?:\/\/[^\s]+/gi,
  ];

  for (const pattern of passiveTreePatterns) {
    const match = response.match(pattern);
    if (match) {
      result.passiveTreeUrl = match[0].startsWith('http')
        ? match[0]
        : `https://${match[0]}`;
      break;
    }
  }

  // Parse allocated passive nodes (if listed)
  result.allocatedNodes = parsePassiveNodes(response);

  // Extract notes/tips
  const notesMatch = response.match(/советы?[:\s]+([\s\S]+?)(?=\n\n|$)/i);
  if (notesMatch) {
    result.notes = notesMatch[1]
      .split('\n')
      .filter((l) => l.trim())
      .map((l) => l.replace(/^[-•*]\s*/, '').trim());
  }

  return result;
}

/**
 * Parse gem links from AI response
 */
function parseGemLinks(text: string): ParsedBuildData['gemLinks'] {
  const links: ParsedBuildData['gemLinks'] = [];

  // Common patterns for gem links
  // Format: "Main Skill: Boneshatter + Melee Physical Damage + Faster Attacks"
  // Format: "Body: Cyclone - Brutality - Infused Channelling"
  // Format: "6-link: Arc, Spell Echo, Added Lightning"

  const gemLinkPatterns = [
    // "Slot: MainGem + Support1 + Support2"
    /(?:body|helmet|gloves|boots|weapon\s?1?|weapon\s?2)[:\s]+([\w\s]+?)(?:\s*[+\-,]\s*)([\w\s,+\-]+)/gi,
    // "Main Skill: Gem + supports"
    /main\s*skill[:\s]+([\w\s]+?)(?:\s*[+\-,]\s*)([\w\s,+\-]+)/gi,
    // "6-link: Gem + supports"
    /\d-link[:\s]+([\w\s]+?)(?:\s*[+\-,]\s*)([\w\s,+\-]+)/gi,
    // Russian patterns
    /(?:нагрудник|шлем|перчатки|ботинки|оружие)[:\s]+([\w\s]+?)(?:\s*[+\-,]\s*)([\w\s,+\-]+)/gi,
    /основной\s*скилл?[:\s]+([\w\s]+?)(?:\s*[+\-,]\s*)([\w\s,+\-]+)/gi,
  ];

  const slotMapping: Record<string, GemLink['slot']> = {
    body: 'body',
    нагрудник: 'body',
    helmet: 'helmet',
    шлем: 'helmet',
    gloves: 'gloves',
    перчатки: 'gloves',
    boots: 'boots',
    ботинки: 'boots',
    'weapon 1': 'weapon1',
    weapon1: 'weapon1',
    'оружие 1': 'weapon1',
    оружие: 'weapon1',
    'weapon 2': 'weapon2',
    weapon2: 'weapon2',
    'оружие 2': 'weapon2',
  };

  for (const pattern of gemLinkPatterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const slotText = match[0].split(/[:\s]/)[0].toLowerCase();
      const mainGemText = match[1].trim();
      const supportsText = match[2];

      // Determine slot
      let slot: GemLink['slot'] = 'body';
      for (const [key, value] of Object.entries(slotMapping)) {
        if (slotText.includes(key)) {
          slot = value;
          break;
        }
      }

      // Find main gem
      const mainGem = findGemByName(mainGemText);

      // Parse support gems
      const supportTexts = supportsText.split(/[+,\-]/).map((s) => s.trim()).filter(Boolean);
      const supports = supportTexts
        .map((s) => findGemByName(s))
        .filter((g): g is string => g !== null);

      if (mainGem) {
        links.push({
          slot,
          mainGem,
          supports,
        });
      }
    }
  }

  // Also look for bullet-point lists of gems
  const bulletPattern = /[-•*]\s*([\w\s]+?)(?:\s*\(|\s*$)/gm;
  let bulletMatch;
  const potentialGems: string[] = [];

  while ((bulletMatch = bulletPattern.exec(text)) !== null) {
    const gemName = bulletMatch[1].trim();
    const found = findGemByName(gemName);
    if (found) {
      potentialGems.push(found);
    }
  }

  // If we found gems in bullets but no structured links, create one link
  if (links.length === 0 && potentialGems.length > 0) {
    const activeGem = potentialGems.find((g) => {
      const gem = getGemById(g);
      return gem?.type === 'active';
    });

    const supportGems = potentialGems.filter((g) => {
      const gem = getGemById(g);
      return gem?.type === 'support';
    });

    if (activeGem) {
      links.push({
        slot: 'body',
        mainGem: activeGem,
        supports: supportGems.slice(0, 5),
      });
    }
  }

  return links;
}

/**
 * Parse equipment from AI response
 */
function parseEquipment(text: string): Partial<Record<keyof EquipmentSlots, string>> {
  const equipment: Partial<Record<keyof EquipmentSlots, string>> = {};

  const slotPatterns: Array<{
    patterns: RegExp[];
    slot: keyof EquipmentSlots;
  }> = [
    {
      patterns: [/(?:helmet|шлем|helm)[:\s]+([\w'\s-]+)/i, /(?:head|голова)[:\s]+([\w'\s-]+)/i],
      slot: 'helmet',
    },
    {
      patterns: [/(?:body armou?r|нагрудник|chest|body)[:\s]+([\w'\s-]+)/i, /(?:armour|броня)[:\s]+([\w'\s-]+)/i],
      slot: 'body',
    },
    {
      patterns: [/(?:gloves|перчатки|gauntlets)[:\s]+([\w'\s-]+)/i],
      slot: 'gloves',
    },
    {
      patterns: [/(?:boots|ботинки|greaves)[:\s]+([\w'\s-]+)/i],
      slot: 'boots',
    },
    {
      patterns: [/(?:belt|пояс|sash)[:\s]+([\w'\s-]+)/i],
      slot: 'belt',
    },
    {
      patterns: [/(?:amulet|амулет|necklace)[:\s]+([\w'\s-]+)/i],
      slot: 'amulet',
    },
    {
      patterns: [/(?:ring\s*1|кольцо\s*1|left ring)[:\s]+([\w'\s-]+)/i],
      slot: 'ring1',
    },
    {
      patterns: [/(?:ring\s*2|кольцо\s*2|right ring)[:\s]+([\w'\s-]+)/i],
      slot: 'ring2',
    },
    {
      patterns: [/(?:rings?|кольц[оа])[:\s]+([\w'\s-]+)/i],
      slot: 'ring1',
    },
    {
      patterns: [/(?:main hand|weapon\s*1|оружие\s*1|main weapon)[:\s]+([\w'\s-]+)/i],
      slot: 'weapon1',
    },
    {
      patterns: [/(?:off[- ]?hand|weapon\s*2|оружие\s*2|shield)[:\s]+([\w'\s-]+)/i],
      slot: 'weapon2',
    },
    {
      patterns: [/(?:weapon|оружие|меч|топор|bow|лук|staff|посох|wand|жезл)[:\s]+([\w'\s-]+)/i],
      slot: 'weapon1',
    },
    {
      patterns: [/(?:flask\s*1|флакон\s*1)[:\s]+([\w'\s-]+)/i],
      slot: 'flask1',
    },
    {
      patterns: [/(?:flask\s*2|флакон\s*2)[:\s]+([\w'\s-]+)/i],
      slot: 'flask2',
    },
    {
      patterns: [/(?:flask\s*3|флакон\s*3)[:\s]+([\w'\s-]+)/i],
      slot: 'flask3',
    },
    {
      patterns: [/(?:flask\s*4|флакон\s*4)[:\s]+([\w'\s-]+)/i],
      slot: 'flask4',
    },
    {
      patterns: [/(?:flask\s*5|флакон\s*5)[:\s]+([\w'\s-]+)/i],
      slot: 'flask5',
    },
  ];

  for (const { patterns, slot } of slotPatterns) {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        const itemName = match[1].trim();
        const found = findItemByName(itemName);
        if (found) {
          equipment[slot] = found;
        }
        break;
      }
    }
  }

  // Also search for unique item names mentioned anywhere
  for (const item of UNIQUE_ITEMS) {
    if (
      text.toLowerCase().includes(item.name.toLowerCase()) ||
      (item.nameRu && text.toLowerCase().includes(item.nameRu.toLowerCase()))
    ) {
      // Determine slot from item category
      const slotFromCategory = categoryToSlot(item.category, item.itemClass);
      if (slotFromCategory && !equipment[slotFromCategory]) {
        equipment[slotFromCategory] = item.id;
      }
    }
  }

  return equipment;
}

/**
 * Find gem ID by name (fuzzy matching)
 */
function findGemByName(name: string): string | null {
  const normalizedName = name.toLowerCase().trim();

  // Exact match first
  const exact = ALL_SKILL_GEMS.find(
    (g) =>
      g.name.toLowerCase() === normalizedName ||
      g.nameRu?.toLowerCase() === normalizedName ||
      g.id === normalizedName
  );

  if (exact) return exact.id;

  // Partial match
  const partial = ALL_SKILL_GEMS.find(
    (g) =>
      g.name.toLowerCase().includes(normalizedName) ||
      normalizedName.includes(g.name.toLowerCase()) ||
      g.nameRu?.toLowerCase().includes(normalizedName) ||
      (g.nameRu && normalizedName.includes(g.nameRu.toLowerCase()))
  );

  if (partial) return partial.id;

  // Word match
  const words = normalizedName.split(/\s+/);
  if (words.length > 1) {
    const wordMatch = ALL_SKILL_GEMS.find((g) =>
      words.every(
        (word) =>
          g.name.toLowerCase().includes(word) ||
          g.nameRu?.toLowerCase().includes(word)
      )
    );
    if (wordMatch) return wordMatch.id;
  }

  return null;
}

/**
 * Find item ID by name (fuzzy matching)
 */
function findItemByName(name: string): string | null {
  const normalizedName = name.toLowerCase().trim();

  // Exact match
  const exact = UNIQUE_ITEMS.find(
    (i) =>
      i.name.toLowerCase() === normalizedName ||
      i.nameRu?.toLowerCase() === normalizedName ||
      i.id === normalizedName
  );

  if (exact) return exact.id;

  // Partial match
  const partial = UNIQUE_ITEMS.find(
    (i) =>
      i.name.toLowerCase().includes(normalizedName) ||
      normalizedName.includes(i.name.toLowerCase()) ||
      i.nameRu?.toLowerCase().includes(normalizedName)
  );

  if (partial) return partial.id;

  return null;
}

/**
 * Map item category to equipment slot
 */
function categoryToSlot(
  category: string,
  itemClass: string
): keyof EquipmentSlots | null {
  const classLower = itemClass.toLowerCase();

  if (classLower.includes('helmet') || classLower.includes('helm')) return 'helmet';
  if (classLower.includes('body') || classLower.includes('chest')) return 'body';
  if (classLower.includes('glove')) return 'gloves';
  if (classLower.includes('boot')) return 'boots';
  if (classLower.includes('belt')) return 'belt';
  if (classLower.includes('amulet')) return 'amulet';
  if (classLower.includes('ring')) return 'ring1';
  if (category === 'weapon') return 'weapon1';
  if (category === 'flask') return 'flask1';

  return null;
}

/**
 * Normalize class name
 */
function normalizeClassName(name: string): string {
  const classMap: Record<string, string> = {
    warrior: 'Warrior',
    воин: 'Warrior',
    ranger: 'Ranger',
    рейнджер: 'Ranger',
    witch: 'Witch',
    ведьма: 'Witch',
    sorceress: 'Sorceress',
    чародейка: 'Sorceress',
    mercenary: 'Mercenary',
    наемник: 'Mercenary',
    monk: 'Monk',
    монах: 'Monk',
    huntress: 'Huntress',
    охотница: 'Huntress',
  };

  return classMap[name.toLowerCase()] || name;
}

/**
 * Convert parsed data to store-compatible format
 */
export function convertParsedDataToGemLinks(
  data: ParsedBuildData
): GemLink[] {
  return data.gemLinks.map((link, index) => ({
    id: `ai_link_${Date.now()}_${index}`,
    slot: link.slot,
    mainGem: {
      gemId: link.mainGem,
      level: 20,
      quality: 20,
    },
    supportGems: link.supports.map((s) => ({
      gemId: s,
      level: 20,
      quality: 20,
    })),
    isEnabled: true,
  }));
}

/**
 * Convert parsed equipment to store-compatible format
 */
export function convertParsedDataToEquipment(
  data: ParsedBuildData
): Partial<EquipmentSlots> {
  const result: Partial<EquipmentSlots> = {};

  for (const [slot, itemId] of Object.entries(data.equipment)) {
    const item = UNIQUE_ITEMS.find((i) => i.id === itemId);
    if (item) {
      const equipItem: EquipmentItem = {
        id: item.id,
        name: item.name,
        baseType: item.baseType,
        rarity: 'unique',
        uniqueId: item.id,
        itemLevel: 83,
        requirements: item.requirements,
        implicits: item.implicits.map((i) => ({
          id: i.id,
          text: i.text,
          value: i.values?.min,
        })),
        explicits: item.explicits.map((e) => ({
          id: e.id,
          text: e.text,
          value: e.values?.min,
        })),
        sockets: 6,
      };
      (result as Record<string, EquipmentItem>)[slot] = equipItem;
    }
  }

  return result;
}

/**
 * Check if AI response contains build data
 */
export function containsBuildData(response: string): boolean {
  const lower = response.toLowerCase();

  // Check for gem names
  const hasGemMention = ALL_SKILL_GEMS.some(
    (g) =>
      lower.includes(g.name.toLowerCase()) ||
      (g.nameRu && lower.includes(g.nameRu.toLowerCase()))
  );

  // Check for item names
  const hasItemMention = UNIQUE_ITEMS.some(
    (i) =>
      lower.includes(i.name.toLowerCase()) ||
      (i.nameRu && lower.includes(i.nameRu.toLowerCase()))
  );

  // Check for build-related keywords
  const buildIndicators = [
    /класс[:\s]*\w+/i,
    /class[:\s]*\w+/i,
    /main\s*skill/i,
    /основной\s*скилл/i,
    /gem\s*link/i,
    /связк[иа]/i,
    /\d-link/i,
    /equipment|экипировка/i,
    /body:|helmet:|weapon:/i,
    /нагрудник:|шлем:|оружие:/i,
    /саппорт|support/i,
    /билд|build/i,
    /скилл|skill/i,
    /damage|урон/i,
    /dps/i,
    /attack|атак/i,
    /spell|заклинани/i,
  ];

  const hasKeyword = buildIndicators.some((pattern) => pattern.test(response));

  return hasGemMention || hasItemMention || hasKeyword;
}

/**
 * Parse passive tree nodes from AI response
 * Looks for common passive node names and keystone mentions
 */
function parsePassiveNodes(text: string): string[] {
  const nodes: string[] = [];

  // Common keystone and notable patterns
  const keystonePatterns = [
    // Keystones
    /\b(Resolute Technique|Point Blank|Iron Reflexes|Acrobatics|Phase Acrobatics)\b/gi,
    /\b(Eldritch Battery|Mind Over Matter|Pain Attunement|Chaos Inoculation)\b/gi,
    /\b(Ancestral Bond|Avatar of Fire|Elemental Overload|Elemental Equilibrium)\b/gi,
    /\b(Blood Magic|Crimson Dance|Unwavering Stance|Vaal Pact)\b/gi,
    /\b(Ghost Reaver|Zealot's Oath|Iron Will|Call to Arms)\b/gi,
    // Common notables
    /\b(Thick Skin|Revenge of the Hunted|Constitution|Heart of Oak)\b/gi,
    /\b(Master of Force|Master of Blades|Blade Master|Born to Fight)\b/gi,
    /\b(Fury Bolts|King of the Hill|Point Blank Range|Ballistic Mastery)\b/gi,
    /\b(Precision|Coordination|Mastery of Force|Finesse)\b/gi,
  ];

  for (const pattern of keystonePatterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const nodeName = match[1];
      if (!nodes.includes(nodeName)) {
        nodes.push(nodeName);
      }
    }
  }

  // Also look for "allocate X" or "take X" patterns
  const allocatePatterns = [
    /(?:allocate|take|grab|pick|выбрать|взять)\s+([A-Z][a-zA-Z\s]+?)(?:\.|,|$)/gi,
    /(?:keystone|keystones|кистоун)[:\s]+([A-Z][a-zA-Z\s,]+?)(?:\.|$)/gi,
    /(?:notable|notables|нотабл)[:\s]+([A-Z][a-zA-Z\s,]+?)(?:\.|$)/gi,
  ];

  for (const pattern of allocatePatterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const nodeList = match[1].split(/[,&]+/).map((n) => n.trim());
      for (const node of nodeList) {
        if (node.length > 3 && node.length < 40 && !nodes.includes(node)) {
          nodes.push(node);
        }
      }
    }
  }

  return nodes;
}

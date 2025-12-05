/**
 * PoE2DB Parser
 * Comprehensive parser for extracting all game data from poe2db.tw
 */

import axios, { AxiosInstance } from 'axios';
import * as cheerio from 'cheerio';
import * as fs from 'fs/promises';
import * as path from 'path';
import {
  ParsedSkillGem,
  ParsedBaseItem,
  ParsedUniqueItem,
  ParsedPassiveNode,
  ParsedModifier,
  ParsedMonster,
  ParserConfig,
  ParserProgress,
  GemLevelData,
  ItemModifier,
} from './types';

const DEFAULT_CONFIG: ParserConfig = {
  baseUrl: 'https://poe2db.tw',
  rateLimit: 2, // 2 requests per second to be respectful
  retryAttempts: 3,
  retryDelay: 1000,
  userAgent: 'PoE2-Builder-Parser/1.0 (Build Planner Application)',
  outputDir: './data/parsed',
  cacheDir: './data/cache',
  cacheTTL: 24, // 24 hours
};

export class Poe2DBParser {
  private config: ParserConfig;
  private client: AxiosInstance;
  private progress: Map<string, ParserProgress> = new Map();
  private lastRequestTime: number = 0;

  constructor(config: Partial<ParserConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.client = axios.create({
      baseURL: this.config.baseUrl,
      headers: {
        'User-Agent': this.config.userAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      timeout: 30000,
    });
  }

  /**
   * Rate limiter to respect server
   */
  private async rateLimit(): Promise<void> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    const minInterval = 1000 / this.config.rateLimit;

    if (timeSinceLastRequest < minInterval) {
      await this.delay(minInterval - timeSinceLastRequest);
    }
    this.lastRequestTime = Date.now();
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Fetch page with retry logic
   */
  private async fetchPage(url: string, useCache = true): Promise<string> {
    // Check cache first
    if (useCache) {
      const cached = await this.getFromCache(url);
      if (cached) return cached;
    }

    await this.rateLimit();

    let lastError: Error | null = null;
    for (let attempt = 0; attempt < this.config.retryAttempts; attempt++) {
      try {
        const response = await this.client.get(url);
        const html = response.data;

        // Save to cache
        await this.saveToCache(url, html);

        return html;
      } catch (error) {
        lastError = error as Error;
        console.error(`Attempt ${attempt + 1} failed for ${url}:`, (error as Error).message);
        await this.delay(this.config.retryDelay * (attempt + 1));
      }
    }

    throw new Error(`Failed to fetch ${url} after ${this.config.retryAttempts} attempts: ${lastError?.message}`);
  }

  /**
   * Cache management
   */
  private getCachePath(url: string): string {
    const sanitized = url.replace(/[^a-zA-Z0-9]/g, '_');
    return path.join(this.config.cacheDir, `${sanitized}.html`);
  }

  private async getFromCache(url: string): Promise<string | null> {
    try {
      const cachePath = this.getCachePath(url);
      const stat = await fs.stat(cachePath);
      const age = (Date.now() - stat.mtime.getTime()) / (1000 * 60 * 60);

      if (age < this.config.cacheTTL) {
        return await fs.readFile(cachePath, 'utf-8');
      }
    } catch {
      // Cache miss
    }
    return null;
  }

  private async saveToCache(url: string, content: string): Promise<void> {
    try {
      await fs.mkdir(this.config.cacheDir, { recursive: true });
      await fs.writeFile(this.getCachePath(url), content, 'utf-8');
    } catch (error) {
      console.error('Failed to save cache:', error);
    }
  }

  /**
   * Save parsed data
   */
  private async saveData(filename: string, data: unknown): Promise<void> {
    await fs.mkdir(this.config.outputDir, { recursive: true });
    const filepath = path.join(this.config.outputDir, filename);
    await fs.writeFile(filepath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`Saved: ${filepath}`);
  }

  // ==================== SKILL GEMS PARSING ====================

  /**
   * Parse all skill gems
   */
  async parseAllSkillGems(): Promise<ParsedSkillGem[]> {
    console.log('Starting skill gems parsing...');
    const gems: ParsedSkillGem[] = [];

    // Get gem list pages
    const categories = [
      { url: '/us/Skill_Gems', type: 'active' as const },
      { url: '/us/Support_Gems', type: 'support' as const },
    ];

    for (const category of categories) {
      try {
        const html = await this.fetchPage(category.url);
        const $ = cheerio.load(html);

        // Find all gem links
        const gemLinks: string[] = [];
        $('table.table tbody tr').each((_, row) => {
          const link = $(row).find('a[href*="/us/gem/"]').attr('href');
          if (link) {
            gemLinks.push(link);
          }
        });

        // Also check for card-based layouts
        $('.card a[href*="/us/gem/"]').each((_, el) => {
          const link = $(el).attr('href');
          if (link && !gemLinks.includes(link)) {
            gemLinks.push(link);
          }
        });

        console.log(`Found ${gemLinks.length} ${category.type} gems`);

        // Parse each gem
        for (const link of gemLinks) {
          try {
            const gem = await this.parseSkillGem(link, category.type);
            if (gem) {
              gems.push(gem);
              console.log(`  Parsed: ${gem.name}`);
            }
          } catch (error) {
            console.error(`  Failed to parse gem ${link}:`, error);
          }
        }
      } catch (error) {
        console.error(`Failed to parse ${category.type} gems:`, error);
      }
    }

    await this.saveData('skill_gems.json', gems);
    return gems;
  }

  /**
   * Parse single skill gem page
   */
  private async parseSkillGem(url: string, type: 'active' | 'support'): Promise<ParsedSkillGem | null> {
    const html = await this.fetchPage(url);
    const $ = cheerio.load(html);

    const name = $('h1.page-header').text().trim() || $('h1').first().text().trim();
    if (!name) return null;

    const gem: ParsedSkillGem = {
      id: this.generateId(name),
      name,
      type,
      tags: [],
      description: '',
      requirements: { level: 1 },
      attribute: 'none',
      levelScaling: [],
      qualityBonus: '',
      qualityBonusValue: 0,
      baseStats: {},
      dropSources: [],
      poe2dbUrl: `${this.config.baseUrl}${url}`,
    };

    // Parse tags
    $('.gem-tag, .badge').each((_, el) => {
      const tag = $(el).text().trim();
      if (tag && !gem.tags.includes(tag)) {
        gem.tags.push(tag);
      }
    });

    // Parse description
    gem.description = $('.gem-description, .skill-description').text().trim();

    // Parse requirements from info box
    $('table.table tr, .gem-info tr').each((_, row) => {
      const label = $(row).find('th, td:first-child').text().trim().toLowerCase();
      const value = $(row).find('td:last-child').text().trim();

      if (label.includes('level')) {
        gem.requirements.level = parseInt(value) || 1;
      }
      if (label.includes('str')) {
        gem.requirements.strength = parseInt(value) || 0;
      }
      if (label.includes('dex')) {
        gem.requirements.dexterity = parseInt(value) || 0;
      }
      if (label.includes('int')) {
        gem.requirements.intelligence = parseInt(value) || 0;
      }
    });

    // Determine attribute from requirements or color
    if (gem.requirements.strength && gem.requirements.strength > (gem.requirements.dexterity || 0) && gem.requirements.strength > (gem.requirements.intelligence || 0)) {
      gem.attribute = 'strength';
    } else if (gem.requirements.dexterity && gem.requirements.dexterity > (gem.requirements.strength || 0) && gem.requirements.dexterity > (gem.requirements.intelligence || 0)) {
      gem.attribute = 'dexterity';
    } else if (gem.requirements.intelligence && gem.requirements.intelligence > 0) {
      gem.attribute = 'intelligence';
    }

    // Parse level scaling table
    $('table').each((_, table) => {
      const headers = $(table).find('th').map((_, th) => $(th).text().trim().toLowerCase()).get();
      if (headers.some(h => h.includes('level') || h.includes('lvl'))) {
        $(table).find('tbody tr').each((_, row) => {
          const cells = $(row).find('td').map((_, td) => $(td).text().trim()).get();
          if (cells.length > 0) {
            const levelData: GemLevelData = {
              level: parseInt(cells[0]) || 1,
              requiredLevel: parseInt(cells[1]) || parseInt(cells[0]) || 1,
              stats: {},
            };

            // Parse additional columns as stats
            headers.forEach((header, i) => {
              if (i >= cells.length) return;
              const val = cells[i];
              if (header.includes('mana')) levelData.mana = parseInt(val) || 0;
              if (header.includes('spirit')) levelData.spirit = parseInt(val) || 0;
              if (header.includes('damage')) {
                const dmgMatch = val.match(/(\d+)-(\d+)/);
                if (dmgMatch) {
                  levelData.damage = { min: parseInt(dmgMatch[1]), max: parseInt(dmgMatch[2]) };
                }
              }
              if (header.includes('crit')) levelData.critChance = parseFloat(val) || 0;
              if (header.includes('speed')) levelData.attackSpeed = parseFloat(val) || 0;
            });

            gem.levelScaling.push(levelData);
          }
        });
      }
    });

    // Parse quality bonus
    const qualityText = $('*:contains("Quality")').filter((_, el) => {
      return $(el).text().includes('%') && $(el).children().length === 0;
    }).first().text();
    if (qualityText) {
      gem.qualityBonus = qualityText;
      const qMatch = qualityText.match(/(\d+\.?\d*)%/);
      if (qMatch) {
        gem.qualityBonusValue = parseFloat(qMatch[1]);
      }
    }

    // Parse active skill specific data
    if (type === 'active') {
      gem.activeSkillData = {
        damageTypes: [],
      };

      // Extract damage types from tags
      const damageTypeTags = ['Physical', 'Fire', 'Cold', 'Lightning', 'Chaos'];
      gem.tags.forEach(tag => {
        if (damageTypeTags.includes(tag)) {
          gem.activeSkillData!.damageTypes.push(tag.toLowerCase());
        }
      });

      // Parse additional active skill stats
      $('table.table tr').each((_, row) => {
        const label = $(row).find('td:first-child').text().trim().toLowerCase();
        const value = $(row).find('td:last-child').text().trim();

        if (label.includes('cast time') || label.includes('cast speed')) {
          gem.activeSkillData!.castTime = parseFloat(value) || 0;
        }
        if (label.includes('attack speed')) {
          gem.activeSkillData!.attackSpeed = parseFloat(value) || 0;
        }
        if (label.includes('mana cost')) {
          gem.activeSkillData!.manaCost = parseInt(value) || 0;
        }
        if (label.includes('spirit cost') || label.includes('spirit reservation')) {
          gem.activeSkillData!.spiritCost = parseInt(value) || 0;
        }
        if (label.includes('cooldown')) {
          gem.activeSkillData!.cooldown = parseFloat(value) || 0;
        }
        if (label.includes('projectile')) {
          gem.activeSkillData!.projectileCount = parseInt(value) || 1;
        }
      });
    }

    // Parse support gem specific data
    if (type === 'support') {
      gem.supportData = {
        supportedTypes: [],
        multipliers: {},
        moreMultipliers: {},
      };

      // Extract supported types from tags
      gem.tags.forEach(tag => {
        if (tag.includes('Support')) return;
        gem.supportData!.supportedTypes.push(tag);
      });
    }

    // Parse icon
    const iconUrl = $('img.gem-icon, img[src*="gem"], img[src*="skill"]').first().attr('src');
    if (iconUrl) {
      gem.iconUrl = iconUrl.startsWith('http') ? iconUrl : `${this.config.baseUrl}${iconUrl}`;
    }

    return gem;
  }

  // ==================== ITEMS PARSING ====================

  /**
   * Parse all unique items
   */
  async parseAllUniqueItems(): Promise<ParsedUniqueItem[]> {
    console.log('Starting unique items parsing...');
    const items: ParsedUniqueItem[] = [];

    // Unique item categories on poe2db
    const categories = [
      '/us/Unique_Weapons',
      '/us/Unique_Armours',
      '/us/Unique_Accessories',
      '/us/Unique_Jewels',
      '/us/Unique_Flasks',
    ];

    for (const categoryUrl of categories) {
      try {
        const html = await this.fetchPage(categoryUrl);
        const $ = cheerio.load(html);

        // Find all unique item links
        const itemLinks: string[] = [];
        $('a[href*="/us/unique/"], a[href*="/us/item/"]').each((_, el) => {
          const link = $(el).attr('href');
          if (link && !itemLinks.includes(link)) {
            itemLinks.push(link);
          }
        });

        console.log(`Found ${itemLinks.length} items in ${categoryUrl}`);

        for (const link of itemLinks) {
          try {
            const item = await this.parseUniqueItem(link);
            if (item) {
              items.push(item);
              console.log(`  Parsed: ${item.name}`);
            }
          } catch (error) {
            console.error(`  Failed to parse item ${link}:`, error);
          }
        }
      } catch (error) {
        console.error(`Failed to parse category ${categoryUrl}:`, error);
      }
    }

    await this.saveData('unique_items.json', items);
    return items;
  }

  /**
   * Parse single unique item page
   */
  private async parseUniqueItem(url: string): Promise<ParsedUniqueItem | null> {
    const html = await this.fetchPage(url);
    const $ = cheerio.load(html);

    const name = $('h1.page-header').text().trim() || $('h1').first().text().trim();
    if (!name) return null;

    const item: ParsedUniqueItem = {
      id: this.generateId(name),
      name,
      baseType: '',
      itemClass: '',
      category: 'weapon',
      baseStats: {},
      requirements: { level: 1 },
      implicits: [],
      explicits: [],
      synergies: {
        skills: [],
        damageTypes: [],
        archetypes: [],
        ascendancies: [],
      },
      rarity: 'common_unique',
      dropSources: [],
      poe2dbUrl: `${this.config.baseUrl}${url}`,
    };

    // Parse base type
    const baseTypeText = $('.item-base-type, .base-type').text().trim();
    item.baseType = baseTypeText || 'Unknown';

    // Parse item class and category
    const itemClassText = $('.item-class').text().trim().toLowerCase();
    item.itemClass = itemClassText;
    if (itemClassText.includes('sword') || itemClassText.includes('axe') || itemClassText.includes('mace') ||
        itemClassText.includes('bow') || itemClassText.includes('wand') || itemClassText.includes('staff') ||
        itemClassText.includes('claw') || itemClassText.includes('dagger') || itemClassText.includes('crossbow') ||
        itemClassText.includes('flail') || itemClassText.includes('spear') || itemClassText.includes('quarterstaff')) {
      item.category = 'weapon';
    } else if (itemClassText.includes('armour') || itemClassText.includes('helmet') || itemClassText.includes('boots') ||
               itemClassText.includes('gloves') || itemClassText.includes('shield') || itemClassText.includes('body')) {
      item.category = 'armour';
    } else if (itemClassText.includes('ring') || itemClassText.includes('amulet') || itemClassText.includes('belt')) {
      item.category = 'accessory';
    } else if (itemClassText.includes('jewel')) {
      item.category = 'jewel';
    } else if (itemClassText.includes('flask')) {
      item.category = 'flask';
    }

    // Parse requirements
    $('.requirements tr, .item-requirements tr').each((_, row) => {
      const label = $(row).find('td:first-child').text().trim().toLowerCase();
      const value = $(row).find('td:last-child').text().trim();

      if (label.includes('level')) item.requirements.level = parseInt(value) || 1;
      if (label.includes('str')) item.requirements.strength = parseInt(value) || 0;
      if (label.includes('dex')) item.requirements.dexterity = parseInt(value) || 0;
      if (label.includes('int')) item.requirements.intelligence = parseInt(value) || 0;
    });

    // Parse base stats
    $('.item-stats tr, .base-stats tr').each((_, row) => {
      const label = $(row).find('td:first-child').text().trim().toLowerCase();
      const value = $(row).find('td:last-child').text().trim();

      if (label.includes('physical damage')) {
        const dmgMatch = value.match(/(\d+)-(\d+)/);
        if (dmgMatch) {
          item.baseStats.physicalDamage = { min: parseInt(dmgMatch[1]), max: parseInt(dmgMatch[2]) };
        }
      }
      if (label.includes('attack speed')) item.baseStats.attackSpeed = parseFloat(value) || 0;
      if (label.includes('critical')) item.baseStats.criticalChance = parseFloat(value) || 0;
      if (label.includes('armour')) item.baseStats.armour = parseInt(value) || 0;
      if (label.includes('evasion')) item.baseStats.evasion = parseInt(value) || 0;
      if (label.includes('energy shield')) item.baseStats.energyShield = parseInt(value) || 0;
      if (label.includes('block')) item.baseStats.block = parseInt(value) || 0;
    });

    // Parse modifiers
    $('.item-mods .implicit, .implicit-mod').each((_, el) => {
      const modText = $(el).text().trim();
      if (modText) {
        item.implicits.push(this.parseModifierText(modText, 'implicit'));
      }
    });

    $('.item-mods .explicit, .explicit-mod, .mod-line').each((_, el) => {
      const modText = $(el).text().trim();
      if (modText) {
        item.explicits.push(this.parseModifierText(modText, 'explicit'));
      }
    });

    // Parse flavor text
    const flavorText = $('.flavor-text, .item-flavor').text().trim();
    if (flavorText) {
      item.flavorText = flavorText;
    }

    // Determine synergies from mods
    this.determineSynergies(item);

    // Parse icon
    const iconUrl = $('img.item-icon, img[src*="unique"]').first().attr('src');
    if (iconUrl) {
      item.iconUrl = iconUrl.startsWith('http') ? iconUrl : `${this.config.baseUrl}${iconUrl}`;
    }

    return item;
  }

  /**
   * Parse all base items
   */
  async parseAllBaseItems(): Promise<ParsedBaseItem[]> {
    console.log('Starting base items parsing...');
    const items: ParsedBaseItem[] = [];

    const categories = [
      '/us/Weapons',
      '/us/Armours',
      '/us/Accessories',
      '/us/Jewels',
      '/us/Flasks',
    ];

    for (const categoryUrl of categories) {
      try {
        const html = await this.fetchPage(categoryUrl);
        const $ = cheerio.load(html);

        // Find sub-categories
        $('a[href*="/us/base/"], a[href*="/us/item/"]').each((_, el) => {
          const link = $(el).attr('href');
          const name = $(el).text().trim();
          if (link && name) {
            // For base items, often we can extract info from the list page
            const baseItem = this.parseBaseItemFromList($, $(el), categoryUrl);
            if (baseItem) {
              items.push(baseItem);
            }
          }
        });

        console.log(`Parsed ${items.length} base items from ${categoryUrl}`);
      } catch (error) {
        console.error(`Failed to parse ${categoryUrl}:`, error);
      }
    }

    await this.saveData('base_items.json', items);
    return items;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private parseBaseItemFromList($: cheerio.CheerioAPI, el: any, categoryUrl: string): ParsedBaseItem | null {
    const name = el.text().trim();
    if (!name) return null;

    const link = el.attr('href') || '';

    const item: ParsedBaseItem = {
      id: this.generateId(name),
      name,
      itemClass: '',
      category: this.getCategoryFromUrl(categoryUrl),
      baseStats: {},
      requirements: { level: 1 },
      implicits: [],
      dropLevel: 1,
      poe2dbUrl: `${this.config.baseUrl}${link}`,
    };

    // Try to extract stats from the same row
    const row = el.closest('tr');
    if (row.length) {
      row.find('td').each((_i: number, td: unknown) => {
        const text = $(td as Parameters<typeof $>[0]).text().trim();
        // Parse various stats based on position/content
        if (text.includes('-')) {
          const dmgMatch = text.match(/(\d+)-(\d+)/);
          if (dmgMatch) {
            item.baseStats.physicalDamage = { min: parseInt(dmgMatch[1]), max: parseInt(dmgMatch[2]) };
          }
        }
      });
    }

    return item;
  }

  // ==================== PASSIVE TREE PARSING ====================

  /**
   * Parse passive tree data
   */
  async parsePassiveTree(): Promise<ParsedPassiveNode[]> {
    console.log('Starting passive tree parsing...');
    const nodes: ParsedPassiveNode[] = [];

    // Parse main passive tree page
    try {
      const html = await this.fetchPage('/us/Passive_Skills');
      const $ = cheerio.load(html);

      // Find all passive nodes
      $('a[href*="/us/passive/"]').each((_, el) => {
        const link = $(el).attr('href') || '';
        const name = $(el).text().trim();

        if (name) {
          const node: ParsedPassiveNode = {
            id: this.generateId(name),
            name,
            type: 'normal',
            position: { x: 0, y: 0 },
            stats: [],
            connections: [],
          };

          // Determine type from visual cues
          const parent = $(el).parent();
          if (parent.hasClass('keystone') || name.length > 30) {
            node.type = 'keystone';
          } else if (parent.hasClass('notable') || parent.find('img[src*="notable"]').length) {
            node.type = 'notable';
          }

          nodes.push(node);
        }
      });

      // Parse keystone details
      const keystones = await this.parseKeystones();
      keystones.forEach(ks => {
        const existing = nodes.find(n => n.name === ks.name);
        if (existing) {
          Object.assign(existing, ks);
        } else {
          nodes.push(ks);
        }
      });

      console.log(`Parsed ${nodes.length} passive nodes`);
    } catch (error) {
      console.error('Failed to parse passive tree:', error);
    }

    await this.saveData('passive_tree.json', nodes);
    return nodes;
  }

  /**
   * Parse keystones specifically
   */
  private async parseKeystones(): Promise<ParsedPassiveNode[]> {
    const keystones: ParsedPassiveNode[] = [];

    try {
      const html = await this.fetchPage('/us/Keystones');
      const $ = cheerio.load(html);

      $('.keystone-card, .passive-keystone').each((_, el) => {
        const name = $(el).find('.keystone-name, h3, h4').first().text().trim();
        if (!name) return;

        const keystone: ParsedPassiveNode = {
          id: this.generateId(name),
          name,
          type: 'keystone',
          position: { x: 0, y: 0 },
          stats: [],
          drawbacks: [],
          connections: [],
        };

        // Parse positive effects
        $(el).find('.keystone-effect, .positive-effect, li').each((_, effectEl) => {
          const text = $(effectEl).text().trim();
          if (text && !text.includes('-') && !text.toLowerCase().includes('cannot')) {
            keystone.stats.push({
              text,
              type: this.determineStatType(text),
            });
          }
        });

        // Parse drawbacks
        $(el).find('.keystone-drawback, .negative-effect').each((_, drawbackEl) => {
          const text = $(drawbackEl).text().trim();
          if (text) {
            keystone.drawbacks!.push({
              text,
              type: 'other',
            });
          }
        });

        keystones.push(keystone);
      });
    } catch (error) {
      console.error('Failed to parse keystones:', error);
    }

    return keystones;
  }

  /**
   * Parse ascendancy nodes
   */
  async parseAscendancies(): Promise<Map<string, ParsedPassiveNode[]>> {
    console.log('Starting ascendancy parsing...');
    const ascendancies = new Map<string, ParsedPassiveNode[]>();

    const ascendancyList = [
      'Titan', 'Warbringer', 'Smith',
      'Deadeye', 'Pathfinder',
      'Witchhunter', 'Gemling', 'Tactician',
      'Infernalist', 'Blood_Mage', 'Lich',
      'Stormweaver', 'Chronomancer',
      'Invoker', 'Acolyte',
      'Ritualist', 'Amazon',
    ];

    for (const asc of ascendancyList) {
      try {
        const html = await this.fetchPage(`/us/Ascendancy/${asc}`);
        const $ = cheerio.load(html);

        const nodes: ParsedPassiveNode[] = [];

        $('.ascendancy-node, .passive-node').each((_, el) => {
          const name = $(el).find('.node-name, h4').first().text().trim();
          if (!name) return;

          const node: ParsedPassiveNode = {
            id: this.generateId(`${asc}_${name}`),
            name,
            type: 'ascendancy',
            position: { x: 0, y: 0 },
            stats: [],
            connections: [],
            ascendancyRequired: asc,
          };

          $(el).find('.node-stat, li').each((_, statEl) => {
            const text = $(statEl).text().trim();
            if (text) {
              node.stats.push({
                text,
                type: this.determineStatType(text),
              });
            }
          });

          nodes.push(node);
        });

        ascendancies.set(asc, nodes);
        console.log(`  Parsed ${nodes.length} nodes for ${asc}`);
      } catch (error) {
        console.error(`Failed to parse ${asc}:`, error);
      }
    }

    await this.saveData('ascendancies.json', Object.fromEntries(ascendancies));
    return ascendancies;
  }

  // ==================== MODIFIERS PARSING ====================

  /**
   * Parse all item modifiers
   */
  async parseAllModifiers(): Promise<ParsedModifier[]> {
    console.log('Starting modifiers parsing...');
    const modifiers: ParsedModifier[] = [];

    try {
      const html = await this.fetchPage('/us/Mods');
      const $ = cheerio.load(html);

      $('table.table tbody tr').each((_, row) => {
        const cells = $(row).find('td');
        if (cells.length < 2) return;

        const mod: ParsedModifier = {
          id: this.generateId($(cells[0]).text().trim()),
          name: $(cells[0]).text().trim(),
          text: $(cells[1]).text().trim(),
          group: '',
          domain: 'item',
          type: '',
          tiers: [],
          spawnWeights: [],
          requiredLevel: 1,
          tags: [],
        };

        // Determine group from text or position
        if (mod.name.toLowerCase().includes('prefix')) {
          mod.group = 'prefix';
        } else if (mod.name.toLowerCase().includes('suffix')) {
          mod.group = 'suffix';
        }

        modifiers.push(mod);
      });

      console.log(`Parsed ${modifiers.length} modifiers`);
    } catch (error) {
      console.error('Failed to parse modifiers:', error);
    }

    await this.saveData('modifiers.json', modifiers);
    return modifiers;
  }

  // ==================== HELPER METHODS ====================

  private generateId(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
  }

  private parseModifierText(text: string, type: 'implicit' | 'explicit'): ItemModifier {
    const mod: ItemModifier = {
      id: this.generateId(text.slice(0, 50)),
      text,
      type,
      tags: [],
    };

    // Try to extract values
    const valueMatch = text.match(/(\d+)(?:-(\d+))?/);
    if (valueMatch) {
      mod.values = {
        min: parseInt(valueMatch[1]),
        max: valueMatch[2] ? parseInt(valueMatch[2]) : parseInt(valueMatch[1]),
      };
    }

    // Add tags based on content
    if (text.toLowerCase().includes('life')) mod.tags.push('life');
    if (text.toLowerCase().includes('mana')) mod.tags.push('mana');
    if (text.toLowerCase().includes('damage')) mod.tags.push('damage');
    if (text.toLowerCase().includes('resistance')) mod.tags.push('resistance');
    if (text.toLowerCase().includes('critical')) mod.tags.push('critical');
    if (text.toLowerCase().includes('attack')) mod.tags.push('attack');
    if (text.toLowerCase().includes('spell')) mod.tags.push('spell');

    return mod;
  }

  private determineSynergies(item: ParsedUniqueItem): void {
    const allMods = [...item.implicits, ...item.explicits].map(m => m.text.toLowerCase());

    allMods.forEach(mod => {
      // Damage types
      if (mod.includes('fire')) item.synergies.damageTypes.push('fire');
      if (mod.includes('cold')) item.synergies.damageTypes.push('cold');
      if (mod.includes('lightning')) item.synergies.damageTypes.push('lightning');
      if (mod.includes('chaos')) item.synergies.damageTypes.push('chaos');
      if (mod.includes('physical')) item.synergies.damageTypes.push('physical');

      // Archetypes
      if (mod.includes('minion')) item.synergies.archetypes.push('minion');
      if (mod.includes('totem')) item.synergies.archetypes.push('totem');
      if (mod.includes('trap')) item.synergies.archetypes.push('trap');
      if (mod.includes('mine')) item.synergies.archetypes.push('mine');
      if (mod.includes('projectile')) item.synergies.archetypes.push('projectile');
      if (mod.includes('area')) item.synergies.archetypes.push('area');
      if (mod.includes('melee')) item.synergies.archetypes.push('melee');
      if (mod.includes('bow')) item.synergies.archetypes.push('bow');
      if (mod.includes('spell')) item.synergies.archetypes.push('spell');
      if (mod.includes('attack')) item.synergies.archetypes.push('attack');
    });

    // Remove duplicates
    item.synergies.damageTypes = [...new Set(item.synergies.damageTypes)];
    item.synergies.archetypes = [...new Set(item.synergies.archetypes)];
  }

  private getCategoryFromUrl(url: string): 'weapon' | 'armour' | 'accessory' | 'jewel' | 'flask' | 'other' {
    const lower = url.toLowerCase();
    if (lower.includes('weapon')) return 'weapon';
    if (lower.includes('armour') || lower.includes('armor')) return 'armour';
    if (lower.includes('accessor')) return 'accessory';
    if (lower.includes('jewel')) return 'jewel';
    if (lower.includes('flask')) return 'flask';
    return 'other';
  }

  private determineStatType(text: string): 'flat' | 'increased' | 'more' | 'reduced' | 'less' | 'other' {
    const lower = text.toLowerCase();
    if (lower.includes('more ')) return 'more';
    if (lower.includes('less ')) return 'less';
    if (lower.includes('increased ')) return 'increased';
    if (lower.includes('reduced ')) return 'reduced';
    if (lower.includes('+') || lower.includes('adds ')) return 'flat';
    return 'other';
  }

  // ==================== FULL PARSE ====================

  /**
   * Run full parse of all data
   */
  async parseAll(): Promise<void> {
    console.log('=== Starting full poe2db parse ===');
    console.log(`Output directory: ${this.config.outputDir}`);
    console.log(`Cache directory: ${this.config.cacheDir}`);
    console.log('');

    const startTime = Date.now();

    try {
      // Parse all categories
      await this.parseAllSkillGems();
      await this.parseAllUniqueItems();
      await this.parseAllBaseItems();
      await this.parsePassiveTree();
      await this.parseAscendancies();
      await this.parseAllModifiers();

      const duration = (Date.now() - startTime) / 1000;
      console.log('');
      console.log(`=== Parse complete in ${duration.toFixed(1)}s ===`);
    } catch (error) {
      console.error('Parse failed:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const parser = new Poe2DBParser();

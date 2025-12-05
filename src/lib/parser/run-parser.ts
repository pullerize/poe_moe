#!/usr/bin/env npx ts-node

/**
 * Parser runner script
 * Execute: npx ts-node src/lib/parser/run-parser.ts
 */

import { Poe2DBParser } from './poe2db-parser';

async function main() {
  const parser = new Poe2DBParser({
    outputDir: './data/parsed',
    cacheDir: './data/cache',
    rateLimit: 1, // Be conservative: 1 request per second
    cacheTTL: 48, // Cache for 48 hours
  });

  const args = process.argv.slice(2);
  const command = args[0] || 'all';

  console.log('PoE2DB Parser v1.0');
  console.log('==================');
  console.log(`Command: ${command}`);
  console.log('');

  try {
    switch (command) {
      case 'gems':
        await parser.parseAllSkillGems();
        break;
      case 'uniques':
        await parser.parseAllUniqueItems();
        break;
      case 'bases':
        await parser.parseAllBaseItems();
        break;
      case 'passives':
        await parser.parsePassiveTree();
        break;
      case 'ascendancies':
        await parser.parseAscendancies();
        break;
      case 'mods':
        await parser.parseAllModifiers();
        break;
      case 'all':
      default:
        await parser.parseAll();
    }

    console.log('');
    console.log('Parser finished successfully!');
  } catch (error) {
    console.error('Parser failed:', error);
    process.exit(1);
  }
}

main();

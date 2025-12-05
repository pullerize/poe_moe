/**
 * PoE2 Parser Module
 * Exports all parser functionality and data
 */

// Types
export * from './types';

// Parser
export { Poe2DBParser, parser } from './poe2db-parser';

// Pre-built data
export { SKILL_GEMS, getGemById, getGemsByType, getGemsByAttribute, getGemsByTag, searchGems } from '../data/skill-gems';
export { UNIQUE_ITEMS, getUniqueById, getUniquesByCategory, getUniquesByClass, getUniquesBySynergy, getUniquesByBudget, searchUniques } from '../data/unique-items';
export {
  META_BUILDS,
  getBuildById,
  getBuildsByClass,
  getBuildsByAscendancy,
  getBuildsByBudget,
  getBuildsByTag,
  getBuildsByPlaystyle,
  getBuildsByDifficulty,
  getLeagueStarterBuilds,
  searchBuilds,
  getRecommendedBuilds,
} from '../data/meta-builds';

// AI Recommender
export { BuildRecommender, buildRecommender, recommendBuilds, generateBuildPrompt } from '../ai/build-recommender';

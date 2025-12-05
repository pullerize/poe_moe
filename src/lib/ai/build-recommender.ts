/**
 * AI Build Recommender
 * Uses game data to intelligently recommend builds based on user preferences
 * This module prepares data and prompts for AI/LLM integration
 */

import { ParsedBuild, AIBuildRequest, AIBuildRecommendation, ParsedSkillGem, ParsedUniqueItem } from '../parser/types';
import { META_BUILDS, getRecommendedBuilds, getBuildsByTag, getBuildsByBudget } from '../data/meta-builds';
import { SKILL_GEMS, getGemsByTag, searchGems } from '../data/skill-gems';
import { UNIQUE_ITEMS, getUniquesBySynergy, getUniquesByBudget } from '../data/unique-items';

/**
 * Main build recommendation engine
 * Analyzes user request and finds the best matching builds
 */
export class BuildRecommender {
  /**
   * Get build recommendations based on user preferences
   */
  recommend(request: AIBuildRequest): AIBuildRecommendation[] {
    const recommendations: AIBuildRecommendation[] = [];

    // Start with all builds
    let candidates = [...META_BUILDS];

    // Filter by class if specified
    if (request.class) {
      candidates = candidates.filter(b =>
        b.class.toLowerCase() === request.class!.toLowerCase()
      );
    }

    // Filter by ascendancy if specified
    if (request.ascendancy) {
      candidates = candidates.filter(b =>
        b.ascendancy.toLowerCase() === request.ascendancy!.toLowerCase()
      );
    }

    // Filter by budget
    candidates = this.filterByBudget(candidates, request.budget);

    // Filter by playstyle
    if (request.playstyle.length > 0) {
      candidates = candidates.filter(b =>
        request.playstyle.some(p =>
          b.playstyle.includes(p.toLowerCase()) ||
          b.tags.includes(p.toLowerCase())
        )
      );
    }

    // Filter by damage type
    if (request.damageType?.length) {
      candidates = candidates.filter(b =>
        request.damageType!.some(dt =>
          b.tags.includes(dt.toLowerCase())
        )
      );
    }

    // Filter by content focus
    if (request.contentFocus.length > 0) {
      candidates = candidates.filter(b =>
        request.contentFocus.some(c =>
          b.contentFocus.includes(c.toLowerCase())
        )
      );
    }

    // Filter by player experience/difficulty
    if (request.playerExperience) {
      candidates = this.filterByExperience(candidates, request.playerExperience);
    }

    // Filter by required skill
    if (request.requiredSkill) {
      candidates = candidates.filter(b =>
        b.mainSkill.toLowerCase().includes(request.requiredSkill!.toLowerCase()) ||
        b.supportingSkills.some(s => s.toLowerCase().includes(request.requiredSkill!.toLowerCase()))
      );
    }

    // Filter by performance requirements
    candidates = this.filterByPerformance(candidates, request);

    // Filter by mechanics to avoid
    if (request.avoidMechanics?.length) {
      candidates = this.filterByAvoidedMechanics(candidates, request.avoidMechanics);
    }

    // Score and rank remaining candidates
    for (const build of candidates) {
      const score = this.calculateMatchScore(build, request);
      const reasons = this.getMatchReasons(build, request);

      recommendations.push({
        build,
        matchScore: score,
        matchReasons: reasons,
        warnings: this.getWarnings(build, request),
        alternatives: this.getAlternatives(build, candidates),
      });
    }

    // Sort by match score
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    // Return top 5
    return recommendations.slice(0, 5);
  }

  /**
   * Filter builds by budget tier
   */
  private filterByBudget(builds: ParsedBuild[], budget: string): ParsedBuild[] {
    const budgetOrder = ['starter', 'budget', 'medium', 'expensive', 'unlimited'];
    const requestedIndex = budgetOrder.indexOf(budget);

    if (requestedIndex === -1 || budget === 'unlimited') {
      return builds;
    }

    return builds.filter(b => {
      const buildIndex = budgetOrder.indexOf(b.budget);
      return buildIndex <= requestedIndex;
    });
  }

  /**
   * Filter builds by player experience level
   */
  private filterByExperience(builds: ParsedBuild[], experience: string): ParsedBuild[] {
    const expMap: Record<string, string[]> = {
      'new': ['beginner'],
      'casual': ['beginner', 'intermediate'],
      'experienced': ['beginner', 'intermediate', 'advanced'],
      'veteran': ['beginner', 'intermediate', 'advanced', 'expert'],
    };

    const allowed = expMap[experience] || ['beginner', 'intermediate', 'advanced', 'expert'];
    return builds.filter(b => allowed.includes(b.difficulty));
  }

  /**
   * Filter builds by performance requirements
   */
  private filterByPerformance(builds: ParsedBuild[], request: AIBuildRequest): ParsedBuild[] {
    return builds.filter(b => {
      if (request.minClearSpeed && b.targetStats.clearSpeed < request.minClearSpeed) {
        return false;
      }
      if (request.minBossKilling && b.targetStats.bossKilling < request.minBossKilling) {
        return false;
      }
      if (request.minSurvivability && b.targetStats.survivability < request.minSurvivability) {
        return false;
      }
      return true;
    });
  }

  /**
   * Filter out builds with avoided mechanics
   */
  private filterByAvoidedMechanics(builds: ParsedBuild[], avoid: string[]): ParsedBuild[] {
    const mechanicTags: Record<string, string[]> = {
      'flask_piano': ['flask_heavy'],
      'button_heavy': ['high_apm', 'active_playstyle'],
      'standing_still': ['channeling', 'self_cast'],
    };

    return builds.filter(b => {
      for (const mechanic of avoid) {
        const tagsToAvoid = mechanicTags[mechanic] || [mechanic];
        if (b.tags.some(t => tagsToAvoid.includes(t))) {
          return false;
        }
      }
      return true;
    });
  }

  /**
   * Calculate how well a build matches the request (0-100)
   */
  private calculateMatchScore(build: ParsedBuild, request: AIBuildRequest): number {
    let score = 50; // Base score

    // Class match
    if (request.class && build.class.toLowerCase() === request.class.toLowerCase()) {
      score += 15;
    }

    // Ascendancy match
    if (request.ascendancy && build.ascendancy.toLowerCase() === request.ascendancy.toLowerCase()) {
      score += 10;
    }

    // Playstyle match
    if (request.playstyle.length > 0) {
      const matches = request.playstyle.filter(p =>
        build.playstyle.includes(p.toLowerCase()) || build.tags.includes(p.toLowerCase())
      );
      score += (matches.length / request.playstyle.length) * 15;
    }

    // Budget match (exact match preferred)
    const budgetOrder = ['starter', 'budget', 'medium', 'expensive', 'unlimited'];
    const requestedBudget = budgetOrder.indexOf(request.budget);
    const buildBudget = budgetOrder.indexOf(build.budget);
    if (buildBudget === requestedBudget) {
      score += 10;
    } else if (buildBudget < requestedBudget) {
      score += 5; // Under budget is still good
    }

    // Content focus match
    if (request.contentFocus.length > 0) {
      const matches = request.contentFocus.filter(c =>
        build.contentFocus.includes(c.toLowerCase())
      );
      score += (matches.length / request.contentFocus.length) * 10;
    }

    // Damage type match
    if (request.damageType?.length) {
      const matches = request.damageType.filter(dt =>
        build.tags.includes(dt.toLowerCase())
      );
      score += (matches.length / request.damageType.length) * 10;
    }

    // Required skill match
    if (request.requiredSkill) {
      if (build.mainSkill.toLowerCase().includes(request.requiredSkill.toLowerCase())) {
        score += 10;
      }
    }

    // Beginner friendly bonus for new players
    if (request.playerExperience === 'new' && build.tags.includes('beginner_friendly')) {
      score += 10;
    }

    // League starter bonus for league start content focus
    if (request.contentFocus.includes('league_start') && build.tags.includes('league_starter')) {
      score += 10;
    }

    return Math.min(100, Math.max(0, score));
  }

  /**
   * Get reasons why this build matches the request
   */
  private getMatchReasons(build: ParsedBuild, request: AIBuildRequest): string[] {
    const reasons: string[] = [];

    if (request.class && build.class.toLowerCase() === request.class.toLowerCase()) {
      reasons.push(`Matches requested class: ${build.class}`);
    }

    if (request.playstyle.length > 0) {
      const matches = request.playstyle.filter(p =>
        build.playstyle.includes(p.toLowerCase()) || build.tags.includes(p.toLowerCase())
      );
      if (matches.length > 0) {
        reasons.push(`Matches playstyle: ${matches.join(', ')}`);
      }
    }

    if (build.budget === 'starter' || build.budget === 'budget') {
      reasons.push('Budget friendly - works with minimal investment');
    }

    if (build.tags.includes('league_starter')) {
      reasons.push('Excellent league starter - can progress with self-found gear');
    }

    if (build.tags.includes('beginner_friendly')) {
      reasons.push('Beginner friendly - simple mechanics and forgiving gameplay');
    }

    if (build.targetStats.clearSpeed >= 8) {
      reasons.push('Fast map clear speed');
    }

    if (build.targetStats.bossKilling >= 8) {
      reasons.push('Strong boss killing capability');
    }

    if (build.targetStats.survivability >= 8) {
      reasons.push('Highly survivable - great for hardcore');
    }

    return reasons;
  }

  /**
   * Get warnings about potential issues with this build
   */
  private getWarnings(build: ParsedBuild, request: AIBuildRequest): string[] {
    const warnings: string[] = [];

    // Survivability warning for new players
    if (request.playerExperience === 'new' && build.targetStats.survivability < 6) {
      warnings.push('This build may be fragile for new players');
    }

    // Budget warning
    if (request.budget === 'starter' && build.budget === 'budget') {
      warnings.push('Some items may be slightly above starter budget');
    }

    // Boss killing warning for bossing focus
    if (request.contentFocus.includes('bossing') && build.targetStats.bossKilling < 7) {
      warnings.push('Boss killing may be slower than dedicated bossing builds');
    }

    // Clear speed warning for mapping focus
    if (request.contentFocus.includes('mapping') && build.targetStats.clearSpeed < 7) {
      warnings.push('Map clear speed is below average');
    }

    // Difficulty warning
    if (request.playerExperience === 'new' && build.difficulty !== 'beginner') {
      warnings.push(`This build has ${build.difficulty} difficulty - consider a simpler option`);
    }

    return warnings;
  }

  /**
   * Get alternative build suggestions
   */
  private getAlternatives(build: ParsedBuild, allCandidates: ParsedBuild[]): { buildId: string; reason: string }[] {
    const alternatives: { buildId: string; reason: string }[] = [];

    // Find similar builds with different main skill
    const sameClass = allCandidates.filter(b =>
      b.id !== build.id &&
      b.class === build.class &&
      b.mainSkill !== build.mainSkill
    );

    if (sameClass.length > 0) {
      const alt = sameClass[0];
      alternatives.push({
        buildId: alt.id,
        reason: `Same class with different skill: ${alt.mainSkill}`,
      });
    }

    // Find builds with higher survivability
    const tanky = allCandidates.find(b =>
      b.id !== build.id &&
      b.targetStats.survivability > build.targetStats.survivability
    );

    if (tanky) {
      alternatives.push({
        buildId: tanky.id,
        reason: 'More survivable alternative',
      });
    }

    // Find cheaper alternatives
    const cheaper = allCandidates.find(b =>
      b.id !== build.id &&
      b.budget === 'starter'
    );

    if (cheaper && build.budget !== 'starter') {
      alternatives.push({
        buildId: cheaper.id,
        reason: 'Budget-friendly alternative',
      });
    }

    return alternatives.slice(0, 3);
  }

  /**
   * Get optimal gem setup for a build
   */
  getOptimalGems(build: ParsedBuild): {
    mainSetup: ParsedSkillGem[];
    supportOptions: ParsedSkillGem[];
  } {
    const mainGem = SKILL_GEMS.find(g => g.id === build.mainSkill);
    const mainSetup: ParsedSkillGem[] = mainGem ? [mainGem] : [];

    // Find compatible support gems
    const supportOptions: ParsedSkillGem[] = [];
    if (mainGem) {
      const supports = SKILL_GEMS.filter(g => g.type === 'support');
      for (const support of supports) {
        if (this.isCompatibleSupport(mainGem, support)) {
          supportOptions.push(support);
        }
      }
    }

    return { mainSetup, supportOptions };
  }

  /**
   * Check if a support gem is compatible with a skill
   */
  private isCompatibleSupport(skill: ParsedSkillGem, support: ParsedSkillGem): boolean {
    if (!support.supportData) return false;

    const supportedTypes = support.supportData.supportedTypes.map(t => t.toLowerCase());

    // Check if skill tags match support requirements
    return skill.tags.some(tag =>
      supportedTypes.includes(tag.toLowerCase())
    );
  }

  /**
   * Get optimal equipment for a build and budget
   */
  getOptimalEquipment(build: ParsedBuild, budget: string): ParsedUniqueItem[] {
    const equipment: ParsedUniqueItem[] = [];
    const budgetMap: Record<string, number> = {
      'starter': 5,
      'budget': 20,
      'medium': 50,
      'expensive': 150,
      'unlimited': 1000,
    };

    const maxPrice = budgetMap[budget] || 50;

    // Find items that synergize with the build
    const synergies = {
      skill: build.mainSkill,
      archetype: build.playstyle[0],
      ascendancy: build.ascendancy,
    };

    const matchingItems = getUniquesBySynergy(synergies);
    const affordableItems = matchingItems.filter(item => {
      if (!item.estimatedPrice) return true;
      return item.estimatedPrice.min <= maxPrice;
    });

    return affordableItems.slice(0, 10);
  }

  /**
   * Generate AI prompt for build customization
   * This can be sent to an LLM for more detailed recommendations
   */
  generateAIPrompt(request: AIBuildRequest): string {
    const recommendations = this.recommend(request);
    const topBuild = recommendations[0]?.build;

    return `
You are a Path of Exile 2 build expert. A player is looking for a build with these preferences:

PLAYER PREFERENCES:
- Playstyle: ${request.playstyle.join(', ') || 'Any'}
- Budget: ${request.budget}
- Experience Level: ${request.playerExperience}
- Content Focus: ${request.contentFocus.join(', ') || 'General'}
- Damage Type: ${request.damageType?.join(', ') || 'Any'}
- Class Preference: ${request.class || 'Any'}
- Ascendancy Preference: ${request.ascendancy || 'Any'}
${request.requiredSkill ? `- Required Skill: ${request.requiredSkill}` : ''}
${request.avoidMechanics?.length ? `- Mechanics to Avoid: ${request.avoidMechanics.join(', ')}` : ''}

TOP RECOMMENDATION: ${topBuild?.name || 'None found'}
${topBuild ? `
- Class: ${topBuild.class} / ${topBuild.ascendancy}
- Main Skill: ${topBuild.mainSkill}
- Budget: ${topBuild.budget}
- Difficulty: ${topBuild.difficulty}
- Clear Speed: ${topBuild.targetStats.clearSpeed}/10
- Boss Killing: ${topBuild.targetStats.bossKilling}/10
- Survivability: ${topBuild.targetStats.survivability}/10
` : ''}

Please provide:
1. A detailed explanation of why this build fits the player's needs
2. Key gear priorities and what to look for
3. Leveling tips and skill progression
4. Common mistakes to avoid
5. Alternative recommendations if this doesn't quite fit

Available builds in database: ${META_BUILDS.map(b => b.name).join(', ')}
    `.trim();
  }
}

// Export singleton instance
export const buildRecommender = new BuildRecommender();

// Export convenience functions
export function recommendBuilds(request: AIBuildRequest): AIBuildRecommendation[] {
  return buildRecommender.recommend(request);
}

export function generateBuildPrompt(request: AIBuildRequest): string {
  return buildRecommender.generateAIPrompt(request);
}

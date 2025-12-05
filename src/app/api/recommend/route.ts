import { NextRequest, NextResponse } from 'next/server';
import { recommendBuilds, generateBuildPrompt } from '@/lib/ai/build-recommender';
import { AIBuildRequest } from '@/lib/parser/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const buildRequest: AIBuildRequest = {
      class: body.class,
      ascendancy: body.ascendancy,
      playstyle: body.playstyle || [],
      damageType: body.damageType,
      budget: body.budget || 'budget',
      contentFocus: body.contentFocus || [],
      playerExperience: body.playerExperience || 'casual',
      requiredSkill: body.requiredSkill,
      requiredUnique: body.requiredUnique,
      avoidMechanics: body.avoidMechanics,
      minClearSpeed: body.minClearSpeed,
      minBossKilling: body.minBossKilling,
      minSurvivability: body.minSurvivability,
    };

    // Get recommendations
    const recommendations = recommendBuilds(buildRequest);

    // Generate AI prompt for external LLM if needed
    const aiPrompt = generateBuildPrompt(buildRequest);

    return NextResponse.json({
      success: true,
      recommendations,
      aiPrompt,
      totalBuildsAnalyzed: recommendations.length,
    });
  } catch (error) {
    console.error('Recommendation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate recommendations',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Build Recommendation API',
    usage: 'POST with AIBuildRequest body',
    example: {
      playstyle: ['melee', 'physical'],
      budget: 'budget',
      contentFocus: ['mapping', 'bossing'],
      playerExperience: 'casual',
    },
  });
}

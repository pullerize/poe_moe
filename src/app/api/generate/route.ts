import { NextRequest, NextResponse } from 'next/server';
import {
  generateBuildWithAI,
  generateQuickBuild,
  analyzeBuild,
  compareBuilds,
  ChatMessage
} from '@/lib/ai/gemini-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, ...params } = body;

    let result;

    switch (action) {
      case 'chat':
        // Free-form chat with AI
        result = await generateBuildWithAI({
          prompt: params.prompt,
          chatHistory: params.chatHistory as ChatMessage[],
        });
        break;

      case 'quick-build':
        // Generate a quick build based on parameters
        result = await generateQuickBuild({
          playstyle: params.playstyle,
          budget: params.budget,
          experience: params.experience,
          preferences: params.preferences,
        });
        break;

      case 'analyze':
        // Analyze an existing build
        result = await analyzeBuild(params.buildDescription);
        break;

      case 'compare':
        // Compare two builds
        result = await compareBuilds(params.build1, params.build2);
        break;

      default:
        // Default to chat mode
        result = await generateBuildWithAI({
          prompt: params.prompt || params.message,
          chatHistory: params.chatHistory,
        });
    }

    if (result.success) {
      return NextResponse.json({
        success: true,
        response: result.response,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('AI Generation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'PoE2 AI Build Generator API',
    version: '1.0',
    actions: [
      {
        action: 'chat',
        description: 'Free-form chat with AI about builds',
        params: ['prompt', 'chatHistory (optional)'],
      },
      {
        action: 'quick-build',
        description: 'Generate a complete build based on preferences',
        params: ['playstyle', 'budget', 'experience', 'preferences (optional)'],
      },
      {
        action: 'analyze',
        description: 'Analyze and improve an existing build',
        params: ['buildDescription'],
      },
      {
        action: 'compare',
        description: 'Compare two builds',
        params: ['build1', 'build2'],
      },
    ],
    examples: {
      chat: {
        action: 'chat',
        prompt: 'Какой билд лучше для новичка на старте лиги?',
      },
      quickBuild: {
        action: 'quick-build',
        playstyle: 'melee',
        budget: 'budget',
        experience: 'beginner',
      },
    },
  });
}

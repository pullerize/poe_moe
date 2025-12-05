import { GoogleGenerativeAI } from '@google/generative-ai';
import { SKILL_GEMS } from '../data/skill-gems';
import { UNIQUE_ITEMS } from '../data/unique-items';
import { META_BUILDS } from '../data/meta-builds';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSyCWaolskIA-pQVz2-Mul4qmcCidZxAd4mQ');

// Build context from our data
function buildGameContext(): string {
  // Skill gems summary
  const activeGems = SKILL_GEMS.filter(g => g.type === 'active').map(g => ({
    name: g.name,
    tags: g.tags,
    attribute: g.attribute,
    description: g.description,
  }));

  const supportGems = SKILL_GEMS.filter(g => g.type === 'support').map(g => ({
    name: g.name,
    tags: g.tags,
    attribute: g.attribute,
    description: g.description,
  }));

  // Unique items summary
  const uniquesSummary = UNIQUE_ITEMS.map(u => ({
    name: u.name,
    category: u.category,
    itemClass: u.itemClass,
    mods: u.explicits?.slice(0, 3).map(e => e.text) || [],
    synergies: u.synergies,
  }));

  // Meta builds summary
  const buildsSummary = META_BUILDS.map(b => ({
    name: b.name,
    class: b.class,
    ascendancy: b.ascendancy,
    mainSkill: b.mainSkill,
    budget: b.budget,
    difficulty: b.difficulty,
    tags: b.tags,
    stats: b.targetStats,
  }));

  return `
=== PATH OF EXILE 2 GAME DATA (Patch 0.3.0) ===

== AVAILABLE ACTIVE SKILL GEMS (${activeGems.length}) ==
${JSON.stringify(activeGems, null, 2)}

== AVAILABLE SUPPORT GEMS (${supportGems.length}) ==
${JSON.stringify(supportGems, null, 2)}

== UNIQUE ITEMS DATABASE (${uniquesSummary.length}) ==
${JSON.stringify(uniquesSummary, null, 2)}

== META BUILDS REFERENCE (${buildsSummary.length}) ==
${JSON.stringify(buildsSummary, null, 2)}

== POE2 CLASSES AND ASCENDANCIES ==
- Warrior: Titan (tank/melee), Warbringer (bleed/rage)
- Ranger: Deadeye (projectiles/crit), Pathfinder (flasks/poison)
- Witch: Infernalist (fire/ignite), Lich (minions/cold)
- Sorceress: Stormweaver (lightning/spell), Chronomancer (time/utility)
- Mercenary: Witchhunter (crossbow/holy), Gemling Legionnaire (gems/tech)
- Monk: Invoker (unarmed/elements), Acolyte of Chayula (chaos/dodge)
- Huntress: (bow/beast)

== POE2 MECHANICS ==
- 6 gem sockets per item (not linked like PoE1)
- Support gems socket directly into skill gems
- Each skill can have up to 5 support gems
- Spirit resource for reservations
- No more auras like PoE1, different reservation system
- Dodge/Block/Armour/Evasion/Energy Shield defenses
- Ailments: Ignite, Shock, Chill, Freeze, Poison, Bleed
`;
}

const SYSTEM_PROMPT = `You are an expert Path of Exile 2 build advisor and theorycrafler. You have deep knowledge of:
- All skill gems and their synergies
- Unique items and their build-enabling properties
- Passive tree optimization
- Defensive layering and damage scaling
- Budget considerations and progression paths
- Current meta and off-meta build strategies

Your role is to help players create, optimize, and understand builds for PoE2.

IMPORTANT RULES:
1. Always provide specific, actionable advice
2. Consider the player's budget and experience level
3. Explain WHY certain choices are made
4. Suggest alternatives when possible
5. Use the actual game data provided to you
6. Format responses in clear sections with headers
7. Respond in the same language as the user's query (Russian if they write in Russian)

When generating a complete build, include:
- Class and Ascendancy choice with reasoning
- Main skill and key support gems
- Important unique items (with budget alternatives)
- Key passive tree priorities
- Leveling tips
- Pros and Cons
- Estimated budget tier

${buildGameContext()}
`;

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface GenerateBuildRequest {
  prompt: string;
  chatHistory?: ChatMessage[];
}

export interface GenerateBuildResponse {
  success: boolean;
  response?: string;
  error?: string;
}

export async function generateBuildWithAI(request: GenerateBuildRequest): Promise<GenerateBuildResponse> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    // Build chat history
    const history = request.chatHistory?.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    })) || [];

    // Start chat with system context
    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: 'You are a PoE2 build expert. Here is your context and rules:' }],
        },
        {
          role: 'model',
          parts: [{ text: SYSTEM_PROMPT }],
        },
        ...history,
      ],
      generationConfig: {
        maxOutputTokens: 4096,
        temperature: 0.7,
      },
    });

    // Send user message
    const result = await chat.sendMessage(request.prompt);
    const response = result.response.text();

    return {
      success: true,
      response,
    };
  } catch (error) {
    console.error('Gemini API error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate build',
    };
  }
}

// Quick build generation with structured output
export async function generateQuickBuild(params: {
  playstyle: string;
  budget: string;
  experience: string;
  preferences?: string;
}): Promise<GenerateBuildResponse> {
  const prompt = `
Создай готовый билд для Path of Exile 2 со следующими параметрами:

**Стиль игры:** ${params.playstyle}
**Бюджет:** ${params.budget}
**Опыт игрока:** ${params.experience}
${params.preferences ? `**Дополнительные пожелания:** ${params.preferences}` : ''}

Предоставь полный билд в следующем формате:

## Название билда

### Класс и Асценданция
[Выбор класса и почему]

### Основной скилл
[Главный скилл + 5 саппортов]

### Дополнительные скиллы
[Ауры, тотемы, движение и т.д.]

### Ключевые уникальные предметы
[Обязательные уники и бюджетные альтернативы]

### Приоритеты пассивного дерева
[Что брать в первую очередь]

### Гайд по прокачке
[Краткие советы от 1 до 60+ уровня]

### Плюсы и минусы
[Честная оценка билда]

### Бюджет и сложность
[Примерная стоимость и уровень сложности]
`;

  return generateBuildWithAI({ prompt });
}

// Analyze existing build
export async function analyzeBuild(buildDescription: string): Promise<GenerateBuildResponse> {
  const prompt = `
Проанализируй следующий билд и дай рекомендации по улучшению:

${buildDescription}

Проверь:
1. Синергию между скиллами и саппортами
2. Оптимальность выбора уникальных предметов
3. Защитные слои (life, armour, evasion, block и т.д.)
4. Возможные узкие места в билде
5. Что можно улучшить с минимальными затратами
6. Что можно улучшить с большим бюджетом

Дай конкретные рекомендации с объяснениями.
`;

  return generateBuildWithAI({ prompt });
}

// Compare builds
export async function compareBuilds(build1: string, build2: string): Promise<GenerateBuildResponse> {
  const prompt = `
Сравни два билда для Path of Exile 2:

**Билд 1:**
${build1}

**Билд 2:**
${build2}

Сравни по критериям:
1. Clear Speed (скорость прохождения карт)
2. Boss Killing (убийство боссов)
3. Survivability (выживаемость)
4. Бюджет и доступность
5. Сложность игры
6. Масштабирование с инвестициями

Дай рекомендацию, какой билд лучше подойдет для разных целей.
`;

  return generateBuildWithAI({ prompt });
}

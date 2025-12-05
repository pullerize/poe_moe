/**
 * Complete skill gems database from poe2db.tw
 * All active and support gems for Path of Exile 2
 * Last updated: Patch 0.3.0
 */

export interface SkillGem {
  id: string;
  name: string;
  nameRu?: string;
  type: 'active' | 'support';
  attribute: 'strength' | 'dexterity' | 'intelligence' | 'hybrid';
  tags: string[];
  description: string;
  levelReq: number;
  manaCost?: number;
  damageEffectiveness?: number;
  critChance?: number;
  attackSpeed?: number;
  castTime?: number;
}

// ===================== ACTIVE SKILL GEMS =====================

export const ACTIVE_GEMS: SkillGem[] = [
  // === STRENGTH (RED) - Melee ===
  { id: 'boneshatter', name: 'Boneshatter', nameRu: 'Сокрушение костей', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Slam', 'Physical', 'Stun'], description: 'Slam dealing increased damage to stunned enemies', levelReq: 1, manaCost: 6, damageEffectiveness: 150, critChance: 5 },
  { id: 'ground_slam', name: 'Ground Slam', nameRu: 'Удар по земле', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Slam', 'Physical'], description: 'Slam creating a wave of force', levelReq: 1, manaCost: 5, damageEffectiveness: 130, critChance: 5 },
  { id: 'sunder', name: 'Sunder', nameRu: 'Раскол', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Slam', 'Physical'], description: 'Attack creating a traveling wave', levelReq: 12, manaCost: 8, damageEffectiveness: 160, critChance: 5 },
  { id: 'lacerate', name: 'Lacerate', nameRu: 'Рассечение', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Physical', 'Bleed'], description: 'Two quick slashes with bleed chance', levelReq: 4, manaCost: 6, damageEffectiveness: 95, critChance: 5 },
  { id: 'cleave', name: 'Cleave', nameRu: 'Рассекающий удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Physical'], description: 'Wide sweeping attack', levelReq: 1, manaCost: 5, damageEffectiveness: 120, critChance: 5 },
  { id: 'sweep', name: 'Sweep', nameRu: 'Взмах', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Physical'], description: '360 degree attack', levelReq: 12, manaCost: 8, damageEffectiveness: 135, critChance: 5 },
  { id: 'earthquake', name: 'Earthquake', nameRu: 'Землетрясение', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Slam', 'Physical', 'Duration'], description: 'Slam causing delayed aftershock', levelReq: 28, manaCost: 12, damageEffectiveness: 180, critChance: 5 },
  { id: 'heavy_strike', name: 'Heavy Strike', nameRu: 'Тяжелый удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'Physical', 'Single Target'], description: 'Powerful single target strike', levelReq: 1, manaCost: 5, damageEffectiveness: 200, critChance: 5 },
  { id: 'double_strike', name: 'Double Strike', nameRu: 'Двойной удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'Physical', 'Single Target'], description: 'Two rapid strikes', levelReq: 1, manaCost: 5, damageEffectiveness: 90, critChance: 5, attackSpeed: 1.2 },
  { id: 'molten_strike', name: 'Molten Strike', nameRu: 'Огненный удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'Fire', 'Projectile', 'AoE'], description: 'Strike releasing fire projectiles', levelReq: 1, manaCost: 6, damageEffectiveness: 130, critChance: 5 },
  { id: 'infernal_blow', name: 'Infernal Blow', nameRu: 'Адский удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'Fire', 'AoE'], description: 'Fire attack with corpse explosion', levelReq: 12, manaCost: 8, damageEffectiveness: 150, critChance: 5 },
  { id: 'tectonic_slam', name: 'Tectonic Slam', nameRu: 'Тектонический удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'AoE', 'Slam', 'Fire'], description: 'Fiery slam attack', levelReq: 28, manaCost: 10, damageEffectiveness: 170, critChance: 5 },
  { id: 'shield_charge', name: 'Shield Charge', nameRu: 'Рывок со щитом', type: 'active', attribute: 'strength', tags: ['Movement', 'Attack', 'AoE', 'Physical'], description: 'Charge at enemies with shield', levelReq: 10, manaCost: 8, damageEffectiveness: 100, critChance: 5 },
  { id: 'leap_slam', name: 'Leap Slam', nameRu: 'Прыжок', type: 'active', attribute: 'strength', tags: ['Movement', 'Attack', 'AoE', 'Slam', 'Physical'], description: 'Leap and slam', levelReq: 10, manaCost: 10, damageEffectiveness: 100, critChance: 5 },
  { id: 'vigilant_strike', name: 'Vigilant Strike', nameRu: 'Бдительный удар', type: 'active', attribute: 'strength', tags: ['Melee', 'Attack', 'Physical', 'Single Target'], description: 'Defensive strike granting fortify', levelReq: 12, manaCost: 6, damageEffectiveness: 180, critChance: 5 },
  { id: 'warlords_mark', name: "Warlord's Mark", nameRu: 'Метка полководца', type: 'active', attribute: 'strength', tags: ['Curse', 'Spell', 'AoE', 'Duration'], description: 'Curse granting life/mana leech', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'punishment', name: 'Punishment', nameRu: 'Наказание', type: 'active', attribute: 'strength', tags: ['Curse', 'Spell', 'AoE', 'Duration'], description: 'Curse causing enemies to take more damage when hit', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'ancestral_protector', name: 'Ancestral Protector', nameRu: 'Тотем предков', type: 'active', attribute: 'strength', tags: ['Totem', 'Attack', 'Melee'], description: 'Totem that attacks and boosts attack speed', levelReq: 4, manaCost: 10 },
  { id: 'ancestral_warchief', name: 'Ancestral Warchief', nameRu: 'Вождь предков', type: 'active', attribute: 'strength', tags: ['Totem', 'Attack', 'Melee', 'AoE'], description: 'Totem with powerful slam attacks', levelReq: 28, manaCost: 15 },
  { id: 'rallying_cry', name: 'Rallying Cry', nameRu: 'Боевой клич', type: 'active', attribute: 'strength', tags: ['Warcry', 'AoE', 'Duration'], description: 'Warcry granting damage bonus', levelReq: 12, manaCost: 0 },
  { id: 'enduring_cry', name: 'Enduring Cry', nameRu: 'Клич выносливости', type: 'active', attribute: 'strength', tags: ['Warcry', 'AoE'], description: 'Warcry granting endurance charges', levelReq: 16, manaCost: 0 },
  { id: 'intimidating_cry', name: 'Intimidating Cry', nameRu: 'Устрашающий клич', type: 'active', attribute: 'strength', tags: ['Warcry', 'AoE'], description: 'Warcry intimidating enemies', levelReq: 24, manaCost: 0 },

  // === DEXTERITY (GREEN) - Ranged/Evasion ===
  { id: 'lightning_arrow', name: 'Lightning Arrow', nameRu: 'Молниевая стрела', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'AoE', 'Lightning', 'Projectile'], description: 'Fire arrow that splits into lightning', levelReq: 12, manaCost: 8, damageEffectiveness: 130, critChance: 6 },
  { id: 'split_arrow', name: 'Split Arrow', nameRu: 'Расщепленная стрела', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Projectile', 'Physical'], description: 'Fire multiple arrows', levelReq: 1, manaCost: 6, damageEffectiveness: 100, critChance: 6 },
  { id: 'rain_of_arrows', name: 'Rain of Arrows', nameRu: 'Дождь стрел', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'AoE', 'Projectile', 'Physical'], description: 'Rain arrows on an area', levelReq: 12, manaCost: 10, damageEffectiveness: 90, critChance: 6 },
  { id: 'barrage', name: 'Barrage', nameRu: 'Шквал', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Projectile', 'Physical'], description: 'Fire arrows in succession', levelReq: 12, manaCost: 8, damageEffectiveness: 50, critChance: 6 },
  { id: 'ice_shot', name: 'Ice Shot', nameRu: 'Ледяной выстрел', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Cold', 'Projectile', 'AoE'], description: 'Fire arrow that chills', levelReq: 1, manaCost: 6, damageEffectiveness: 120, critChance: 6 },
  { id: 'burning_arrow', name: 'Burning Arrow', nameRu: 'Горящая стрела', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Fire', 'Projectile'], description: 'Fire arrow with ignite chance', levelReq: 1, manaCost: 5, damageEffectiveness: 140, critChance: 6 },
  { id: 'caustic_arrow', name: 'Caustic Arrow', nameRu: 'Едкая стрела', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Chaos', 'AoE', 'DoT', 'Projectile'], description: 'Creates caustic ground', levelReq: 4, manaCost: 7, damageEffectiveness: 80, critChance: 6 },
  { id: 'toxic_rain', name: 'Toxic Rain', nameRu: 'Ядовитый дождь', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Chaos', 'AoE', 'DoT', 'Projectile'], description: 'Rain pods that deal chaos DoT', levelReq: 12, manaCost: 10, damageEffectiveness: 70, critChance: 6 },
  { id: 'puncture', name: 'Puncture', nameRu: 'Прокол', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Physical', 'Bleed', 'Projectile'], description: 'Attack causing heavy bleed', levelReq: 4, manaCost: 6, damageEffectiveness: 115, critChance: 6 },
  { id: 'tornado_shot', name: 'Tornado Shot', nameRu: 'Стрела торнадо', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Attack', 'Projectile', 'Physical', 'AoE'], description: 'Fire arrow creating secondary projectiles', levelReq: 28, manaCost: 10, damageEffectiveness: 90, critChance: 6 },
  { id: 'viper_strike', name: 'Viper Strike', nameRu: 'Укус гадюки', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'Chaos', 'Poison'], description: 'Melee attack with poison', levelReq: 1, manaCost: 5, damageEffectiveness: 110, critChance: 6 },
  { id: 'cobra_lash', name: 'Cobra Lash', nameRu: 'Бросок кобры', type: 'active', attribute: 'dexterity', tags: ['Attack', 'Chaos', 'Projectile', 'Chain', 'Poison'], description: 'Throw projectile that chains', levelReq: 12, manaCost: 7, damageEffectiveness: 90, critChance: 6 },
  { id: 'spectral_throw', name: 'Spectral Throw', nameRu: 'Призрачный бросок', type: 'active', attribute: 'dexterity', tags: ['Attack', 'Projectile', 'Physical'], description: 'Throw spectral copy of weapon', levelReq: 1, manaCost: 7, damageEffectiveness: 80, critChance: 6 },
  { id: 'whirling_blades', name: 'Whirling Blades', nameRu: 'Вихрь клинков', type: 'active', attribute: 'dexterity', tags: ['Movement', 'Attack', 'Melee'], description: 'Dash through enemies', levelReq: 10, manaCost: 8, damageEffectiveness: 60, critChance: 5 },
  { id: 'flicker_strike', name: 'Flicker Strike', nameRu: 'Мерцающий удар', type: 'active', attribute: 'dexterity', tags: ['Movement', 'Attack', 'Melee', 'Physical'], description: 'Teleport strike consuming frenzy', levelReq: 10, manaCost: 10, damageEffectiveness: 142, critChance: 5 },
  { id: 'blade_flurry', name: 'Blade Flurry', nameRu: 'Шквал клинков', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'AoE', 'Channel', 'Physical'], description: 'Channel rapid slashes', levelReq: 28, manaCost: 4, damageEffectiveness: 60, critChance: 6 },
  { id: 'cyclone', name: 'Cyclone', nameRu: 'Циклон', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'AoE', 'Channel', 'Movement', 'Physical'], description: 'Spin while moving', levelReq: 28, manaCost: 3, damageEffectiveness: 60, critChance: 5 },
  { id: 'reave', name: 'Reave', nameRu: 'Жатва', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'AoE', 'Physical'], description: 'Sweeping attack building stacks', levelReq: 12, manaCost: 6, damageEffectiveness: 115, critChance: 6 },
  { id: 'dual_strike', name: 'Dual Strike', nameRu: 'Парный удар', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'Physical', 'Dual Wield'], description: 'Strike with both weapons', levelReq: 1, manaCost: 5, damageEffectiveness: 100, critChance: 5 },
  { id: 'frost_blades', name: 'Frost Blades', nameRu: 'Ледяные клинки', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'Cold', 'Projectile'], description: 'Strike releasing cold projectiles', levelReq: 1, manaCost: 6, damageEffectiveness: 120, critChance: 6 },
  { id: 'wild_strike', name: 'Wild Strike', nameRu: 'Дикий удар', type: 'active', attribute: 'dexterity', tags: ['Melee', 'Attack', 'Elemental', 'AoE', 'Chain', 'Projectile'], description: 'Random elemental attack', levelReq: 28, manaCost: 8, damageEffectiveness: 110, critChance: 6 },
  { id: 'bear_trap', name: 'Bear Trap', nameRu: 'Медвежий капкан', type: 'active', attribute: 'dexterity', tags: ['Trap', 'Physical', 'Duration'], description: 'Trap that immobilizes', levelReq: 4, manaCost: 10, damageEffectiveness: 200 },
  { id: 'explosive_trap', name: 'Explosive Trap', nameRu: 'Взрывной капкан', type: 'active', attribute: 'dexterity', tags: ['Trap', 'AoE', 'Fire'], description: 'Fire damage trap', levelReq: 12, manaCost: 12, damageEffectiveness: 150 },
  { id: 'mirror_arrow', name: 'Mirror Arrow', nameRu: 'Зеркальная стрела', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Minion', 'Duration'], description: 'Create clone that fires arrows', levelReq: 10, manaCost: 15 },
  { id: 'blink_arrow', name: 'Blink Arrow', nameRu: 'Стрела переноса', type: 'active', attribute: 'dexterity', tags: ['Bow', 'Movement', 'Minion', 'Duration'], description: 'Teleport and leave clone', levelReq: 10, manaCost: 14 },
  { id: 'grace', name: 'Grace', nameRu: 'Грация', type: 'active', attribute: 'dexterity', tags: ['Aura', 'Evasion'], description: 'Aura granting evasion', levelReq: 24, manaCost: 50 },
  { id: 'haste', name: 'Haste', nameRu: 'Ускорение', type: 'active', attribute: 'dexterity', tags: ['Aura', 'Speed'], description: 'Aura granting speed', levelReq: 24, manaCost: 50 },

  // === INTELLIGENCE (BLUE) - Spells ===
  { id: 'spark', name: 'Spark', nameRu: 'Искра', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Lightning', 'Projectile', 'Duration'], description: 'Release bouncing lightning', levelReq: 1, manaCost: 8, damageEffectiveness: 60, critChance: 5, castTime: 0.65 },
  { id: 'arc', name: 'Arc', nameRu: 'Дуга', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Lightning', 'Chain'], description: 'Lightning that chains between enemies', levelReq: 12, manaCost: 10, damageEffectiveness: 80, critChance: 5, castTime: 0.7 },
  { id: 'ball_lightning', name: 'Ball Lightning', nameRu: 'Шаровая молния', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Lightning', 'Projectile', 'AoE'], description: 'Slow moving lightning orb', levelReq: 28, manaCost: 15, damageEffectiveness: 50, critChance: 5, castTime: 0.75 },
  { id: 'storm_call', name: 'Storm Call', nameRu: 'Призыв бури', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Lightning', 'AoE', 'Duration'], description: 'Mark locations for lightning strikes', levelReq: 12, manaCost: 10, damageEffectiveness: 120, critChance: 5, castTime: 0.5 },
  { id: 'lightning_warp', name: 'Lightning Warp', nameRu: 'Грозовой перенос', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Movement', 'Lightning', 'AoE'], description: 'Teleport dealing lightning damage', levelReq: 10, manaCost: 18, damageEffectiveness: 80, castTime: 1.0 },
  { id: 'shock_nova', name: 'Shock Nova', nameRu: 'Шоковая волна', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Lightning', 'AoE'], description: 'Expanding ring of lightning', levelReq: 28, manaCost: 14, damageEffectiveness: 100, critChance: 6, castTime: 0.75 },
  { id: 'fireball', name: 'Fireball', nameRu: 'Огненный шар', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Fire', 'Projectile', 'AoE'], description: 'Throw exploding fireball', levelReq: 1, manaCost: 8, damageEffectiveness: 240, critChance: 6, castTime: 0.75 },
  { id: 'fire_trap', name: 'Fire Trap', nameRu: 'Огненный капкан', type: 'active', attribute: 'intelligence', tags: ['Trap', 'Fire', 'AoE', 'DoT'], description: 'Trap creating burning ground', levelReq: 12, manaCost: 12, damageEffectiveness: 120, castTime: 0.5 },
  { id: 'flameblast', name: 'Flameblast', nameRu: 'Огненный взрыв', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Fire', 'AoE', 'Channel'], description: 'Channeled fire explosion', levelReq: 28, manaCost: 12, damageEffectiveness: 50, critChance: 5, castTime: 0.2 },
  { id: 'incinerate', name: 'Incinerate', nameRu: 'Испепеление', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Fire', 'Channel', 'AoE'], description: 'Channel stream of fire', levelReq: 12, manaCost: 3, damageEffectiveness: 30, critChance: 5 },
  { id: 'flame_surge', name: 'Flame Surge', nameRu: 'Волна огня', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Fire', 'AoE'], description: 'Fire wave on burning enemies', levelReq: 12, manaCost: 8, damageEffectiveness: 120, critChance: 6, castTime: 0.5 },
  { id: 'blazing_salvo', name: 'Blazing Salvo', nameRu: 'Пылающий залп', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Fire', 'Projectile', 'AoE'], description: 'Multiple fire projectiles', levelReq: 12, manaCost: 10, damageEffectiveness: 70, critChance: 6, castTime: 0.6 },
  { id: 'ice_nova', name: 'Ice Nova', nameRu: 'Ледяная волна', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'AoE'], description: 'Expanding ring of cold', levelReq: 12, manaCost: 10, damageEffectiveness: 100, critChance: 6, castTime: 0.7 },
  { id: 'frost_bolt', name: 'Frostbolt', nameRu: 'Ледяная стрела', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'Projectile'], description: 'Slow cold projectile', levelReq: 1, manaCost: 8, damageEffectiveness: 180, critChance: 6, castTime: 0.75 },
  { id: 'freezing_pulse', name: 'Freezing Pulse', nameRu: 'Морозный импульс', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'Projectile'], description: 'Short range cold projectile', levelReq: 1, manaCost: 7, damageEffectiveness: 165, critChance: 6, castTime: 0.65 },
  { id: 'cold_snap', name: 'Cold Snap', nameRu: 'Холодный щелчок', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'AoE', 'DoT'], description: 'Cold explosion with chill ground', levelReq: 16, manaCost: 12, damageEffectiveness: 130, critChance: 5, castTime: 0.85 },
  { id: 'glacial_cascade', name: 'Glacial Cascade', nameRu: 'Ледяной каскад', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'AoE', 'Physical'], description: 'Bursts of ice in a line', levelReq: 28, manaCost: 14, damageEffectiveness: 60, critChance: 5, castTime: 0.6 },
  { id: 'arctic_breath', name: 'Arctic Breath', nameRu: 'Ледяное дыхание', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'Projectile', 'AoE', 'DoT'], description: 'Cold projectile leaving chilled ground', levelReq: 12, manaCost: 10, damageEffectiveness: 150, critChance: 6, castTime: 0.7 },
  { id: 'winter_orb', name: 'Winter Orb', nameRu: 'Зимняя сфера', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Cold', 'Channel', 'Projectile', 'Duration'], description: 'Orbiting cold projectiles', levelReq: 28, manaCost: 4, damageEffectiveness: 50, critChance: 6 },
  { id: 'essence_drain', name: 'Essence Drain', nameRu: 'Похищение сущности', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Chaos', 'DoT', 'Projectile'], description: 'Chaos DoT with life regen', levelReq: 12, manaCost: 10, damageEffectiveness: 70, critChance: 5, castTime: 0.7 },
  { id: 'contagion', name: 'Contagion', nameRu: 'Зараза', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Chaos', 'AoE', 'DoT'], description: 'Spreading chaos DoT', levelReq: 4, manaCost: 8, damageEffectiveness: 30, castTime: 0.6 },
  { id: 'blight', name: 'Blight', nameRu: 'Скверна', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Chaos', 'Channel', 'AoE', 'DoT'], description: 'Channeled chaos tendrils', levelReq: 1, manaCost: 3, damageEffectiveness: 20, castTime: 0.3 },
  { id: 'soulrend', name: 'Soulrend', nameRu: 'Раздиратель душ', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Chaos', 'Projectile', 'DoT'], description: 'Chaos projectile with leech', levelReq: 28, manaCost: 12, damageEffectiveness: 90, critChance: 6, castTime: 0.6 },
  { id: 'dark_pact', name: 'Dark Pact', nameRu: 'Темный договор', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Chaos', 'AoE'], description: 'Sacrifice life for chaos damage', levelReq: 28, manaCost: 10, damageEffectiveness: 170, critChance: 5, castTime: 0.5 },
  { id: 'raise_zombie', name: 'Raise Zombie', nameRu: 'Поднять зомби', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Minion'], description: 'Raise zombie minions', levelReq: 1, manaCost: 20, castTime: 0.85 },
  { id: 'summon_skeleton', name: 'Summon Skeleton', nameRu: 'Призвать скелетов', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Minion'], description: 'Summon skeleton minions', levelReq: 1, manaCost: 5, castTime: 0.5 },
  { id: 'summon_raging_spirit', name: 'Summon Raging Spirit', nameRu: 'Призыв яростного духа', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Minion', 'Fire', 'Duration'], description: 'Summon flying fire spirits', levelReq: 4, manaCost: 5, castTime: 0.5 },
  { id: 'raise_spectre', name: 'Raise Spectre', nameRu: 'Поднять призрак', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Minion'], description: 'Raise monster as spectre', levelReq: 28, manaCost: 30, castTime: 0.85 },
  { id: 'animate_weapon', name: 'Animate Weapon', nameRu: 'Оживление оружия', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Minion', 'Duration'], description: 'Animate weapons to fight', levelReq: 4, manaCost: 7, castTime: 0.6 },
  { id: 'summon_golem', name: 'Summon Stone Golem', nameRu: 'Призыв каменного голема', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Minion', 'Golem'], description: 'Summon stone golem', levelReq: 34, manaCost: 30, castTime: 1.0 },
  { id: 'discipline', name: 'Discipline', nameRu: 'Дисциплина', type: 'active', attribute: 'intelligence', tags: ['Aura', 'Energy Shield'], description: 'Aura granting energy shield', levelReq: 24, manaCost: 50 },
  { id: 'clarity', name: 'Clarity', nameRu: 'Ясность', type: 'active', attribute: 'intelligence', tags: ['Aura', 'Mana'], description: 'Aura granting mana regen', levelReq: 10, manaCost: 30 },
  { id: 'zealotry', name: 'Zealotry', nameRu: 'Рвение', type: 'active', attribute: 'intelligence', tags: ['Aura', 'Spell', 'Critical'], description: 'Aura granting spell damage and crit', levelReq: 24, manaCost: 50 },
  { id: 'wrath', name: 'Wrath', nameRu: 'Гнев', type: 'active', attribute: 'intelligence', tags: ['Aura', 'Lightning'], description: 'Aura adding lightning damage', levelReq: 24, manaCost: 50 },
  { id: 'anger', name: 'Anger', nameRu: 'Ярость', type: 'active', attribute: 'intelligence', tags: ['Aura', 'Fire'], description: 'Aura adding fire damage', levelReq: 24, manaCost: 50 },
  { id: 'hatred', name: 'Hatred', nameRu: 'Ненависть', type: 'active', attribute: 'intelligence', tags: ['Aura', 'Cold'], description: 'Aura adding cold damage', levelReq: 24, manaCost: 50 },
  { id: 'conductivity', name: 'Conductivity', nameRu: 'Проводимость', type: 'active', attribute: 'intelligence', tags: ['Curse', 'Spell', 'AoE', 'Lightning'], description: 'Curse lowering lightning resistance', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'flammability', name: 'Flammability', nameRu: 'Воспламеняемость', type: 'active', attribute: 'intelligence', tags: ['Curse', 'Spell', 'AoE', 'Fire'], description: 'Curse lowering fire resistance', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'frostbite', name: 'Frostbite', nameRu: 'Обморожение', type: 'active', attribute: 'intelligence', tags: ['Curse', 'Spell', 'AoE', 'Cold'], description: 'Curse lowering cold resistance', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'despair', name: 'Despair', nameRu: 'Отчаяние', type: 'active', attribute: 'intelligence', tags: ['Curse', 'Spell', 'AoE', 'Chaos'], description: 'Curse lowering chaos resistance', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'temporal_chains', name: 'Temporal Chains', nameRu: 'Оковы времени', type: 'active', attribute: 'intelligence', tags: ['Curse', 'Spell', 'AoE', 'Duration'], description: 'Curse slowing enemies', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'enfeeble', name: 'Enfeeble', nameRu: 'Ослабление', type: 'active', attribute: 'intelligence', tags: ['Curse', 'Spell', 'AoE'], description: 'Curse reducing enemy damage', levelReq: 24, manaCost: 20, castTime: 0.5 },
  { id: 'flame_dash', name: 'Flame Dash', nameRu: 'Огненный рывок', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Movement', 'Fire', 'AoE'], description: 'Dash leaving fire trail', levelReq: 10, manaCost: 12, damageEffectiveness: 80, castTime: 0.5 },
  { id: 'frostblink', name: 'Frostblink', nameRu: 'Морозный перенос', type: 'active', attribute: 'intelligence', tags: ['Spell', 'Movement', 'Cold', 'AoE'], description: 'Short range cold teleport', levelReq: 4, manaCost: 8, damageEffectiveness: 60, castTime: 0.5 },

  // === CROSSBOW (MERCENARY) ===
  { id: 'power_shot', name: 'Power Shot', nameRu: 'Мощный выстрел', type: 'active', attribute: 'hybrid', tags: ['Crossbow', 'Attack', 'Projectile', 'Physical'], description: 'Powerful crossbow shot', levelReq: 1, manaCost: 6, damageEffectiveness: 180, critChance: 6 },
  { id: 'armour_piercing_shot', name: 'Armour Piercing Shot', nameRu: 'Бронебойный выстрел', type: 'active', attribute: 'hybrid', tags: ['Crossbow', 'Attack', 'Projectile', 'Physical', 'Pierce'], description: 'Piercing crossbow bolt', levelReq: 12, manaCost: 8, damageEffectiveness: 150, critChance: 6 },
  { id: 'explosive_shot', name: 'Explosive Shot', nameRu: 'Взрывной выстрел', type: 'active', attribute: 'hybrid', tags: ['Crossbow', 'Attack', 'Projectile', 'Fire', 'AoE'], description: 'Explosive crossbow bolt', levelReq: 12, manaCost: 10, damageEffectiveness: 120, critChance: 5 },
  { id: 'rapid_shot', name: 'Rapid Shot', nameRu: 'Быстрый выстрел', type: 'active', attribute: 'hybrid', tags: ['Crossbow', 'Attack', 'Projectile', 'Physical'], description: 'Rapid fire crossbow', levelReq: 4, manaCost: 4, damageEffectiveness: 80, critChance: 6, attackSpeed: 1.5 },

  // === UNARMED (MONK) ===
  { id: 'palm_strike', name: 'Palm Strike', nameRu: 'Удар ладонью', type: 'active', attribute: 'hybrid', tags: ['Unarmed', 'Attack', 'Melee', 'Physical'], description: 'Unarmed palm strike', levelReq: 1, manaCost: 5, damageEffectiveness: 140, critChance: 5 },
  { id: 'whirlwind_kick', name: 'Whirlwind Kick', nameRu: 'Удар вихря', type: 'active', attribute: 'hybrid', tags: ['Unarmed', 'Attack', 'Melee', 'AoE', 'Physical'], description: 'Spinning kick attack', levelReq: 12, manaCost: 8, damageEffectiveness: 110, critChance: 5 },
  { id: 'falling_thunder', name: 'Falling Thunder', nameRu: 'Падающий гром', type: 'active', attribute: 'hybrid', tags: ['Unarmed', 'Attack', 'Melee', 'AoE', 'Lightning'], description: 'Aerial slam with lightning', levelReq: 28, manaCost: 12, damageEffectiveness: 160, critChance: 6 },
  { id: 'tempest_flurry', name: 'Tempest Flurry', nameRu: 'Буря ударов', type: 'active', attribute: 'hybrid', tags: ['Unarmed', 'Attack', 'Melee', 'Physical', 'Channel'], description: 'Rapid unarmed combo', levelReq: 12, manaCost: 3, damageEffectiveness: 50, critChance: 5 },
];

// ===================== SUPPORT GEMS =====================

export const SUPPORT_GEMS: SkillGem[] = [
  // === DAMAGE SUPPORTS ===
  { id: 'added_fire_damage', name: 'Added Fire Damage', nameRu: 'Добавлено урон огнем', type: 'support', attribute: 'strength', tags: ['Fire', 'Damage'], description: 'Adds fire damage based on physical', levelReq: 8 },
  { id: 'added_cold_damage', name: 'Added Cold Damage', nameRu: 'Добавленный урон холодом', type: 'support', attribute: 'dexterity', tags: ['Cold', 'Damage'], description: 'Adds cold damage to attacks', levelReq: 8 },
  { id: 'added_lightning_damage', name: 'Added Lightning Damage', nameRu: 'Добавленный урон молнией', type: 'support', attribute: 'intelligence', tags: ['Lightning', 'Damage'], description: 'Adds lightning damage to attacks', levelReq: 8 },
  { id: 'added_chaos_damage', name: 'Added Chaos Damage', nameRu: 'Добавленный урон хаосом', type: 'support', attribute: 'dexterity', tags: ['Chaos', 'Damage'], description: 'Adds chaos damage to attacks', levelReq: 31 },
  { id: 'melee_physical_damage', name: 'Melee Physical Damage', nameRu: 'Физ. урон в ближнем бою', type: 'support', attribute: 'strength', tags: ['Melee', 'Physical', 'Damage'], description: 'More melee physical damage', levelReq: 18 },
  { id: 'weapon_elemental_damage', name: 'Elemental Damage with Attacks', nameRu: 'Стихийный урон атаками', type: 'support', attribute: 'dexterity', tags: ['Elemental', 'Attack', 'Damage'], description: 'More elemental attack damage', levelReq: 18 },
  { id: 'controlled_destruction', name: 'Controlled Destruction', nameRu: 'Управляемое разрушение', type: 'support', attribute: 'intelligence', tags: ['Spell', 'Damage'], description: 'More spell damage, less crit', levelReq: 18 },
  { id: 'elemental_focus', name: 'Elemental Focus', nameRu: 'Стихийный фокус', type: 'support', attribute: 'intelligence', tags: ['Elemental', 'Damage'], description: 'More ele damage, no ailments', levelReq: 18 },
  { id: 'concentrated_effect', name: 'Concentrated Effect', nameRu: 'Сосредоточенный эффект', type: 'support', attribute: 'intelligence', tags: ['AoE', 'Damage'], description: 'More damage, less AoE', levelReq: 18 },
  { id: 'increased_area', name: 'Increased Area of Effect', nameRu: 'Увеличенная область', type: 'support', attribute: 'intelligence', tags: ['AoE'], description: 'Increased area of effect', levelReq: 38 },
  { id: 'void_manipulation', name: 'Void Manipulation', nameRu: 'Управление пустотой', type: 'support', attribute: 'intelligence', tags: ['Chaos', 'Damage'], description: 'More chaos damage', levelReq: 8 },
  { id: 'swift_affliction', name: 'Swift Affliction', nameRu: 'Быстрое поражение', type: 'support', attribute: 'dexterity', tags: ['DoT', 'Duration', 'Damage'], description: 'More DoT damage, less duration', levelReq: 31 },
  { id: 'efficacy', name: 'Efficacy', nameRu: 'Эффективность', type: 'support', attribute: 'intelligence', tags: ['DoT', 'Duration', 'Damage'], description: 'More DoT damage and duration', levelReq: 8 },
  { id: 'deadly_ailments', name: 'Deadly Ailments', nameRu: 'Смертельные поражения', type: 'support', attribute: 'dexterity', tags: ['Ailment', 'Damage'], description: 'More ailment damage, less hit', levelReq: 18 },
  { id: 'vicious_projectiles', name: 'Vicious Projectiles', nameRu: 'Жестокие снаряды', type: 'support', attribute: 'dexterity', tags: ['Projectile', 'Physical', 'DoT', 'Damage'], description: 'More phys DoT proj damage', levelReq: 18 },
  { id: 'brutality', name: 'Brutality', nameRu: 'Жестокость', type: 'support', attribute: 'strength', tags: ['Physical', 'Damage'], description: 'More phys damage, no elemental', levelReq: 38 },
  { id: 'fire_penetration', name: 'Fire Penetration', nameRu: 'Пробивание огнем', type: 'support', attribute: 'intelligence', tags: ['Fire', 'Damage'], description: 'Penetrate fire resistance', levelReq: 31 },
  { id: 'cold_penetration', name: 'Cold Penetration', nameRu: 'Пробивание холодом', type: 'support', attribute: 'dexterity', tags: ['Cold', 'Damage'], description: 'Penetrate cold resistance', levelReq: 31 },
  { id: 'lightning_penetration', name: 'Lightning Penetration', nameRu: 'Пробивание молнией', type: 'support', attribute: 'intelligence', tags: ['Lightning', 'Damage'], description: 'Penetrate lightning resistance', levelReq: 31 },

  // === SPEED SUPPORTS ===
  { id: 'faster_attacks', name: 'Faster Attacks', nameRu: 'Быстрые атаки', type: 'support', attribute: 'dexterity', tags: ['Attack', 'Speed'], description: 'Increased attack speed', levelReq: 8 },
  { id: 'faster_casting', name: 'Faster Casting', nameRu: 'Быстрое произнесение', type: 'support', attribute: 'intelligence', tags: ['Spell', 'Speed'], description: 'Increased cast speed', levelReq: 8 },
  { id: 'multistrike', name: 'Multistrike', nameRu: 'Мультиудар', type: 'support', attribute: 'strength', tags: ['Melee', 'Attack'], description: 'Repeat melee attacks', levelReq: 38 },
  { id: 'spell_echo', name: 'Spell Echo', nameRu: 'Эхо заклинаний', type: 'support', attribute: 'intelligence', tags: ['Spell'], description: 'Repeat spell cast', levelReq: 38 },
  { id: 'unleash', name: 'Unleash', nameRu: 'Разряд', type: 'support', attribute: 'intelligence', tags: ['Spell'], description: 'Store spell charges', levelReq: 38 },

  // === CRITICAL SUPPORTS ===
  { id: 'increased_critical_strikes', name: 'Increased Critical Strikes', nameRu: 'Увеличенные критические удары', type: 'support', attribute: 'intelligence', tags: ['Critical'], description: 'Increased crit chance', levelReq: 8 },
  { id: 'increased_critical_damage', name: 'Increased Critical Damage', nameRu: 'Увеличенный критический урон', type: 'support', attribute: 'intelligence', tags: ['Critical', 'Damage'], description: 'Increased crit multiplier', levelReq: 18 },
  { id: 'power_charge_on_critical', name: 'Power Charge On Critical', nameRu: 'Заряд силы при критическом ударе', type: 'support', attribute: 'intelligence', tags: ['Critical'], description: 'Gain power charge on crit', levelReq: 18 },

  // === UTILITY SUPPORTS ===
  { id: 'greater_multiple_projectiles', name: 'Greater Multiple Projectiles', nameRu: 'Множество снарядов', type: 'support', attribute: 'dexterity', tags: ['Projectile'], description: 'Fire additional projectiles', levelReq: 38 },
  { id: 'lesser_multiple_projectiles', name: 'Lesser Multiple Projectiles', nameRu: 'Несколько снарядов', type: 'support', attribute: 'dexterity', tags: ['Projectile'], description: 'Fire 2 additional projectiles', levelReq: 8 },
  { id: 'chain', name: 'Chain', nameRu: 'Цепь', type: 'support', attribute: 'dexterity', tags: ['Projectile', 'Chain'], description: 'Projectiles chain between enemies', levelReq: 38 },
  { id: 'pierce', name: 'Pierce', nameRu: 'Пронзание', type: 'support', attribute: 'dexterity', tags: ['Projectile', 'Pierce'], description: 'Projectiles pierce enemies', levelReq: 8 },
  { id: 'fork', name: 'Fork', nameRu: 'Разветвление', type: 'support', attribute: 'dexterity', tags: ['Projectile', 'Fork'], description: 'Projectiles fork on hit', levelReq: 31 },
  { id: 'point_blank', name: 'Point Blank', nameRu: 'В упор', type: 'support', attribute: 'dexterity', tags: ['Projectile', 'Attack'], description: 'More damage at close range', levelReq: 18 },
  { id: 'knockback', name: 'Knockback', nameRu: 'Отбрасывание', type: 'support', attribute: 'strength', tags: ['Utility'], description: 'Chance to knockback', levelReq: 8 },
  { id: 'stun', name: 'Stun', nameRu: 'Оглушение', type: 'support', attribute: 'strength', tags: ['Utility'], description: 'Increased stun chance', levelReq: 8 },
  { id: 'blind', name: 'Blind', nameRu: 'Ослепление', type: 'support', attribute: 'dexterity', tags: ['Utility'], description: 'Chance to blind enemies', levelReq: 8 },
  { id: 'culling_strike', name: 'Culling Strike', nameRu: 'Добивающий удар', type: 'support', attribute: 'dexterity', tags: ['Utility'], description: 'Instantly kill low HP enemies', levelReq: 18 },
  { id: 'onslaught', name: 'Onslaught', nameRu: 'Натиск', type: 'support', attribute: 'dexterity', tags: ['Speed', 'Utility'], description: 'Gain onslaught on kill', levelReq: 1 },
  { id: 'fortify', name: 'Fortify', nameRu: 'Стойкость', type: 'support', attribute: 'strength', tags: ['Melee', 'Defense'], description: 'Gain fortify on melee hit', levelReq: 31 },
  { id: 'life_gain_on_hit', name: 'Life Gain on Hit', nameRu: 'Жизнь при попадании', type: 'support', attribute: 'strength', tags: ['Utility', 'Life'], description: 'Gain life when hitting enemies', levelReq: 8 },
  { id: 'life_leech', name: 'Life Leech', nameRu: 'Похищение жизни', type: 'support', attribute: 'strength', tags: ['Utility', 'Life'], description: 'Leech life from damage', levelReq: 18 },
  { id: 'mana_leech', name: 'Mana Leech', nameRu: 'Похищение маны', type: 'support', attribute: 'dexterity', tags: ['Utility', 'Mana'], description: 'Leech mana from damage', levelReq: 18 },
  { id: 'inspiration', name: 'Inspiration', nameRu: 'Вдохновение', type: 'support', attribute: 'intelligence', tags: ['Utility', 'Mana'], description: 'Reduced mana cost, gain charges', levelReq: 31 },

  // === AILMENT SUPPORTS ===
  { id: 'chance_to_bleed', name: 'Chance to Bleed', nameRu: 'Шанс кровотечения', type: 'support', attribute: 'strength', tags: ['Physical', 'Bleed', 'Ailment'], description: 'Chance to cause bleeding', levelReq: 8 },
  { id: 'chance_to_poison', name: 'Chance to Poison', nameRu: 'Шанс отравления', type: 'support', attribute: 'dexterity', tags: ['Chaos', 'Poison', 'Ailment'], description: 'Chance to poison enemies', levelReq: 8 },
  { id: 'unbound_ailments', name: 'Unbound Ailments', nameRu: 'Неограниченные поражения', type: 'support', attribute: 'dexterity', tags: ['Ailment'], description: 'Increased ailment effect and duration', levelReq: 8 },
  { id: 'ignite_proliferation', name: 'Ignite Proliferation', nameRu: 'Распространение поджога', type: 'support', attribute: 'intelligence', tags: ['Fire', 'Ignite', 'AoE'], description: 'Ignite spreads to nearby enemies', levelReq: 18 },
  { id: 'combustion', name: 'Combustion', nameRu: 'Горение', type: 'support', attribute: 'intelligence', tags: ['Fire', 'Ignite'], description: 'More ignite damage, lowers fire res', levelReq: 8 },
  { id: 'hypothermia', name: 'Hypothermia', nameRu: 'Гипотермия', type: 'support', attribute: 'dexterity', tags: ['Cold', 'Damage'], description: 'More damage vs chilled enemies', levelReq: 31 },
  { id: 'innervate', name: 'Innervate', nameRu: 'Иннервация', type: 'support', attribute: 'intelligence', tags: ['Lightning'], description: 'Gain innervation on shock', levelReq: 8 },

  // === MINION SUPPORTS ===
  { id: 'minion_damage', name: 'Minion Damage', nameRu: 'Урон приспешников', type: 'support', attribute: 'intelligence', tags: ['Minion', 'Damage'], description: 'Minions deal more damage', levelReq: 8 },
  { id: 'minion_speed', name: 'Minion Speed', nameRu: 'Скорость приспешников', type: 'support', attribute: 'intelligence', tags: ['Minion', 'Speed'], description: 'Minions move and attack faster', levelReq: 18 },
  { id: 'minion_life', name: 'Minion Life', nameRu: 'Здоровье приспешников', type: 'support', attribute: 'intelligence', tags: ['Minion', 'Life'], description: 'Minions have more life', levelReq: 18 },
  { id: 'feeding_frenzy', name: 'Feeding Frenzy', nameRu: 'Безумная жажда', type: 'support', attribute: 'intelligence', tags: ['Minion'], description: 'Minions are aggressive and grant buff', levelReq: 31 },
  { id: 'meat_shield', name: 'Meat Shield', nameRu: 'Живой щит', type: 'support', attribute: 'intelligence', tags: ['Minion', 'Defense'], description: 'Minions are defensive, taunt', levelReq: 31 },
  { id: 'predator', name: 'Predator', nameRu: 'Хищник', type: 'support', attribute: 'intelligence', tags: ['Minion'], description: 'Mark target for minions', levelReq: 38 },

  // === TRIGGER SUPPORTS ===
  { id: 'cast_when_damage_taken', name: 'Cast when Damage Taken', nameRu: 'Применение при получении урона', type: 'support', attribute: 'intelligence', tags: ['Trigger', 'Spell'], description: 'Auto cast when taking damage', levelReq: 38 },
  { id: 'cast_on_critical', name: 'Cast On Critical Strike', nameRu: 'Применение при критическом ударе', type: 'support', attribute: 'intelligence', tags: ['Trigger', 'Spell', 'Critical'], description: 'Auto cast spell on crit', levelReq: 38 },
  { id: 'hextouch', name: 'Hextouch', nameRu: 'Проклятое касание', type: 'support', attribute: 'intelligence', tags: ['Trigger', 'Curse'], description: 'Apply curse on hit', levelReq: 38 },
  { id: 'arcanist_brand', name: 'Arcanist Brand', nameRu: 'Метка чародея', type: 'support', attribute: 'intelligence', tags: ['Trigger', 'Brand'], description: 'Trigger linked spells as brand', levelReq: 38 },

  // === TRAP/MINE SUPPORTS ===
  { id: 'trap', name: 'Trap', nameRu: 'Ловушка', type: 'support', attribute: 'dexterity', tags: ['Trap'], description: 'Convert spell to trap', levelReq: 8 },
  { id: 'cluster_trap', name: 'Cluster Trap', nameRu: 'Кластерная ловушка', type: 'support', attribute: 'dexterity', tags: ['Trap'], description: 'Throw multiple traps', levelReq: 38 },
  { id: 'trap_and_mine_damage', name: 'Trap and Mine Damage', nameRu: 'Урон ловушек и мин', type: 'support', attribute: 'dexterity', tags: ['Trap', 'Mine', 'Damage'], description: 'More trap/mine damage', levelReq: 18 },
  { id: 'advanced_traps', name: 'Advanced Traps', nameRu: 'Продвинутые ловушки', type: 'support', attribute: 'dexterity', tags: ['Trap', 'Speed'], description: 'Faster trap throwing', levelReq: 31 },

  // === TOTEM SUPPORTS ===
  { id: 'spell_totem', name: 'Spell Totem', nameRu: 'Тотем заклинания', type: 'support', attribute: 'intelligence', tags: ['Totem', 'Spell'], description: 'Cast spell through totem', levelReq: 8 },
  { id: 'ballista_totem', name: 'Ballista Totem', nameRu: 'Тотем-баллиста', type: 'support', attribute: 'dexterity', tags: ['Totem', 'Attack', 'Bow'], description: 'Attack through ballista', levelReq: 8 },
  { id: 'multiple_totems', name: 'Multiple Totems', nameRu: 'Несколько тотемов', type: 'support', attribute: 'intelligence', tags: ['Totem'], description: 'Summon additional totems', levelReq: 38 },
];

// Combine all gems
export const ALL_SKILL_GEMS: SkillGem[] = [...ACTIVE_GEMS, ...SUPPORT_GEMS];

// Helper functions
export function getGemById(id: string): SkillGem | undefined {
  return ALL_SKILL_GEMS.find(g => g.id === id);
}

export function getGemsByAttribute(attr: string): SkillGem[] {
  return ALL_SKILL_GEMS.filter(g => g.attribute === attr);
}

export function getActiveGems(): SkillGem[] {
  return ACTIVE_GEMS;
}

export function getSupportGems(): SkillGem[] {
  return SUPPORT_GEMS;
}

export function searchGems(query: string): SkillGem[] {
  const q = query.toLowerCase();
  return ALL_SKILL_GEMS.filter(g =>
    g.name.toLowerCase().includes(q) ||
    g.nameRu?.toLowerCase().includes(q) ||
    g.tags.some(t => t.toLowerCase().includes(q))
  );
}

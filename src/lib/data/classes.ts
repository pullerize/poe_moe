import { GameClass, Ascendancy } from '@/types/game';

// ==================== PoE2 Classes Data (Patch 0.3.0 - The Third Edict) ====================

export const POE2_CLASSES: GameClass[] = [
  // ==================== WARRIOR (Strength) ====================
  {
    id: 'warrior',
    name: 'Warrior',
    nameRu: 'Воин',
    description: 'Мастер ближнего боя, использующий силу и выносливость. Воины специализируются на мощных ударах и высокой защите.',
    primaryAttr: 'STRENGTH',
    iconUrl: '/assets/classes/warrior.png',
    ascendancies: [
      {
        id: 'titan',
        name: 'Titan',
        nameRu: 'Титан',
        description: 'Титаны — воплощение несокрушимой силы. Они наращивают здоровье и броню, становясь практически неуязвимыми. Отлично владеют Slam-скиллами.',
        iconUrl: '/assets/ascendancies/titan.png',
        classId: 'warrior',
        nodes: [
          {
            id: 'titan_1',
            name: 'Colossal Presence',
            description: '+50% increased Maximum Life, +30% increased Armour',
            isNotable: true,
            stats: [
              { stat: 'maximum_life', value: 50, type: 'increased' },
              { stat: 'armour', value: 30, type: 'increased' }
            ]
          },
          {
            id: 'titan_2',
            name: 'Overwhelming Force',
            description: 'Slam Skills deal 40% more Damage and have +2 to Radius',
            isNotable: true,
            stats: [
              { stat: 'slam_damage', value: 40, type: 'more' },
              { stat: 'slam_radius', value: 2, type: 'flat' }
            ]
          }
        ]
      },
      {
        id: 'warbringer',
        name: 'Warbringer',
        nameRu: 'Военачальник',
        description: 'Военачальники ломают вражескую броню и наносят сокрушительный физический урон. Усиливают щиты и тотемы.',
        iconUrl: '/assets/ascendancies/warbringer.png',
        classId: 'warrior',
        nodes: [
          {
            id: 'warbringer_1',
            name: 'Armour Breaker',
            description: 'Attacks Break 20% of Enemy Armour. Broken Armour lasts 4 seconds.',
            isNotable: true,
            stats: [
              { stat: 'armour_break', value: 20, type: 'flat' }
            ]
          },
          {
            id: 'warbringer_2',
            name: 'Totemic Mastery',
            description: 'Totems have +50% increased Life, deal 30% more Damage',
            isNotable: true,
            stats: [
              { stat: 'totem_life', value: 50, type: 'increased' },
              { stat: 'totem_damage', value: 30, type: 'more' }
            ]
          }
        ]
      },
      {
        id: 'smith_of_kitava',
        name: 'Smith of Kitava',
        nameRu: 'Кузнец Китавы',
        description: 'Кузнецы Китавы куют мощное оружие и броню в бою. Их опыт работы с огнём даёт высокое сопротивление огню.',
        iconUrl: '/assets/ascendancies/smith_of_kitava.png',
        classId: 'warrior',
        nodes: [
          {
            id: 'smith_1',
            name: 'Forged in Flame',
            description: '+40% Fire Resistance, Cannot be Ignited',
            isNotable: true,
            stats: [
              { stat: 'fire_resistance', value: 40, type: 'flat' }
            ]
          },
          {
            id: 'smith_2',
            name: 'Living Weapon',
            description: 'Create Spectral Weapons that fight alongside you',
            isNotable: true,
            stats: []
          }
        ]
      }
    ]
  },

  // ==================== RANGER (Dexterity) ====================
  {
    id: 'ranger',
    name: 'Ranger',
    nameRu: 'Рейнджер',
    description: 'Мастер дальнего боя и уклонения. Рейнджеры используют луки и быстрые атаки, полагаясь на ловкость.',
    primaryAttr: 'DEXTERITY',
    iconUrl: '/assets/classes/ranger.png',
    ascendancies: [
      {
        id: 'deadeye',
        name: 'Deadeye',
        nameRu: 'Снайпер',
        description: 'Снайперы манипулируют снарядами, добавляя дополнительные стрелы и увеличивая урон на расстоянии. Невероятная точность.',
        iconUrl: '/assets/ascendancies/deadeye.png',
        classId: 'ranger',
        nodes: [
          {
            id: 'deadeye_1',
            name: 'Far Shot',
            description: 'Projectiles deal up to 30% more Damage based on distance traveled',
            isNotable: true,
            stats: [
              { stat: 'far_shot_damage', value: 30, type: 'more' }
            ]
          },
          {
            id: 'deadeye_2',
            name: 'Endless Munitions',
            description: '+2 Additional Projectiles, Projectiles Pierce 1 additional Enemy',
            isNotable: true,
            stats: [
              { stat: 'additional_projectiles', value: 2, type: 'flat' },
              { stat: 'pierce', value: 1, type: 'flat' }
            ]
          },
          {
            id: 'deadeye_3',
            name: 'Ricochet',
            description: 'Projectiles Chain +1 times, 10% more Damage per remaining Chain',
            isNotable: true,
            stats: [
              { stat: 'chain', value: 1, type: 'flat' }
            ]
          }
        ]
      },
      {
        id: 'pathfinder',
        name: 'Pathfinder',
        nameRu: 'Следопыт',
        description: 'Следопыты мастерски владеют ядами и флаконами. Удваивают максимальные стаки яда на врагах.',
        iconUrl: '/assets/ascendancies/pathfinder.png',
        classId: 'ranger',
        nodes: [
          {
            id: 'pathfinder_1',
            name: 'Nature\'s Boon',
            description: 'Flasks gain 3 Charges every 3 seconds, 20% increased Flask Effect',
            isNotable: true,
            stats: [
              { stat: 'flask_charges_gained', value: 3, type: 'flat' },
              { stat: 'flask_effect', value: 20, type: 'increased' }
            ]
          },
          {
            id: 'pathfinder_2',
            name: 'Master Toxicist',
            description: 'Poisons deal 40% more Damage, +100% to Maximum Poison Stacks',
            isNotable: true,
            stats: [
              { stat: 'poison_damage', value: 40, type: 'more' },
              { stat: 'max_poison_stacks', value: 100, type: 'increased' }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MERCENARY (Strength/Dexterity) ====================
  {
    id: 'mercenary',
    name: 'Mercenary',
    nameRu: 'Наёмник',
    description: 'Гибридный класс силы и ловкости. Наёмники используют арбалеты и тактические навыки.',
    primaryAttr: 'STRENGTH',
    secondaryAttr: 'DEXTERITY',
    iconUrl: '/assets/classes/mercenary.png',
    ascendancies: [
      {
        id: 'witchhunter',
        name: 'Witchhunter',
        nameRu: 'Охотник на ведьм',
        description: 'Охотники на ведьм специализируются на убийстве магов. Защита от элементального урона и прерывание заклинаний.',
        iconUrl: '/assets/ascendancies/witchhunter.png',
        classId: 'mercenary',
        nodes: [
          {
            id: 'witchhunter_1',
            name: 'Spell Ward',
            description: '+25% to all Elemental Resistances against Spells',
            isNotable: true,
            stats: [
              { stat: 'spell_elemental_resistance', value: 25, type: 'flat' }
            ]
          },
          {
            id: 'witchhunter_2',
            name: 'Decimate',
            description: 'Attacks remove 10% of enemy Maximum Life on Hit',
            isNotable: true,
            stats: [
              { stat: 'decimate', value: 10, type: 'flat' }
            ]
          }
        ]
      },
      {
        id: 'gemling_legionnaire',
        name: 'Gemling Legionnaire',
        nameRu: 'Легионер Камней',
        description: 'Легионеры Камней усиливают силу своих гемов Добродетели. Раскрывают истинный потенциал навыков.',
        iconUrl: '/assets/ascendancies/gemling_legionnaire.png',
        classId: 'mercenary',
        nodes: [
          {
            id: 'gemling_1',
            name: 'Virtue Gems',
            description: '+1 to Level of all Skill Gems, Gems gain Experience 20% faster',
            isNotable: true,
            stats: [
              { stat: 'gem_level', value: 1, type: 'flat' },
              { stat: 'gem_experience', value: 20, type: 'increased' }
            ]
          },
          {
            id: 'gemling_2',
            name: 'Attribute Mastery',
            description: '+10% to all Attributes, Attribute Requirements reduced by 20%',
            isNotable: true,
            stats: [
              { stat: 'all_attributes', value: 10, type: 'increased' }
            ]
          }
        ]
      },
      {
        id: 'tactician',
        name: 'Tactician',
        nameRu: 'Тактик',
        description: 'Тактики призывают дождь стрел и устанавливают знамёна для усиления союзников.',
        iconUrl: '/assets/ascendancies/tactician.png',
        classId: 'mercenary',
        nodes: [
          {
            id: 'tactician_1',
            name: 'Rain of Arrows',
            description: 'Call down arrows on enemies, dealing massive area damage',
            isNotable: true,
            stats: []
          },
          {
            id: 'tactician_2',
            name: 'War Banner',
            description: 'Banners grant +15% Damage and +10% Attack Speed to you and allies',
            isNotable: true,
            stats: [
              { stat: 'banner_damage', value: 15, type: 'increased' },
              { stat: 'banner_attack_speed', value: 10, type: 'increased' }
            ]
          }
        ]
      }
    ]
  },

  // ==================== WITCH (Intelligence) ====================
  {
    id: 'witch',
    name: 'Witch',
    nameRu: 'Ведьма',
    description: 'Мастер тёмной магии и некромантии. Ведьмы призывают миньонов и используют проклятия.',
    primaryAttr: 'INTELLIGENCE',
    iconUrl: '/assets/classes/witch.png',
    ascendancies: [
      {
        id: 'infernalist',
        name: 'Infernalist',
        nameRu: 'Инферналист',
        description: 'Инферналисты призывают адского пса и могут превращаться в демонов, увеличивая урон за счёт защиты.',
        iconUrl: '/assets/ascendancies/infernalist.png',
        classId: 'witch',
        nodes: [
          {
            id: 'infernalist_1',
            name: 'Hellhound',
            description: 'Summon a Hellhound that sets enemies on fire and absorbs 15% of damage you take',
            isNotable: true,
            stats: []
          },
          {
            id: 'infernalist_2',
            name: 'Demonic Form',
            description: 'Transform into a Demon: +50% Cast Speed, +40% Damage, but take 25% increased Damage',
            isNotable: true,
            stats: [
              { stat: 'demon_cast_speed', value: 50, type: 'increased' },
              { stat: 'demon_damage', value: 40, type: 'increased' }
            ]
          }
        ]
      },
      {
        id: 'blood_mage',
        name: 'Blood Mage',
        nameRu: 'Маг Крови',
        description: 'Маги Крови используют здоровье вместо маны. Убитые враги оставляют осколки жизни.',
        iconUrl: '/assets/ascendancies/blood_mage.png',
        classId: 'witch',
        nodes: [
          {
            id: 'blood_mage_1',
            name: 'Life Tap',
            description: 'Skills cost Life instead of Mana. Life Cost is 50% of Mana Cost',
            isNotable: true,
            stats: []
          },
          {
            id: 'blood_mage_2',
            name: 'Crimson Harvest',
            description: 'Enemies drop Life Remnants on Death. Remnants restore 3% of Maximum Life',
            isNotable: true,
            stats: []
          },
          {
            id: 'blood_mage_3',
            name: 'Sanguine Shield',
            description: 'Energy Shield from Body Armour is added to Maximum Life',
            isNotable: true,
            stats: []
          }
        ]
      },
      {
        id: 'lich',
        name: 'Lich',
        nameRu: 'Лич',
        description: 'Личи — мастера хаоса и проклятий. Нежить и тёмная магия.',
        iconUrl: '/assets/ascendancies/lich.png',
        classId: 'witch',
        nodes: [
          {
            id: 'lich_1',
            name: 'Dark Pact',
            description: 'Chaos Skills deal 30% more Damage, +2 to Maximum Curses',
            isNotable: true,
            stats: [
              { stat: 'chaos_damage', value: 30, type: 'more' },
              { stat: 'max_curses', value: 2, type: 'flat' }
            ]
          },
          {
            id: 'lich_2',
            name: 'Undying Legion',
            description: 'Raised Spectres and Zombies have +50% Life and deal 25% more Damage',
            isNotable: true,
            stats: [
              { stat: 'minion_life', value: 50, type: 'increased' },
              { stat: 'minion_damage', value: 25, type: 'more' }
            ]
          }
        ]
      }
    ]
  },

  // ==================== SORCERESS (Intelligence) ====================
  {
    id: 'sorceress',
    name: 'Sorceress',
    nameRu: 'Волшебница',
    description: 'Мастер элементальной магии. Волшебницы используют огонь, лёд и молнию.',
    primaryAttr: 'INTELLIGENCE',
    iconUrl: '/assets/classes/sorceress.png',
    ascendancies: [
      {
        id: 'stormweaver',
        name: 'Stormweaver',
        nameRu: 'Ткач Бурь',
        description: 'Ткачи Бурь фокусируются на элементальных заклинаниях, создавая дополнительные копии заклинаний.',
        iconUrl: '/assets/ascendancies/stormweaver.png',
        classId: 'sorceress',
        nodes: [
          {
            id: 'stormweaver_1',
            name: 'Elemental Overload',
            description: 'Elemental Skills that have a Limit can summon +1 additional copy',
            isNotable: true,
            stats: [
              { stat: 'additional_elemental_copies', value: 1, type: 'flat' }
            ]
          },
          {
            id: 'stormweaver_2',
            name: 'Elemental Infusion',
            description: 'Gain Elemental Infusion buffs that enhance your Spells',
            isNotable: true,
            stats: []
          },
          {
            id: 'stormweaver_3',
            name: 'Storm Mastery',
            description: '+40% increased Lightning Damage, Lightning Skills Chain +1 additional time',
            isNotable: true,
            stats: [
              { stat: 'lightning_damage', value: 40, type: 'increased' },
              { stat: 'lightning_chain', value: 1, type: 'flat' }
            ]
          }
        ]
      },
      {
        id: 'chronomancer',
        name: 'Chronomancer',
        nameRu: 'Хрономант',
        description: 'Хрономанты управляют временем — замораживают врагов, откатывают кулдауны и изменяют последовательности атак.',
        iconUrl: '/assets/ascendancies/chronomancer.png',
        classId: 'sorceress',
        nodes: [
          {
            id: 'chronomancer_1',
            name: 'Time Stop',
            description: 'Freeze enemies in time for 2 seconds. 30 second cooldown',
            isNotable: true,
            stats: []
          },
          {
            id: 'chronomancer_2',
            name: 'Temporal Rift',
            description: 'Rewind cooldowns by 50%, Skills cost 20% less Mana',
            isNotable: true,
            stats: [
              { stat: 'cooldown_recovery', value: 50, type: 'increased' },
              { stat: 'mana_cost', value: 20, type: 'reduced' }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MONK (Dexterity/Intelligence) ====================
  {
    id: 'monk',
    name: 'Monk',
    nameRu: 'Монах',
    description: 'Гибридный класс ловкости и интеллекта. Монахи используют боевые искусства и духовные практики.',
    primaryAttr: 'DEXTERITY',
    secondaryAttr: 'INTELLIGENCE',
    iconUrl: '/assets/classes/monk.png',
    ascendancies: [
      {
        id: 'invoker',
        name: 'Invoker',
        nameRu: 'Заклинатель',
        description: 'Заклинатели настроены на стихии. Критические удары высвобождают волны элементальной силы.',
        iconUrl: '/assets/ascendancies/invoker.png',
        classId: 'monk',
        nodes: [
          {
            id: 'invoker_1',
            name: 'Elemental Waves',
            description: 'Critical Strikes release waves of elemental power in a cone',
            isNotable: true,
            stats: []
          },
          {
            id: 'invoker_2',
            name: 'Meditation',
            description: 'While stationary, gain +50% Energy Shield Recharge Rate',
            isNotable: true,
            stats: [
              { stat: 'es_recharge_rate', value: 50, type: 'increased' }
            ]
          },
          {
            id: 'invoker_3',
            name: 'Cold/Lightning Mastery',
            description: 'Choose between Cold or Lightning specialization for bonus damage',
            isNotable: true,
            stats: []
          }
        ]
      },
      {
        id: 'acolyte_of_chayula',
        name: 'Acolyte of Chayula',
        nameRu: 'Аколит Чаюлы',
        description: 'Аколиты Чаюлы черпают силу из тьмы. Обменивают Дух на Тьму для усиления урона.',
        iconUrl: '/assets/ascendancies/acolyte_of_chayula.png',
        classId: 'monk',
        nodes: [
          {
            id: 'acolyte_1',
            name: 'Darkness Conversion',
            description: 'Convert Spirit to Darkness. Darkness increases damage dealt and absorbed',
            isNotable: true,
            stats: []
          },
          {
            id: 'acolyte_2',
            name: 'Shadow Strike',
            description: 'Attacks deal additional Chaos Damage equal to 20% of Physical Damage',
            isNotable: true,
            stats: [
              { stat: 'phys_as_chaos', value: 20, type: 'flat' }
            ]
          }
        ]
      }
    ]
  },

  // ==================== HUNTRESS (Dexterity) - NEW ====================
  {
    id: 'huntress',
    name: 'Huntress',
    nameRu: 'Охотница',
    description: 'Новый класс из обновления Dawn of the Hunt. Охотницы — мастера копья и ритуалов.',
    primaryAttr: 'DEXTERITY',
    iconUrl: '/assets/classes/huntress.png',
    ascendancies: [
      {
        id: 'ritualist',
        name: 'Ritualist',
        nameRu: 'Ритуалист',
        description: 'Ритуалисты используют древние обряды для усиления своих атак и призыва духов.',
        iconUrl: '/assets/ascendancies/ritualist.png',
        classId: 'huntress',
        nodes: [
          {
            id: 'ritualist_1',
            name: 'Blood Ritual',
            description: 'Sacrifice Life to deal 30% more Damage for 5 seconds',
            isNotable: true,
            stats: [
              { stat: 'ritual_damage', value: 30, type: 'more' }
            ]
          },
          {
            id: 'ritualist_2',
            name: 'Spirit Caller',
            description: 'Summon ancestral spirits that fight alongside you',
            isNotable: true,
            stats: []
          }
        ]
      },
      {
        id: 'amazon',
        name: 'Amazon',
        nameRu: 'Амазонка',
        description: 'Амазонки — яростные воительницы с копьём, мастера быстрых и смертельных ударов.',
        iconUrl: '/assets/ascendancies/amazon.png',
        classId: 'huntress',
        nodes: [
          {
            id: 'amazon_1',
            name: 'Spear Mastery',
            description: 'Spear Attacks deal 40% more Damage, +20% Attack Speed with Spears',
            isNotable: true,
            stats: [
              { stat: 'spear_damage', value: 40, type: 'more' },
              { stat: 'spear_attack_speed', value: 20, type: 'increased' }
            ]
          },
          {
            id: 'amazon_2',
            name: 'Impale',
            description: 'Attacks have 100% chance to Impale. Impales deal 15% more Damage',
            isNotable: true,
            stats: [
              { stat: 'impale_chance', value: 100, type: 'flat' },
              { stat: 'impale_damage', value: 15, type: 'more' }
            ]
          }
        ]
      }
    ]
  }
];

// Helper function to get class by ID
export function getClassById(id: string): GameClass | undefined {
  return POE2_CLASSES.find(c => c.id === id);
}

// Helper function to get ascendancy by ID
export function getAscendancyById(id: string): Ascendancy | undefined {
  for (const gameClass of POE2_CLASSES) {
    const ascendancy = gameClass.ascendancies.find(a => a.id === id);
    if (ascendancy) return ascendancy;
  }
  return undefined;
}

// Helper function to get all ascendancies
export function getAllAscendancies(): Ascendancy[] {
  return POE2_CLASSES.flatMap(c => c.ascendancies);
}

// Export class names for filtering
export const CLASS_NAMES = POE2_CLASSES.map(c => c.name);
export const ASCENDANCY_NAMES = getAllAscendancies().map(a => a.name);

import { Boss, BossAbility } from '../../types/boss';

// Здібності Spider Queen
const SPIDER_QUEEN_ABILITIES: BossAbility[] = [
  // ============================================
  // ФАЗА 1 (100-66% HP)
  // ============================================
  {
    id: 'venom_strike',
    name: 'Отруйний Удар',
    icon: '🦷',
    description: 'Вражає одну ціль отруєним укусом, завдаючи урон і накладаючи DOT.',
    cooldown: 2,
    targetType: 'single',
    damage: 150,
    damageType: 'physical',
    effects: [
      {
        type: 'dot',
        value: 20,
        duration: 3,
      },
    ],
  },
  
  {
    id: 'web_trap',
    name: 'Павутинна Пастка',
    icon: '🕸️',
    description: 'Плете павутину, що обездвижує ціль на 2 ходи.',
    cooldown: 4,
    targetType: 'single',
    damage: 50,
    damageType: 'magical',
    effects: [
      {
        type: 'stun',
        value: 1,
        duration: 2,
      },
    ],
  },
  
  {
    id: 'summon_spiders',
    name: 'Виклик Павуків',
    icon: '🕷️',
    description: 'Викликає 2 дрібних павуків на допомогу.',
    cooldown: 6,
    targetType: 'self',
    effects: [
      {
        type: 'summon',
        value: 2,
        target: 'small_spider',
      },
    ],
  },
  
  // ============================================
  // ФАЗА 2 (66-33% HP)
  // ============================================
  {
    id: 'venom_rain',
    name: 'Отруйний Дощ',
    icon: '☠️',
    description: 'Бризкає отрутою по всій арені, завдаючи урон усім.',
    cooldown: 5,
    minPhase: 'phase2',
    targetType: 'all',
    damage: 100,
    damageType: 'magical',
    effects: [
      {
        type: 'dot',
        value: 15,
        duration: 4,
      },
    ],
  },
  
  {
    id: 'web_cocoon',
    name: 'Павутинний Кокон',
    icon: '🌀',
    description: 'Обплутує себе павутиною, поглинаючи наступну атаку та відновлюючи HP.',
    cooldown: 8,
    minPhase: 'phase2',
    targetType: 'self',
    effects: [
      {
        type: 'shield',
        value: 500,
        duration: 2,
      },
      {
        type: 'heal',
        value: 300,
      },
    ],
  },
  
  // ============================================
  // ФАЗА 3 (33-0% HP)
  // ============================================
  {
    id: 'spider_frenzy',
    name: 'Божевілля Павука',
    icon: '😡',
    description: 'Впадає в лють, збільшуючи швидкість атаки та урон.',
    cooldown: 10,
    minPhase: 'phase3',
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 50, // +50% атака
        duration: 5,
      },
    ],
  },
  
  {
    id: 'eight_legged_fury',
    name: 'Лють Восьми Лап',
    icon: '💢',
    description: 'Атакує випадкові цілі 4 рази підряд.',
    cooldown: 7,
    minPhase: 'phase3',
    targetType: 'random',
    damage: 120,
    damageType: 'physical',
    castTime: 1,
  },
  
  {
    id: 'brood_mother',
    name: 'Королева Кладки',
    icon: '🥚',
    description: 'Відкладає яйця, з яких вилуплюються павуки кожен хід.',
    cooldown: 12,
    minPhase: 'phase3',
    targetType: 'self',
    effects: [
      {
        type: 'summon',
        value: 1,
        duration: 5, // 5 ходів саммонить
        target: 'egg',
      },
    ],
  },
];

// Spider Queen Boss
export const SPIDER_QUEEN: Boss = {
  id: 'spider_queen',
  name: 'Аранеа Кровожерна',
  title: 'Королева Павуків',
  icon: '👑🕷️',
  portrait: '🕷️',
  
  // Характеристики
  level: 10,
  baseHp: 3000,
  baseAttack: 150,
  baseDefense: 80,
  
  strength: 25,
  intelligence: 30,
  dexterity: 40,
  constitution: 35,
  
  // Фази
  phases: [
    {
      phase: 'phase1',
      hpThreshold: 100,
      abilities: ['venom_strike', 'web_trap', 'summon_spiders'],
      onEnter: 'Ви посміли вторгнутись у моє гніздо? Помрете!',
    },
    {
      phase: 'phase2',
      hpThreshold: 66,
      abilities: ['venom_strike', 'web_trap', 'venom_rain', 'web_cocoon'],
      buffEffects: [
        { stat: 'attack', value: 20 },
        { stat: 'defense', value: 15 },
      ],
      onEnter: 'Мої діти помстяться за мене!',
    },
    {
      phase: 'phase3',
      hpThreshold: 33,
      abilities: [
        'venom_strike',
        'spider_frenzy',
        'eight_legged_fury',
        'brood_mother',
      ],
      buffEffects: [
        { stat: 'attack', value: 40 },
        { stat: 'speed', value: 30 },
      ],
      mechanics: ['egg_spawning', 'web_floor'],
      onEnter: 'НЕМАЄ МИЛОСТІ! ВИ ВСІ СТАНЕТЕ МОЇМ КОРМОМ!',
    },
  ],
  
  abilities: SPIDER_QUEEN_ABILITIES,
  
  // Захист
  immunities: ['stun', 'fear'],
  resistances: [
    { type: 'poison', value: 75 },
    { type: 'physical', value: 20 },
  ],
  
  // Лут
  lootTable: {
    guaranteed: ['spider_fang_dagger', 'silk_armor', 'venom_potion'],
    possible: [
      { itemId: 'spider_queen_crown', chance: 15 },
      { itemId: 'legendary_bow', chance: 5 },
      { itemId: 'arachnid_ring', chance: 25 },
    ],
    goldMin: 1500,
    goldMax: 2500,
    experienceReward: 1000,
  },
  
  // Локація
  location: 'spider_cave',
  arenaSize: { width: 15, height: 15 },
  
  // Діалоги
  dialogue: {
    encounter: [
      'Хто посмів потурбувати мене?',
      'Ще один нещасний шукач скарбів...',
      'Твої кістки прикрасять мою комору!',
    ],
    phase2: [
      '*Шипить* Ти сильніший ніж я думала...',
      'Але цього недостатньо!',
    ],
    phase3: [
      '*Божевільний крик*',
      'ПОМРЕШ! ПОМРЕШ! ПОМРЕШ!',
      'МОЇ ДІТИ ЗЖЕРУТЬ ТВОЄ М\'ЯСО!',
    ],
    defeat: [
      '*Слабкий стогін*',
      'Як... як це можливо...',
      'Моя... кладка... мої діти...',
      '*Останній подих*',
    ],
    victory: [
      'Ха-ха-ха! Ще один дурень!',
      'Твоє тіло нагодує моє потомство!',
    ],
  },
  
  achievement: {
    id: 'spider_slayer',
    name: 'Знищувач Павуків',
    description: 'Перемогти Королеву Павуків',
  },
};

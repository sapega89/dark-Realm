import { Boss, BossAbility } from '../../types/boss';

// Здібності Ancient Golem
const ANCIENT_GOLEM_ABILITIES: BossAbility[] = [
  // ============================================
  // ФАЗА 1 (100-75% HP)
  // ============================================
  {
    id: 'stone_slam',
    name: 'Кам\'яний Удар',
    icon: '🪨',
    description: 'Вдаряє землю кам\'яним кулаком, завдаючи урон.',
    cooldown: 2,
    targetType: 'single',
    damage: 200,
    damageType: 'physical',
  },
  
  {
    id: 'rock_shield',
    name: 'Кам\'яний Щит',
    icon: '🛡️',
    description: 'Оточує себе каменями, збільшуючи захист.',
    cooldown: 5,
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 100, // +100 defense
        duration: 3,
      },
    ],
  },
  
  // ============================================
  // ФАЗА 2 (75-40% HP)
  // ============================================
  {
    id: 'earthquake',
    name: 'Землетрус',
    icon: '🌋',
    description: 'Створює землетрус, що вражає всіх ворогів.',
    cooldown: 6,
    minPhase: 'phase2',
    targetType: 'all',
    damage: 150,
    damageType: 'physical',
    castTime: 1,
    effects: [
      {
        type: 'stun',
        value: 1,
        duration: 1,
      },
    ],
  },
  
  {
    id: 'boulder_toss',
    name: 'Метання Каменю',
    icon: '⚪',
    description: 'Кидає величезний камінь у випадкову ціль.',
    cooldown: 4,
    minPhase: 'phase2',
    targetType: 'random',
    damage: 300,
    damageType: 'physical',
  },
  
  {
    id: 'stone_regeneration',
    name: 'Кам\'яна Регенерація',
    icon: '♻️',
    description: 'Відновлює частину свого тіла з каменю.',
    cooldown: 8,
    minPhase: 'phase2',
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 400,
      },
    ],
  },
  
  // ============================================
  // ФАЗА 3 (40-0% HP) - ENRAGE
  // ============================================
  {
    id: 'ancient_fury',
    name: 'Древня Лють',
    icon: '💥',
    description: 'Активує древню магію, збільшуючи всі характеристики.',
    cooldown: 15,
    minPhase: 'phase3',
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 75, // +75% attack
        duration: 99,
      },
    ],
  },
  
  {
    id: 'meteor_strike',
    name: 'Метеоритний Удар',
    icon: '☄️',
    description: 'Викликає метеорити з неба, що вражають всіх.',
    cooldown: 5,
    minPhase: 'phase3',
    targetType: 'all',
    damage: 250,
    damageType: 'magical',
    castTime: 2,
  },
  
  {
    id: 'crystal_spikes',
    name: 'Кришталеві Шипи',
    icon: '💎',
    description: 'Викликає шипи з землі під всіма ворогами.',
    cooldown: 7,
    minPhase: 'phase3',
    targetType: 'all',
    damage: 180,
    damageType: 'magical',
    effects: [
      {
        type: 'dot',
        value: 30,
        duration: 3,
      },
    ],
  },
  
  {
    id: 'summon_elementals',
    name: 'Виклик Елементалів',
    icon: '🗿',
    description: 'Викликає 2 кам\'яних елементалів.',
    cooldown: 10,
    minPhase: 'phase3',
    targetType: 'self',
    effects: [
      {
        type: 'summon',
        value: 2,
        target: 'rock_elemental',
      },
    ],
  },
];

// Ancient Golem Boss
export const ANCIENT_GOLEM: Boss = {
  id: 'ancient_golem',
  name: 'Титан Гранітний',
  title: 'Древній Голем',
  icon: '🗿',
  portrait: '🗿',
  
  // Характеристики
  level: 15,
  baseHp: 5000,
  baseAttack: 200,
  baseDefense: 150,
  
  strength: 50,
  intelligence: 15,
  dexterity: 10,
  constitution: 60,
  
  // Фази
  phases: [
    {
      phase: 'phase1',
      hpThreshold: 100,
      abilities: ['stone_slam', 'rock_shield'],
      onEnter: '*Глухий гуркіт* ...хто... потурбував... мій... сон...',
    },
    {
      phase: 'phase2',
      hpThreshold: 75,
      abilities: ['stone_slam', 'earthquake', 'boulder_toss', 'stone_regeneration'],
      buffEffects: [
        { stat: 'attack', value: 25 },
      ],
      mechanics: ['falling_rocks'],
      onEnter: '*Земля тремтить* ...ви... прокинули... гнів... гори...',
    },
    {
      phase: 'phase3',
      hpThreshold: 40,
      abilities: [
        'ancient_fury',
        'meteor_strike',
        'crystal_spikes',
        'summon_elementals',
      ],
      buffEffects: [
        { stat: 'attack', value: 75 },
        { stat: 'speed', value: 50 },
      ],
      mechanics: ['meteor_shower', 'crystal_field'],
      onEnter: '*Ревіння* ДОСИТЬ! ДРЕВНЯ... СИЛА... ПРОБУДЖУЄТЬСЯ!',
    },
  ],
  
  abilities: ANCIENT_GOLEM_ABILITIES,
  
  // Захист
  immunities: ['poison', 'bleed', 'stun'],
  resistances: [
    { type: 'physical', value: 50 },
    { type: 'earth', value: 100 },
    { type: 'fire', value: -30 }, // Слабкість
  ],
  
  // Лут
  lootTable: {
    guaranteed: ['golem_core', 'titan_gauntlets', 'stone_skin_potion'],
    possible: [
      { itemId: 'earth_shaker_hammer', chance: 10 },
      { itemId: 'crystal_armor', chance: 15 },
      { itemId: 'ancient_rune', chance: 20 },
      { itemId: 'golem_heart', chance: 5 },
    ],
    goldMin: 3000,
    goldMax: 5000,
    experienceReward: 2000,
  },
  
  // Локація
  location: 'mountain_cave',
  arenaSize: { width: 17, height: 17 },
  
  // Діалоги
  dialogue: {
    encounter: [
      '*Повільно піднімається*',
      '...тисячі... років... я... спав...',
      '...чому... ви... потурбували... мене...',
    ],
    phase2: [
      '*Гримить*',
      '...ви... налякали... мій... гнів...',
      '...земля... помститься...',
    ],
    phase3: [
      '*Кам\'яний рев*',
      'ДРЕВНІ СИЛИ! ПОЧУЙТЕ МІЙ ЗАКЛИК!',
      'ГОРИ! ДАЙТЕ МЕНІ ВАШУ СИЛУ!',
      'ВИ БУДЕТЕ РОЗЧАВЛЕНІ!',
    ],
    defeat: [
      '*Тріскаються камені*',
      '...нарешті... я... зможу... заспокоїтись...',
      '...мій... час... закінчився...',
      '*Розсипається на камені*',
    ],
    victory: [
      '*Гуркіт перемоги*',
      '...ще... один... падає...',
      '...мій... сон... продовжується...',
    ],
  },
  
  achievement: {
    id: 'titan_slayer',
    name: 'Переможець Титана',
    description: 'Перемогти Древнього Голема',
  },
};

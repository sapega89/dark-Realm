import { Boss, BossAbility } from '../../types/boss';

// Здібності Dark Lord
const DARK_LORD_ABILITIES: BossAbility[] = [
  // ============================================
  // ФАЗА 1 (100-70% HP)
  // ============================================
  {
    id: 'shadow_bolt',
    name: 'Тіньовий Болт',
    icon: '🌑',
    description: 'Випускає болт темної магії.',
    cooldown: 1,
    targetType: 'single',
    damage: 180,
    damageType: 'magical',
  },
  
  {
    id: 'dark_binding',
    name: 'Темні Кайдани',
    icon: '⛓️',
    description: 'Зв\'язує ціль темною енергією, обездвижуючи.',
    cooldown: 4,
    targetType: 'single',
    damage: 100,
    damageType: 'magical',
    effects: [
      {
        type: 'stun',
        value: 1,
        duration: 2,
      },
      {
        type: 'debuff',
        value: 30, // -30% defense
        duration: 3,
      },
    ],
  },
  
  {
    id: 'life_drain',
    name: 'Висмоктування Життя',
    icon: '🩸',
    description: 'Викрадає життєву силу, нанося урон і зцілюючи себе.',
    cooldown: 5,
    targetType: 'single',
    damage: 150,
    damageType: 'magical',
    effects: [
      {
        type: 'heal',
        value: 150, // Зцілює себе на величину урону
      },
    ],
  },
  
  // ============================================
  // ФАЗА 2 (70-40% HP)
  // ============================================
  {
    id: 'shadow_explosion',
    name: 'Тіньовий Вибух',
    icon: '💥',
    description: 'Вибух темної енергії навколо себе.',
    cooldown: 6,
    minPhase: 'phase2',
    targetType: 'all',
    damage: 200,
    damageType: 'magical',
    castTime: 1,
  },
  
  {
    id: 'summon_shades',
    name: 'Виклик Тіней',
    icon: '👥',
    description: 'Викликає 3 темних тіні на допомогу.',
    cooldown: 8,
    minPhase: 'phase2',
    targetType: 'self',
    effects: [
      {
        type: 'summon',
        value: 3,
        target: 'shadow_shade',
      },
    ],
  },
  
  {
    id: 'dark_ritual',
    name: 'Темний Ритуал',
    icon: '🔮',
    description: 'Принесення в жертву тіней для відновлення сили.',
    cooldown: 10,
    minPhase: 'phase2',
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 500, // За кожну тінь
      },
    ],
  },
  
  {
    id: 'curse_of_weakness',
    name: 'Прокляття Слабкості',
    icon: '🌀',
    description: 'Проклинає всіх ворогів, зменшуючи атаку.',
    cooldown: 7,
    minPhase: 'phase2',
    targetType: 'all',
    effects: [
      {
        type: 'debuff',
        value: 50, // -50% attack
        duration: 4,
      },
    ],
  },
  
  // ============================================
  // ФАЗА 3 (40-0% HP) - APOCALYPSE
  // ============================================
  {
    id: 'avatar_of_darkness',
    name: 'Аватар Темряви',
    icon: '😈',
    description: 'Перетворюється на чисту темряву, отримуючи величезну силу.',
    cooldown: 99,
    minPhase: 'phase3',
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 100, // +100% attack
        duration: 99,
      },
      {
        type: 'buff',
        value: 50, // +50% defense
        duration: 99,
      },
    ],
  },
  
  {
    id: 'void_zone',
    name: 'Зона Порожнечі',
    icon: '⚫',
    description: 'Створює зони порожнечі, що завдають урон кожен хід.',
    cooldown: 5,
    minPhase: 'phase3',
    targetType: 'all',
    damage: 100,
    damageType: 'true',
    effects: [
      {
        type: 'dot',
        value: 50,
        duration: 5,
      },
    ],
  },
  
  {
    id: 'apocalypse',
    name: 'Апокаліпсис',
    icon: '☠️',
    description: 'ULTIMATE: Викликає кінець світу. Величезний урон усім.',
    cooldown: 12,
    minPhase: 'phase3',
    targetType: 'all',
    damage: 500,
    damageType: 'true',
    castTime: 3,
    effects: [
      {
        type: 'debuff',
        value: 75, // -75% всі стати
        duration: 5,
      },
    ],
  },
  
  {
    id: 'death_and_rebirth',
    name: 'Смерть та Відродження',
    icon: '♻️',
    description: 'Якщо HP < 10%, воскрешає себе з 30% HP. Один раз.',
    cooldown: 99,
    hpThreshold: 10,
    minPhase: 'phase3',
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 1500, // 30% від max HP
      },
    ],
  },
  
  {
    id: 'eternal_darkness',
    name: 'Вічна Темрява',
    icon: '🌌',
    description: 'Покриває арену темрявою. Всі отримують урон кожен хід.',
    cooldown: 8,
    minPhase: 'phase3',
    targetType: 'all',
    effects: [
      {
        type: 'dot',
        value: 75,
        duration: 99, // До кінця бою
      },
    ],
  },
];

// Dark Lord Boss - FINAL BOSS
export const DARK_LORD: Boss = {
  id: 'dark_lord',
  name: 'Морбіус Тіненосець',
  title: 'Володар Темряви',
  icon: '👹',
  portrait: '😈',
  
  // Характеристики
  level: 20,
  baseHp: 8000,
  baseAttack: 250,
  baseDefense: 120,
  
  strength: 40,
  intelligence: 80,
  dexterity: 50,
  constitution: 70,
  
  // Фази
  phases: [
    {
      phase: 'phase1',
      hpThreshold: 100,
      abilities: ['shadow_bolt', 'dark_binding', 'life_drain'],
      onEnter: 'Так... нарешті достойний противник...',
    },
    {
      phase: 'phase2',
      hpThreshold: 70,
      abilities: [
        'shadow_bolt',
        'shadow_explosion',
        'summon_shades',
        'dark_ritual',
        'curse_of_weakness',
      ],
      buffEffects: [
        { stat: 'attack', value: 30 },
        { stat: 'magicPower', value: 50 },
      ],
      mechanics: ['shadow_realm', 'cursed_ground'],
      onEnter: 'Вражаюче! Але моя справжня сила ще попереду!',
    },
    {
      phase: 'phase3',
      hpThreshold: 40,
      abilities: [
        'avatar_of_darkness',
        'void_zone',
        'apocalypse',
        'death_and_rebirth',
        'eternal_darkness',
      ],
      buffEffects: [
        { stat: 'attack', value: 100 },
        { stat: 'defense', value: 50 },
        { stat: 'magicPower', value: 100 },
      ],
      mechanics: ['void_portals', 'darkness_aura', 'apocalypse_timer'],
      onEnter: 'ДОСИТЬ ГРАТИСЬ! СПОГЛЯДАЙТЕ СПРАВЖНЮ ТЕМРЯВУ!',
    },
  ],
  
  abilities: DARK_LORD_ABILITIES,
  
  // Захист
  immunities: ['fear', 'charm', 'sleep', 'dark'],
  resistances: [
    { type: 'dark', value: 100 },
    { type: 'physical', value: 30 },
    { type: 'magical', value: 40 },
    { type: 'holy', value: -50 }, // Слабкість до святої магії
  ],
  
  // Лут
  lootTable: {
    guaranteed: [
      'dark_lords_sword',
      'shadow_cloak',
      'crown_of_darkness',
      'soul_gem',
    ],
    possible: [
      { itemId: 'void_staff', chance: 20 },
      { itemId: 'eternal_darkness_ring', chance: 15 },
      { itemId: 'apocalypse_scroll', chance: 10 },
      { itemId: 'dark_lords_grimoire', chance: 5 },
    ],
    goldMin: 10000,
    goldMax: 20000,
    experienceReward: 5000,
  },
  
  // Локація
  location: 'dark_citadel',
  arenaSize: { width: 21, height: 21 },
  
  // Діалоги
  dialogue: {
    encounter: [
      '*Повільно обертається*',
      'Отже... ти той герой, про якого всі говорять.',
      'Цікаво... як довго ти протримаєшся проти СПРАВЖНЬОЇ сили?',
      'Готовий померти за свій світ?',
    ],
    phase2: [
      '*Посміхається*',
      'Вражаюче! Давно не мав такого розваження.',
      'Але розважальна частина закінчилась.',
      'Тепер ти побачиш справжню силу темряви!',
    ],
    phase3: [
      '*Темрява огортає все*',
      'СПОГЛЯДАЙТЕ! Я - ВТІЛЕННЯ КОШМАРУ!',
      'Я - КІНЕЦЬ ВАШОГО СВІТУ!',
      'ТЕМРЯВА ПОГЛИНЕ ВСЕ!',
      'ВАШ СВІТ ЗГОРИТЬ У ВОГНІ АПОКАЛІПСИСУ!',
    ],
    defeat: [
      '*Падає на коліна*',
      'Неможливо... Я... я не можу... програти...',
      'Тисячі років... я чекав... планував...',
      'А тепер... все... закінчується... через одного... смертного...',
      '*Темрява розсіюється*',
      'Може... може це і краще... нарешті... я... зможу... заспокоїтись...',
      '*Останній подих* Ти... переміг... герою...',
    ],
    victory: [
      '*Стоїть над тілом героя*',
      'Ще один дурень, що думав перемогти темряву.',
      'Світло завжди блідне перед темрявою.',
      'Тепер ніщо не зупинить мене!',
      '*Зловісний сміх лунає в темряві*',
    ],
  },
  
  achievement: {
    id: 'savior_of_the_realm',
    name: 'Спаситель Світу',
    description: 'Перемогти Володаря Темряви та врятувати світ',
  },
};

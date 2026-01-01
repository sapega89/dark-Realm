import { Skill } from '../../types/skills';

// Універсальні навички (доступні всім класам)
export const UNIVERSAL_SKILLS: Record<string, Skill> = {
  // ============================================
  // БАЗОВІ НАВИЧКИ
  // ============================================
  
  basic_healing: {
    id: 'basic_healing',
    name: 'Базове Зцілення',
    icon: '💚',
    description: 'Відновлює 50 HP.',
    type: 'active',
    requiredLevel: 1,
    manaCost: 15,
    cooldown: 3,
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 50,
      },
    ],
  },
  
  meditation: {
    id: 'meditation',
    name: 'Медитація',
    icon: '🧘',
    description: 'Відновлює 30 мани.',
    type: 'active',
    requiredLevel: 1,
    manaCost: 0,
    cooldown: 5,
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 30,
      },
    ],
  },
  
  // ============================================
  // СЕРЕДНІЙ РІВЕНЬ
  // ============================================
  
  dodge: {
    id: 'dodge',
    name: 'Ухилення',
    icon: '🏃',
    description: 'Збільшує шанс ухилення на 50% на 2 ходи.',
    type: 'active',
    requiredLevel: 4,
    manaCost: 10,
    cooldown: 4,
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 50,
        duration: 2,
        stat: 'evasion',
      },
    ],
  },
  
  counter_attack: {
    id: 'counter_attack',
    name: 'Контратака',
    icon: '↩️',
    description: 'Наступна атака ворога буде відбита назад із подвоєним уроном.',
    type: 'active',
    requiredLevel: 6,
    manaCost: 20,
    cooldown: 6,
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 200,
        duration: 1,
        stat: 'reflect',
      },
    ],
  },
  
  // ============================================
  // ВИСОКИЙ РІВЕНЬ
  // ============================================
  
  second_wind: {
    id: 'second_wind',
    name: 'Друге Дихання',
    icon: '🌬️',
    description: 'Відновлює 30% HP та видаляє всі негативні ефекти.',
    type: 'active',
    requiredLevel: 8,
    manaCost: 35,
    cooldown: 10,
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 30,
      },
    ],
  },
  
  resurrection: {
    id: 'resurrection',
    name: 'Воскресіння',
    icon: '✨',
    description: 'Якщо ви помираєте, автоматично воскресаєте з 25% HP. Діє один раз за бій.',
    type: 'passive',
    requiredLevel: 10,
    manaCost: 0,
    cooldown: 0,
    targetType: 'self',
    effects: [],
    passiveBonus: {
      stat: 'resurrection',
      value: 25,
      isPercentage: true,
    },
  },
  
  // ============================================
  // УЛЬТИМАТИВНІ
  // ============================================
  
  divine_intervention: {
    id: 'divine_intervention',
    name: 'Божественне Втручання',
    icon: '🙏',
    description: 'Повністю відновлює HP та ману. Можна використати тільки при HP < 10%.',
    type: 'ultimate',
    requiredLevel: 15,
    manaCost: 0,
    cooldown: 20,
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 100,
      },
    ],
  },
};

// Експорт всіх навичок
export const ALL_SKILLS = {
  ...UNIVERSAL_SKILLS,
};

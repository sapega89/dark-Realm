import { Blessing } from '../../types/religion';

// ============================================
// ПРИРОДА
// ============================================
export const NATURE_BLESSINGS: Blessing[] = [
  {
    id: 'nature_blessing_regeneration',
    religionId: 'nature',
    name: 'Регенерація Природи',
    icon: '🌱',
    description: 'Сили природи відновлюють ваше здоров\'я.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'hpRegen', value: 10, isPercentage: false },
      { stat: 'poisonResistance', value: 25, isPercentage: true },
    ],
  },
  
  {
    id: 'nature_blessing_thorns',
    religionId: 'nature',
    name: 'Шипи',
    icon: '🌵',
    description: 'Відбиваєте 20% отриманого урону.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'damageReflection', value: 20, isPercentage: true },
      { stat: 'defense', value: 10, isPercentage: true },
    ],
  },
  
  {
    id: 'nature_blessing_druid_form',
    religionId: 'nature',
    name: 'Форма Друїда',
    icon: '🐻',
    description: 'Перетворення на ведмедя: +30% HP, +20% атака, -10% швидкість.',
    tier: 3,
    requiredFaith: 80,
    requiredLevel: 10,
    cost: 2000,
    bonuses: [
      { stat: 'hp', value: 30, isPercentage: true },
      { stat: 'attack', value: 20, isPercentage: true },
      { stat: 'speed', value: -10, isPercentage: true },
      { stat: 'natureDamage', value: 40, isPercentage: true },
    ],
  },
];

// ============================================
// ПОРЯДОК
// ============================================
export const ORDER_BLESSINGS: Blessing[] = [
  {
    id: 'order_blessing_discipline',
    religionId: 'order',
    name: 'Залізна Дисципліна',
    icon: '🛡️',
    description: 'Дисципліна збільшує ваш захист.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'defense', value: 10, isPercentage: true },
      { stat: 'blockChance', value: 5, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'chaos',
      damageBonus: 10,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'order_blessing_precision',
    religionId: 'order',
    name: 'Точність',
    icon: '🎯',
    description: 'Кожна атака влучає в ціль.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'hitChance', value: 95, isPercentage: false }, // Встановлює на 95%
      { stat: 'critChance', value: 5, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'chaos',
      damageBonus: 20,
      defenseBonus: 15,
    },
  },
  
  {
    id: 'order_blessing_law_avatar',
    religionId: 'order',
    name: 'Аватар Закону',
    icon: '⚖️',
    description: 'Ви стаєте втіленням порядку. Імунітет до стану, +25% всі стати.',
    tier: 3,
    requiredFaith: 90,
    requiredLevel: 12,
    cost: 3000,
    bonuses: [
      { stat: 'statusEffectImmunity', value: 100, isPercentage: true },
      { stat: 'allStats', value: 25, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'chaos',
      damageBonus: 50,
      defenseBonus: 50,
    },
  },
];

// ============================================
// ХАОС
// ============================================
export const CHAOS_BLESSINGS: Blessing[] = [
  {
    id: 'chaos_blessing_randomness',
    religionId: 'chaos',
    name: 'Дар Хаосу',
    icon: '🎲',
    description: 'Кожна атака завдає випадковий урон від 50% до 200%.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'damageVariance', value: 150, isPercentage: true }, // ±150%
      { stat: 'critChance', value: 10, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'order',
      damageBonus: 10,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'chaos_blessing_madness',
    religionId: 'chaos',
    name: 'Божевілля',
    icon: '🤪',
    description: 'Кожні 3 атаки: подвійний урон, але отримуєте 10% урону.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'everyNthAttackBonus', value: 3, isPercentage: false },
      { stat: 'bonusAttackDamage', value: 100, isPercentage: true },
      { stat: 'selfDamage', value: 10, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'order',
      damageBonus: 25,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'chaos_blessing_entropy',
    religionId: 'chaos',
    name: 'Ентропія',
    icon: '💥',
    description: '5% шанс миттєво вбити ворога. 5% шанс миттєво померти.',
    tier: 3,
    requiredFaith: 100,
    requiredLevel: 15,
    cost: 5000,
    bonuses: [
      { stat: 'instantKillChance', value: 5, isPercentage: true },
      { stat: 'instantDeathChance', value: 5, isPercentage: true },
      { stat: 'chaosDamage', value: 75, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'order',
      damageBonus: 100,
      defenseBonus: 0,
    },
  },
];

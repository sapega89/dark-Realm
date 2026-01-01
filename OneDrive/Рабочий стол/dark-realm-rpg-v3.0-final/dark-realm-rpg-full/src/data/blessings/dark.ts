import { Blessing } from '../../types/religion';

// Благословення Культу Темряви
export const DARK_BLESSINGS: Blessing[] = [
  // ============================================
  // TIER 1 - Базові благословення
  // ============================================
  {
    id: 'dark_blessing_shadows',
    religionId: 'dark',
    name: 'Обійми Тіні',
    icon: '🌑',
    description: 'Тіні приховують вас, збільшуючи ухилення.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'evasion', value: 10, isPercentage: true },
      { stat: 'darkResistance', value: 15, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'light',
      damageBonus: 10,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'dark_blessing_lifesteal',
    religionId: 'dark',
    name: 'Крадіжка Життя',
    icon: '🩸',
    description: 'Ви вкрадаєте життєву силу ворогів.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'lifesteal', value: 5, isPercentage: true },
      { stat: 'holyResistance', value: -10, isPercentage: true }, // Слабкість до світла
    ],
    antiReligionBonus: {
      religionId: 'light',
      damageBonus: 5,
      defenseBonus: 5,
    },
  },
  
  // ============================================
  // TIER 2 - Середні благословення
  // ============================================
  {
    id: 'dark_blessing_corruption',
    religionId: 'dark',
    name: 'Сила Корупції',
    icon: '☠️',
    description: 'Ваші атаки corruption ворогів, зменшуючи їх захист.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'armorPenetration', value: 20, isPercentage: true },
      { stat: 'poisonDamage', value: 15, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'light',
      damageBonus: 25,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'dark_blessing_nightvision',
    religionId: 'dark',
    name: 'Зір у Темряві',
    icon: '👁️',
    description: 'Ви бачите приховане. Збільшує шанс критичного удару.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'critChance', value: 8, isPercentage: true },
      { stat: 'hitChance', value: 10, isPercentage: true },
      { stat: 'detectHidden', value: 1, isPercentage: false },
    ],
  },
  
  {
    id: 'dark_blessing_fear',
    religionId: 'dark',
    name: 'Аура Страху',
    icon: '😱',
    description: 'Вороги бояться вас, зменшуючи їх атаку.',
    tier: 2,
    requiredFaith: 50,
    requiredLevel: 7,
    cost: 750,
    bonuses: [
      { stat: 'enemyAttackDebuff', value: 15, isPercentage: true },
      { stat: 'intimidation', value: 30, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'light',
      damageBonus: 20,
      defenseBonus: 15,
    },
  },
  
  // ============================================
  // TIER 3 - Потужні благословення
  // ============================================
  {
    id: 'dark_blessing_vampiric_pact',
    religionId: 'dark',
    name: 'Вампірський Пакт',
    icon: '🦇',
    description: 'Ви стаєте вампіром. Величезний lifesteal, але -25% HP на сонці.',
    tier: 3,
    requiredFaith: 80,
    requiredLevel: 10,
    cost: 2000,
    bonuses: [
      { stat: 'lifesteal', value: 25, isPercentage: true },
      { stat: 'attack', value: 15, isPercentage: true },
      { stat: 'holyResistance', value: -30, isPercentage: true },
      { stat: 'hp', value: -10, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'light',
      damageBonus: -20, // Менше урону світлу
      defenseBonus: -20, // Менше захисту
    },
  },
  
  {
    id: 'dark_blessing_soul_reaper',
    religionId: 'dark',
    name: 'Жнець Душ',
    icon: '💀',
    description: 'За кожне вбивство отримуєте стак (+2% урон). Макс 10 стаків.',
    tier: 3,
    requiredFaith: 90,
    requiredLevel: 12,
    cost: 3000,
    bonuses: [
      { stat: 'killStackDamage', value: 2, isPercentage: true },
      { stat: 'killStackMax', value: 10, isPercentage: false },
      { stat: 'darkDamage', value: 30, isPercentage: true },
    ],
  },
  
  {
    id: 'dark_blessing_void_embrace',
    religionId: 'dark',
    name: 'Обійми Порожнечі',
    icon: '⚫',
    description: 'Ви стаєте частиною void. Імунітет до всіх дебафів, але не можете отримувати бафи.',
    tier: 3,
    requiredFaith: 100,
    requiredLevel: 15,
    cost: 5000,
    bonuses: [
      { stat: 'debuffImmunity', value: 100, isPercentage: true },
      { stat: 'buffImmunity', value: 100, isPercentage: true }, // Також не можна бафати
      { stat: 'darkResistance', value: 75, isPercentage: true },
      { stat: 'voidDamage', value: 50, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'light',
      damageBonus: 60,
      defenseBonus: 50,
    },
  },
];

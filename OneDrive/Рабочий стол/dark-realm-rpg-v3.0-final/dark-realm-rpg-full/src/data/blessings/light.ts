import { Blessing } from '../../types/religion';

// Благословення Церкви Світла
export const LIGHT_BLESSINGS: Blessing[] = [
  // ============================================
  // TIER 1 - Базові благословення
  // ============================================
  {
    id: 'light_blessing_radiance',
    religionId: 'light',
    name: 'Сяйво Світла',
    icon: '✨',
    description: 'Світло оточує вас, збільшуючи регенерацію HP.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'hpRegen', value: 5, isPercentage: false },
      { stat: 'holyResistance', value: 10, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'dark',
      damageBonus: 10,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'light_blessing_protection',
    religionId: 'light',
    name: 'Захист Праведних',
    icon: '🛡️',
    description: 'Священний щит захищає вас від зла.',
    tier: 1,
    requiredFaith: 10,
    requiredLevel: 1,
    cost: 100,
    bonuses: [
      { stat: 'defense', value: 5, isPercentage: true },
      { stat: 'darkResistance', value: 15, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'dark',
      damageBonus: 5,
      defenseBonus: 15,
    },
  },
  
  // ============================================
  // TIER 2 - Середні благословення
  // ============================================
  {
    id: 'light_blessing_smite',
    religionId: 'light',
    name: 'Кара Небес',
    icon: '⚡',
    description: 'Ваші атаки наповнюються святою силою.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'attack', value: 10, isPercentage: true },
      { stat: 'critDamage', value: 25, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'dark',
      damageBonus: 25,
      defenseBonus: 10,
    },
  },
  
  {
    id: 'light_blessing_healing',
    religionId: 'light',
    name: 'Дар Зцілення',
    icon: '💚',
    description: 'Світло дарує вам здатність до швидкого відновлення.',
    tier: 2,
    requiredFaith: 40,
    requiredLevel: 5,
    cost: 500,
    bonuses: [
      { stat: 'hp', value: 15, isPercentage: true },
      { stat: 'hpRegen', value: 10, isPercentage: false },
      { stat: 'healingReceived', value: 20, isPercentage: true },
    ],
  },
  
  {
    id: 'light_blessing_purity',
    religionId: 'light',
    name: 'Аура Чистоти',
    icon: '🌟',
    description: 'Ви очищені від зла та corruption.',
    tier: 2,
    requiredFaith: 50,
    requiredLevel: 7,
    cost: 750,
    bonuses: [
      { stat: 'poisonResistance', value: 50, isPercentage: true },
      { stat: 'darkResistance', value: 30, isPercentage: true },
      { stat: 'statusEffectResistance', value: 25, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'dark',
      damageBonus: 20,
      defenseBonus: 25,
    },
  },
  
  // ============================================
  // TIER 3 - Потужні благословення
  // ============================================
  {
    id: 'light_blessing_divine_wrath',
    religionId: 'light',
    name: 'Божественний Гнів',
    icon: '☀️',
    description: 'Сила сонця проявляється через вас. Критичні удари завдають спалюючий урон.',
    tier: 3,
    requiredFaith: 80,
    requiredLevel: 10,
    cost: 2000,
    bonuses: [
      { stat: 'attack', value: 20, isPercentage: true },
      { stat: 'critChance', value: 10, isPercentage: true },
      { stat: 'critDamage', value: 50, isPercentage: true },
      { stat: 'holyDamage', value: 30, isPercentage: true },
    ],
    antiReligionBonus: {
      religionId: 'dark',
      damageBonus: 50,
      defenseBonus: 30,
    },
  },
  
  {
    id: 'light_blessing_resurrection',
    religionId: 'light',
    name: 'Воскресіння Праведних',
    icon: '🕊️',
    description: 'Якщо ви помираєте, світло воскрешає вас з 50% HP. Раз на день.',
    tier: 3,
    requiredFaith: 90,
    requiredLevel: 12,
    cost: 3000,
    bonuses: [
      { stat: 'autoRevive', value: 50, isPercentage: true },
      { stat: 'holyResistance', value: 50, isPercentage: true },
    ],
  },
  
  {
    id: 'light_blessing_sacred_ground',
    religionId: 'light',
    name: 'Священна Земля',
    icon: '⛪',
    description: 'Земля під вашими ногами стає святою, благословляючи союзників.',
    tier: 3,
    requiredFaith: 100,
    requiredLevel: 15,
    cost: 5000,
    bonuses: [
      { stat: 'hp', value: 25, isPercentage: true },
      { stat: 'hpRegen', value: 20, isPercentage: false },
      { stat: 'defense', value: 20, isPercentage: true },
      { stat: 'allyBuffRadius', value: 5, isPercentage: false },
    ],
    antiReligionBonus: {
      religionId: 'dark',
      damageBonus: 40,
      defenseBonus: 40,
    },
  },
];

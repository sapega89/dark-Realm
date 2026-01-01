import { Skill } from '../../types/skills';

// Дерево навичок МАГА (Mage)
export const MAGE_SKILLS: Record<string, Skill> = {
  // ============================================
  // ПАСИВНІ НАВИЧКИ (Tier 0-1)
  // ============================================
  
  mage_intelligence: {
    id: 'mage_intelligence',
    name: 'Розум Мага',
    icon: '🧠',
    description: 'Постійно збільшує інтелект на 5.',
    type: 'passive',
    requiredLevel: 1,
    manaCost: 0,
    cooldown: 0,
    targetType: 'self',
    effects: [],
    passiveBonus: {
      stat: 'intelligence',
      value: 5,
      isPercentage: false,
    },
  },
  
  mage_mana_pool: {
    id: 'mage_mana_pool',
    name: 'Резервуар Мани',
    icon: '💙',
    description: 'Збільшує максимальну ману на 15%.',
    type: 'passive',
    requiredLevel: 1,
    manaCost: 0,
    cooldown: 0,
    targetType: 'self',
    effects: [],
    passiveBonus: {
      stat: 'mana',
      value: 15,
      isPercentage: true,
    },
  },
  
  // ============================================
  // АКТИВНІ НАВИЧКИ (Tier 1)
  // ============================================
  
  fireball: {
    id: 'fireball',
    name: 'Вогняна Куля',
    icon: '🔥',
    description: 'Завдає 180% магічного вогняного урону одному ворогу.',
    type: 'active',
    requiredLevel: 2,
    requiredSkills: ['mage_intelligence'],
    manaCost: 15,
    cooldown: 2,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 1.8,
        damageType: 'magical',
      },
    ],
    scalesWithStat: 'intelligence',
    scalingRatio: 1.8,
  },
  
  ice_shard: {
    id: 'ice_shard',
    name: 'Крижана Стріла',
    icon: '❄️',
    description: 'Завдає 150% магічного урону та сповільнює на 2 ходи.',
    type: 'active',
    requiredLevel: 2,
    requiredSkills: ['mage_intelligence'],
    manaCost: 12,
    cooldown: 2,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 1.5,
        damageType: 'magical',
      },
      {
        type: 'debuff',
        value: 30,
        duration: 2,
        stat: 'speed',
      },
    ],
    scalesWithStat: 'intelligence',
    scalingRatio: 1.5,
  },
  
  arcane_shield: {
    id: 'arcane_shield',
    name: 'Магічний Щит',
    icon: '🔮',
    description: 'Створює щит, що поглинає урон. Міцність = 50% від максимального HP.',
    type: 'active',
    requiredLevel: 3,
    requiredSkills: ['mage_mana_pool'],
    manaCost: 20,
    cooldown: 4,
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 50,
        duration: 3,
        stat: 'shield',
      },
    ],
  },
  
  // ============================================
  // АКТИВНІ НАВИЧКИ (Tier 2)
  // ============================================
  
  chain_lightning: {
    id: 'chain_lightning',
    name: 'Ланцюгова Блискавка',
    icon: '⚡',
    description: 'Вражає одного ворога (200% урон), потім стрибає до 2 інших (100% урон кожному).',
    type: 'active',
    requiredLevel: 5,
    requiredSkills: ['fireball'],
    manaCost: 30,
    cooldown: 4,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 2.0,
        damageType: 'magical',
      },
    ],
    scalesWithStat: 'intelligence',
    scalingRatio: 2.0,
  },
  
  blizzard: {
    id: 'blizzard',
    name: 'Снігова Буря',
    icon: '🌨️',
    description: 'Завдає 100% урону ВСІМ ворогам та замороже їх на 1 хід.',
    type: 'active',
    requiredLevel: 6,
    requiredSkills: ['ice_shard'],
    manaCost: 35,
    cooldown: 5,
    targetType: 'all_enemies',
    effects: [
      {
        type: 'damage',
        value: 1.0,
        damageType: 'magical',
      },
      {
        type: 'stun',
        value: 1,
        duration: 1,
      },
    ],
    scalesWithStat: 'intelligence',
    scalingRatio: 1.0,
  },
  
  mana_restoration: {
    id: 'mana_restoration',
    name: 'Відновлення Мани',
    icon: '💫',
    description: 'Миттєво відновлює 40% максимальної мани.',
    type: 'active',
    requiredLevel: 5,
    requiredSkills: ['mage_mana_pool'],
    manaCost: 0,
    cooldown: 8,
    targetType: 'self',
    effects: [
      {
        type: 'heal',
        value: 40,
      },
    ],
  },
  
  // ============================================
  // УЛЬТИМАТИВНІ НАВИЧКИ (Tier 3)
  // ============================================
  
  meteor_storm: {
    id: 'meteor_storm',
    name: 'Метеоритний Дощ',
    icon: '☄️',
    description: 'Викликає метеорити, які завдають 250% урону ВСІМ ворогам тричі протягом 3 ходів.',
    type: 'ultimate',
    requiredLevel: 10,
    requiredSkills: ['fireball', 'chain_lightning'],
    manaCost: 60,
    cooldown: 12,
    targetType: 'all_enemies',
    effects: [
      {
        type: 'dot',
        value: 2.5,
        duration: 3,
        damageType: 'magical',
      },
    ],
    scalesWithStat: 'intelligence',
    scalingRatio: 2.5,
  },
  
  time_stop: {
    id: 'time_stop',
    name: 'Зупинка Часу',
    icon: '⏱️',
    description: 'Зупиняє час на 1 хід. Вороги не можуть атакувати, а ви отримуєте додатковий хід.',
    type: 'ultimate',
    requiredLevel: 12,
    requiredSkills: ['blizzard', 'arcane_shield'],
    manaCost: 80,
    cooldown: 15,
    targetType: 'all_enemies',
    effects: [
      {
        type: 'stun',
        value: 1,
        duration: 1,
      },
    ],
  },
  
  arcane_explosion: {
    id: 'arcane_explosion',
    name: 'Магічний Вибух',
    icon: '💥',
    description: 'Вибух чистої магії. Завдає 400% урону одному ворогу та 200% іншим навколо нього.',
    type: 'ultimate',
    requiredLevel: 11,
    requiredSkills: ['chain_lightning'],
    manaCost: 70,
    cooldown: 10,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 4.0,
        damageType: 'magical',
      },
    ],
    scalesWithStat: 'intelligence',
    scalingRatio: 4.0,
  },
};

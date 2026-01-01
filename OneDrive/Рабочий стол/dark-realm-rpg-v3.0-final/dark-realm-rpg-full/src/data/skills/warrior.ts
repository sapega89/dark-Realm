import { Skill } from '../../types/skills';

// Дерево навичок ВОЇНА (Warrior)
export const WARRIOR_SKILLS: Record<string, Skill> = {
  // ============================================
  // ПАСИВНІ НАВИЧКИ (Tier 0-1)
  // ============================================
  
  warrior_strength: {
    id: 'warrior_strength',
    name: 'Сила Воїна',
    icon: '💪',
    description: 'Постійно збільшує силу на 5.',
    type: 'passive',
    requiredLevel: 1,
    manaCost: 0,
    cooldown: 0,
    targetType: 'self',
    effects: [],
    passiveBonus: {
      stat: 'strength',
      value: 5,
      isPercentage: false,
    },
  },
  
  warrior_vitality: {
    id: 'warrior_vitality',
    name: 'Витривалість',
    icon: '❤️',
    description: 'Збільшує максимальне HP на 10%.',
    type: 'passive',
    requiredLevel: 1,
    manaCost: 0,
    cooldown: 0,
    targetType: 'self',
    effects: [],
    passiveBonus: {
      stat: 'hp',
      value: 10,
      isPercentage: true,
    },
  },
  
  // ============================================
  // АКТИВНІ НАВИЧКИ (Tier 1)
  // ============================================
  
  power_strike: {
    id: 'power_strike',
    name: 'Могутній Удар',
    icon: '⚔️',
    description: 'Завдає 150% фізичного урону одному ворогу.',
    type: 'active',
    requiredLevel: 2,
    requiredSkills: ['warrior_strength'],
    manaCost: 10,
    cooldown: 2,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 1.5,
        damageType: 'physical',
      },
    ],
    scalesWithStat: 'strength',
    scalingRatio: 1.5,
  },
  
  shield_bash: {
    id: 'shield_bash',
    name: 'Удар Щитом',
    icon: '🛡️',
    description: 'Завдає 100% урону та оглушує ворога на 1 хід.',
    type: 'active',
    requiredLevel: 3,
    requiredSkills: ['warrior_vitality'],
    manaCost: 15,
    cooldown: 3,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 1.0,
        damageType: 'physical',
      },
      {
        type: 'stun',
        value: 1,
        duration: 1,
      },
    ],
    scalesWithStat: 'strength',
    scalingRatio: 1.0,
  },
  
  // ============================================
  // АКТИВНІ НАВИЧКИ (Tier 2)
  // ============================================
  
  whirlwind: {
    id: 'whirlwind',
    name: 'Вихор Сталі',
    icon: '🌪️',
    description: 'Атакує ВСІХ ворогів, завдаючи 120% урону кожному.',
    type: 'active',
    requiredLevel: 5,
    requiredSkills: ['power_strike'],
    manaCost: 25,
    cooldown: 4,
    targetType: 'all_enemies',
    effects: [
      {
        type: 'damage',
        value: 1.2,
        damageType: 'physical',
      },
    ],
    scalesWithStat: 'strength',
    scalingRatio: 1.2,
  },
  
  battle_cry: {
    id: 'battle_cry',
    name: 'Бойовий Крик',
    icon: '📢',
    description: 'Збільшує атаку на 30% на 3 ходи.',
    type: 'active',
    requiredLevel: 5,
    requiredSkills: ['power_strike'],
    manaCost: 20,
    cooldown: 5,
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 30,
        duration: 3,
        stat: 'attack',
      },
    ],
  },
  
  // ============================================
  // УЛЬТИМАТИВНІ НАВИЧКИ (Tier 3)
  // ============================================
  
  berserk_rage: {
    id: 'berserk_rage',
    name: 'Лють Берсерка',
    icon: '😡',
    description: 'Збільшує урон на 50% та швидкість атаки на 100% на 5 ходів. Після закінчення: виснаження.',
    type: 'ultimate',
    requiredLevel: 10,
    requiredSkills: ['battle_cry', 'whirlwind'],
    manaCost: 50,
    cooldown: 10,
    targetType: 'self',
    effects: [
      {
        type: 'buff',
        value: 50,
        duration: 5,
        stat: 'damage',
      },
      {
        type: 'buff',
        value: 100,
        duration: 5,
        stat: 'attackSpeed',
      },
    ],
  },
  
  execute: {
    id: 'execute',
    name: 'Страта',
    icon: '💀',
    description: 'Завдає 300% урону ворогу. Якщо HP ворога < 25%, миттєво вбиває.',
    type: 'ultimate',
    requiredLevel: 12,
    requiredSkills: ['power_strike', 'shield_bash'],
    manaCost: 40,
    cooldown: 8,
    targetType: 'single_enemy',
    effects: [
      {
        type: 'damage',
        value: 3.0,
        damageType: 'physical',
      },
    ],
    scalesWithStat: 'strength',
    scalingRatio: 3.0,
  },
};

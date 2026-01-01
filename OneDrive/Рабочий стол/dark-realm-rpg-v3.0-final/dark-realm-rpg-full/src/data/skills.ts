import { Skill, SkillTree, SkillTreeNode } from '../types/skills';
import { WARRIOR_SKILLS } from './skills/warrior';
import { MAGE_SKILLS } from './skills/mage';
import { UNIVERSAL_SKILLS } from './skills/universal';

// Всі навички разом
export const ALL_SKILLS: Record<string, Skill> = {
  ...WARRIOR_SKILLS,
  ...MAGE_SKILLS,
  ...UNIVERSAL_SKILLS,
};

// Отримати навичку за ID
export function getSkillById(skillId: string): Skill | undefined {
  return ALL_SKILLS[skillId];
}

// Створити дерево навичок воїна
export function createWarriorSkillTree(): SkillTree {
  const nodes: Record<string, SkillTreeNode> = {};
  
  // Tier 0-1: Пасивки
  nodes['warrior_strength'] = {
    skill: WARRIOR_SKILLS.warrior_strength,
    position: { x: 1, y: 1 },
    isUnlocked: true,
    isLearned: false,
    connectedTo: ['power_strike', 'battle_cry'],
  };
  
  nodes['warrior_vitality'] = {
    skill: WARRIOR_SKILLS.warrior_vitality,
    position: { x: 3, y: 1 },
    isUnlocked: true,
    isLearned: false,
    connectedTo: ['shield_bash'],
  };
  
  // Tier 1: Активні
  nodes['power_strike'] = {
    skill: WARRIOR_SKILLS.power_strike,
    position: { x: 1, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['whirlwind', 'battle_cry', 'execute'],
  };
  
  nodes['shield_bash'] = {
    skill: WARRIOR_SKILLS.shield_bash,
    position: { x: 3, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['execute'],
  };
  
  // Tier 2: Потужні
  nodes['whirlwind'] = {
    skill: WARRIOR_SKILLS.whirlwind,
    position: { x: 0, y: 3 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['berserk_rage'],
  };
  
  nodes['battle_cry'] = {
    skill: WARRIOR_SKILLS.battle_cry,
    position: { x: 2, y: 3 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['berserk_rage'],
  };
  
  // Tier 3: Ультимативні
  nodes['berserk_rage'] = {
    skill: WARRIOR_SKILLS.berserk_rage,
    position: { x: 1, y: 4 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  nodes['execute'] = {
    skill: WARRIOR_SKILLS.execute,
    position: { x: 3, y: 4 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  return {
    id: 'warrior_tree',
    name: 'Воїн',
    icon: '⚔️',
    description: 'Майстер ближнього бою та фізичного урону.',
    type: 'warrior',
    nodes,
  };
}

// Створити дерево навичок мага
export function createMageSkillTree(): SkillTree {
  const nodes: Record<string, SkillTreeNode> = {};
  
  // Tier 0-1: Пасивки
  nodes['mage_intelligence'] = {
    skill: MAGE_SKILLS.mage_intelligence,
    position: { x: 1, y: 1 },
    isUnlocked: true,
    isLearned: false,
    connectedTo: ['fireball', 'ice_shard'],
  };
  
  nodes['mage_mana_pool'] = {
    skill: MAGE_SKILLS.mage_mana_pool,
    position: { x: 3, y: 1 },
    isUnlocked: true,
    isLearned: false,
    connectedTo: ['arcane_shield', 'mana_restoration'],
  };
  
  // Tier 1: Базова магія
  nodes['fireball'] = {
    skill: MAGE_SKILLS.fireball,
    position: { x: 0, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['chain_lightning', 'meteor_storm'],
  };
  
  nodes['ice_shard'] = {
    skill: MAGE_SKILLS.ice_shard,
    position: { x: 2, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['blizzard'],
  };
  
  nodes['arcane_shield'] = {
    skill: MAGE_SKILLS.arcane_shield,
    position: { x: 4, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['time_stop'],
  };
  
  // Tier 2: Просунута магія
  nodes['chain_lightning'] = {
    skill: MAGE_SKILLS.chain_lightning,
    position: { x: 0, y: 3 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['meteor_storm', 'arcane_explosion'],
  };
  
  nodes['blizzard'] = {
    skill: MAGE_SKILLS.blizzard,
    position: { x: 2, y: 3 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['time_stop'],
  };
  
  nodes['mana_restoration'] = {
    skill: MAGE_SKILLS.mana_restoration,
    position: { x: 4, y: 3 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  // Tier 3: Ультимативна магія
  nodes['meteor_storm'] = {
    skill: MAGE_SKILLS.meteor_storm,
    position: { x: 0, y: 4 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  nodes['arcane_explosion'] = {
    skill: MAGE_SKILLS.arcane_explosion,
    position: { x: 1, y: 4 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  nodes['time_stop'] = {
    skill: MAGE_SKILLS.time_stop,
    position: { x: 3, y: 4 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  return {
    id: 'mage_tree',
    name: 'Маг',
    icon: '🔮',
    description: 'Майстер стихійної магії та контролю.',
    type: 'mage',
    nodes,
  };
}

// Створити універсальне дерево
export function createUniversalSkillTree(): SkillTree {
  const nodes: Record<string, SkillTreeNode> = {};
  
  nodes['basic_healing'] = {
    skill: UNIVERSAL_SKILLS.basic_healing,
    position: { x: 1, y: 1 },
    isUnlocked: true,
    isLearned: false,
    connectedTo: ['second_wind'],
  };
  
  nodes['meditation'] = {
    skill: UNIVERSAL_SKILLS.meditation,
    position: { x: 3, y: 1 },
    isUnlocked: true,
    isLearned: false,
    connectedTo: [],
  };
  
  nodes['dodge'] = {
    skill: UNIVERSAL_SKILLS.dodge,
    position: { x: 0, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['counter_attack'],
  };
  
  nodes['counter_attack'] = {
    skill: UNIVERSAL_SKILLS.counter_attack,
    position: { x: 0, y: 3 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  nodes['second_wind'] = {
    skill: UNIVERSAL_SKILLS.second_wind,
    position: { x: 2, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: ['divine_intervention'],
  };
  
  nodes['resurrection'] = {
    skill: UNIVERSAL_SKILLS.resurrection,
    position: { x: 4, y: 2 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  nodes['divine_intervention'] = {
    skill: UNIVERSAL_SKILLS.divine_intervention,
    position: { x: 2, y: 4 },
    isUnlocked: false,
    isLearned: false,
    connectedTo: [],
  };
  
  return {
    id: 'universal_tree',
    name: 'Універсальні',
    icon: '✨',
    description: 'Навички доступні всім класам.',
    type: 'universal',
    nodes,
  };
}

// Ініціалізувати всі дерева
export function initializeSkillTrees(): Record<string, SkillTree> {
  return {
    warrior_tree: createWarriorSkillTree(),
    mage_tree: createMageSkillTree(),
    universal_tree: createUniversalSkillTree(),
  };
}

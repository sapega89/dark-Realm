// Типи для системи навичок та магії

export type SkillType = 'passive' | 'active' | 'ultimate';
export type DamageType = 'physical' | 'magical' | 'true';
export type TargetType = 'self' | 'single_enemy' | 'all_enemies' | 'ally' | 'all_allies';

export interface SkillEffect {
  type: 'damage' | 'heal' | 'buff' | 'debuff' | 'dot' | 'hot' | 'stun' | 'root' | 'silence';
  value: number;
  duration?: number; // Ходи
  damageType?: DamageType;
  stat?: string; // Для buff/debuff
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  description: string;
  type: SkillType;
  
  // Вимоги
  requiredLevel: number;
  requiredClass?: string;
  requiredSkills?: string[]; // IDs скілів-пререквізитів
  
  // Вартість
  manaCost: number;
  cooldown: number; // Ходи
  currentCooldown?: number;
  
  // Ефекти
  targetType: TargetType;
  effects: SkillEffect[];
  
  // Масштабування
  scalesWithStat?: string; // 'strength', 'intelligence', etc
  scalingRatio?: number; // % від стату
  
  // Для пасивок
  passiveBonus?: {
    stat: string;
    value: number;
    isPercentage: boolean;
  };
  
  // Візуальні ефекти
  animation?: string;
  sound?: string;
}

export interface SkillTreeNode {
  skill: Skill;
  position: { x: number; y: number };
  isUnlocked: boolean;
  isLearned: boolean;
  connectedTo: string[]; // IDs інших вузлів
}

export interface SkillTree {
  id: string;
  name: string;
  icon: string;
  description: string;
  type: 'warrior' | 'mage' | 'archer' | 'universal';
  nodes: Record<string, SkillTreeNode>;
}

export interface PlayerSkills {
  learnedSkills: string[]; // IDs вивчених навичок
  activeSkills: string[]; // IDs навичок на панелі (макс 8)
  skillPoints: number;
  skillTrees: Record<string, SkillTree>;
}

// Баф/дебаф
export interface StatusEffect {
  id: string;
  name: string;
  icon: string;
  type: 'buff' | 'debuff';
  stat: string;
  value: number;
  duration: number; // Залишилось ходів
  source: string; // Skill ID
}

// Cooldown tracker
export interface CooldownInfo {
  skillId: string;
  remainingTurns: number;
}

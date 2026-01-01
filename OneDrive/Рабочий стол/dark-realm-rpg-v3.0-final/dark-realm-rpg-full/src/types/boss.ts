// Типи для системи босів

export type BossPhase = 'phase1' | 'phase2' | 'phase3' | 'enrage';

export interface BossAbility {
  id: string;
  name: string;
  icon: string;
  description: string;
  
  // Використання
  cooldown: number; // Ходи
  currentCooldown?: number;
  manaCost?: number;
  
  // Умови
  minPhase?: BossPhase;
  maxPhase?: BossPhase;
  hpThreshold?: number; // % HP для активації
  
  // Ефекти
  damage?: number;
  damageType?: 'physical' | 'magical' | 'true';
  targetType: 'single' | 'all' | 'random' | 'self';
  
  // Спеціальні ефекти
  effects?: {
    type: 'stun' | 'dot' | 'buff' | 'debuff' | 'summon' | 'heal' | 'shield';
    value: number;
    duration?: number;
    target?: string;
  }[];
  
  // Анімація/звуки
  animation?: string;
  castTime?: number; // Ходи підготовки
}

export interface BossPhaseData {
  phase: BossPhase;
  hpThreshold: number; // % HP коли починається фаза
  abilities: string[]; // IDs здібностей доступних у цій фазі
  mechanics?: string[]; // Спеціальні механіки
  buffEffects?: {
    stat: string;
    value: number;
  }[];
  onEnter?: string; // Діалог при вході у фазу
}

export interface Boss {
  id: string;
  name: string;
  title: string;
  icon: string;
  portrait?: string;
  
  // Базові характеристики
  level: number;
  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  
  // Стати
  strength: number;
  intelligence: number;
  dexterity: number;
  constitution: number;
  
  // Особливості босу
  phases: BossPhaseData[];
  abilities: BossAbility[];
  
  // Імунітети
  immunities: string[]; // Типи урону/ефектів
  resistances: {
    type: string;
    value: number; // %
  }[];
  
  // Лут
  lootTable: {
    guaranteed: string[]; // Item IDs
    possible: {
      itemId: string;
      chance: number; // %
    }[];
    goldMin: number;
    goldMax: number;
    experienceReward: number;
  };
  
  // Локація
  location: string;
  arenaSize: { width: number; height: number };
  
  // Діалоги
  dialogue: {
    encounter: string[];
    phase2?: string[];
    phase3?: string[];
    enrage?: string[];
    defeat: string[];
    victory: string[]; // Якщо бос переміг гравця
  };
  
  // Досягнення
  achievement?: {
    id: string;
    name: string;
    description: string;
  };
}

// Стан бою з босом
export interface BossFight {
  boss: Boss;
  currentPhase: BossPhase;
  currentHp: number;
  maxHp: number;
  
  // Здібності
  abilityQueue: string[]; // Черга використання здібностей
  abilityCooldowns: Record<string, number>;
  
  // Саммони
  summons: string[]; // Monster IDs
  
  // Енрейдж
  enrageTimer?: number;
  isEnraged: boolean;
  
  // Механіки
  activeMechanics: string[];
  
  // Статистика
  startTime: number;
  damageDealt: number;
  damageTaken: number;
  abilitiesUsed: Record<string, number>;
}

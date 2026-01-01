// Типи для монстрів та бою

export interface Position {
  x: number;
  y: number;
}

export interface Monster {
  id: string;
  baseId: string;
  name: string;
  icon: string;
  level: number;
  
  // Характеристики
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  
  // Позиція
  position: Position;
  
  // Стан
  isUnique: boolean;
  isAggressive: boolean;
  isInCombat: boolean;
  
  // Дроп
  dropGold: { min: number; max: number };
  dropExp: number;
  
  // AI
  movementAI: 'IDLE' | 'WANDER' | 'PATROL' | 'CHASE' | 'GUARD' | 'FLEE';
  aggroRange: number;
}

export interface Ally {
  id: string;
  type: 'player' | 'companion' | 'mercenary';
  name: string;
  icon: string;
  
  hp: number;
  maxHp: number;
  mana?: number;
  maxMana?: number;
  
  attack: number;
  defense: number;
  
  // Компаньйон
  loyalty?: number; // 0-100
  
  // Найманець
  dailyCost?: number;
  daysLeft?: number;
}

export interface CombatLogEntry {
  id: string;
  type: 'attack' | 'damage' | 'heal' | 'critical' | 'miss' | 'victory' | 'defeat' | 'skill' | 'buff' | 'debuff';
  icon: string;
  message: string;
  timestamp: number;
}

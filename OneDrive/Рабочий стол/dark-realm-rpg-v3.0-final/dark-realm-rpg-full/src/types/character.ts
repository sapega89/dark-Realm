// Типи для створення персонажа

export interface Race {
  id: string;
  name: string;
  icon: string;
  description: string;
  bonuses: {
    strength?: number;
    dexterity?: number;
    intelligence?: number;
    constitution?: number;
    wisdom?: number;
    hp?: number;
    mana?: number;
    defense?: number;
  };
  startingItems?: string[];
}

export interface Attributes {
  strength: number;
  dexterity: number;
  intelligence: number;
  constitution: number;
  wisdom: number;
}

export interface CharacterStats {
  maxHp: number;
  currentHp: number;
  maxMana: number;
  currentMana: number;
  attack: number;
  defense: number;
  magicPower: number;
  hitChance: number;
  evasion: number;
  critChance: number;
  critDamage: number;
}

export interface PlayerCharacter {
  // Базова інформація
  name: string;
  avatar: string;
  race: Race;
  level: number;
  exp: number;
  expToNextLevel: number;
  
  // Атрибути
  attributes: Attributes;
  
  // Похідні характеристики
  stats: CharacterStats;
  
  // Ресурси
  gold: number;
  
  // Позиція
  currentLocation: string;
  position: { x: number; y: number };
  
  // Стан
  isInCombat: boolean;
}

export interface CharacterCreationData {
  race: Race | null;
  attributes: Attributes;
  avatar: string;
  name: string;
  step: 1 | 2 | 3 | 4;
}

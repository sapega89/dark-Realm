// Типи для системи локацій

export interface Location {
  id: string;
  name: string;
  description: string;
  type: 'city' | 'wilderness' | 'dungeon' | 'boss';
  recommendedLevel: number;
  dangerLevel: 'safe' | 'low' | 'medium' | 'high' | 'extreme';
  
  // Посилання на карту
  mapId: string;
  
  // Доступність
  isUnlocked: boolean;
  requiredLevel?: number;
  requiredQuest?: string;
  
  // З'єднання
  connections: LocationConnection[];
}

export interface LocationConnection {
  targetLocationId: string;
  gateId: string;
  direction: 'north' | 'south' | 'east' | 'west';
  travelTime: number; // Секунди
  toll?: number; // Золото
  requiredLevel?: number;
  isLocked?: boolean;
  unlockQuest?: string;
}

export interface WorldMap {
  locations: Location[];
  currentLocationId: string;
}

// Інформація про зону (для монстрів)
export interface ZoneInfo {
  monsterTypes: string[]; // IDs базових монстрів
  monsterLevelRange: { min: number; max: number };
  uniqueMonster?: {
    id: string;
    spawnChance: number;
    respawnTime: number; // Мілісекунди
  };
  bossMonster?: {
    id: string;
    position: { x: number; y: number };
  };
}

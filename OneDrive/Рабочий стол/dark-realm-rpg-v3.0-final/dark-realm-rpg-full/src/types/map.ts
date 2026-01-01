// Типи для карти та локацій

export type CellType = 
  | 'grass' | 'forest' | 'road' | 'mountain' | 'water'
  | 'wall' | 'gate' | 'building' | 'safe_zone'
  | 'lava' | 'stone';

export interface MapCell {
  x: number;
  y: number;
  type: CellType;
  icon: string;
  isWalkable: boolean;
  isInteractable: boolean;
  buildingId?: string;
}

export interface MapData {
  id: string;
  name: string;
  type: 'normal' | 'city' | 'boss';
  size: { width: number; height: number };
  cells: MapCell[][];
  
  // Спавн точки
  playerSpawn: { x: number; y: number };
  monsterSpawns: { x: number; y: number }[];
  
  // Ворота (для міст)
  gates?: Gate[];
}

export interface Gate {
  id: string;
  name: string;
  position: { x: number; y: number };
  direction: 'north' | 'south' | 'east' | 'west';
  leadsTo: string; // location ID
  requiredLevel?: number;
  toll?: number;
}

export interface Building {
  id: string;
  name: string;
  icon: string;
  type: 'shop' | 'guild' | 'church' | 'bank' | 'warehouse' | 'alchemy' | 'blacksmith' | 'laboratory' | 'town_hall';
  position: { x: number; y: number };
}

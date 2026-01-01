import { Location, ZoneInfo } from '../types/locations';

export const LOCATIONS: Record<string, Location> = {
  village: {
    id: 'village',
    name: 'Село Світанку',
    description: 'Затишне село, захищене від монстрів. Тут є магазини, гільдії та безпечні зони.',
    type: 'city',
    recommendedLevel: 1,
    dangerLevel: 'safe',
    mapId: 'village',
    isUnlocked: true,
    connections: [
      {
        targetLocationId: 'dark_forest',
        gateId: 'north_gate',
        direction: 'north',
        travelTime: 3,
      },
      {
        targetLocationId: 'plains',
        gateId: 'south_gate',
        direction: 'south',
        travelTime: 3,
      },
      {
        targetLocationId: 'swamp',
        gateId: 'west_gate',
        direction: 'west',
        travelTime: 5,
      },
      {
        targetLocationId: 'mountains',
        gateId: 'east_gate',
        direction: 'east',
        travelTime: 5,
      },
    ],
  },

  dark_forest: {
    id: 'dark_forest',
    name: 'Темний Ліс',
    description: 'Похмурий ліс, населений гоблінами та вовками. Ідеально для початківців.',
    type: 'wilderness',
    recommendedLevel: 3,
    dangerLevel: 'low',
    mapId: 'dark_forest',
    isUnlocked: true,
    connections: [
      {
        targetLocationId: 'village',
        gateId: 'south_exit',
        direction: 'south',
        travelTime: 3,
      },
      {
        targetLocationId: 'spider_cave',
        gateId: 'cave_entrance',
        direction: 'north',
        travelTime: 1,
        requiredLevel: 5,
      },
    ],
  },

  plains: {
    id: 'plains',
    name: 'Безкрайні Рівнини',
    description: 'Відкриті рівнини з розсіяними монстрами. Середній рівень небезпеки.',
    type: 'wilderness',
    recommendedLevel: 5,
    dangerLevel: 'medium',
    mapId: 'plains',
    isUnlocked: true,
    connections: [
      {
        targetLocationId: 'village',
        gateId: 'north_exit',
        direction: 'north',
        travelTime: 3,
      },
    ],
  },

  swamp: {
    id: 'swamp',
    name: 'Отруйні Болота',
    description: 'Небезпечні болота, повні отруйних тварин. Потрібен досвід.',
    type: 'wilderness',
    recommendedLevel: 7,
    dangerLevel: 'high',
    mapId: 'swamp',
    isUnlocked: true,
    connections: [
      {
        targetLocationId: 'village',
        gateId: 'east_exit',
        direction: 'east',
        travelTime: 5,
      },
    ],
  },

  mountains: {
    id: 'mountains',
    name: 'Кам\'яні Гори',
    description: 'Високі гори з гігантами та драконами. Тільки для досвідчених.',
    type: 'wilderness',
    recommendedLevel: 10,
    dangerLevel: 'extreme',
    mapId: 'mountains',
    isUnlocked: true,
    connections: [
      {
        targetLocationId: 'village',
        gateId: 'west_exit',
        direction: 'west',
        travelTime: 5,
      },
      {
        targetLocationId: 'mountain_cave',
        gateId: 'north_cave',
        direction: 'north',
        travelTime: 1,
        requiredLevel: 8,
      },
    ],
  },

  spider_cave: {
    id: 'spider_cave',
    name: 'Печера Павуків',
    description: 'Темна печера, заповнена гігантськими павуками. Підземелля 1 рівня.',
    type: 'dungeon',
    recommendedLevel: 5,
    dangerLevel: 'medium',
    mapId: 'spider_cave',
    isUnlocked: false,
    requiredLevel: 5,
    connections: [
      {
        targetLocationId: 'dark_forest',
        gateId: 'exit',
        direction: 'south',
        travelTime: 1,
      },
    ],
  },

  mountain_cave: {
    id: 'mountain_cave',
    name: 'Гірська Печера',
    description: 'Глибока печера в горах з древніми тролями. Підземелля 2 рівня.',
    type: 'dungeon',
    recommendedLevel: 10,
    dangerLevel: 'high',
    mapId: 'mountain_cave',
    isUnlocked: false,
    requiredLevel: 8,
    connections: [
      {
        targetLocationId: 'mountains',
        gateId: 'exit',
        direction: 'south',
        travelTime: 1,
      },
    ],
  },
};

// Інформація про зони для генерації монстрів
export const ZONE_INFO: Record<string, ZoneInfo> = {
  dark_forest: {
    monsterTypes: ['goblin', 'wolf', 'slime'],
    monsterLevelRange: { min: 1, max: 5 },
    uniqueMonster: {
      id: 'alpha_wolf',
      spawnChance: 0.1,
      respawnTime: 3600000, // 1 година
    },
  },

  plains: {
    monsterTypes: ['wolf', 'bandit', 'wild_boar'],
    monsterLevelRange: { min: 3, max: 8 },
    uniqueMonster: {
      id: 'bandit_chief',
      spawnChance: 0.08,
      respawnTime: 7200000, // 2 години
    },
  },

  swamp: {
    monsterTypes: ['slime', 'swamp_troll', 'poison_snake'],
    monsterLevelRange: { min: 5, max: 12 },
    uniqueMonster: {
      id: 'swamp_king',
      spawnChance: 0.05,
      respawnTime: 10800000, // 3 години
    },
  },

  mountains: {
    monsterTypes: ['mountain_troll', 'stone_golem', 'harpy'],
    monsterLevelRange: { min: 8, max: 15 },
    uniqueMonster: {
      id: 'ancient_golem',
      spawnChance: 0.05,
      respawnTime: 14400000, // 4 години
    },
  },

  spider_cave: {
    monsterTypes: ['giant_spider', 'cave_spider', 'spider_queen'],
    monsterLevelRange: { min: 5, max: 10 },
  },

  mountain_cave: {
    monsterTypes: ['cave_troll', 'rock_elemental', 'bat_swarm'],
    monsterLevelRange: { min: 8, max: 15 },
  },
};

export function getLocationById(id: string): Location | undefined {
  return LOCATIONS[id];
}

export function getAvailableConnections(locationId: string): Location[] {
  const location = LOCATIONS[locationId];
  if (!location) return [];

  return location.connections
    .map(conn => LOCATIONS[conn.targetLocationId])
    .filter(loc => loc && loc.isUnlocked);
}

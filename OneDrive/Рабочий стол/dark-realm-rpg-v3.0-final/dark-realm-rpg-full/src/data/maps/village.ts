import { MapData, MapCell } from '../../types/map';

// Іконки для різних типів клітинок
const CELL_ICONS: Record<string, string> = {
  wall: '🏰',
  gate: '🚪',
  road: '🛤️',
  building: '🏠',
  safe_zone: '🟢',
  grass: '🌿',
  
  // Спеціальні будівлі
  shop: '🛒',
  guild_warrior: '⚔️',
  guild_mage: '🔮',
  church_light: '☀️',
  church_dark: '🌑',
  church_nature: '🌿',
  church_order: '⚖️',
  church_chaos: '🌀',
  bank: '💰',
  warehouse: '📦',
  alchemy: '🧪',
  blacksmith: '⚒️',
  laboratory: '🔬',
  town_hall: '🏛️',
};

function createCell(x: number, y: number, type: string, icon: string): MapCell {
  return {
    x,
    y,
    type: type as any,
    icon,
    isWalkable: type === 'road' || type === 'safe_zone' || type === 'gate',
    isInteractable: type === 'building' || type === 'gate' || type.startsWith('shop') || type.includes('guild') || type.includes('church'),
  };
}

// Створення карти міста 19x19
function createVillageMap(): MapData {
  const size = { width: 19, height: 19 };
  const cells: MapCell[][] = [];

  // Ініціалізація порожньої карти
  for (let y = 0; y < size.height; y++) {
    cells[y] = [];
    for (let x = 0; x < size.width; x++) {
      // За замовчуванням - трава
      cells[y][x] = createCell(x, y, 'grass', CELL_ICONS.grass);
    }
  }

  // 1. Стіни по периметру
  for (let x = 0; x < size.width; x++) {
    cells[0][x] = createCell(x, 0, 'wall', CELL_ICONS.wall);
    cells[18][x] = createCell(x, 18, 'wall', CELL_ICONS.wall);
  }
  for (let y = 0; y < size.height; y++) {
    cells[y][0] = createCell(0, y, 'wall', CELL_ICONS.wall);
    cells[y][18] = createCell(18, y, 'wall', CELL_ICONS.wall);
  }

  // 2. Ворота
  cells[0][9] = createCell(9, 0, 'gate', CELL_ICONS.gate); // Північ
  cells[18][9] = createCell(9, 18, 'gate', CELL_ICONS.gate); // Південь
  cells[9][0] = createCell(0, 9, 'gate', CELL_ICONS.gate); // Захід
  cells[9][18] = createCell(18, 9, 'gate', CELL_ICONS.gate); // Схід

  // 3. Дорога по периметру (всередині стін)
  for (let x = 1; x < 18; x++) {
    cells[1][x] = createCell(x, 1, 'road', CELL_ICONS.road);
    cells[17][x] = createCell(x, 17, 'road', CELL_ICONS.road);
  }
  for (let y = 1; y < 18; y++) {
    cells[y][1] = createCell(1, y, 'road', CELL_ICONS.road);
    cells[y][17] = createCell(17, y, 'road', CELL_ICONS.road);
  }

  // 4. Вертикальна дорога (центр)
  for (let y = 2; y < 17; y++) {
    cells[y][9] = createCell(9, y, 'road', CELL_ICONS.road);
  }

  // 5. Горизонтальна дорога (центр)
  for (let x = 2; x < 17; x++) {
    cells[9][x] = createCell(x, 9, 'road', CELL_ICONS.road);
  }

  // 6. Safe Zone (центральна площа)
  for (let y = 8; y <= 10; y++) {
    for (let x = 8; x <= 10; x++) {
      if (cells[y][x].type === 'road') continue;
      cells[y][x] = createCell(x, y, 'safe_zone', CELL_ICONS.safe_zone);
    }
  }

  // 7. Будівлі (спрощено - тільки основні)
  const buildings = [
    { x: 9, y: 10, type: 'town_hall', icon: CELL_ICONS.town_hall },
    { x: 5, y: 5, type: 'shop', icon: CELL_ICONS.shop },
    { x: 13, y: 5, type: 'guild_warrior', icon: CELL_ICONS.guild_warrior },
    { x: 5, y: 13, type: 'guild_mage', icon: CELL_ICONS.guild_mage },
    { x: 3, y: 9, type: 'church_light', icon: CELL_ICONS.church_light },
    { x: 15, y: 9, type: 'church_dark', icon: CELL_ICONS.church_dark },
    { x: 9, y: 3, type: 'church_nature', icon: CELL_ICONS.church_nature },
    { x: 9, y: 15, type: 'church_chaos', icon: CELL_ICONS.church_chaos },
    { x: 17, y: 5, type: 'bank', icon: CELL_ICONS.bank },
    { x: 17, y: 13, type: 'warehouse', icon: CELL_ICONS.warehouse },
    { x: 5, y: 3, type: 'alchemy', icon: CELL_ICONS.alchemy },
    { x: 13, y: 13, type: 'blacksmith', icon: CELL_ICONS.blacksmith },
    { x: 13, y: 3, type: 'laboratory', icon: CELL_ICONS.laboratory },
  ];

  buildings.forEach(({ x, y, type, icon }) => {
    cells[y][x] = createCell(x, y, 'building', icon);
  });

  // 8. Заповнити решту будинками
  for (let y = 2; y < 17; y++) {
    for (let x = 2; x < 17; x++) {
      if (cells[y][x].type === 'grass') {
        // Пропустити якщо поруч з дорогою
        const nearRoad = 
          cells[y][x - 1]?.type === 'road' ||
          cells[y][x + 1]?.type === 'road' ||
          cells[y - 1]?.[x]?.type === 'road' ||
          cells[y + 1]?.[x]?.type === 'road';
        
        if (!nearRoad) {
          cells[y][x] = createCell(x, y, 'building', CELL_ICONS.building);
        }
      }
    }
  }

  return {
    id: 'village',
    name: 'Село',
    type: 'city',
    size,
    cells,
    playerSpawn: { x: 9, y: 9 },
    monsterSpawns: [], // У місті немає монстрів
    gates: [
      {
        id: 'north_gate',
        name: 'Північні Ворота',
        position: { x: 9, y: 0 },
        direction: 'north',
        leadsTo: 'dark_forest',
      },
      {
        id: 'south_gate',
        name: 'Південні Ворота',
        position: { x: 9, y: 18 },
        direction: 'south',
        leadsTo: 'plains',
      },
      {
        id: 'west_gate',
        name: 'Західні Ворота',
        position: { x: 0, y: 9 },
        direction: 'west',
        leadsTo: 'swamp',
      },
      {
        id: 'east_gate',
        name: 'Східні Ворота',
        position: { x: 18, y: 9 },
        direction: 'east',
        leadsTo: 'mountains',
      },
    ],
  };
}

export const VILLAGE_MAP = createVillageMap();

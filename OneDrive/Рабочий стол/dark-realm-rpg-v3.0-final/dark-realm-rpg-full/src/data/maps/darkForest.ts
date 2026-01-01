import { MapData, MapCell } from '../../types/map';

const CELL_ICONS: Record<string, string> = {
  forest: '🌲',
  dark_forest: '🌳',
  road: '🛤️',
  clearing: '🌿',
  pond: '💧',
  ruins: '🗿',
  cave: '🕳️',
};

function createCell(x: number, y: number, type: string, icon: string): MapCell {
  return {
    x,
    y,
    type: type as any,
    icon,
    isWalkable: type !== 'dark_forest' && type !== 'pond',
    isInteractable: type === 'ruins' || type === 'cave',
  };
}

function createDarkForestMap(): MapData {
  const size = { width: 19, height: 19 };
  const cells: MapCell[][] = [];

  // Ініціалізація
  for (let y = 0; y < size.height; y++) {
    cells[y] = [];
    for (let x = 0; x < size.width; x++) {
      // За замовчуванням - темний ліс
      cells[y][x] = createCell(x, y, 'dark_forest', CELL_ICONS.dark_forest);
    }
  }

  // Дорога через ліс (з півдня на північ)
  for (let y = 0; y < size.height; y++) {
    cells[y][9] = createCell(9, y, 'road', CELL_ICONS.road);
  }

  // Горизонтальна дорога (через центр)
  for (let x = 0; x < size.width; x++) {
    cells[9][x] = createCell(x, 9, 'road', CELL_ICONS.road);
  }

  // Галявини (walkable зони)
  const clearings = [
    { x: 5, y: 5, radius: 2 },
    { x: 13, y: 5, radius: 2 },
    { x: 5, y: 13, radius: 2 },
    { x: 13, y: 13, radius: 2 },
    { x: 9, y: 9, radius: 3 },
  ];

  clearings.forEach(({ x, y, radius }) => {
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < size.width && ny >= 0 && ny < size.height) {
          if (Math.abs(dx) + Math.abs(dy) <= radius) {
            if (cells[ny][nx].type !== 'road') {
              cells[ny][nx] = createCell(nx, ny, 'clearing', CELL_ICONS.clearing);
            }
          }
        }
      }
    }
  });

  // Ставок
  cells[5][5] = createCell(5, 5, 'pond', CELL_ICONS.pond);

  // Руїни
  cells[13][5] = createCell(13, 5, 'ruins', CELL_ICONS.ruins);
  cells[14][5] = createCell(14, 5, 'ruins', CELL_ICONS.ruins);

  // Печера (вхід в підземелля)
  cells[13][13] = createCell(13, 13, 'cave', CELL_ICONS.cave);

  // Спавн точки монстрів
  const monsterSpawns = [
    { x: 4, y: 4 }, { x: 6, y: 4 }, { x: 4, y: 6 }, { x: 6, y: 6 },
    { x: 12, y: 4 }, { x: 14, y: 4 }, { x: 12, y: 6 }, { x: 14, y: 6 },
    { x: 4, y: 12 }, { x: 6, y: 12 }, { x: 4, y: 14 }, { x: 6, y: 14 },
    { x: 12, y: 12 }, { x: 14, y: 12 }, { x: 12, y: 14 }, { x: 14, y: 14 },
  ];

  return {
    id: 'dark_forest',
    name: 'Темний Ліс',
    type: 'normal',
    size,
    cells,
    playerSpawn: { x: 9, y: 18 },
    monsterSpawns,
    gates: [
      {
        id: 'south_exit',
        name: 'Вихід до Села',
        position: { x: 9, y: 18 },
        direction: 'south',
        leadsTo: 'village',
      },
      {
        id: 'cave_entrance',
        name: 'Вхід у Печеру',
        position: { x: 13, y: 13 },
        direction: 'north',
        leadsTo: 'spider_cave',
        requiredLevel: 5,
      },
    ],
  };
}

export const DARK_FOREST_MAP = createDarkForestMap();

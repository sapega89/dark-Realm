import { MapData, MapCell } from '../../types/map';

const CELL_ICONS: Record<string, string> = {
  mountain: '⛰️',
  stone: '🗻',
  road: '🛤️',
  grass: '🌿',
  cave: '🕳️',
  peak: '🏔️',
};

function createCell(x: number, y: number, type: string, icon: string): MapCell {
  return {
    x,
    y,
    type: type as any,
    icon,
    isWalkable: type !== 'mountain' && type !== 'peak',
    isInteractable: type === 'cave',
  };
}

function createMountainsMap(): MapData {
  const size = { width: 19, height: 19 };
  const cells: MapCell[][] = [];

  // Ініціалізація - гори
  for (let y = 0; y < size.height; y++) {
    cells[y] = [];
    for (let x = 0; x < size.width; x++) {
      // Створити гірський ландшафт
      const distFromCenter = Math.abs(x - 9) + Math.abs(y - 9);
      const isMountain = distFromCenter < 6 || Math.random() > 0.6;
      
      cells[y][x] = createCell(
        x, y,
        isMountain ? 'mountain' : 'stone',
        isMountain ? CELL_ICONS.mountain : CELL_ICONS.stone
      );
    }
  }

  // Гірська стежка
  const pathPoints: Array<{x: number, y: number}> = [];
  
  // Спіраль від краю до центру
  let x = 18, y = 18;
  let dx = -1, dy = 0;
  let steps = 18;
  
  while (steps > 0) {
    for (let i = 0; i < steps; i++) {
      pathPoints.push({ x, y });
      x += dx;
      y += dy;
    }
    
    // Повернути напрямок
    [dx, dy] = [-dy, dx];
    steps--;
  }

  // Застосувати стежку
  pathPoints.forEach(({ x, y }) => {
    if (x >= 0 && x < 19 && y >= 0 && y < 19) {
      cells[y][x] = createCell(x, y, 'road', CELL_ICONS.road);
    }
  });

  // Галявини біля стежки
  pathPoints.forEach(({ x, y }, i) => {
    if (i % 5 === 0) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < 19 && ny >= 0 && ny < 19) {
            if (cells[ny][nx].type !== 'road' && Math.random() > 0.5) {
              cells[ny][nx] = createCell(nx, ny, 'grass', CELL_ICONS.grass);
            }
          }
        }
      }
    }
  });

  // Печери
  cells[5][5] = createCell(5, 5, 'cave', CELL_ICONS.cave);
  cells[13][13] = createCell(13, 13, 'cave', CELL_ICONS.cave);

  // Вершина (центр)
  cells[9][9] = createCell(9, 9, 'peak', CELL_ICONS.peak);

  // Спавн монстрів
  const monsterSpawns = [
    { x: 6, y: 6 }, { x: 12, y: 6 },
    { x: 6, y: 12 }, { x: 12, y: 12 },
    { x: 9, y: 6 }, { x: 9, y: 12 },
    { x: 6, y: 9 }, { x: 12, y: 9 },
    { x: 15, y: 15 }, { x: 3, y: 3 },
  ];

  return {
    id: 'mountains',
    name: 'Кам\'яні Гори',
    type: 'normal',
    size,
    cells,
    playerSpawn: { x: 18, y: 18 },
    monsterSpawns,
    gates: [
      {
        id: 'west_exit',
        name: 'Вихід до Села',
        position: { x: 0, y: 9 },
        direction: 'west',
        leadsTo: 'village',
      },
      {
        id: 'north_cave',
        name: 'Вхід у Гірську Печеру',
        position: { x: 5, y: 5 },
        direction: 'north',
        leadsTo: 'mountain_cave',
        requiredLevel: 8,
      },
    ],
  };
}

export const MOUNTAINS_MAP = createMountainsMap();

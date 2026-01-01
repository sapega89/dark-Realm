import { MapData, MapCell } from '../../types/map';

const CELL_ICONS: Record<string, string> = {
  swamp: '🟫',
  water: '💧',
  grass: '🌿',
  tree: '🌳',
  ruins: '🗿',
  skull: '💀',
};

function createCell(x: number, y: number, type: string, icon: string): MapCell {
  return {
    x,
    y,
    type: type as any,
    icon,
    isWalkable: type !== 'water',
    isInteractable: type === 'ruins' || type === 'skull',
  };
}

function createSwampMap(): MapData {
  const size = { width: 19, height: 19 };
  const cells: MapCell[][] = [];

  // Ініціалізація - болото
  for (let y = 0; y < size.height; y++) {
    cells[y] = [];
    for (let x = 0; x < size.width; x++) {
      // Шаховий паттерн болота та води
      const isWater = (x + y) % 3 === 0;
      cells[y][x] = createCell(
        x, y,
        isWater ? 'water' : 'swamp',
        isWater ? CELL_ICONS.water : CELL_ICONS.swamp
      );
    }
  }

  // Безпечна стежка (grass)
  const path: Array<{x: number, y: number}> = [];
  
  // Зигзаг з півдня на північ
  let x = 9;
  for (let y = 18; y >= 0; y--) {
    path.push({ x, y });
    if (y % 3 === 0 && x < 15) {
      x += Math.random() > 0.5 ? 1 : -1;
      x = Math.max(3, Math.min(15, x));
    }
  }

  path.forEach(({ x, y }) => {
    cells[y][x] = createCell(x, y, 'grass', CELL_ICONS.grass);
    // Розширити стежку
    if (x > 0) cells[y][x - 1] = createCell(x - 1, y, 'grass', CELL_ICONS.grass);
    if (x < 18) cells[y][x + 1] = createCell(x + 1, y, 'grass', CELL_ICONS.grass);
  });

  // Острівці з деревами
  const islands = [
    { x: 5, y: 5 }, { x: 13, y: 7 }, { x: 8, y: 12 }, { x: 14, y: 14 }
  ];

  islands.forEach(({ x, y }) => {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < 19 && ny >= 0 && ny < 19) {
          if (Math.abs(dx) + Math.abs(dy) <= 1) {
            cells[ny][nx] = createCell(nx, ny, 'grass', CELL_ICONS.grass);
          }
        }
      }
    }
    cells[y][x] = createCell(x, y, 'tree', CELL_ICONS.tree);
  });

  // Руїни
  cells[5][5] = createCell(5, 5, 'ruins', CELL_ICONS.ruins);
  cells[6][5] = createCell(6, 5, 'ruins', CELL_ICONS.ruins);

  // Череп (ознака небезпеки)
  cells[14][14] = createCell(14, 14, 'skull', CELL_ICONS.skull);

  // Спавн монстрів (на острівцях)
  const monsterSpawns = [
    { x: 4, y: 5 }, { x: 6, y: 5 },
    { x: 12, y: 7 }, { x: 14, y: 7 },
    { x: 7, y: 12 }, { x: 9, y: 12 },
    { x: 13, y: 14 }, { x: 15, y: 14 },
    { x: 5, y: 10 }, { x: 13, y: 10 },
  ];

  return {
    id: 'swamp',
    name: 'Отруйні Болота',
    type: 'normal',
    size,
    cells,
    playerSpawn: { x: 9, y: 18 },
    monsterSpawns,
    gates: [
      {
        id: 'east_exit',
        name: 'Вихід до Села',
        position: { x: 18, y: 9 },
        direction: 'east',
        leadsTo: 'village',
      },
    ],
  };
}

export const SWAMP_MAP = createSwampMap();

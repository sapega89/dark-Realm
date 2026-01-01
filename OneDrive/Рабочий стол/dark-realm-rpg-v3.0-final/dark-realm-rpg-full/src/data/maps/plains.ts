import { MapData, MapCell } from '../../types/map';

const CELL_ICONS: Record<string, string> = {
  grass: '🌾',
  flower: '🌻',
  road: '🛤️',
  tree: '🌳',
  rock: '🪨',
  tent: '⛺',
};

function createCell(x: number, y: number, type: string, icon: string): MapCell {
  return {
    x,
    y,
    type: type as any,
    icon,
    isWalkable: type !== 'rock',
    isInteractable: type === 'tent',
  };
}

function createPlainsMap(): MapData {
  const size = { width: 19, height: 19 };
  const cells: MapCell[][] = [];

  // Ініціалізація - трава
  for (let y = 0; y < size.height; y++) {
    cells[y] = [];
    for (let x = 0; x < size.width; x++) {
      // Чергувати траву та квіти
      const isFlower = (x + y) % 4 === 0;
      cells[y][x] = createCell(
        x, y,
        isFlower ? 'flower' : 'grass',
        isFlower ? CELL_ICONS.flower : CELL_ICONS.grass
      );
    }
  }

  // Дорога через рівнину (з півночі на південь)
  for (let y = 0; y < size.height; y++) {
    cells[y][9] = createCell(9, y, 'road', CELL_ICONS.road);
    cells[y][8] = createCell(8, y, 'road', CELL_ICONS.road);
    cells[y][10] = createCell(10, y, 'road', CELL_ICONS.road);
  }

  // Поодинокі дерева
  const trees = [
    { x: 3, y: 5 }, { x: 15, y: 5 },
    { x: 5, y: 9 }, { x: 13, y: 9 },
    { x: 3, y: 13 }, { x: 15, y: 13 },
  ];

  trees.forEach(({ x, y }) => {
    cells[y][x] = createCell(x, y, 'tree', CELL_ICONS.tree);
  });

  // Камені (перешкоди)
  const rocks = [
    { x: 6, y: 4 }, { x: 12, y: 6 },
    { x: 4, y: 11 }, { x: 14, y: 12 },
  ];

  rocks.forEach(({ x, y }) => {
    cells[y][x] = createCell(x, y, 'rock', CELL_ICONS.rock);
  });

  // Табір (можливий торговець)
  cells[9][9] = createCell(9, 9, 'tent', CELL_ICONS.tent);

  // Спавн монстрів
  const monsterSpawns = [
    { x: 4, y: 4 }, { x: 14, y: 4 },
    { x: 4, y: 7 }, { x: 14, y: 7 },
    { x: 4, y: 11 }, { x: 14, y: 11 },
    { x: 4, y: 14 }, { x: 14, y: 14 },
    { x: 9, y: 5 }, { x: 9, y: 13 },
  ];

  return {
    id: 'plains',
    name: 'Безкрайні Рівнини',
    type: 'normal',
    size,
    cells,
    playerSpawn: { x: 9, y: 0 },
    monsterSpawns,
    gates: [
      {
        id: 'north_exit',
        name: 'Вихід до Села',
        position: { x: 9, y: 0 },
        direction: 'north',
        leadsTo: 'village',
      },
    ],
  };
}

export const PLAINS_MAP = createPlainsMap();

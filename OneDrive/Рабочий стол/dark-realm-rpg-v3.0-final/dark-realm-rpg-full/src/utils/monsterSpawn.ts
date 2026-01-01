import { Monster } from '../types/combat';
import { MapData } from '../types/map';
import { ZONE_INFO } from '../data/locations';
import { ALL_MONSTER_TEMPLATES } from '../data/monsters';

export function generateMonsters(map: MapData): Monster[] {
  if (map.type === 'city') {
    // У місті немає монстрів
    return [];
  }

  const monsters: Monster[] = [];
  const spawnPoints = map.monsterSpawns || [];
  const zoneInfo = ZONE_INFO[map.id];
  
  if (!zoneInfo) {
    console.warn(`No zone info for map ${map.id}`);
    return [];
  }

  // Генерувати звичайних монстрів
  const monsterCount = Math.min(spawnPoints.length, 12);
  
  for (let i = 0; i < monsterCount; i++) {
    const spawnPoint = spawnPoints[i];
    
    // Вибрати випадковий тип монстра з пулу локації
    const monsterTypeId = zoneInfo.monsterTypes[
      Math.floor(Math.random() * zoneInfo.monsterTypes.length)
    ];
    
    const template = ALL_MONSTER_TEMPLATES[monsterTypeId as keyof typeof ALL_MONSTER_TEMPLATES];
    if (!template) continue;
    
    // Випадковий рівень в межах зони
    const level = Math.floor(
      Math.random() * (zoneInfo.monsterLevelRange.max - zoneInfo.monsterLevelRange.min + 1)
    ) + zoneInfo.monsterLevelRange.min;

    monsters.push({
      id: `monster_${Date.now()}_${i}`,
      baseId: monsterTypeId,
      name: template.name,
      icon: template.icon,
      level,
      hp: template.baseHp + (level - 1) * 5,
      maxHp: template.baseHp + (level - 1) * 5,
      attack: template.baseAttack + (level - 1) * 2,
      defense: template.baseDefense + Math.floor((level - 1) * 1),
      position: { ...spawnPoint },
      isUnique: false,
      isAggressive: monsterTypeId.includes('wolf') || monsterTypeId.includes('bandit'),
      isInCombat: false,
      dropGold: template.dropGold,
      dropExp: template.dropExp + (level - 1) * 5,
      movementAI: 'WANDER',
      aggroRange: 5,
    });
  }

  // Шанс заспавнити уніка
  if (zoneInfo.uniqueMonster && spawnPoints.length > 0) {
    if (Math.random() < zoneInfo.uniqueMonster.spawnChance) {
      const uniqueSpawn = spawnPoints[Math.floor(Math.random() * spawnPoints.length)];
      const uniqueTemplate = ALL_MONSTER_TEMPLATES[
        zoneInfo.uniqueMonster.id as keyof typeof ALL_MONSTER_TEMPLATES
      ];
      
      if (uniqueTemplate) {
        const uniqueLevel = zoneInfo.monsterLevelRange.max + 2;
        
        monsters.push({
          id: `unique_${Date.now()}`,
          baseId: zoneInfo.uniqueMonster.id,
          name: uniqueTemplate.name,
          icon: uniqueTemplate.icon,
          level: uniqueLevel,
          hp: uniqueTemplate.baseHp,
          maxHp: uniqueTemplate.baseHp,
          attack: uniqueTemplate.baseAttack,
          defense: uniqueTemplate.baseDefense,
          position: { ...uniqueSpawn },
          isUnique: true,
          isAggressive: false,
          isInCombat: false,
          dropGold: uniqueTemplate.dropGold,
          dropExp: uniqueTemplate.dropExp,
          movementAI: 'PATROL',
          aggroRange: 10,
        });
      }
    }
  }

  return monsters;
}

export function calculateDistance(pos1: { x: number; y: number }, pos2: { x: number; y: number }): number {
  return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
}

export function getVisibleMonsters(
  monsters: Monster[],
  playerPos: { x: number; y: number },
  viewRange: number = 10
): Monster[] {
  return monsters.filter(monster => {
    const distance = calculateDistance(playerPos, monster.position);
    return distance <= viewRange;
  });
}

import { Race } from '../types/character';

export const RACES: Race[] = [
  {
    id: 'human',
    name: 'Людина',
    icon: '👨',
    description: 'Універсальна раса з балансом характеристик. Підходить для будь-якого стилю гри.',
    bonuses: {
      strength: 5,
      dexterity: 5,
      intelligence: 5,
      constitution: 5,
      wisdom: 5,
    },
    startingItems: ['wooden_sword', 'leather_armor'],
  },
  
  {
    id: 'elf',
    name: 'Ельф',
    icon: '🧝',
    description: 'Спритні та магічно обдаровані істоти. Майстри магії та стрільби з лука.',
    bonuses: {
      dexterity: 10,
      intelligence: 5,
      wisdom: 5,
      mana: 50,
    },
    startingItems: ['elven_bow', 'mage_robe'],
  },
  
  {
    id: 'dwarf',
    name: 'Дварф',
    icon: '🧔',
    description: 'Міцні та витривалі воїни. Чудові танки з високим захистом.',
    bonuses: {
      constitution: 15,
      strength: 5,
      defense: 10,
      hp: 100,
    },
    startingItems: ['dwarven_axe', 'heavy_armor'],
  },
  
  {
    id: 'orc',
    name: 'Орк',
    icon: '👹',
    description: 'Сильні та витривалі, але не дуже розумні. Чистий фізичний урон.',
    bonuses: {
      strength: 20,
      constitution: 10,
      intelligence: -5,
      hp: 50,
    },
    startingItems: ['orcish_club', 'tribal_armor'],
  },
];

export function getRaceById(id: string): Race | undefined {
  return RACES.find(race => race.id === id);
}

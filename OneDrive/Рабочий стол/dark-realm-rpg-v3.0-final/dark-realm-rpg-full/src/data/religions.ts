import { Religion, ReligionId } from '../types/religion';

export const RELIGIONS: Record<ReligionId, Religion> = {
  light: {
    id: 'light',
    name: 'Церква Світла',
    icon: '☀️',
    description: 'Релігія світла, добра та справедливості. Послідовники вірять у силу сонця та праведність.',
    philosophy: 'Світло проженe темряву. Добро переможе зло. Справедливість для всіх.',
    color: '#FFD700',
    darkColor: '#FFA500',
    churchName: 'Сонячний Храм',
    churchIcon: '⛪',
    oppositeReligion: 'dark',
  },
  
  dark: {
    id: 'dark',
    name: 'Культ Темряви',
    icon: '🌑',
    description: 'Релігія тіней, таємниць та забутих знань. Послідовники шукають силу в темряві.',
    philosophy: 'У темряві - істина. Знання - сила. Слабкі не виживуть.',
    color: '#9400D3',
    darkColor: '#4B0082',
    churchName: 'Храм Тіней',
    churchIcon: '🏚️',
    oppositeReligion: 'light',
  },
  
  nature: {
    id: 'nature',
    name: 'Культ Природи',
    icon: '🌿',
    description: 'Релігія природи, балансу та гармонії. Шанують духів лісу та стихій.',
    philosophy: 'Природа - наш дім. Баланс - наша сила. Гармонія з усім живим.',
    color: '#228B22',
    darkColor: '#006400',
    churchName: 'Священна Галявина',
    churchIcon: '🌲',
    oppositeReligion: 'order',
  },
  
  order: {
    id: 'order',
    name: 'Орден Порядку',
    icon: '⚖️',
    description: 'Релігія закону, дисципліни та цивілізації. Вірять у силу правил та структури.',
    philosophy: 'Закон - основа суспільства. Порядок приносить мир. Дисципліна - ключ до сили.',
    color: '#4169E1',
    darkColor: '#000080',
    churchName: 'Цитадель Правосуддя',
    churchIcon: '🏛️',
    oppositeReligion: 'chaos',
  },
  
  chaos: {
    id: 'chaos',
    name: 'Культ Хаосу',
    icon: '🌀',
    description: 'Релігія хаосу, свободи та змін. Відкидають обмеження та традиції.',
    philosophy: 'Хаос - природний стан. Свобода - найвища цінність. Зміни неминучі.',
    color: '#DC143C',
    darkColor: '#8B0000',
    churchName: 'Вихор Безумства',
    churchIcon: '🌪️',
    oppositeReligion: 'nature',
  },
};

export function getReligionById(id: ReligionId): Religion {
  return RELIGIONS[id];
}

export function getOppositeReligion(id: ReligionId): Religion {
  return RELIGIONS[RELIGIONS[id].oppositeReligion];
}

// Всі релігії як масив
export const ALL_RELIGIONS = Object.values(RELIGIONS);

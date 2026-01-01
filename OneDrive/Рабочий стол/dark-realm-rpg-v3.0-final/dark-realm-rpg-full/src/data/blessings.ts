import { Blessing, ReligionId, Prayer } from '../types/religion';
import { LIGHT_BLESSINGS } from './blessings/light';
import { DARK_BLESSINGS } from './blessings/dark';
import { NATURE_BLESSINGS, ORDER_BLESSINGS, CHAOS_BLESSINGS } from './blessings/others';

// Всі благословення разом
export const ALL_BLESSINGS: Record<ReligionId, Blessing[]> = {
  light: LIGHT_BLESSINGS,
  dark: DARK_BLESSINGS,
  nature: NATURE_BLESSINGS,
  order: ORDER_BLESSINGS,
  chaos: CHAOS_BLESSINGS,
};

// Отримати благословення релігії
export function getBlessingsByReligion(religionId: ReligionId): Blessing[] {
  return ALL_BLESSINGS[religionId] || [];
}

// Отримати благословення за ID
export function getBlessingById(blessingId: string): Blessing | undefined {
  for (const blessings of Object.values(ALL_BLESSINGS)) {
    const blessing = blessings.find(b => b.id === blessingId);
    if (blessing) return blessing;
  }
  return undefined;
}

// Універсальні молитви
export const PRAYERS: Prayer[] = [
  {
    id: 'prayer_minor',
    name: 'Коротка Молитва',
    icon: '🙏',
    description: 'Швидка молитва для збільшення віри.',
    faithGain: 1,
    cooldown: 1, // 1 година
  },
  {
    id: 'prayer_daily',
    name: 'Щоденна Молитва',
    icon: '📿',
    description: 'Щоденна молитва для відданих.',
    faithGain: 5,
    cooldown: 24, // 24 години
  },
  {
    id: 'prayer_devotion',
    name: 'Молитва Відданості',
    icon: '⛪',
    description: 'Глибока медитація та молитва.',
    faithGain: 10,
    cooldown: 168, // 7 днів
  },
];

// Розрахунок віри від донату
export function calculateFaithFromDonation(amount: number): number {
  // 1 золото = 0.1 віри
  // Бонус за великі донати
  if (amount >= 10000) return Math.floor(amount * 0.15);
  if (amount >= 1000) return Math.floor(amount * 0.12);
  return Math.floor(amount * 0.1);
}

// Розрахунок репутації від донату
export function calculateReputationFromDonation(amount: number): number {
  // 1 золото = 0.01 репутації
  return Math.floor(amount * 0.01);
}

// Мінімальний донат
export const MIN_DONATION = 10;
export const MAX_FAITH = 100;
export const MAX_REPUTATION = 100;
export const MIN_REPUTATION = -100;

// Вартість зміни релігії
export const RELIGION_CHANGE_COST = 10000; // Золото
export const RELIGION_CHANGE_FAITH_LOSS = 50; // Втрата віри при зміні

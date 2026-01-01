// Типи для системи релігій

export type ReligionId = 'light' | 'dark' | 'nature' | 'order' | 'chaos';

export interface Religion {
  id: ReligionId;
  name: string;
  icon: string;
  description: string;
  philosophy: string;
  
  // Кольори та стиль
  color: string;
  darkColor: string;
  
  // Церква
  churchName: string;
  churchIcon: string;
  
  // Протилежна релігія
  oppositeReligion: ReligionId;
}

export interface Blessing {
  id: string;
  religionId: ReligionId;
  name: string;
  icon: string;
  description: string;
  tier: 1 | 2 | 3; // Рівень благословення
  
  // Вимоги
  requiredFaith: number; // 0-100
  requiredLevel: number;
  cost: number; // Золото для активації
  
  // Бонуси
  bonuses: BlessingBonus[];
  
  // Penalty проти протилежної релігії
  antiReligionBonus?: {
    religionId: ReligionId;
    damageBonus: number; // %
    defenseBonus: number; // %
  };
}

export interface BlessingBonus {
  stat: string;
  value: number;
  isPercentage: boolean;
}

export interface PlayerReligion {
  currentReligion: ReligionId | null;
  faith: number; // 0-100, вірність релігії
  
  // Благословення
  activeBlessings: string[]; // IDs благословень
  availableBlessings: string[]; // IDs доступних
  
  // Репутація з кожною релігією
  reputation: Record<ReligionId, number>; // -100 to 100
  
  // Історія
  totalDonations: number;
  totalPrayers: number;
}

export interface Prayer {
  id: string;
  name: string;
  icon: string;
  description: string;
  faithGain: number; // Скільки віри додає
  cooldown: number; // Години
  lastUsed?: number; // Timestamp
}

export interface Donation {
  amount: number;
  faithGain: number;
  reputationGain: number;
}

// Події релігії
export interface ReligiousEvent {
  id: string;
  religionId: ReligionId;
  name: string;
  description: string;
  type: 'blessing' | 'quest' | 'trial' | 'festival';
  duration: number; // Години
  rewards: {
    faith?: number;
    reputation?: number;
    gold?: number;
    items?: string[];
  };
}

// Типи для системи квестів

export type QuestType = 'main' | 'side' | 'daily' | 'religion' | 'guild' | 'boss';
export type QuestStatus = 'available' | 'active' | 'completed' | 'failed' | 'locked';

export interface QuestObjective {
  id: string;
  type: 'kill' | 'collect' | 'talk' | 'explore' | 'escort' | 'craft' | 'donate';
  description: string;
  
  // Для kill
  targetMonster?: string; // Monster ID
  currentKills?: number;
  requiredKills?: number;
  
  // Для collect
  targetItem?: string; // Item ID
  currentAmount?: number;
  requiredAmount?: number;
  
  // Для talk
  targetNPC?: string;
  
  // Для explore
  targetLocation?: string;
  
  // Для donate
  donationAmount?: number;
  currentDonation?: number;
  
  isCompleted: boolean;
}

export interface QuestReward {
  experience: number;
  gold: number;
  items?: string[]; // Item IDs
  skillPoints?: number;
  faith?: number;
  reputation?: {
    religionId: string;
    amount: number;
  };
  unlocks?: {
    location?: string;
    quest?: string;
    skill?: string;
  };
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  type: QuestType;
  
  // Вимоги
  requiredLevel: number;
  requiredQuests?: string[]; // IDs квестів-пререквізитів
  requiredReligion?: string;
  requiredGuild?: string;
  
  // Цілі
  objectives: QuestObjective[];
  
  // Винагорода
  rewards: QuestReward;
  
  // NPC
  questGiver: {
    name: string;
    icon: string;
    location: string;
  };
  
  // Прогрес
  status: QuestStatus;
  
  // Таймер (для daily)
  expiresAt?: number; // Timestamp
  
  // Сюжет
  dialogue?: {
    start: string[];
    progress?: string[];
    complete: string[];
  };
}

export interface QuestLog {
  activeQuests: Quest[];
  completedQuests: string[]; // Quest IDs
  failedQuests: string[]; // Quest IDs
  availableQuests: Quest[]; // Квести що можна взяти
}

// Глобальні квест події
export interface QuestEvent {
  type: 'monster_killed' | 'item_collected' | 'location_visited' | 'npc_talked' | 'donation_made';
  data: any;
}

// Типи для предметів та інвентаря

export type ItemRarity = 'normal' | 'improved' | 'excellent' | 'perfect' | 'legendary';

export type ItemType = 
  | 'weapon_1h' | 'weapon_2h' | 'shield'
  | 'helmet' | 'armor' | 'gloves' | 'boots'
  | 'ring' | 'amulet'
  | 'consumable' | 'material' | 'quest';

export type WeaponType = 'sword' | 'axe' | 'mace' | 'dagger' | 'bow' | 'staff' | 'wand';

export interface BonusStat {
  stat: string;
  value: number;
  isPercentage: boolean;
}

export interface UniqueAbility {
  id: string;
  name: string;
  description: string;
  icon: string;
  effect: any; // Буде розширено пізніше
}

export interface Item {
  id: string;
  baseId: string;
  name: string;
  icon: string;
  type: ItemType;
  rarity: ItemRarity;
  
  // Вимоги
  requiredLevel: number;
  requiredStrength?: number;
  requiredDexterity?: number;
  requiredIntelligence?: number;
  
  // Базові характеристики
  attack?: number;
  defense?: number;
  magicPower?: number;
  
  // Бонусні стати (випадкові при дропі)
  bonusStats: BonusStat[];
  
  // Унікальна здібність (тільки для legendary)
  uniqueAbility?: UniqueAbility;
  
  // Для зброї
  weaponType?: WeaponType;
  isTwoHanded?: boolean;
  
  // Для витратних предметів
  stackable?: boolean;
  maxStack?: number;
  effect?: {
    type: 'heal_hp' | 'restore_mana' | 'buff' | 'debuff';
    value: number;
    duration?: number;
  };
  
  // Ціна
  buyPrice: number;
  sellPrice: number;
  
  // Опис
  description: string;
}

export interface EquipmentSlots {
  weapon: Item | null;
  offhand: Item | null; // Shield або друга зброя
  helmet: Item | null;
  armor: Item | null;
  gloves: Item | null;
  boots: Item | null;
  ring1: Item | null;
  ring2: Item | null;
  amulet: Item | null;
}

export interface Inventory {
  slots: (Item | null)[];
  maxSlots: number;
  gold: number;
}

export interface ItemDrop {
  itemBaseId: string;
  chance: number; // 0-1
  minLevel: number;
  maxLevel: number;
  rarityWeights: {
    normal: number;
    improved: number;
    excellent: number;
    perfect: number;
    legendary: number;
  };
}

// Мультиплікатори для рідкості
export const RARITY_MULTIPLIERS: Record<ItemRarity, number> = {
  normal: 1.0,
  improved: 1.25,
  excellent: 1.5,
  perfect: 2.0,
  legendary: 3.0,
};

// Кількість бонусних статів
export const RARITY_BONUS_STATS: Record<ItemRarity, number> = {
  normal: 0,
  improved: 2,
  excellent: 4,
  perfect: 6,
  legendary: 9,
};

// Кольори рідкості
export const RARITY_COLORS: Record<ItemRarity, string> = {
  normal: '#ffffff',
  improved: '#44ff44',
  excellent: '#4488ff',
  perfect: '#aa44ff',
  legendary: '#ff8800',
};

// Іконки рідкості
export const RARITY_ICONS: Record<ItemRarity, string> = {
  normal: '⚪',
  improved: '🟢',
  excellent: '🔵',
  perfect: '🟣',
  legendary: '🟠',
};

// Шанси дропу по рідкості
export const BASE_RARITY_CHANCES: Record<ItemRarity, number> = {
  normal: 0.70,    // 70%
  improved: 0.20,  // 20%
  excellent: 0.08, // 8%
  perfect: 0.015,  // 1.5%
  legendary: 0.005, // 0.5%
};

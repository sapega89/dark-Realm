import { Item, ItemType, WeaponType, ItemRarity } from '../types/items';

// Базові шаблони предметів (без бонусних статів - вони генеруються при дропі)

export interface ItemTemplate {
  id: string;
  name: string;
  icon: string;
  type: ItemType;
  weaponType?: WeaponType;
  isTwoHanded?: boolean;
  requiredLevel: number;
  baseAttack?: number;
  baseDefense?: number;
  baseMagicPower?: number;
  buyPrice: number;
  description: string;
}

// ============================================
// ЗБРОЯ ОДНОРУЧНА
// ============================================

export const WEAPONS_1H: ItemTemplate[] = [
  // Рівень 1
  {
    id: 'wooden_sword',
    name: 'Дерев\'яний Меч',
    icon: '🗡️',
    type: 'weapon_1h',
    weaponType: 'sword',
    requiredLevel: 1,
    baseAttack: 5,
    buyPrice: 50,
    description: 'Простий тренувальний меч з дерева.',
  },
  {
    id: 'rusty_dagger',
    name: 'Іржавий Кинджал',
    icon: '🔪',
    type: 'weapon_1h',
    weaponType: 'dagger',
    requiredLevel: 1,
    baseAttack: 4,
    buyPrice: 40,
    description: 'Старий кинджал, покритий іржею.',
  },
  
  // Рівень 5
  {
    id: 'iron_sword',
    name: 'Залізний Меч',
    icon: '⚔️',
    type: 'weapon_1h',
    weaponType: 'sword',
    requiredLevel: 5,
    baseAttack: 12,
    buyPrice: 200,
    description: 'Надійний меч з заліза.',
  },
  {
    id: 'iron_axe',
    name: 'Залізна Сокира',
    icon: '🪓',
    type: 'weapon_1h',
    weaponType: 'axe',
    requiredLevel: 5,
    baseAttack: 15,
    buyPrice: 250,
    description: 'Важка сокира для сильних воїнів.',
  },
  
  // Рівень 10
  {
    id: 'steel_sword',
    name: 'Сталевий Меч',
    icon: '🗡️',
    type: 'weapon_1h',
    weaponType: 'sword',
    requiredLevel: 10,
    baseAttack: 25,
    buyPrice: 500,
    description: 'Якісний меч зі сталі.',
  },
  {
    id: 'war_mace',
    name: 'Бойова Булава',
    icon: '🔨',
    type: 'weapon_1h',
    weaponType: 'mace',
    requiredLevel: 10,
    baseAttack: 22,
    buyPrice: 450,
    description: 'Важка булава, ефективна проти броні.',
  },
];

// ============================================
// ЗБРОЯ ДВУРУЧНА
// ============================================

export const WEAPONS_2H: ItemTemplate[] = [
  // Рівень 5
  {
    id: 'wooden_staff',
    name: 'Дерев\'яний Посох',
    icon: '🏑',
    type: 'weapon_2h',
    weaponType: 'staff',
    isTwoHanded: true,
    requiredLevel: 5,
    baseAttack: 8,
    baseMagicPower: 10,
    buyPrice: 150,
    description: 'Посох початкового мага.',
  },
  {
    id: 'great_sword',
    name: 'Великий Меч',
    icon: '⚔️',
    type: 'weapon_2h',
    weaponType: 'sword',
    isTwoHanded: true,
    requiredLevel: 8,
    baseAttack: 30,
    buyPrice: 400,
    description: 'Могутній двуручний меч.',
  },
  {
    id: 'battle_axe',
    name: 'Бойова Сокира',
    icon: '🪓',
    type: 'weapon_2h',
    weaponType: 'axe',
    isTwoHanded: true,
    requiredLevel: 10,
    baseAttack: 35,
    buyPrice: 550,
    description: 'Величезна сокира варвара.',
  },
];

// ============================================
// ЩИТИ
// ============================================

export const SHIELDS: ItemTemplate[] = [
  {
    id: 'wooden_shield',
    name: 'Дерев\'яний Щит',
    icon: '🛡️',
    type: 'shield',
    requiredLevel: 1,
    baseDefense: 3,
    buyPrice: 30,
    description: 'Простий щит з дерева.',
  },
  {
    id: 'iron_shield',
    name: 'Залізний Щит',
    icon: '🛡️',
    type: 'shield',
    requiredLevel: 5,
    baseDefense: 8,
    buyPrice: 150,
    description: 'Міцний щит з заліза.',
  },
  {
    id: 'steel_shield',
    name: 'Сталевий Щит',
    icon: '🛡️',
    type: 'shield',
    requiredLevel: 10,
    baseDefense: 15,
    buyPrice: 350,
    description: 'Важкий щит зі сталі.',
  },
];

// ============================================
// БРОНЯ
// ============================================

export const ARMOR: ItemTemplate[] = [
  // Шоломи
  {
    id: 'leather_helmet',
    name: 'Шкіряний Шолом',
    icon: '🎩',
    type: 'helmet',
    requiredLevel: 1,
    baseDefense: 2,
    buyPrice: 40,
    description: 'Легкий шолом зі шкіри.',
  },
  {
    id: 'iron_helmet',
    name: 'Залізний Шолом',
    icon: '⛑️',
    type: 'helmet',
    requiredLevel: 5,
    baseDefense: 6,
    buyPrice: 120,
    description: 'Міцний залізний шолом.',
  },
  
  // Обладунки
  {
    id: 'leather_armor',
    name: 'Шкіряна Броня',
    icon: '🥋',
    type: 'armor',
    requiredLevel: 1,
    baseDefense: 5,
    buyPrice: 80,
    description: 'Легка броня зі шкіри.',
  },
  {
    id: 'chainmail',
    name: 'Кольчуга',
    icon: '🦺',
    type: 'armor',
    requiredLevel: 5,
    baseDefense: 12,
    buyPrice: 250,
    description: 'Кольчуга з металевих кілець.',
  },
  {
    id: 'plate_armor',
    name: 'Латна Броня',
    icon: '🛡️',
    type: 'armor',
    requiredLevel: 10,
    baseDefense: 25,
    buyPrice: 600,
    description: 'Важка латна броня.',
  },
  
  // Рукавиці
  {
    id: 'leather_gloves',
    name: 'Шкіряні Рукавиці',
    icon: '🧤',
    type: 'gloves',
    requiredLevel: 1,
    baseDefense: 1,
    buyPrice: 25,
    description: 'Прості шкіряні рукавиці.',
  },
  {
    id: 'iron_gauntlets',
    name: 'Залізні Рукавиці',
    icon: '🥊',
    type: 'gloves',
    requiredLevel: 5,
    baseDefense: 4,
    buyPrice: 100,
    description: 'Важкі металеві рукавиці.',
  },
  
  // Чоботи
  {
    id: 'leather_boots',
    name: 'Шкіряні Чоботи',
    icon: '👢',
    type: 'boots',
    requiredLevel: 1,
    baseDefense: 1,
    buyPrice: 30,
    description: 'Міцні шкіряні чоботи.',
  },
  {
    id: 'iron_boots',
    name: 'Залізні Чоботи',
    icon: '🥾',
    type: 'boots',
    requiredLevel: 5,
    baseDefense: 4,
    buyPrice: 110,
    description: 'Важкі металеві чоботи.',
  },
];

// ============================================
// АКСЕСУАРИ
// ============================================

export const ACCESSORIES: ItemTemplate[] = [
  {
    id: 'copper_ring',
    name: 'Мідний Перстень',
    icon: '💍',
    type: 'ring',
    requiredLevel: 1,
    buyPrice: 50,
    description: 'Простий мідний перстень.',
  },
  {
    id: 'silver_ring',
    name: 'Срібний Перстень',
    icon: '💍',
    type: 'ring',
    requiredLevel: 5,
    buyPrice: 200,
    description: 'Якісний срібний перстень.',
  },
  {
    id: 'leather_amulet',
    name: 'Шкіряний Амулет',
    icon: '📿',
    type: 'amulet',
    requiredLevel: 1,
    buyPrice: 60,
    description: 'Амулет на шкіряному шнурку.',
  },
  {
    id: 'silver_amulet',
    name: 'Срібний Амулет',
    icon: '📿',
    type: 'amulet',
    requiredLevel: 5,
    buyPrice: 250,
    description: 'Срібний амулет з камінням.',
  },
];

// ============================================
// ВИТРАТНІ ПРЕДМЕТИ
// ============================================

export const CONSUMABLES: ItemTemplate[] = [
  {
    id: 'health_potion_small',
    name: 'Мале Зілля Здоров\'я',
    icon: '🧪',
    type: 'consumable',
    requiredLevel: 1,
    buyPrice: 20,
    description: 'Відновлює 50 HP.',
  },
  {
    id: 'health_potion_medium',
    name: 'Середнє Зілля Здоров\'я',
    icon: '🧪',
    type: 'consumable',
    requiredLevel: 5,
    buyPrice: 50,
    description: 'Відновлює 150 HP.',
  },
  {
    id: 'mana_potion_small',
    name: 'Мале Зілля Мани',
    icon: '🔮',
    type: 'consumable',
    requiredLevel: 1,
    buyPrice: 20,
    description: 'Відновлює 30 Мани.',
  },
  {
    id: 'mana_potion_medium',
    name: 'Середнє Зілля Мани',
    icon: '🔮',
    type: 'consumable',
    requiredLevel: 5,
    buyPrice: 50,
    description: 'Відновлює 100 Мани.',
  },
];

// Всі предмети разом
export const ALL_ITEM_TEMPLATES: ItemTemplate[] = [
  ...WEAPONS_1H,
  ...WEAPONS_2H,
  ...SHIELDS,
  ...ARMOR,
  ...ACCESSORIES,
  ...CONSUMABLES,
];

// Отримати шаблон за ID
export function getItemTemplateById(id: string): ItemTemplate | undefined {
  return ALL_ITEM_TEMPLATES.find(template => template.id === id);
}

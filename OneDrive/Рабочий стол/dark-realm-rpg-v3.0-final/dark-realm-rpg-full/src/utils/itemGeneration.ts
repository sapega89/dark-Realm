import { 
  Item, 
  ItemRarity, 
  BonusStat, 
  UniqueAbility,
  RARITY_MULTIPLIERS,
  RARITY_BONUS_STATS,
  BASE_RARITY_CHANCES,
} from '../types/items';
import { ItemTemplate, getItemTemplateById, ALL_ITEM_TEMPLATES } from '../data/items';

// Пул бонусних статів (40+ статів)
const BONUS_STAT_POOL = {
  // Виживання
  hp: { name: 'hp', min: 10, max: 50, isPercentage: false },
  hp_percent: { name: 'hp', min: 5, max: 15, isPercentage: true },
  mana: { name: 'mana', min: 10, max: 40, isPercentage: false },
  mana_percent: { name: 'mana', min: 5, max: 15, isPercentage: true },
  magic_power: { name: 'magicPower', min: 5, max: 20, isPercentage: false },
  
  // Атрибути
  strength: { name: 'strength', min: 1, max: 5, isPercentage: false },
  dexterity: { name: 'dexterity', min: 1, max: 5, isPercentage: false },
  intelligence: { name: 'intelligence', min: 1, max: 5, isPercentage: false },
  constitution: { name: 'constitution', min: 1, max: 5, isPercentage: false },
  wisdom: { name: 'wisdom', min: 1, max: 5, isPercentage: false },
  
  // Напад
  hit_chance: { name: 'hitChance', min: 1, max: 5, isPercentage: true },
  physical_crit: { name: 'physicalCrit', min: 1, max: 8, isPercentage: true },
  physical_crit_damage: { name: 'physicalCritDamage', min: 10, max: 50, isPercentage: true },
  magic_crit: { name: 'magicCrit', min: 1, max: 8, isPercentage: true },
  magic_crit_damage: { name: 'magicCritDamage', min: 10, max: 50, isPercentage: true },
  vampirism: { name: 'vampirism', min: 1, max: 5, isPercentage: true },
  armor_penetration: { name: 'armorPenetration', min: 5, max: 20, isPercentage: true },
  magic_penetration: { name: 'magicPenetration', min: 5, max: 20, isPercentage: true },
  
  // Захист
  evasion: { name: 'evasion', min: 1, max: 5, isPercentage: true },
  block_chance: { name: 'blockChance', min: 2, max: 10, isPercentage: true },
  block_amount: { name: 'blockAmount', min: 5, max: 20, isPercentage: false },
  damage_reduction: { name: 'damageReduction', min: 1, max: 5, isPercentage: true },
  
  // Опір
  fire_resistance: { name: 'fireResistance', min: 5, max: 20, isPercentage: true },
  ice_resistance: { name: 'iceResistance', min: 5, max: 20, isPercentage: true },
  lightning_resistance: { name: 'lightningResistance', min: 5, max: 20, isPercentage: true },
  poison_resistance: { name: 'poisonResistance', min: 5, max: 20, isPercentage: true },
  holy_resistance: { name: 'holyResistance', min: 5, max: 20, isPercentage: true },
  dark_resistance: { name: 'darkResistance', min: 5, max: 20, isPercentage: true },
  
  // Регенерація
  hp_regen: { name: 'hpRegen', min: 1, max: 5, isPercentage: false },
  mana_regen: { name: 'manaRegen', min: 1, max: 5, isPercentage: false },
  mana_cost_reduction: { name: 'manaCostReduction', min: 5, max: 15, isPercentage: true },
  
  // Унікальні (тільки legendary)
  double_hit_chance: { name: 'doubleHitChance', min: 5, max: 15, isPercentage: true },
  triple_hit_chance: { name: 'tripleHitChance', min: 2, max: 8, isPercentage: true },
  damage_reflection: { name: 'damageReflection', min: 10, max: 30, isPercentage: true },
  stun_chance: { name: 'stunChance', min: 3, max: 10, isPercentage: true },
  instant_kill_chance: { name: 'instantKillChance', min: 1, max: 3, isPercentage: true },
};

// Унікальні здібності для legendary предметів
const UNIQUE_ABILITIES: UniqueAbility[] = [
  {
    id: 'lifesteal_aura',
    name: 'Аура Крадіжки Життя',
    icon: '💉',
    description: 'Відновлює 3% HP від завданої шкоди',
    effect: { type: 'lifesteal', value: 3 },
  },
  {
    id: 'chain_lightning',
    name: 'Ланцюгова Блискавка',
    icon: '⚡',
    description: '15% шанс вразити 2 додаткових ворогів',
    effect: { type: 'chain_attack', targets: 2, chance: 15 },
  },
  {
    id: 'berserker_rage',
    name: 'Лють Берсерка',
    icon: '😡',
    description: 'При HP < 30%: +50% урон, +20% швидкість атаки',
    effect: { type: 'low_hp_buff', threshold: 30, damage: 50, speed: 20 },
  },
  {
    id: 'phoenix_rebirth',
    name: 'Відродження Фенікса',
    icon: '🔥',
    description: 'Один раз за бій: воскресіння з 50% HP',
    effect: { type: 'resurrect', hp_percent: 50, cooldown: 'once_per_combat' },
  },
  {
    id: 'frost_nova',
    name: 'Морозна Нова',
    icon: '❄️',
    description: '10% шанс заморозити ворога на 1 хід',
    effect: { type: 'freeze', chance: 10, duration: 1 },
  },
  {
    id: 'soul_harvest',
    name: 'Збирач Душ',
    icon: '👻',
    description: '+2% урону за кожне вбивство (макс 20%, скид при смерті)',
    effect: { type: 'kill_stack', damage_per_kill: 2, max_stacks: 10 },
  },
  {
    id: 'time_warp',
    name: 'Викривлення Часу',
    icon: '⏰',
    description: '5% шанс отримати додатковий хід',
    effect: { type: 'extra_turn', chance: 5 },
  },
  {
    id: 'mana_shield',
    name: 'Щит Мани',
    icon: '🛡️',
    description: 'Поглинає 50% урону, витрачаючиману (1 урон = 2 мана)',
    effect: { type: 'mana_shield', absorption: 50, ratio: 2 },
  },
];

// Фільтрування статів за типом предмета
function getAvailableBonusStats(itemType: string): string[] {
  const weaponStats = [
    'strength', 'dexterity', 'intelligence',
    'hit_chance', 'physical_crit', 'physical_crit_damage',
    'magic_crit', 'magic_crit_damage', 'vampirism',
    'armor_penetration', 'magic_penetration',
    'fire_resistance', 'ice_resistance', 'lightning_resistance',
    'double_hit_chance', 'triple_hit_chance', 'stun_chance',
  ];
  
  const armorStats = [
    'hp', 'hp_percent', 'mana', 'mana_percent',
    'constitution', 'wisdom',
    'evasion', 'damage_reduction',
    'fire_resistance', 'ice_resistance', 'lightning_resistance',
    'poison_resistance', 'holy_resistance', 'dark_resistance',
    'hp_regen', 'mana_regen',
    'damage_reflection',
  ];
  
  const shieldStats = [
    'hp', 'constitution',
    'block_chance', 'block_amount', 'damage_reduction',
    'fire_resistance', 'ice_resistance', 'lightning_resistance',
    'poison_resistance',
    'damage_reflection',
  ];
  
  const accessoryStats = [
    'hp', 'mana', 'magic_power',
    'strength', 'dexterity', 'intelligence', 'constitution', 'wisdom',
    'hp_regen', 'mana_regen', 'mana_cost_reduction',
    'fire_resistance', 'ice_resistance', 'lightning_resistance',
    'poison_resistance', 'holy_resistance', 'dark_resistance',
  ];
  
  if (itemType.includes('weapon')) return weaponStats;
  if (itemType === 'shield') return shieldStats;
  if (itemType === 'ring' || itemType === 'amulet') return accessoryStats;
  return armorStats;
}

// Генерація рідкості з бонусом від рівня монстра
export function rollItemRarity(monsterLevel: number): ItemRarity {
  const levelBonus = Math.min(monsterLevel * 0.001, 0.1); // +0.1% за рівень, макс +10%
  
  const chances = {
    legendary: BASE_RARITY_CHANCES.legendary + levelBonus,
    perfect: BASE_RARITY_CHANCES.perfect + levelBonus * 3,
    excellent: BASE_RARITY_CHANCES.excellent + levelBonus * 4,
    improved: BASE_RARITY_CHANCES.improved + levelBonus * 2,
    normal: 1.0, // Решта
  };
  
  const roll = Math.random();
  let accumulated = 0;
  
  if (roll < (accumulated += chances.legendary)) return 'legendary';
  if (roll < (accumulated += chances.perfect)) return 'perfect';
  if (roll < (accumulated += chances.excellent)) return 'excellent';
  if (roll < (accumulated += chances.improved)) return 'improved';
  return 'normal';
}

// Генерація бонусних статів
function generateBonusStats(
  rarity: ItemRarity,
  itemType: string,
  count: number
): BonusStat[] {
  if (count === 0) return [];
  
  const availableStats = getAvailableBonusStats(itemType);
  const bonusStats: BonusStat[] = [];
  const usedStats = new Set<string>();
  
  // Для legendary додаємо унікальні стати
  const statPool = rarity === 'legendary' 
    ? [...availableStats, 'double_hit_chance', 'triple_hit_chance', 'damage_reflection', 'stun_chance', 'instant_kill_chance']
    : availableStats;
  
  for (let i = 0; i < count; i++) {
    // Вибрати випадковий стат (без повторів)
    let attempts = 0;
    let statKey: string;
    
    do {
      statKey = statPool[Math.floor(Math.random() * statPool.length)];
      attempts++;
    } while (usedStats.has(statKey) && attempts < 50);
    
    if (attempts >= 50) break; // Не вдалося знайти унікальний стат
    
    usedStats.add(statKey);
    const statConfig = BONUS_STAT_POOL[statKey as keyof typeof BONUS_STAT_POOL];
    
    if (!statConfig) continue;
    
    const value = Math.floor(
      Math.random() * (statConfig.max - statConfig.min + 1) + statConfig.min
    );
    
    bonusStats.push({
      stat: statConfig.name,
      value,
      isPercentage: statConfig.isPercentage,
    });
  }
  
  return bonusStats;
}

// Генерація унікальної здібності
function generateUniqueAbility(): UniqueAbility {
  return UNIQUE_ABILITIES[Math.floor(Math.random() * UNIQUE_ABILITIES.length)];
}

// Головна функція: генерація предмета
export function generateItem(
  templateId: string,
  rarity: ItemRarity,
  playerLevel: number
): Item | null {
  const template = getItemTemplateById(templateId);
  if (!template) return null;
  
  const multiplier = RARITY_MULTIPLIERS[rarity];
  const bonusCount = RARITY_BONUS_STATS[rarity];
  
  // Базові стати з мультиплікатором
  const attack = template.baseAttack ? Math.floor(template.baseAttack * multiplier) : undefined;
  const defense = template.baseDefense ? Math.floor(template.baseDefense * multiplier) : undefined;
  const magicPower = template.baseMagicPower ? Math.floor(template.baseMagicPower * multiplier) : undefined;
  
  // Генерація бонусних статів
  const bonusStats = generateBonusStats(rarity, template.type, bonusCount);
  
  // Унікальна здібність для legendary
  const uniqueAbility = rarity === 'legendary' ? generateUniqueAbility() : undefined;
  
  const item: Item = {
    id: `${template.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    baseId: template.id,
    name: template.name,
    icon: template.icon,
    type: template.type,
    rarity,
    requiredLevel: template.requiredLevel,
    attack,
    defense,
    magicPower,
    bonusStats,
    uniqueAbility,
    weaponType: template.weaponType,
    isTwoHanded: template.isTwoHanded,
    buyPrice: Math.floor(template.buyPrice * multiplier),
    sellPrice: Math.floor(template.buyPrice * multiplier * 0.5),
    description: template.description,
  };
  
  return item;
}

// Генерація випадкового предмета для монстра
export function generateRandomItemDrop(monsterLevel: number): Item | null {
  // 30% шанс дропу предмета
  if (Math.random() > 0.3) return null;
  
  const rarity = rollItemRarity(monsterLevel);
  
  // Вибрати випадковий шаблон предмета підходящого рівня
  const suitableTemplates = ALL_ITEM_TEMPLATES.filter(
    (t: ItemTemplate) => t.requiredLevel <= monsterLevel && t.type !== 'consumable'
  );
  
  if (suitableTemplates.length === 0) return null;
  
  const template = suitableTemplates[Math.floor(Math.random() * suitableTemplates.length)];
  return generateItem(template.id, rarity, monsterLevel);
}

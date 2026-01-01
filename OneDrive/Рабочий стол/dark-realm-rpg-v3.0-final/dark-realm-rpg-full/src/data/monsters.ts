// Шаблони нових монстрів для різних локацій

export const NEW_MONSTER_TEMPLATES = {
  // Рівнини
  bandit: {
    name: 'Бандит',
    icon: '🗡️',
    baseHp: 40,
    baseAttack: 12,
    baseDefense: 6,
    dropGold: { min: 15, max: 30 },
    dropExp: 25,
  },
  wild_boar: {
    name: 'Дикий Кабан',
    icon: '🐗',
    baseHp: 50,
    baseAttack: 10,
    baseDefense: 8,
    dropGold: { min: 10, max: 25 },
    dropExp: 20,
  },
  bandit_chief: {
    name: 'Ватажок Бандитів',
    icon: '👺',
    baseHp: 200,
    baseAttack: 30,
    baseDefense: 20,
    dropGold: { min: 150, max: 300 },
    dropExp: 250,
  },
  
  // Болота
  swamp_troll: {
    name: 'Болотний Троль',
    icon: '👹',
    baseHp: 80,
    baseAttack: 18,
    baseDefense: 12,
    dropGold: { min: 25, max: 50 },
    dropExp: 40,
  },
  poison_snake: {
    name: 'Отруйна Змія',
    icon: '🐍',
    baseHp: 35,
    baseAttack: 15,
    baseDefense: 5,
    dropGold: { min: 15, max: 35 },
    dropExp: 30,
  },
  swamp_king: {
    name: 'Король Боліт',
    icon: '👑',
    baseHp: 350,
    baseAttack: 40,
    baseDefense: 25,
    dropGold: { min: 250, max: 500 },
    dropExp: 400,
  },
  
  // Гори
  mountain_troll: {
    name: 'Гірський Троль',
    icon: '👿',
    baseHp: 120,
    baseAttack: 25,
    baseDefense: 18,
    dropGold: { min: 40, max: 80 },
    dropExp: 60,
  },
  stone_golem: {
    name: 'Кам\'яний Голем',
    icon: '🗿',
    baseHp: 150,
    baseAttack: 20,
    baseDefense: 30,
    dropGold: { min: 50, max: 100 },
    dropExp: 70,
  },
  harpy: {
    name: 'Гарпія',
    icon: '🦅',
    baseHp: 60,
    baseAttack: 28,
    baseDefense: 10,
    dropGold: { min: 35, max: 70 },
    dropExp: 55,
  },
  ancient_golem: {
    name: 'Древній Голем',
    icon: '🗿',
    baseHp: 500,
    baseAttack: 50,
    baseDefense: 40,
    dropGold: { min: 400, max: 800 },
    dropExp: 600,
  },
  
  // Підземелля - Павуки
  giant_spider: {
    name: 'Гігантський Павук',
    icon: '🕷️',
    baseHp: 55,
    baseAttack: 16,
    baseDefense: 8,
    dropGold: { min: 20, max: 40 },
    dropExp: 35,
  },
  cave_spider: {
    name: 'Печерний Павук',
    icon: '🕸️',
    baseHp: 40,
    baseAttack: 14,
    baseDefense: 6,
    dropGold: { min: 15, max: 30 },
    dropExp: 28,
  },
  spider_queen: {
    name: 'Королева Павуків',
    icon: '👸',
    baseHp: 250,
    baseAttack: 35,
    baseDefense: 15,
    dropGold: { min: 200, max: 400 },
    dropExp: 350,
  },
  
  // Підземелля - Гірська печера
  cave_troll: {
    name: 'Печерний Троль',
    icon: '👹',
    baseHp: 140,
    baseAttack: 30,
    baseDefense: 20,
    dropGold: { min: 60, max: 120 },
    dropExp: 80,
  },
  rock_elemental: {
    name: 'Скельний Елементаль',
    icon: '💎',
    baseHp: 180,
    baseAttack: 28,
    baseDefense: 35,
    dropGold: { min: 80, max: 150 },
    dropExp: 100,
  },
  bat_swarm: {
    name: 'Зграя Кажанів',
    icon: '🦇',
    baseHp: 50,
    baseAttack: 22,
    baseDefense: 5,
    dropGold: { min: 30, max: 60 },
    dropExp: 45,
  },
};

// Об'єднати всі монстри
export const ALL_MONSTER_TEMPLATES = {
  // Старі монстри
  goblin: {
    name: 'Гоблін',
    icon: '👺',
    baseHp: 25,
    baseAttack: 8,
    baseDefense: 4,
    dropGold: { min: 5, max: 15 },
    dropExp: 15,
  },
  wolf: {
    name: 'Вовк',
    icon: '🐺',
    baseHp: 30,
    baseAttack: 10,
    baseDefense: 3,
    dropGold: { min: 8, max: 20 },
    dropExp: 20,
  },
  slime: {
    name: 'Слиз',
    icon: '🟢',
    baseHp: 20,
    baseAttack: 5,
    baseDefense: 2,
    dropGold: { min: 3, max: 10 },
    dropExp: 10,
  },
  alpha_wolf: {
    name: 'Вовк-Альфа',
    icon: '🐺',
    baseHp: 150,
    baseAttack: 25,
    baseDefense: 15,
    dropGold: { min: 100, max: 200 },
    dropExp: 200,
  },
  
  // Нові монстри
  ...NEW_MONSTER_TEMPLATES,
};

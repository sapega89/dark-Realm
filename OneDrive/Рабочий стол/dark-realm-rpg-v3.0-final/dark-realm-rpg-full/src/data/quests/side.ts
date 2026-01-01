import { Quest } from '../../types/quest';

// ============================================
// ПОБІЧНІ КВЕСТИ
// ============================================
export const SIDE_QUESTS: Quest[] = [
  // Квест на збір ресурсів
  {
    id: 'side_001_herbs',
    name: 'Збір Цілющих Трав',
    description: 'Алхімік потребує трав для зілля.',
    type: 'side',
    requiredLevel: 3,
    status: 'available',
    objectives: [
      {
        id: 'collect_herbs',
        type: 'collect',
        description: 'Зібрати цілющі трави: 0/10',
        targetItem: 'healing_herb',
        currentAmount: 0,
        requiredAmount: 10,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 100,
      gold: 150,
      items: ['health_potion_medium', 'health_potion_medium', 'health_potion_medium'],
    },
    questGiver: {
      name: 'Алхімік',
      icon: '🧪',
      location: 'village',
    },
    dialogue: {
      start: [
        'Мені потрібні трави для моїх зілль.',
        'Можеш знайти їх у Темному Лісі.',
      ],
      complete: [
        'Чудово! Ось твої зілля в подяку.',
      ],
    },
  },
  
  // Квест на вбивство певного монстра
  {
    id: 'side_002_alpha_wolf',
    name: 'Полювання на Альфа-Вовка',
    description: 'Місцевий мисливець просить допомогти зі зграєю вовків.',
    type: 'side',
    requiredLevel: 7,
    status: 'available',
    objectives: [
      {
        id: 'kill_alpha',
        type: 'kill',
        description: 'Вбити Вовка-Альфу: 0/1',
        targetMonster: 'alpha_wolf',
        currentKills: 0,
        requiredKills: 1,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 500,
      gold: 800,
      items: ['wolf_fang_necklace'],
    },
    questGiver: {
      name: 'Мисливець',
      icon: '🏹',
      location: 'village',
    },
    dialogue: {
      start: [
        'Зграя вовків терорризує околиці.',
        'Їхній вожак - величезний Альфа-Вовк.',
        'Вбий його, і зграя розпадеться!',
      ],
      complete: [
        'Неймовірно! Ти вбив Альфу!',
        'Візьми цей амулет - його ікло принесе удачу.',
      ],
    },
  },
  
  // Квест на донат
  {
    id: 'side_003_church_donation',
    name: 'Пожертвування Церкві',
    description: 'Священик просить про пожертвування.',
    type: 'religion',
    requiredLevel: 5,
    status: 'available',
    objectives: [
      {
        id: 'donate_gold',
        type: 'donate',
        description: 'Пожертвувати золото: 0/1000',
        donationAmount: 1000,
        currentDonation: 0,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 150,
      gold: 0,
      faith: 30,
      reputation: {
        religionId: 'light', // Буде змінюватись в залежності від церкви
        amount: 20,
      },
    },
    questGiver: {
      name: 'Священик',
      icon: '⛪',
      location: 'village',
    },
    dialogue: {
      start: [
        'Наша церква потребує коштів на відбудову.',
        'Будь ласка, допоможи чим можеш.',
      ],
      complete: [
        'Боги благословлять твою щедрість!',
        'Твоя віра зміцнилась.',
      ],
    },
  },
  
  // Квест на крафт
  {
    id: 'side_004_craft_weapon',
    name: 'Нова Зброя',
    description: 'Коваль пропонує створити для вас зброю.',
    type: 'side',
    requiredLevel: 10,
    status: 'available',
    objectives: [
      {
        id: 'collect_iron',
        type: 'collect',
        description: 'Зібрати залізну руду: 0/5',
        targetItem: 'iron_ore',
        currentAmount: 0,
        requiredAmount: 5,
        isCompleted: false,
      },
      {
        id: 'collect_leather',
        type: 'collect',
        description: 'Зібрати шкіру: 0/3',
        targetItem: 'leather',
        currentAmount: 0,
        requiredAmount: 3,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 400,
      gold: 0,
      items: ['masterwork_sword'],
    },
    questGiver: {
      name: 'Коваль',
      icon: '⚒️',
      location: 'village',
    },
    dialogue: {
      start: [
        'Я можу створити для тебе чудову зброю.',
        'Принеси мені матеріали, і я візьмусь до роботи!',
      ],
      complete: [
        'Ось твоя зброя! Найкраща, що я коли-небудь робив.',
        'Нехай вона служить тобі вірно!',
      ],
    },
  },
];

// ============================================
// ЩОДЕННІ КВЕСТИ
// ============================================
export const DAILY_QUESTS: Quest[] = [
  {
    id: 'daily_001_goblin_slayer',
    name: 'Щоденне: Знищення Гоблінів',
    description: 'Знищіть гоблінів заради винагороди.',
    type: 'daily',
    requiredLevel: 1,
    status: 'available',
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 години
    objectives: [
      {
        id: 'kill_goblins_daily',
        type: 'kill',
        description: 'Вбити гоблінів: 0/5',
        targetMonster: 'goblin',
        currentKills: 0,
        requiredKills: 5,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 100,
      gold: 200,
    },
    questGiver: {
      name: 'Дошка Оголошень',
      icon: '📋',
      location: 'village',
    },
    dialogue: {
      start: ['Щоденне завдання на знищення гоблінів.'],
      complete: ['Завдання виконано! Повертайся завтра.'],
    },
  },
  
  {
    id: 'daily_002_resource_gather',
    name: 'Щоденне: Збір Ресурсів',
    description: 'Зберіть ресурси для села.',
    type: 'daily',
    requiredLevel: 3,
    status: 'available',
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    objectives: [
      {
        id: 'collect_resources',
        type: 'collect',
        description: 'Зібрати будь-які ресурси: 0/10',
        targetItem: 'any_resource',
        currentAmount: 0,
        requiredAmount: 10,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 80,
      gold: 150,
    },
    questGiver: {
      name: 'Дошка Оголошень',
      icon: '📋',
      location: 'village',
    },
    dialogue: {
      start: ['Щоденне завдання на збір ресурсів.'],
      complete: ['Чудово! Ресурси прийняті.'],
    },
  },
  
  {
    id: 'daily_003_prayer',
    name: 'Щоденне: Молитва',
    description: 'Помоліться у своїй церкві.',
    type: 'daily',
    requiredLevel: 5,
    status: 'available',
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    objectives: [
      {
        id: 'pray',
        type: 'talk',
        description: 'Помолитися у церкві',
        targetNPC: 'altar',
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 50,
      gold: 50,
      faith: 5,
    },
    questGiver: {
      name: 'Дошка Оголошень',
      icon: '📋',
      location: 'village',
    },
    dialogue: {
      start: ['Щоденне завдання на молитву.'],
      complete: ['Боги почули твою молитву.'],
    },
  },
];

// ============================================
// ГІЛЬДІЙСЬКІ КВЕСТИ
// ============================================
export const GUILD_QUESTS: Quest[] = [
  {
    id: 'guild_warrior_001',
    name: 'Випробування Воїна',
    description: 'Доведіть свою силу у Гільдії Воїнів.',
    type: 'guild',
    requiredLevel: 5,
    status: 'available',
    objectives: [
      {
        id: 'kill_enemies',
        type: 'kill',
        description: 'Перемогти ворогів у бою: 0/20',
        targetMonster: 'any',
        currentKills: 0,
        requiredKills: 20,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 300,
      gold: 500,
      skillPoints: 1,
      items: ['warrior_emblem'],
    },
    questGiver: {
      name: 'Майстер Воїнів',
      icon: '⚔️',
      location: 'village',
    },
    dialogue: {
      start: [
        'Хочеш стати членом нашої гільдії?',
        'Доведи свою силу в бою!',
      ],
      complete: [
        'Вражаюче! Ти гідний носити наш герб.',
        'Ласкаво просимо до Гільдії Воїнів!',
      ],
    },
  },
  
  {
    id: 'guild_mage_001',
    name: 'Випробування Мага',
    description: 'Продемонструйте магічні здібності.',
    type: 'guild',
    requiredLevel: 5,
    status: 'available',
    objectives: [
      {
        id: 'use_spells',
        type: 'talk', // Заглушка
        description: 'Використати магію в бою',
        targetNPC: 'archmage',
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 300,
      gold: 500,
      skillPoints: 1,
      items: ['mage_staff'],
    },
    questGiver: {
      name: 'Архімаг',
      icon: '🔮',
      location: 'village',
    },
    dialogue: {
      start: [
        'Магія - це мистецтво і наука.',
        'Покажи мені свої здібності.',
      ],
      complete: [
        'Твоя магія вражає!',
        'Ласкаво просимо до Магічної Вежі!',
      ],
    },
  },
];

import { Quest } from '../../types/quest';

// Головна сюжетна лінія
export const MAIN_QUESTS: Quest[] = [
  // ============================================
  // ПОЧАТОК ПРИГОД
  // ============================================
  {
    id: 'main_001_welcome',
    name: 'Добро Пожалувати!',
    description: 'Старійшина села хоче з вами поговорити про загрозу монстрів.',
    type: 'main',
    requiredLevel: 1,
    status: 'available',
    objectives: [
      {
        id: 'talk_elder',
        type: 'talk',
        description: 'Поговоріть зі Старійшиною в Town Hall',
        targetNPC: 'elder',
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 50,
      gold: 100,
      skillPoints: 1,
    },
    questGiver: {
      name: 'Старійшина',
      icon: '👴',
      location: 'village',
    },
    dialogue: {
      start: [
        'Вітаю, мандрівнику! Я чув про твої здібності.',
        'Наше село потребує допомоги. Монстри стають все агресивнішими.',
        'Допоможи нам, і ти будеш щедро винагороджений!',
      ],
      complete: [
        'Дякую, що прийшов! Тепер до справи...',
        'Гобліни в Темному Лісі стали надто зухвалими.',
        'Йди й покажи їм, хто тут головний!',
      ],
    },
  },
  
  {
    id: 'main_002_goblin_threat',
    name: 'Загроза Гоблінів',
    description: 'Зменшіть популяцію гоблінів у Темному Лісі.',
    type: 'main',
    requiredLevel: 1,
    requiredQuests: ['main_001_welcome'],
    status: 'locked',
    objectives: [
      {
        id: 'kill_goblins',
        type: 'kill',
        description: 'Вбити гоблінів: 0/10',
        targetMonster: 'goblin',
        currentKills: 0,
        requiredKills: 10,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 150,
      gold: 200,
      items: ['iron_sword', 'leather_armor'],
    },
    questGiver: {
      name: 'Старійшина',
      icon: '👴',
      location: 'village',
    },
    dialogue: {
      start: [
        'Гобліни з Темного Лісу нападають на наших селян.',
        'Вбий 10 гоблінів і повернись до мене.',
      ],
      complete: [
        'Чудова робота! Селяни тепер у безпеці.',
        'Візьми це екіпірування - воно тобі стане в пригоді.',
      ],
    },
  },
  
  // ============================================
  // ДОСЛІДЖЕННЯ СВІТУ
  // ============================================
  {
    id: 'main_003_explore_forest',
    name: 'Дослідження Темного Лісу',
    description: 'Дослідіть печеру в глибині Темного Лісу.',
    type: 'main',
    requiredLevel: 5,
    requiredQuests: ['main_002_goblin_threat'],
    status: 'locked',
    objectives: [
      {
        id: 'explore_cave',
        type: 'explore',
        description: 'Дослідіть Печеру Павуків',
        targetLocation: 'spider_cave',
        isCompleted: false,
      },
      {
        id: 'kill_spiders',
        type: 'kill',
        description: 'Вбити гігантських павуків: 0/5',
        targetMonster: 'giant_spider',
        currentKills: 0,
        requiredKills: 5,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 300,
      gold: 500,
      items: ['steel_sword'],
      unlocks: {
        location: 'spider_cave',
      },
    },
    questGiver: {
      name: 'Воїн Гільдії',
      icon: '⚔️',
      location: 'village',
    },
    dialogue: {
      start: [
        'У Темному Лісі знайдена дивна печера.',
        'Здається, там гніздяться гігантські павуки.',
        'Дослідь це місце та зачисти його від павуків.',
      ],
      complete: [
        'Ти повернувся живим! Неймовірно!',
        'Тепер ми знаємо, що в печері. Гарна робота!',
      ],
    },
  },
  
  // ============================================
  // БОС КВЕСТ
  // ============================================
  {
    id: 'main_004_spider_queen',
    name: 'Королева Павуків',
    description: 'Знайдіть і переможіть Королеву Павуків.',
    type: 'boss',
    requiredLevel: 8,
    requiredQuests: ['main_003_explore_forest'],
    status: 'locked',
    objectives: [
      {
        id: 'kill_queen',
        type: 'kill',
        description: 'Перемогти Королеву Павуків: 0/1',
        targetMonster: 'spider_queen',
        currentKills: 0,
        requiredKills: 1,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 1000,
      gold: 2000,
      items: ['spider_fang_dagger', 'silk_armor'],
      skillPoints: 2,
    },
    questGiver: {
      name: 'Воїн Гільдії',
      icon: '⚔️',
      location: 'village',
    },
    dialogue: {
      start: [
        'Павуки продовжують атакувати з печери.',
        'Їхня королева має бути знищена!',
        'Це буде важкий бій. Готовий?',
      ],
      complete: [
        'ТИ ПЕРЕМІГ КОРОЛЕВУ! Неймовірно!',
        'Ти справжній герой! Візьми ці легендарні винагороди.',
        'Але це лише початок твоєї пригоди...',
      ],
    },
  },
  
  // ============================================
  // РЕЛІГІЙНИЙ КВЕСТ
  // ============================================
  {
    id: 'main_005_choose_faith',
    name: 'Вибір Віри',
    description: 'Приєднайтеся до однієї з релігій.',
    type: 'main',
    requiredLevel: 5,
    requiredQuests: ['main_002_goblin_threat'],
    status: 'locked',
    objectives: [
      {
        id: 'join_religion',
        type: 'talk',
        description: 'Відвідайте будь-яку церкву та приєднайтесь',
        targetNPC: 'priest',
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 200,
      gold: 300,
      faith: 20,
    },
    questGiver: {
      name: 'Мудрець',
      icon: '🧙',
      location: 'village',
    },
    dialogue: {
      start: [
        'Бачу, ти стаєш сильнішим.',
        'Настав час обрати свій духовний шлях.',
        'Відвідай одну з церков і приєднайся до релігії.',
      ],
      complete: [
        'Ти обрав свій шлях. Хай боги благословлять тебе!',
        'Віра дасть тобі силу в найтемніші часи.',
      ],
    },
  },
  
  // ============================================
  // ФІНАЛЬНИЙ КВЕСТ (поки що)
  // ============================================
  {
    id: 'main_006_ancient_evil',
    name: 'Древнє Зло',
    description: 'Дізнайтеся про джерело зла, що загрожує світу.',
    type: 'main',
    requiredLevel: 15,
    requiredQuests: ['main_004_spider_queen', 'main_005_choose_faith'],
    status: 'locked',
    objectives: [
      {
        id: 'explore_mountains',
        type: 'explore',
        description: 'Дослідіть Гірську Печеру',
        targetLocation: 'mountain_cave',
        isCompleted: false,
      },
      {
        id: 'collect_artifacts',
        type: 'collect',
        description: 'Зібрати Древні Артефакти: 0/3',
        targetItem: 'ancient_artifact',
        currentAmount: 0,
        requiredAmount: 3,
        isCompleted: false,
      },
    ],
    rewards: {
      experience: 2000,
      gold: 5000,
      items: ['legendary_weapon'],
      skillPoints: 3,
    },
    questGiver: {
      name: 'Архімаг',
      icon: '🧙‍♂️',
      location: 'village',
    },
    dialogue: {
      start: [
        'Я відчуваю велику темряву в горах...',
        'Щось древнє пробуджується.',
        'Знайди артефакти, щоб ми могли зупинити це зло!',
      ],
      complete: [
        'Ці артефакти... Вони старші за саму цивілізацію!',
        'Тепер я розумію. Готуйся до фінальної битви...',
        '[ПРОДОВЖЕННЯ БУДЕ]',
      ],
    },
  },
];

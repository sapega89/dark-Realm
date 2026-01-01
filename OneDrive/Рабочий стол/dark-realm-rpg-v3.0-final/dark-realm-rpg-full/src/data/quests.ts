import { Quest, QuestEvent, QuestObjective } from '../types/quest';
import { MAIN_QUESTS } from './quests/main';
import { SIDE_QUESTS, DAILY_QUESTS, GUILD_QUESTS } from './quests/side';

// Всі квести разом
export const ALL_QUESTS: Quest[] = [
  ...MAIN_QUESTS,
  ...SIDE_QUESTS,
  ...DAILY_QUESTS,
  ...GUILD_QUESTS,
];

// Отримати квест за ID
export function getQuestById(questId: string): Quest | undefined {
  return ALL_QUESTS.find(q => q.id === questId);
}

// Отримати доступні квести для гравця
export function getAvailableQuests(
  playerLevel: number,
  completedQuests: string[],
  currentReligion?: string
): Quest[] {
  return ALL_QUESTS.filter(quest => {
    // Перевірка рівня
    if (quest.requiredLevel > playerLevel) return false;
    
    // Перевірка пререквізитів
    if (quest.requiredQuests) {
      const hasAllPrereqs = quest.requiredQuests.every(reqId =>
        completedQuests.includes(reqId)
      );
      if (!hasAllPrereqs) return false;
    }
    
    // Перевірка релігії
    if (quest.requiredReligion && quest.requiredReligion !== currentReligion) {
      return false;
    }
    
    // Не показувати вже завершені
    if (completedQuests.includes(quest.id)) return false;
    
    // Перевірка терміну дії (для daily)
    if (quest.expiresAt && Date.now() > quest.expiresAt) return false;
    
    return true;
  });
}

// Обробка події квесту
export function handleQuestEvent(
  activeQuests: Quest[],
  event: QuestEvent
): Quest[] {
  return activeQuests.map(quest => {
    const updatedObjectives = quest.objectives.map(obj => {
      if (obj.isCompleted) return obj;
      
      return updateObjective(obj, event);
    });
    
    // Перевірити чи всі цілі виконані
    const allCompleted = updatedObjectives.every(obj => obj.isCompleted);
    
    return {
      ...quest,
      objectives: updatedObjectives,
      status: allCompleted ? 'completed' : quest.status,
    };
  });
}

// Оновити конкретну ціль
function updateObjective(
  objective: QuestObjective,
  event: QuestEvent
): QuestObjective {
  switch (event.type) {
    case 'monster_killed':
      if (objective.type === 'kill') {
        const { monsterId } = event.data;
        
        // Перевірити чи це потрібний монстр
        if (objective.targetMonster === monsterId || objective.targetMonster === 'any') {
          const newKills = (objective.currentKills || 0) + 1;
          return {
            ...objective,
            currentKills: newKills,
            isCompleted: newKills >= (objective.requiredKills || 0),
          };
        }
      }
      break;
      
    case 'item_collected':
      if (objective.type === 'collect') {
        const { itemId, amount } = event.data;
        
        if (objective.targetItem === itemId || objective.targetItem === 'any_resource') {
          const newAmount = (objective.currentAmount || 0) + amount;
          return {
            ...objective,
            currentAmount: newAmount,
            isCompleted: newAmount >= (objective.requiredAmount || 0),
          };
        }
      }
      break;
      
    case 'location_visited':
      if (objective.type === 'explore') {
        const { locationId } = event.data;
        
        if (objective.targetLocation === locationId) {
          return {
            ...objective,
            isCompleted: true,
          };
        }
      }
      break;
      
    case 'npc_talked':
      if (objective.type === 'talk') {
        const { npcId } = event.data;
        
        if (objective.targetNPC === npcId) {
          return {
            ...objective,
            isCompleted: true,
          };
        }
      }
      break;
      
    case 'donation_made':
      if (objective.type === 'donate') {
        const { amount } = event.data;
        
        const newDonation = (objective.currentDonation || 0) + amount;
        return {
          ...objective,
          currentDonation: newDonation,
          isCompleted: newDonation >= (objective.donationAmount || 0),
        };
      }
      break;
  }
  
  return objective;
}

// Перевірити чи квест завершено
export function isQuestCompleted(quest: Quest): boolean {
  return quest.objectives.every(obj => obj.isCompleted);
}

// Отримати прогрес квесту у відсотках
export function getQuestProgress(quest: Quest): number {
  const completedObjectives = quest.objectives.filter(obj => obj.isCompleted).length;
  return Math.floor((completedObjectives / quest.objectives.length) * 100);
}

// Отримати опис прогресу цілі
export function getObjectiveProgress(objective: QuestObjective): string {
  switch (objective.type) {
    case 'kill':
      return `${objective.currentKills || 0}/${objective.requiredKills || 0}`;
    case 'collect':
      return `${objective.currentAmount || 0}/${objective.requiredAmount || 0}`;
    case 'donate':
      return `${objective.currentDonation || 0}/${objective.donationAmount || 0}`;
    case 'talk':
    case 'explore':
      return objective.isCompleted ? 'Завершено' : 'Не завершено';
    default:
      return '';
  }
}

// Оновити опис цілі з прогресом
export function getObjectiveDescription(objective: QuestObjective): string {
  const progress = getObjectiveProgress(objective);
  const base = objective.description;
  
  // Якщо опис вже містить прогрес, замінити його
  if (base.includes(':')) {
    return base.replace(/: \d+\/\d+/, `: ${progress}`);
  }
  
  return base;
}

// Генерувати нові щоденні квести
export function generateDailyQuests(): Quest[] {
  const now = Date.now();
  const expiresAt = now + 24 * 60 * 60 * 1000; // 24 години
  
  return DAILY_QUESTS.map(quest => ({
    ...quest,
    expiresAt,
    status: 'available',
    objectives: quest.objectives.map(obj => ({
      ...obj,
      currentKills: 0,
      currentAmount: 0,
      currentDonation: 0,
      isCompleted: false,
    })),
  }));
}

// Видалити прострочені квести
export function removeExpiredQuests(quests: Quest[]): Quest[] {
  const now = Date.now();
  return quests.filter(quest => !quest.expiresAt || quest.expiresAt > now);
}

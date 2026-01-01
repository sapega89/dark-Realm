import { Boss, BossFight, BossPhase } from '../types/boss';
import { SPIDER_QUEEN } from './bosses/spiderQueen';
import { ANCIENT_GOLEM } from './bosses/ancientGolem';
import { DARK_LORD } from './bosses/darkLord';

// Всі боси разом
export const ALL_BOSSES: Boss[] = [
  SPIDER_QUEEN,
  ANCIENT_GOLEM,
  DARK_LORD,
];

// Отримати боса за ID
export function getBossById(bossId: string): Boss | undefined {
  return ALL_BOSSES.find(b => b.id === bossId);
}

// Ініціалізувати бій з босом
export function initBossFight(boss: Boss): BossFight {
  return {
    boss,
    currentPhase: 'phase1',
    currentHp: boss.baseHp,
    maxHp: boss.baseHp,
    abilityQueue: [],
    abilityCooldowns: {},
    summons: [],
    enrageTimer: undefined,
    isEnraged: false,
    activeMechanics: [],
    startTime: Date.now(),
    damageDealt: 0,
    damageTaken: 0,
    abilitiesUsed: {},
  };
}

// Визначити поточну фазу босу
export function getCurrentPhase(boss: Boss, currentHpPercent: number): BossPhase {
  // Фази йдуть від найвищого HP до найнижчого
  for (let i = boss.phases.length - 1; i >= 0; i--) {
    const phase = boss.phases[i];
    if (currentHpPercent <= phase.hpThreshold) {
      return phase.phase;
    }
  }
  return 'phase1';
}

// Перевірити чи змінилась фаза
export function checkPhaseTransition(
  fight: BossFight,
  newHpPercent: number
): { changed: boolean; newPhase?: BossPhase; dialogue?: string } {
  const newPhase = getCurrentPhase(fight.boss, newHpPercent);
  
  if (newPhase !== fight.currentPhase) {
    const phaseData = fight.boss.phases.find(p => p.phase === newPhase);
    return {
      changed: true,
      newPhase,
      dialogue: phaseData?.onEnter,
    };
  }
  
  return { changed: false };
}

// Отримати доступні здібності для поточної фази
export function getAvailableAbilities(fight: BossFight): string[] {
  const currentPhaseData = fight.boss.phases.find(p => p.phase === fight.currentPhase);
  return currentPhaseData?.abilities || [];
}

// Вибрати наступну здібність босу (AI)
export function selectNextAbility(fight: BossFight): string | null {
  const availableAbilities = getAvailableAbilities(fight);
  
  // Фільтрувати здібності що на кулдауні
  const readyAbilities = availableAbilities.filter(abilityId => {
    const cooldown = fight.abilityCooldowns[abilityId];
    return !cooldown || cooldown === 0;
  });
  
  if (readyAbilities.length === 0) return null;
  
  // Пріоритизація здібностей
  const abilities = readyAbilities.map(id =>
    fight.boss.abilities.find(a => a.id === id)!
  );
  
  // 1. Якщо HP < 10% і є resurrection ability
  const hpPercent = (fight.currentHp / fight.maxHp) * 100;
  if (hpPercent < 10) {
    const resAbility = abilities.find(a => a.hpThreshold && hpPercent <= a.hpThreshold);
    if (resAbility) return resAbility.id;
  }
  
  // 2. Summon якщо немає summons
  if (fight.summons.length === 0) {
    const summonAbility = abilities.find(a =>
      a.effects?.some(e => e.type === 'summon')
    );
    if (summonAbility) return summonAbility.id;
  }
  
  // 3. Heal якщо HP < 50%
  if (hpPercent < 50) {
    const healAbility = abilities.find(a =>
      a.effects?.some(e => e.type === 'heal')
    );
    if (healAbility) return healAbility.id;
  }
  
  // 4. AOE якщо є кілька ворогів
  const aoeAbility = abilities.find(a => a.targetType === 'all');
  if (aoeAbility && Math.random() > 0.5) return aoeAbility.id;
  
  // 5. Випадкова здібність
  return readyAbilities[Math.floor(Math.random() * readyAbilities.length)];
}

// Застосувати урон до боса
export function applyDamageToBoss(
  fight: BossFight,
  damage: number
): { 
  newHp: number; 
  phaseChanged: boolean; 
  newPhase?: BossPhase;
  dialogue?: string;
  defeated: boolean;
} {
  const newHp = Math.max(0, fight.currentHp - damage);
  const newHpPercent = (newHp / fight.maxHp) * 100;
  
  const phaseCheck = checkPhaseTransition(fight, newHpPercent);
  
  return {
    newHp,
    phaseChanged: phaseCheck.changed,
    newPhase: phaseCheck.newPhase,
    dialogue: phaseCheck.dialogue,
    defeated: newHp === 0,
  };
}

// Оновити кулдауни
export function updateCooldowns(fight: BossFight): Record<string, number> {
  const newCooldowns: Record<string, number> = {};
  
  for (const [abilityId, cooldown] of Object.entries(fight.abilityCooldowns)) {
    if (cooldown > 0) {
      newCooldowns[abilityId] = cooldown - 1;
    }
  }
  
  return newCooldowns;
}

// Використати здібність
export function useAbility(
  fight: BossFight,
  abilityId: string
): BossFight {
  const ability = fight.boss.abilities.find(a => a.id === abilityId);
  if (!ability) return fight;
  
  // Записати використання
  const abilitiesUsed = { ...fight.abilitiesUsed };
  abilitiesUsed[abilityId] = (abilitiesUsed[abilityId] || 0) + 1;
  
  // Встановити кулдаун
  const abilityCooldowns = { ...fight.abilityCooldowns };
  abilityCooldowns[abilityId] = ability.cooldown;
  
  return {
    ...fight,
    abilitiesUsed,
    abilityCooldowns,
  };
}

// Розрахувати урон здібності
export function calculateAbilityDamage(
  ability: any,
  bossStats: any
): number {
  if (!ability.damage) return 0;
  
  let baseDamage = ability.damage;
  
  // Масштабування від статів
  if (ability.damageType === 'physical') {
    baseDamage += bossStats.strength * 2;
  } else if (ability.damageType === 'magical') {
    baseDamage += bossStats.intelligence * 2;
  }
  
  // Випадкова варіація ±10%
  const variance = 0.9 + Math.random() * 0.2;
  
  return Math.floor(baseDamage * variance);
}

// Отримати опис бою
export function getBattleSummary(fight: BossFight): {
  duration: number; // секунди
  damageDealt: number;
  damageTaken: number;
  topAbilities: { id: string; uses: number }[];
} {
  const duration = Math.floor((Date.now() - fight.startTime) / 1000);
  
  const topAbilities = Object.entries(fight.abilitiesUsed)
    .map(([id, uses]) => ({ id, uses }))
    .sort((a, b) => b.uses - a.uses)
    .slice(0, 3);
  
  return {
    duration,
    damageDealt: fight.damageDealt,
    damageTaken: fight.damageTaken,
    topAbilities,
  };
}

// Перевірити чи бос має імунітет
export function hasImmunity(boss: Boss, effectType: string): boolean {
  return boss.immunities.includes(effectType);
}

// Розрахувати опір
export function getResistance(boss: Boss, damageType: string): number {
  const resistance = boss.resistances.find(r => r.type === damageType);
  return resistance?.value || 0;
}

import { Attributes, CharacterStats, Race } from '../types/character';

// Розрахунок HP
export function calculateMaxHp(constitution: number, raceBonusHp: number = 0): number {
  const baseHp = 100;
  const hpPerConstitution = 10;
  return baseHp + (constitution * hpPerConstitution) + raceBonusHp;
}

// Розрахунок Mana
export function calculateMaxMana(intelligence: number, raceBonusMana: number = 0): number {
  const baseMana = 50;
  const manaPerIntelligence = 5;
  return baseMana + (intelligence * manaPerIntelligence) + raceBonusMana;
}

// Розрахунок Attack
export function calculateAttack(strength: number): number {
  const baseAttack = 10;
  return baseAttack + strength;
}

// Розрахунок Defense
export function calculateDefense(constitution: number, raceBonusDefense: number = 0): number {
  const baseDefense = 5;
  const defensePerConstitution = 0.5;
  return Math.floor(baseDefense + (constitution * defensePerConstitution) + raceBonusDefense);
}

// Розрахунок Magic Power
export function calculateMagicPower(intelligence: number): number {
  return intelligence; // 1% за кожен пункт інтелекту
}

// Розрахунок Hit Chance
export function calculateHitChance(dexterity: number): number {
  const baseHitChance = 80;
  const hitChancePerDexterity = 0.2;
  return Math.min(95, baseHitChance + (dexterity * hitChancePerDexterity));
}

// Розрахунок Evasion
export function calculateEvasion(dexterity: number): number {
  const evasionPerDexterity = 0.3;
  return Math.min(30, dexterity * evasionPerDexterity);
}

// Розрахунок Crit Chance
export function calculateCritChance(dexterity: number): number {
  const baseCritChance = 5;
  const critChancePerDexterity = 0.1;
  return baseCritChance + (dexterity * critChancePerDexterity);
}

// Розрахунок Crit Damage
export function calculateCritDamage(): number {
  return 200; // Базово x2.0 урон
}

// Головна функція розрахунку всіх статів
export function calculateStats(
  attributes: Attributes,
  race: Race
): CharacterStats {
  const finalAttributes = {
    strength: attributes.strength + (race.bonuses.strength || 0),
    dexterity: attributes.dexterity + (race.bonuses.dexterity || 0),
    intelligence: attributes.intelligence + (race.bonuses.intelligence || 0),
    constitution: attributes.constitution + (race.bonuses.constitution || 0),
    wisdom: attributes.wisdom + (race.bonuses.wisdom || 0),
  };
  
  const maxHp = calculateMaxHp(finalAttributes.constitution, race.bonuses.hp);
  const maxMana = calculateMaxMana(finalAttributes.intelligence, race.bonuses.mana);
  
  return {
    maxHp,
    currentHp: maxHp,
    maxMana,
    currentMana: maxMana,
    attack: calculateAttack(finalAttributes.strength),
    defense: calculateDefense(finalAttributes.constitution, race.bonuses.defense),
    magicPower: calculateMagicPower(finalAttributes.intelligence),
    hitChance: calculateHitChance(finalAttributes.dexterity),
    evasion: calculateEvasion(finalAttributes.dexterity),
    critChance: calculateCritChance(finalAttributes.dexterity),
    critDamage: calculateCritDamage(),
  };
}

// Розрахунок досвіду для наступного рівня
export function calculateExpToNextLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

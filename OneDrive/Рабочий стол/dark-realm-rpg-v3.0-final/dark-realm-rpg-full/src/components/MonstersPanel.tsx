import React from 'react';
import { Monster } from '../types/combat';
import './MonstersPanel.css';

interface MonstersPanelProps {
  monsters: Monster[];
  onAttack: (monster: Monster) => void;
  onInfo: (monster: Monster) => void;
}

export function MonstersPanel({ monsters, onAttack, onInfo }: MonstersPanelProps) {
  // Сортування: уніки спочатку
  const sortedMonsters = [...monsters].sort((a, b) => {
    if (a.isUnique && !b.isUnique) return -1;
    if (!a.isUnique && b.isUnique) return 1;
    return 0;
  });

  return (
    <aside className="panel-center">
      <h3>МОНСТРИ</h3>
      
      <div className="monsters-grid">
        {sortedMonsters.length === 0 && (
          <div className="empty-state">
            Немає видимих монстрів
          </div>
        )}
        
        {sortedMonsters.map(monster => (
          <MonsterCard
            key={monster.id}
            monster={monster}
            onAttack={onAttack}
            onInfo={onInfo}
          />
        ))}
      </div>
      
      {monsters.some(m => m.isUnique) && (
        <div className="unique-warning">
          ⚠️ У локації є унікальний монстр!
        </div>
      )}
    </aside>
  );
}

interface MonsterCardProps {
  monster: Monster;
  onAttack: (monster: Monster) => void;
  onInfo: (monster: Monster) => void;
}

function MonsterCard({ monster, onAttack, onInfo }: MonsterCardProps) {
  const hpPercent = (monster.hp / monster.maxHp) * 100;

  return (
    <div 
      className={`monster-card-minimal ${monster.isUnique ? 'unique' : ''} ${monster.isInCombat ? 'in-combat' : ''}`}
      onClick={() => onAttack(monster)}
      title={`${monster.name} - Клік для атаки`}
    >
      {/* Унік бейдж */}
      {monster.isUnique && (
        <div className="unique-label">УНІК!</div>
      )}
      
      {/* Аватар */}
      <div className="monster-avatar">
        {monster.icon}
        {monster.isUnique && (
          <div className="unique-badge">💀</div>
        )}
      </div>
      
      {/* HP бар */}
      <div className="monster-hp">
        <div className="hp-bar-mini">
          <div 
            className="bar hp-bar" 
            style={{ width: `${hpPercent}%` }}
          ></div>
        </div>
        <span className="hp-text">{monster.hp}/{monster.maxHp}</span>
      </div>
      
      {/* Рівень */}
      <div className="monster-level">
        LVL {monster.level}
      </div>
      
      {/* Кнопка інфо */}
      <button 
        className="info-button"
        onClick={(e) => {
          e.stopPropagation();
          onInfo(monster);
        }}
        title="Інформація (не атакувати)"
      >
        ℹ️
      </button>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Attributes, Race } from '../types/character';
import { calculateStats } from '../utils/stats';
import './AttributeAllocation.css';

interface AttributeAllocationProps {
  race: Race;
  attributes: Attributes;
  onAttributesChange: (attributes: Attributes) => void;
  onNext: () => void;
  onBack: () => void;
}

const TOTAL_POINTS = 20;
const MIN_ATTRIBUTE = 10;
const MAX_ATTRIBUTE = 30;

export function AttributeAllocation({
  race,
  attributes,
  onAttributesChange,
  onNext,
  onBack
}: AttributeAllocationProps) {
  const [localAttributes, setLocalAttributes] = useState(attributes);
  
  const usedPoints = Object.values(localAttributes).reduce((sum, val) => sum + val, 0) - 50; // 50 = 5 атрибутів * 10 базових
  const remainingPoints = TOTAL_POINTS - usedPoints;
  
  const handleIncrement = (attr: keyof Attributes) => {
    if (remainingPoints > 0 && localAttributes[attr] < MAX_ATTRIBUTE) {
      const newAttributes = { ...localAttributes, [attr]: localAttributes[attr] + 1 };
      setLocalAttributes(newAttributes);
      onAttributesChange(newAttributes);
    }
  };
  
  const handleDecrement = (attr: keyof Attributes) => {
    if (localAttributes[attr] > MIN_ATTRIBUTE) {
      const newAttributes = { ...localAttributes, [attr]: localAttributes[attr] - 1 };
      setLocalAttributes(newAttributes);
      onAttributesChange(newAttributes);
    }
  };
  
  const stats = calculateStats(localAttributes, race);
  
  return (
    <div className="attribute-allocation">
      <div className="creation-header">
        <h1>СТВОРЕННЯ ПЕРСОНАЖА</h1>
        <p className="step-indicator">Крок 2/4: Розподіліть Атрибути</p>
      </div>
      
      <div className="points-info">
        <p className="points-remaining">
          Доступно очок: <span className={remainingPoints === 0 ? 'zero' : ''}>{remainingPoints}</span>
        </p>
      </div>
      
      <div className="attributes-container">
        <div className="attributes-panel">
          <AttributeRow
            icon="💪"
            name="СИЛА"
            value={localAttributes.strength}
            bonus={race.bonuses.strength || 0}
            description="Фізичний урон, ближній бій, вага інвентаря"
            onIncrement={() => handleIncrement('strength')}
            onDecrement={() => handleDecrement('strength')}
            canIncrement={remainingPoints > 0 && localAttributes.strength < MAX_ATTRIBUTE}
            canDecrement={localAttributes.strength > MIN_ATTRIBUTE}
          />
          
          <AttributeRow
            icon="🎯"
            name="СПРИТНІСТЬ"
            value={localAttributes.dexterity}
            bonus={race.bonuses.dexterity || 0}
            description="Влучення, ухилення, критичний удар"
            onIncrement={() => handleIncrement('dexterity')}
            onDecrement={() => handleDecrement('dexterity')}
            canIncrement={remainingPoints > 0 && localAttributes.dexterity < MAX_ATTRIBUTE}
            canDecrement={localAttributes.dexterity > MIN_ATTRIBUTE}
          />
          
          <AttributeRow
            icon="🧠"
            name="ІНТЕЛЕКТ"
            value={localAttributes.intelligence}
            bonus={race.bonuses.intelligence || 0}
            description="Магічна сила, мана, сила заклинань"
            onIncrement={() => handleIncrement('intelligence')}
            onDecrement={() => handleDecrement('intelligence')}
            canIncrement={remainingPoints > 0 && localAttributes.intelligence < MAX_ATTRIBUTE}
            canDecrement={localAttributes.intelligence > MIN_ATTRIBUTE}
          />
          
          <AttributeRow
            icon="❤️"
            name="СТАТУРА"
            value={localAttributes.constitution}
            bonus={race.bonuses.constitution || 0}
            description="HP, захист, регенерація, опір отруті"
            onIncrement={() => handleIncrement('constitution')}
            onDecrement={() => handleDecrement('constitution')}
            canIncrement={remainingPoints > 0 && localAttributes.constitution < MAX_ATTRIBUTE}
            canDecrement={localAttributes.constitution > MIN_ATTRIBUTE}
          />
          
          <AttributeRow
            icon="✨"
            name="МУДРІСТЬ"
            value={localAttributes.wisdom}
            bonus={race.bonuses.wisdom || 0}
            description="Регенерація мани, магічний захист, досвід"
            onIncrement={() => handleIncrement('wisdom')}
            onDecrement={() => handleDecrement('wisdom')}
            canIncrement={remainingPoints > 0 && localAttributes.wisdom < MAX_ATTRIBUTE}
            canDecrement={localAttributes.wisdom > MIN_ATTRIBUTE}
          />
        </div>
        
        <div className="stats-preview">
          <h3>Передбачені характеристики:</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-icon">❤️</span>
              <span className="stat-name">HP:</span>
              <span className="stat-value">{stats.maxHp}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">💙</span>
              <span className="stat-name">Мана:</span>
              <span className="stat-value">{stats.maxMana}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">⚔️</span>
              <span className="stat-name">Атака:</span>
              <span className="stat-value">{stats.attack}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🛡️</span>
              <span className="stat-name">Захист:</span>
              <span className="stat-value">{stats.defense}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🔮</span>
              <span className="stat-name">Маг. Сила:</span>
              <span className="stat-value">{stats.magicPower}%</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🎯</span>
              <span className="stat-name">Влучення:</span>
              <span className="stat-value">{stats.hitChance.toFixed(1)}%</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🌀</span>
              <span className="stat-name">Ухилення:</span>
              <span className="stat-value">{stats.evasion.toFixed(1)}%</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">💥</span>
              <span className="stat-name">Крит. Шанс:</span>
              <span className="stat-value">{stats.critChance.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="navigation-buttons">
        <button className="btn-back" onClick={onBack}>
          ← Назад
        </button>
        <button
          className="btn-next"
          onClick={onNext}
          disabled={remainingPoints !== 0}
        >
          Далі →
        </button>
      </div>
    </div>
  );
}

interface AttributeRowProps {
  icon: string;
  name: string;
  value: number;
  bonus: number;
  description: string;
  onIncrement: () => void;
  onDecrement: () => void;
  canIncrement: boolean;
  canDecrement: boolean;
}

function AttributeRow({
  icon,
  name,
  value,
  bonus,
  description,
  onIncrement,
  onDecrement,
  canIncrement,
  canDecrement
}: AttributeRowProps) {
  const total = value + bonus;
  
  return (
    <div className="attribute-row">
      <div className="attribute-header">
        <span className="attribute-icon">{icon}</span>
        <span className="attribute-name">{name}</span>
      </div>
      
      <div className="attribute-controls">
        <button
          className="btn-decrement"
          onClick={onDecrement}
          disabled={!canDecrement}
        >
          −
        </button>
        
        <div className="attribute-value">
          <span className="base-value">{value}</span>
          {bonus !== 0 && (
            <>
              <span className="bonus-separator">+</span>
              <span className="bonus-value">{bonus}</span>
            </>
          )}
          {bonus !== 0 && (
            <>
              <span className="total-separator">=</span>
              <span className="total-value">{total}</span>
            </>
          )}
        </div>
        
        <button
          className="btn-increment"
          onClick={onIncrement}
          disabled={!canIncrement}
        >
          +
        </button>
      </div>
      
      <p className="attribute-description">{description}</p>
    </div>
  );
}

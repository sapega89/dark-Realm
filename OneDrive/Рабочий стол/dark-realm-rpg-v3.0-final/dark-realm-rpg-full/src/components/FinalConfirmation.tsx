import React, { useState } from 'react';
import { Race, Attributes } from '../types/character';
import { calculateStats } from '../utils/stats';
import './FinalConfirmation.css';

interface FinalConfirmationProps {
  race: Race;
  attributes: Attributes;
  avatar: string;
  name: string;
  onNameChange: (name: string) => void;
  onCreate: () => void;
  onBack: () => void;
}

export function FinalConfirmation({
  race,
  attributes,
  avatar,
  name,
  onNameChange,
  onCreate,
  onBack
}: FinalConfirmationProps) {
  const [nameError, setNameError] = useState('');
  
  const stats = calculateStats(attributes, race);
  
  const finalAttributes = {
    strength: attributes.strength + (race.bonuses.strength || 0),
    dexterity: attributes.dexterity + (race.bonuses.dexterity || 0),
    intelligence: attributes.intelligence + (race.bonuses.intelligence || 0),
    constitution: attributes.constitution + (race.bonuses.constitution || 0),
    wisdom: attributes.wisdom + (race.bonuses.wisdom || 0),
  };
  
  const handleNameChange = (value: string) => {
    onNameChange(value);
    
    if (value.length < 3) {
      setNameError('Ім\'я має містити мінімум 3 символи');
    } else if (value.length > 20) {
      setNameError('Ім\'я має містити максимум 20 символів');
    } else if (!/^[а-яА-ЯёЁa-zA-Z0-9\s]+$/.test(value)) {
      setNameError('Ім\'я може містити тільки літери та цифри');
    } else {
      setNameError('');
    }
  };
  
  const canCreate = name.length >= 3 && name.length <= 20 && !nameError;
  
  return (
    <div className="final-confirmation">
      <div className="creation-header">
        <h1>СТВОРЕННЯ ПЕРСОНАЖА</h1>
        <p className="step-indicator">Крок 4/4: Фінальні деталі</p>
      </div>
      
      <div className="name-input-section">
        <label htmlFor="character-name">Ім'я персонажа:</label>
        <input
          id="character-name"
          type="text"
          className={`name-input ${nameError ? 'error' : ''}`}
          placeholder="Введіть ім'я..."
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          maxLength={20}
          autoFocus
        />
        {nameError && <p className="error-message">{nameError}</p>}
      </div>
      
      <div className="character-summary">
        <h2>Підсумок:</h2>
        
        <div className="summary-card">
          <div className="summary-header">
            <div className="character-avatar">{avatar}</div>
            <div className="character-info">
              <h3 className="character-name">{name || '(без імені)'}</h3>
              <p className="character-race">
                <span className="race-icon">{race.icon}</span>
                {race.name}
              </p>
              <p className="character-level">Рівень: 1</p>
            </div>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-attributes">
            <h4>Атрибути:</h4>
            <div className="attributes-grid">
              <div className="attr-item">
                <span className="attr-icon">💪</span>
                <span className="attr-name">Сила:</span>
                <span className="attr-value">{finalAttributes.strength}</span>
              </div>
              <div className="attr-item">
                <span className="attr-icon">🎯</span>
                <span className="attr-name">Спритність:</span>
                <span className="attr-value">{finalAttributes.dexterity}</span>
              </div>
              <div className="attr-item">
                <span className="attr-icon">🧠</span>
                <span className="attr-name">Інтелект:</span>
                <span className="attr-value">{finalAttributes.intelligence}</span>
              </div>
              <div className="attr-item">
                <span className="attr-icon">❤️</span>
                <span className="attr-name">Статура:</span>
                <span className="attr-value">{finalAttributes.constitution}</span>
              </div>
              <div className="attr-item">
                <span className="attr-icon">✨</span>
                <span className="attr-name">Мудрість:</span>
                <span className="attr-value">{finalAttributes.wisdom}</span>
              </div>
            </div>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-stats">
            <h4>Характеристики:</h4>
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
                <span className="stat-name">Крит:</span>
                <span className="stat-value">{stats.critChance.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="navigation-buttons">
        <button className="btn-back" onClick={onBack}>
          ← Назад
        </button>
        <button
          className="btn-create"
          onClick={onCreate}
          disabled={!canCreate}
        >
          Створити персонажа! 🎮
        </button>
      </div>
    </div>
  );
}

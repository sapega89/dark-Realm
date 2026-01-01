import React from 'react';
import { Race } from '../types/character';
import { RACES } from '../data/races';
import './RaceSelection.css';

interface RaceSelectionProps {
  selectedRace: Race | null;
  onSelectRace: (race: Race) => void;
  onNext: () => void;
}

export function RaceSelection({ selectedRace, onSelectRace, onNext }: RaceSelectionProps) {
  return (
    <div className="race-selection">
      <div className="creation-header">
        <h1>СТВОРЕННЯ ПЕРСОНАЖА</h1>
        <p className="step-indicator">Крок 1/4: Оберіть Расу</p>
      </div>
      
      <div className="races-grid">
        {RACES.map(race => (
          <div
            key={race.id}
            className={`race-card ${selectedRace?.id === race.id ? 'selected' : ''}`}
            onClick={() => onSelectRace(race)}
          >
            <div className="race-icon">{race.icon}</div>
            <h2 className="race-name">{race.name}</h2>
            <p className="race-description">{race.description}</p>
            
            <div className="race-bonuses">
              <h3>Бонуси:</h3>
              <ul>
                {race.bonuses.strength && <li>+{race.bonuses.strength} Сила</li>}
                {race.bonuses.dexterity && <li>+{race.bonuses.dexterity} Спритність</li>}
                {race.bonuses.intelligence && <li>+{race.bonuses.intelligence} Інтелект</li>}
                {race.bonuses.constitution && <li>+{race.bonuses.constitution} Статура</li>}
                {race.bonuses.wisdom && <li>+{race.bonuses.wisdom} Мудрість</li>}
                {race.bonuses.hp && <li>+{race.bonuses.hp} HP</li>}
                {race.bonuses.mana && <li>+{race.bonuses.mana} Мана</li>}
                {race.bonuses.defense && <li>+{race.bonuses.defense} Захист</li>}
              </ul>
            </div>
            
            {selectedRace?.id === race.id && (
              <div className="selected-indicator">✓ Обрано</div>
            )}
          </div>
        ))}
      </div>
      
      <div className="navigation-buttons">
        <button
          className="btn-next"
          onClick={onNext}
          disabled={!selectedRace}
        >
          Далі →
        </button>
      </div>
    </div>
  );
}

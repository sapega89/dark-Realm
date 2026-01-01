import React from 'react';
import { PlayerCharacter } from '../types/character';
import { Ally } from '../types/combat';
import './PlayerPanel.css';

interface PlayerPanelProps {
  player: PlayerCharacter;
  allies: Ally[];
}

export function PlayerPanel({ player, allies }: PlayerPanelProps) {
  const hpPercent = (player.stats.currentHp / player.stats.maxHp) * 100;
  const manaPercent = (player.stats.currentMana / player.stats.maxMana) * 100;

  return (
    <aside className="panel-left">
      <h3>ГРАВЕЦЬ + СОЮЗНИКИ</h3>
      
      <div className="allies-list">
        {/* Картка гравця */}
        <div className="ally-card player-card">
          <div className="ally-avatar">{player.avatar}</div>
          
          <button className="info-button" title="Інформація">
            ℹ️
          </button>
          
          <div className="ally-info">
            <div className="ally-name">{player.name}</div>
            <div className="ally-type">
              <span className="race-icon">{player.race.icon}</span>
              {player.race.name}
            </div>
            <div className="ally-level">Рівень {player.level}</div>
          </div>
          
          <div className="ally-stats">
            <div className="stat-row hp">
              <span className="stat-icon">❤️</span>
              <div className="stat-bar-mini">
                <div className="bar hp-bar" style={{ width: `${hpPercent}%` }}></div>
              </div>
              <span className="stat-value">{player.stats.currentHp}/{player.stats.maxHp}</span>
            </div>
            
            <div className="stat-row mana">
              <span className="stat-icon">💙</span>
              <div className="stat-bar-mini">
                <div className="bar mana-bar" style={{ width: `${manaPercent}%` }}></div>
              </div>
              <span className="stat-value">{player.stats.currentMana}/{player.stats.maxMana}</span>
            </div>
          </div>
          
          <div className="ally-combat-stats">
            <div className="combat-stat">
              <span className="icon">⚔️</span>
              <span className="value">{player.stats.attack}</span>
            </div>
            <div className="combat-stat">
              <span className="icon">🛡️</span>
              <span className="value">{player.stats.defense}</span>
            </div>
            <div className="combat-stat">
              <span className="icon">💥</span>
              <span className="value">{player.stats.critChance.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Союзники */}
        {allies.length === 0 && (
          <div className="empty-state">
            Немає союзників
          </div>
        )}
        
        {allies.map(ally => (
          <AllyCard key={ally.id} ally={ally} />
        ))}
      </div>
    </aside>
  );
}

function AllyCard({ ally }: { ally: Ally }) {
  const hpPercent = (ally.hp / ally.maxHp) * 100;
  const manaPercent = ally.mana && ally.maxMana ? (ally.mana / ally.maxMana) * 100 : 0;

  return (
    <div className={`ally-card ${ally.type}-card`}>
      <div className="ally-avatar">{ally.icon}</div>
      
      <button className="info-button" title="Інформація">
        ℹ️
      </button>
      
      <div className="ally-info">
        <div className="ally-name">{ally.name}</div>
        <div className="ally-type">
          {ally.type === 'companion' && '🐾 Компаньйон'}
          {ally.type === 'mercenary' && '💰 Найманець'}
        </div>
        {ally.type === 'mercenary' && ally.daysLeft && (
          <div className="days-left">
            Залишилось: {ally.daysLeft} днів
          </div>
        )}
      </div>
      
      <div className="ally-stats">
        <div className="stat-row hp">
          <span className="stat-icon">❤️</span>
          <div className="stat-bar-mini">
            <div className="bar hp-bar" style={{ width: `${hpPercent}%` }}></div>
          </div>
          <span className="stat-value">{ally.hp}/{ally.maxHp}</span>
        </div>
        
        {ally.mana && ally.maxMana && (
          <div className="stat-row mana">
            <span className="stat-icon">💙</span>
            <div className="stat-bar-mini">
              <div className="bar mana-bar" style={{ width: `${manaPercent}%` }}></div>
            </div>
            <span className="stat-value">{ally.mana}/{ally.maxMana}</span>
          </div>
        )}
      </div>
      
      <div className="ally-combat-stats">
        <div className="combat-stat">
          <span className="icon">⚔️</span>
          <span className="value">{ally.attack}</span>
        </div>
        <div className="combat-stat">
          <span className="icon">🛡️</span>
          <span className="value">{ally.defense}</span>
        </div>
        {ally.loyalty !== undefined && (
          <div className="combat-stat">
            <span className="icon">💖</span>
            <span className="value">{ally.loyalty}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

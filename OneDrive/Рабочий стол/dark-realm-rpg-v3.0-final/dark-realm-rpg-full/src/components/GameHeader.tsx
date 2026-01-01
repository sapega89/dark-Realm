import React from 'react';
import { PlayerCharacter } from '../types/character';
import './GameHeader.css';

interface GameHeaderProps {
  player: PlayerCharacter;
  autoAttack: boolean;
  onToggleAutoAttack: () => void;
  onOpenWorldMap: () => void;
  onOpenQuests: () => void;
  onOpenSkills: () => void;
  onOpenInventory: () => void;
  onOpenShop?: () => void;
  onOpenReligion?: () => void;
}

export function GameHeader({
  player,
  autoAttack,
  onToggleAutoAttack,
  onOpenWorldMap,
  onOpenQuests,
  onOpenSkills,
  onOpenInventory,
  onOpenShop,
  onOpenReligion,
}: GameHeaderProps) {
  const hpPercent = (player.stats.currentHp / player.stats.maxHp) * 100;
  const manaPercent = (player.stats.currentMana / player.stats.maxMana) * 100;
  const expPercent = (player.exp / player.expToNextLevel) * 100;

  return (
    <header className="game-header">
      <div className="header-left">
        <div className="game-title">
          <h1>🎮 DARK REALM RPG</h1>
        </div>
        <nav className="game-nav">
          <button className="nav-btn" onClick={onOpenShop}>🏪 Магазин</button>
          <button className="nav-btn" onClick={onOpenWorldMap}>🗺️ Карта Світу</button>
          <button className="nav-btn" onClick={onOpenQuests}>📜 Квести</button>
          <button className="nav-btn" onClick={onOpenSkills}>⚔️ Навички</button>
          <button className="nav-btn" onClick={onOpenReligion}>⛪ Релігія</button>
          <button className="nav-btn" onClick={onOpenInventory}>🎒 Інвентар</button>
        </nav>
      </div>

      <div className="header-right">
        <div className="player-info">
          <div className="player-name">
            <span className="player-avatar">{player.avatar}</span>
            <span className="name-text">{player.name}</span>
          </div>
          
          <div className="player-stats">
            <div className="stat-group">
              <span className="stat-icon">💰</span>
              <span className="stat-value">{player.gold.toLocaleString()}</span>
            </div>
            
            <div className="stat-group">
              <span className="stat-icon">⭐</span>
              <span className="stat-value">LVL {player.level}</span>
            </div>
            
            <div className="stat-group hp">
              <span className="stat-icon">❤️</span>
              <div className="stat-bar-container">
                <div className="stat-bar hp-bar" style={{ width: `${hpPercent}%` }}></div>
                <span className="stat-text">{player.stats.currentHp}/{player.stats.maxHp}</span>
              </div>
            </div>
            
            <div className="stat-group mana">
              <span className="stat-icon">💙</span>
              <div className="stat-bar-container">
                <div className="stat-bar mana-bar" style={{ width: `${manaPercent}%` }}></div>
                <span className="stat-text">{player.stats.currentMana}/{player.stats.maxMana}</span>
              </div>
            </div>
            
            <div className="stat-group exp">
              <span className="stat-icon">✨</span>
              <div className="stat-bar-container">
                <div className="stat-bar exp-bar" style={{ width: `${expPercent}%` }}></div>
                <span className="stat-text">{player.exp}/{player.expToNextLevel}</span>
              </div>
            </div>
          </div>
        </div>

        <button 
          className={`auto-attack-btn ${autoAttack ? 'active' : ''}`}
          onClick={onToggleAutoAttack}
        >
          {autoAttack ? '🤖 Автоатака: ВКЛ' : '🤖 Автоатака: ВИКЛ'}
        </button>
      </div>
    </header>
  );
}

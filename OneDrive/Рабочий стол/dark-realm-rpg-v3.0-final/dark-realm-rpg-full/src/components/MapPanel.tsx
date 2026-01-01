import React from 'react';
import { MapData } from '../types/map';
import { PlayerCharacter } from '../types/character';
import { Monster } from '../types/combat';
import './MapPanel.css';

interface MapPanelProps {
  map: MapData;
  player: PlayerCharacter;
  monsters: Monster[];
  onMove: (direction: 'up' | 'down' | 'left' | 'right') => void;
  onOpenInventory: () => void;
}

export function MapPanel({ map, player, monsters, onMove, onOpenInventory }: MapPanelProps) {
  return (
    <section className="panel-right">
      <h3>ІГРОВА КАРТА</h3>
      
      <div className="game-map">
        <div className="map-grid">
          {map.cells.map((row, y) => (
            <div key={y} className="map-row">
              {row.map((cell, x) => {
                const isPlayer = player.position.x === x && player.position.y === y;
                const monster = monsters.find(m => m.position.x === x && m.position.y === y);
                
                return (
                  <div
                    key={`${x}-${y}`}
                    className={`map-cell ${cell.type} ${isPlayer ? 'player' : ''} ${monster ? 'monster' : ''}`}
                    title={`${x},${y} - ${cell.type}`}
                  >
                    {isPlayer && <span className="player-icon">{player.avatar}</span>}
                    {!isPlayer && monster && <span className="monster-icon">{monster.icon}</span>}
                    {!isPlayer && !monster && <span className="cell-icon">{cell.icon}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      
      <div className="map-info">
        <div className="location-name">
          📍 {map.name}
        </div>
        <div className="location-stats">
          <span>🎯 Позиція: ({player.position.x}, {player.position.y})</span>
          <span>👹 Монстрів: {monsters.length}</span>
        </div>
      </div>
      
      <div className="map-controls">
        <div className="movement-grid">
          <button className="move-btn" onClick={() => onMove('up')}>
            ⬆️
          </button>
          <div className="move-row">
            <button className="move-btn" onClick={() => onMove('left')}>
              ⬅️
            </button>
            <button className="move-btn center" disabled>
              🧭
            </button>
            <button className="move-btn" onClick={() => onMove('right')}>
              ➡️
            </button>
          </div>
          <button className="move-btn" onClick={() => onMove('down')}>
            ⬇️
          </button>
        </div>
        
        <div className="action-buttons">
          <button className="action-btn" onClick={() => onMove('up')}>
            🏃 Рух
          </button>
          <button className="action-btn" onClick={onOpenInventory}>
            🎒 Інвентар
          </button>
        </div>
      </div>
    </section>
  );
}

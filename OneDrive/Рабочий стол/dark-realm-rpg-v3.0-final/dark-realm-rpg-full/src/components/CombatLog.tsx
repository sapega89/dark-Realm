import React, { useEffect, useRef } from 'react';
import { CombatLogEntry } from '../types/combat';
import './CombatLog.css';

interface CombatLogProps {
  entries: CombatLogEntry[];
  onClear: () => void;
}

export function CombatLog({ entries, onClear }: CombatLogProps) {
  const logRef = useRef<HTMLDivElement>(null);

  // Автоскрол вниз при нових повідомленнях
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [entries]);

  return (
    <footer className="game-footer">
      <div className="combat-log-header">
        <h3>📜 ЛОГ БОЮ</h3>
        <button 
          className="clear-btn"
          onClick={onClear}
          disabled={entries.length === 0}
        >
          Очистити
        </button>
      </div>
      
      <div className="combat-log-content" ref={logRef}>
        {entries.length === 0 && (
          <div className="empty-state">
            Немає подій. Почніть досліджувати світ!
          </div>
        )}
        
        {entries.map((entry) => (
          <div key={entry.id} className={`log-entry ${entry.type}`}>
            <span className="log-icon">{entry.icon}</span>
            <span className="log-message">{entry.message}</span>
            <span className="log-time">
              {new Date(entry.timestamp).toLocaleTimeString('uk-UA', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </span>
          </div>
        ))}
      </div>
    </footer>
  );
}

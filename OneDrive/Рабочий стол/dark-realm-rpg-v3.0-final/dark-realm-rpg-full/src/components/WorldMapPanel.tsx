import React, { useState } from 'react';
import { Location } from '../types/locations';
import { LOCATIONS } from '../data/locations';
import './WorldMapPanel.css';

interface WorldMapPanelProps {
  currentLocationId: string;
  playerLevel: number;
  onTravelTo: (locationId: string) => void;
  onClose: () => void;
}

export function WorldMapPanel({
  currentLocationId,
  playerLevel,
  onTravelTo,
  onClose,
}: WorldMapPanelProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const currentLocation = LOCATIONS[currentLocationId];

  const handleTravel = (location: Location) => {
    // Перевірки
    if (!location.isUnlocked) {
      alert('Ця локація ще не відкрита!');
      return;
    }

    if (location.requiredLevel && playerLevel < location.requiredLevel) {
      alert(`Потрібен рівень ${location.requiredLevel}!`);
      return;
    }

    // Знайти з'єднання
    const connection = currentLocation.connections.find(
      conn => conn.targetLocationId === location.id
    );

    if (!connection) {
      alert('Немає прямого шляху до цієї локації!');
      return;
    }

    if (connection.requiredLevel && playerLevel < connection.requiredLevel) {
      alert(`Для цього шляху потрібен рівень ${connection.requiredLevel}!`);
      return;
    }

    onTravelTo(location.id);
    onClose();
  };

  return (
    <div className="world-map-overlay" onClick={onClose}>
      <div className="world-map-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="world-map-header">
          <h2>🗺️ КАРТА СВІТУ</h2>
          <div className="current-location">
            Поточна локація: <span>{currentLocation.name}</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="world-map-content">
          {/* Карта */}
          <div className="world-map-visual">
            <WorldMapVisual
              currentLocationId={currentLocationId}
              selectedLocation={selectedLocation}
              onLocationClick={setSelectedLocation}
            />
          </div>

          {/* Інфо про локацію */}
          <div className="location-info-panel">
            {selectedLocation ? (
              <LocationInfo
                location={selectedLocation}
                currentLocationId={currentLocationId}
                playerLevel={playerLevel}
                onTravel={handleTravel}
              />
            ) : (
              <div className="no-selection">
                <p>Оберіть локацію на карті</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Візуальна карта
function WorldMapVisual({
  currentLocationId,
  selectedLocation,
  onLocationClick,
}: {
  currentLocationId: string;
  selectedLocation: Location | null;
  onLocationClick: (location: Location) => void;
}) {
  // Позиції локацій на карті (%)
  const positions: Record<string, { x: number; y: number }> = {
    village: { x: 50, y: 50 },
    dark_forest: { x: 50, y: 20 },
    plains: { x: 50, y: 80 },
    swamp: { x: 15, y: 50 },
    mountains: { x: 85, y: 50 },
    spider_cave: { x: 50, y: 5 },
    mountain_cave: { x: 85, y: 20 },
  };

  const currentLocation = LOCATIONS[currentLocationId];

  return (
    <div className="map-visual">
      {/* З'єднання (лінії) */}
      {currentLocation.connections.map(conn => {
        const target = LOCATIONS[conn.targetLocationId];
        if (!target) return null;

        const from = positions[currentLocationId];
        const to = positions[target.id];

        return (
          <svg key={conn.targetLocationId} className="connection-line">
            <line
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
              stroke={target.isUnlocked ? '#4a90e2' : '#666'}
              strokeWidth="3"
              strokeDasharray={target.isUnlocked ? 'none' : '5,5'}
            />
          </svg>
        );
      })}

      {/* Локації (точки) */}
      {Object.values(LOCATIONS).map(location => {
        const pos = positions[location.id];
        if (!pos) return null;

        const isCurrent = location.id === currentLocationId;
        const isSelected = selectedLocation?.id === location.id;
        const isAccessible = currentLocation.connections.some(
          conn => conn.targetLocationId === location.id
        );

        return (
          <div
            key={location.id}
            className={`map-location ${isCurrent ? 'current' : ''} ${isSelected ? 'selected' : ''} ${!location.isUnlocked ? 'locked' : ''} ${isAccessible ? 'accessible' : ''}`}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onClick={() => onLocationClick(location)}
          >
            <div className="location-marker">
              {getLocationIcon(location.type)}
            </div>
            <div className="location-name">{location.name}</div>
            {!location.isUnlocked && (
              <div className="location-locked">🔒</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Інфо про локацію
function LocationInfo({
  location,
  currentLocationId,
  playerLevel,
  onTravel,
}: {
  location: Location;
  currentLocationId: string;
  playerLevel: number;
  onTravel: (location: Location) => void;
}) {
  const currentLocation = LOCATIONS[currentLocationId];
  const connection = currentLocation.connections.find(
    conn => conn.targetLocationId === location.id
  );

  const canTravel =
    location.id !== currentLocationId &&
    location.isUnlocked &&
    (!location.requiredLevel || playerLevel >= location.requiredLevel) &&
    connection &&
    (!connection.requiredLevel || playerLevel >= connection.requiredLevel);

  return (
    <div className="location-info">
      <div className="location-header">
        <div className="location-icon-large">
          {getLocationIcon(location.type)}
        </div>
        <div>
          <h3>{location.name}</h3>
          <div className="location-type">{getLocationTypeName(location.type)}</div>
        </div>
      </div>

      <div className="location-description">
        {location.description}
      </div>

      <div className="location-stats">
        <div className="stat">
          <span className="stat-label">Рекомендований рівень:</span>
          <span className={`stat-value ${playerLevel >= location.recommendedLevel ? 'ok' : 'warning'}`}>
            {location.recommendedLevel}
          </span>
        </div>

        <div className="stat">
          <span className="stat-label">Небезпека:</span>
          <span className={`stat-value danger-${location.dangerLevel}`}>
            {getDangerLevelName(location.dangerLevel)}
          </span>
        </div>

        {location.requiredLevel && (
          <div className="stat">
            <span className="stat-label">Вимога рівень:</span>
            <span className={`stat-value ${playerLevel >= location.requiredLevel ? 'ok' : 'warning'}`}>
              {location.requiredLevel}
            </span>
          </div>
        )}

        {connection && connection.travelTime && (
          <div className="stat">
            <span className="stat-label">Час подорожі:</span>
            <span className="stat-value">{connection.travelTime} сек</span>
          </div>
        )}
      </div>

      {location.id === currentLocationId ? (
        <div className="current-location-badge">
          ✓ Ви тут зараз
        </div>
      ) : (
        <button
          className="travel-btn"
          onClick={() => onTravel(location)}
          disabled={!canTravel}
        >
          {!location.isUnlocked
            ? '🔒 Заблоковано'
            : !connection
            ? '❌ Немає шляху'
            : canTravel
            ? '🚶 Подорожувати'
            : '⚠️ Низький рівень'}
        </button>
      )}
    </div>
  );
}

// Допоміжні функції
function getLocationIcon(type: string): string {
  const icons: Record<string, string> = {
    city: '🏰',
    wilderness: '🌲',
    dungeon: '🕳️',
    boss: '👹',
  };
  return icons[type] || '📍';
}

function getLocationTypeName(type: string): string {
  const names: Record<string, string> = {
    city: 'Місто',
    wilderness: 'Дикі землі',
    dungeon: 'Підземелля',
    boss: 'Босова локація',
  };
  return names[type] || type;
}

function getDangerLevelName(level: string): string {
  const names: Record<string, string> = {
    safe: 'Безпечно',
    low: 'Низька',
    medium: 'Середня',
    high: 'Висока',
    extreme: 'Екстремальна',
  };
  return names[level] || level;
}

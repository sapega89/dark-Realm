import React, { useState } from 'react';
import './AvatarSelection.css';

interface AvatarSelectionProps {
  selectedAvatar: string;
  onSelectAvatar: (avatar: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const AVATAR_CATEGORIES = {
  classic: {
    name: 'Класичні',
    avatars: ['👨', '👩', '🧔', '🧑', '👴', '👵', '🧙', '🧝', '🧝‍♀️', '🧙‍♀️', '🧛', '🧛‍♀️'],
  },
  fantasy: {
    name: 'Фентезі',
    avatars: ['⚔️', '🛡️', '🗡️', '🏹', '🔮', '📿', '🦸', '🦹', '🧚', '🧞', '🧜', '🧟'],
  },
  animals: {
    name: 'Тварини',
    avatars: ['🐺', '🦁', '🐻', '🦅', '🐉', '🦊', '🐯', '🦌', '🐗', '🦝', '🦇', '🐍'],
  },
  abstract: {
    name: 'Абстрактні',
    avatars: ['⭐', '💎', '🔥', '⚡', '❄️', '🌿', '☀️', '🌙', '💀', '👑', '🎭', '🎪'],
  },
};

export function AvatarSelection({
  selectedAvatar,
  onSelectAvatar,
  onNext,
  onBack
}: AvatarSelectionProps) {
  const [activeCategory, setActiveCategory] = useState<keyof typeof AVATAR_CATEGORIES>('classic');
  
  return (
    <div className="avatar-selection">
      <div className="creation-header">
        <h1>СТВОРЕННЯ ПЕРСОНАЖА</h1>
        <p className="step-indicator">Крок 3/4: Оберіть Іконку</p>
      </div>
      
      <div className="avatar-preview">
        <div className="preview-avatar">{selectedAvatar || '❓'}</div>
        <p className="preview-label">Ваша іконка</p>
      </div>
      
      <div className="category-tabs">
        {Object.entries(AVATAR_CATEGORIES).map(([key, category]) => (
          <button
            key={key}
            className={`category-tab ${activeCategory === key ? 'active' : ''}`}
            onClick={() => setActiveCategory(key as keyof typeof AVATAR_CATEGORIES)}
          >
            {category.name}
          </button>
        ))}
      </div>
      
      <div className="avatars-grid">
        {AVATAR_CATEGORIES[activeCategory].avatars.map((avatar, index) => (
          <button
            key={index}
            className={`avatar-option ${selectedAvatar === avatar ? 'selected' : ''}`}
            onClick={() => onSelectAvatar(avatar)}
          >
            {avatar}
            {selectedAvatar === avatar && (
              <div className="selected-checkmark">✓</div>
            )}
          </button>
        ))}
      </div>
      
      <div className="custom-avatar-section">
        <p className="section-label">Або введіть власний emoji:</p>
        <input
          type="text"
          className="custom-avatar-input"
          placeholder="Вставте emoji тут..."
          maxLength={2}
          value={selectedAvatar}
          onChange={(e) => onSelectAvatar(e.target.value)}
        />
      </div>
      
      <div className="navigation-buttons">
        <button className="btn-back" onClick={onBack}>
          ← Назад
        </button>
        <button
          className="btn-next"
          onClick={onNext}
          disabled={!selectedAvatar}
        >
          Далі →
        </button>
      </div>
    </div>
  );
}

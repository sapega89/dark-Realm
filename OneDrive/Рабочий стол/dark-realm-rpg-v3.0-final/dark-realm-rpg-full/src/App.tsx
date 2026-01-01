import React, { useState } from 'react';
import { CharacterCreation } from './components/CharacterCreation';
import { Game } from './components/Game';
import { PlayerCharacter } from './types/character';
import './App.css';

function App() {
  const [character, setCharacter] = useState<PlayerCharacter | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  const handleCharacterCreated = (newCharacter: PlayerCharacter) => {
    setCharacter(newCharacter);
    setGameStarted(true);
    
    // Зберегти в localStorage
    localStorage.setItem('rpg_character', JSON.stringify(newCharacter));
  };

  const handleNewGame = () => {
    if (confirm('Почати нову гру? Поточний прогрес буде втрачено.')) {
      setCharacter(null);
      setGameStarted(false);
      localStorage.removeItem('rpg_character');
    }
  };

  // Спроба завантажити персонажа з localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem('rpg_character');
    if (saved) {
      try {
        const savedCharacter = JSON.parse(saved);
        setCharacter(savedCharacter);
        setGameStarted(true);
      } catch (error) {
        console.error('Помилка завантаження персонажа:', error);
      }
    }
  }, []);

  if (!gameStarted || !character) {
    return <CharacterCreation onComplete={handleCharacterCreated} />;
  }

  return (
    <div className="app">
      <Game character={character} />
      
      {/* Кнопка нової гри (для тестування) */}
      <button className="new-game-btn" onClick={handleNewGame}>
        🔄 Нова Гра
      </button>
    </div>
  );
}

export default App;

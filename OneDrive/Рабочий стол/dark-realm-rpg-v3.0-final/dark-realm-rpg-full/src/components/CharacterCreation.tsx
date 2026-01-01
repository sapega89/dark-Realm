import React, { useState } from 'react';
import { CharacterCreationData, PlayerCharacter } from '../types/character';
import { RaceSelection } from './RaceSelection';
import { AttributeAllocation } from './AttributeAllocation';
import { AvatarSelection } from './AvatarSelection';
import { FinalConfirmation } from './FinalConfirmation';
import { calculateStats, calculateExpToNextLevel } from '../utils/stats';
import './CharacterCreation.css';

interface CharacterCreationProps {
  onComplete: (character: PlayerCharacter) => void;
}

export function CharacterCreation({ onComplete }: CharacterCreationProps) {
  const [creationData, setCreationData] = useState<CharacterCreationData>({
    race: null,
    attributes: {
      strength: 10,
      dexterity: 10,
      intelligence: 10,
      constitution: 10,
      wisdom: 10,
    },
    avatar: '',
    name: '',
    step: 1,
  });
  
  const handleNext = () => {
    if (creationData.step < 4) {
      setCreationData({ ...creationData, step: (creationData.step + 1) as 1 | 2 | 3 | 4 });
    }
  };
  
  const handleBack = () => {
    if (creationData.step > 1) {
      setCreationData({ ...creationData, step: (creationData.step - 1) as 1 | 2 | 3 | 4 });
    }
  };
  
  const handleCreate = () => {
    if (!creationData.race) return;
    
    const stats = calculateStats(creationData.attributes, creationData.race);
    const expToNextLevel = calculateExpToNextLevel(1);
    
    const finalAttributes = {
      strength: creationData.attributes.strength + (creationData.race.bonuses.strength || 0),
      dexterity: creationData.attributes.dexterity + (creationData.race.bonuses.dexterity || 0),
      intelligence: creationData.attributes.intelligence + (creationData.race.bonuses.intelligence || 0),
      constitution: creationData.attributes.constitution + (creationData.race.bonuses.constitution || 0),
      wisdom: creationData.attributes.wisdom + (creationData.race.bonuses.wisdom || 0),
    };
    
    const character: PlayerCharacter = {
      name: creationData.name,
      avatar: creationData.avatar,
      race: creationData.race,
      level: 1,
      exp: 0,
      expToNextLevel,
      attributes: finalAttributes,
      stats,
      gold: 100, // Стартове золото
      currentLocation: 'village',
      position: { x: 9, y: 9 },
      isInCombat: false,
    };
    
    onComplete(character);
  };
  
  return (
    <div className="character-creation-container">
      <div className="character-creation-content">
        {creationData.step === 1 && (
          <RaceSelection
            selectedRace={creationData.race}
            onSelectRace={(race) => setCreationData({ ...creationData, race })}
            onNext={handleNext}
          />
        )}
        
        {creationData.step === 2 && creationData.race && (
          <AttributeAllocation
            race={creationData.race}
            attributes={creationData.attributes}
            onAttributesChange={(attributes) => setCreationData({ ...creationData, attributes })}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        
        {creationData.step === 3 && (
          <AvatarSelection
            selectedAvatar={creationData.avatar}
            onSelectAvatar={(avatar) => setCreationData({ ...creationData, avatar })}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        
        {creationData.step === 4 && creationData.race && (
          <FinalConfirmation
            race={creationData.race}
            attributes={creationData.attributes}
            avatar={creationData.avatar}
            name={creationData.name}
            onNameChange={(name) => setCreationData({ ...creationData, name })}
            onCreate={handleCreate}
            onBack={handleBack}
          />
        )}
      </div>
      
      <div className="creation-progress">
        <div className="progress-steps">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`progress-step ${creationData.step >= step ? 'completed' : ''} ${creationData.step === step ? 'active' : ''}`}
            >
              {creationData.step > step ? '✓' : step}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

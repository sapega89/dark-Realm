import React, { useState } from 'react';
import { Quest, QuestObjective } from '../types/quest';
import { getQuestProgress, getObjectiveDescription } from '../data/quests';
import './QuestJournal.css';

interface QuestJournalProps {
  activeQuests: Quest[];
  completedQuestIds: string[];
  onAbandonQuest: (questId: string) => void;
  onTrackQuest: (questId: string) => void;
  onClose: () => void;
}

export function QuestJournal({
  activeQuests,
  completedQuestIds,
  onAbandonQuest,
  onTrackQuest,
  onClose,
}: QuestJournalProps) {
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(
    activeQuests.length > 0 ? activeQuests[0] : null
  );

  return (
    <div className="quest-journal-overlay" onClick={onClose}>
      <div className="quest-journal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="quest-journal-header">
          <h2>📜 ЖУРНАЛ КВЕСТІВ</h2>
          <div className="quest-stats">
            <span>Активні: {activeQuests.length}</span>
            <span>Завершені: {completedQuestIds.length}</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="quest-tabs">
          <button
            className={`tab ${activeTab === 'active' ? 'active' : ''}`}
            onClick={() => setActiveTab('active')}
          >
            Активні ({activeQuests.length})
          </button>
          <button
            className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveTab('completed')}
          >
            Завершені ({completedQuestIds.length})
          </button>
        </div>

        {/* Content */}
        <div className="quest-journal-content">
          {/* Quest list */}
          <div className="quest-list">
            {activeTab === 'active' ? (
              activeQuests.length > 0 ? (
                activeQuests.map(quest => (
                  <QuestListItem
                    key={quest.id}
                    quest={quest}
                    isSelected={selectedQuest?.id === quest.id}
                    onClick={() => setSelectedQuest(quest)}
                  />
                ))
              ) : (
                <div className="no-quests">
                  <p>Немає активних квестів</p>
                  <p className="hint">Відвідайте дошку оголошень або поговоріть з NPC</p>
                </div>
              )
            ) : (
              <div className="completed-list">
                <p>Завершено квестів: {completedQuestIds.length}</p>
                {/* TODO: Показати список завершених квестів */}
              </div>
            )}
          </div>

          {/* Quest details */}
          <div className="quest-details-panel">
            {selectedQuest ? (
              <QuestDetails
                quest={selectedQuest}
                onAbandon={() => onAbandonQuest(selectedQuest.id)}
                onTrack={() => onTrackQuest(selectedQuest.id)}
              />
            ) : (
              <div className="no-selection">
                <p>Оберіть квест</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Елемент списку квестів
function QuestListItem({
  quest,
  isSelected,
  onClick,
}: {
  quest: Quest;
  isSelected: boolean;
  onClick: () => void;
}) {
  const progress = getQuestProgress(quest);
  const typeColors: Record<string, string> = {
    main: '#FFD700',
    side: '#4488ff',
    daily: '#44ff44',
    religion: '#aa44ff',
    guild: '#ff8800',
    boss: '#ff4444',
  };

  return (
    <div
      className={`quest-list-item ${isSelected ? 'selected' : ''}`}
      style={{ borderLeftColor: typeColors[quest.type] }}
      onClick={onClick}
    >
      <div className="quest-list-header">
        <div className="quest-type-badge" style={{ backgroundColor: typeColors[quest.type] }}>
          {getQuestTypeLabel(quest.type)}
        </div>
        <div className="quest-level">Рівень {quest.requiredLevel}</div>
      </div>

      <div className="quest-list-name">{quest.name}</div>

      <div className="quest-progress-bar">
        <div
          className="quest-progress-fill"
          style={{ width: `${progress}%`, backgroundColor: typeColors[quest.type] }}
        />
        <span className="quest-progress-text">{progress}%</span>
      </div>

      {quest.expiresAt && (
        <div className="quest-expires">
          ⏰ {getTimeRemaining(quest.expiresAt)}
        </div>
      )}
    </div>
  );
}

// Деталі квесту
function QuestDetails({
  quest,
  onAbandon,
  onTrack,
}: {
  quest: Quest;
  onAbandon: () => void;
  onTrack: () => void;
}) {
  const isCompleted = quest.status === 'completed';

  return (
    <div className="quest-details">
      {/* Header */}
      <div className="quest-header">
        <h3>{quest.name}</h3>
        <div className="quest-meta">
          <span className="quest-type">{getQuestTypeLabel(quest.type)}</span>
          <span className="quest-level">Рівень {quest.requiredLevel}</span>
        </div>
      </div>

      {/* Description */}
      <div className="quest-description">
        {quest.description}
      </div>

      {/* Quest giver */}
      <div className="quest-giver">
        <div className="npc-icon">{quest.questGiver.icon}</div>
        <div>
          <div className="npc-name">{quest.questGiver.name}</div>
          <div className="npc-location">📍 {quest.questGiver.location}</div>
        </div>
      </div>

      {/* Objectives */}
      <div className="quest-objectives">
        <h4>Цілі:</h4>
        {quest.objectives.map((obj, i) => (
          <ObjectiveItem key={i} objective={obj} />
        ))}
      </div>

      {/* Rewards */}
      <div className="quest-rewards">
        <h4>Винагорода:</h4>
        <div className="rewards-grid">
          {quest.rewards.experience > 0 && (
            <div className="reward-item">
              <span className="reward-icon">⭐</span>
              <span>{quest.rewards.experience} EXP</span>
            </div>
          )}
          {quest.rewards.gold > 0 && (
            <div className="reward-item">
              <span className="reward-icon">💰</span>
              <span>{quest.rewards.gold} золота</span>
            </div>
          )}
          {quest.rewards.skillPoints && (
            <div className="reward-item">
              <span className="reward-icon">🌟</span>
              <span>{quest.rewards.skillPoints} очків навичок</span>
            </div>
          )}
          {quest.rewards.items && quest.rewards.items.length > 0 && (
            <div className="reward-item">
              <span className="reward-icon">🎁</span>
              <span>{quest.rewards.items.length} предметів</span>
            </div>
          )}
          {quest.rewards.faith && (
            <div className="reward-item">
              <span className="reward-icon">🙏</span>
              <span>{quest.rewards.faith} віри</span>
            </div>
          )}
        </div>
      </div>

      {/* Dialogue */}
      {quest.dialogue && (
        <div className="quest-dialogue">
          <h4>Діалог:</h4>
          <div className="dialogue-text">
            {isCompleted
              ? quest.dialogue.complete.map((line, i) => (
                  <p key={i}>"{line}"</p>
                ))
              : quest.dialogue.start.map((line, i) => (
                  <p key={i}>"{line}"</p>
                ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="quest-actions">
        {!isCompleted && quest.type !== 'main' && (
          <button className="abandon-btn" onClick={onAbandon}>
            Відмовитись
          </button>
        )}
        <button className="track-btn" onClick={onTrack}>
          {isCompleted ? 'Здати квест' : 'Відстежувати'}
        </button>
      </div>
    </div>
  );
}

// Елемент цілі
function ObjectiveItem({ objective }: { objective: QuestObjective }) {
  return (
    <div className={`objective-item ${objective.isCompleted ? 'completed' : ''}`}>
      <div className="objective-checkbox">
        {objective.isCompleted ? '✓' : '○'}
      </div>
      <div className="objective-text">
        {getObjectiveDescription(objective)}
      </div>
    </div>
  );
}

// Допоміжні функції
function getQuestTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    main: 'Головний',
    side: 'Побічний',
    daily: 'Щоденний',
    religion: 'Релігійний',
    guild: 'Гільдія',
    boss: 'Бос',
  };
  return labels[type] || type;
}

function getTimeRemaining(expiresAt: number): string {
  const remaining = expiresAt - Date.now();
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}г ${minutes}хв`;
  }
  return `${minutes}хв`;
}

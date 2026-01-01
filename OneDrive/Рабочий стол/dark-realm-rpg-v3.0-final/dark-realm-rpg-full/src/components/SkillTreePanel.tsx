import React, { useState } from 'react';
import { SkillTree, SkillTreeNode, Skill } from '../types/skills';
import './SkillTreePanel.css';

interface SkillTreePanelProps {
  skillTrees: Record<string, SkillTree>;
  skillPoints: number;
  onLearnSkill: (treeId: string, skillId: string) => void;
  onClose: () => void;
}

export function SkillTreePanel({
  skillTrees,
  skillPoints,
  onLearnSkill,
  onClose,
}: SkillTreePanelProps) {
  const [activeTree, setActiveTree] = useState<string>('warrior_tree');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const currentTree = skillTrees[activeTree];

  return (
    <div className="skill-tree-overlay" onClick={onClose}>
      <div className="skill-tree-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="skill-tree-header">
          <h2>🌳 ДЕРЕВО НАВИЧОК</h2>
          <div className="skill-points">
            Очки навичок: <span>{skillPoints}</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="tree-tabs">
          {Object.values(skillTrees).map(tree => (
            <button
              key={tree.id}
              className={`tree-tab ${activeTree === tree.id ? 'active' : ''}`}
              onClick={() => setActiveTree(tree.id)}
            >
              <span className="tree-icon">{tree.icon}</span>
              {tree.name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="skill-tree-content">
          {/* Tree visualization */}
          <div className="tree-visualization">
            <TreeVisualization
              tree={currentTree}
              selectedSkill={selectedSkill}
              onSkillClick={setSelectedSkill}
            />
          </div>

          {/* Skill details */}
          <div className="skill-details-panel">
            {selectedSkill ? (
              <SkillDetails
                skill={selectedSkill}
                node={Object.values(currentTree.nodes).find(n => n.skill.id === selectedSkill.id)!}
                skillPoints={skillPoints}
                onLearn={() => onLearnSkill(currentTree.id, selectedSkill.id)}
              />
            ) : (
              <div className="no-selection">
                <p>Оберіть навичку</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Візуалізація дерева
function TreeVisualization({
  tree,
  selectedSkill,
  onSkillClick,
}: {
  tree: SkillTree;
  selectedSkill: Skill | null;
  onSkillClick: (skill: Skill) => void;
}) {
  return (
    <div className="tree-grid">
      {/* З'єднання (лінії) */}
      <svg className="tree-connections">
        {Object.entries(tree.nodes).map(([nodeId, node]) =>
          node.connectedTo.map(targetId => {
            const target = tree.nodes[targetId];
            if (!target) return null;

            const fromX = node.position.x * 120 + 60;
            const fromY = node.position.y * 100 + 50;
            const toX = target.position.x * 120 + 60;
            const toY = target.position.y * 100 + 50;

            return (
              <line
                key={`${nodeId}-${targetId}`}
                x1={fromX}
                y1={fromY}
                x2={toX}
                y2={toY}
                stroke={node.isLearned && target.isUnlocked ? '#44ff44' : '#444'}
                strokeWidth="3"
                strokeDasharray={node.isLearned ? 'none' : '5,5'}
              />
            );
          })
        )}
      </svg>

      {/* Вузли навичок */}
      {Object.values(tree.nodes).map(node => (
        <SkillNode
          key={node.skill.id}
          node={node}
          isSelected={selectedSkill?.id === node.skill.id}
          onClick={() => onSkillClick(node.skill)}
        />
      ))}
    </div>
  );
}

// Вузол навички
function SkillNode({
  node,
  isSelected,
  onClick,
}: {
  node: SkillTreeNode;
  isSelected: boolean;
  onClick: () => void;
}) {
  const { skill, isUnlocked, isLearned, position } = node;

  return (
    <div
      className={`skill-node ${isLearned ? 'learned' : ''} ${isUnlocked ? 'unlocked' : 'locked'} ${isSelected ? 'selected' : ''} ${skill.type}`}
      style={{
        left: `${position.x * 120}px`,
        top: `${position.y * 100}px`,
      }}
      onClick={isUnlocked ? onClick : undefined}
    >
      <div className="skill-icon">{skill.icon}</div>
      <div className="skill-name">{skill.name}</div>
      
      {isLearned && (
        <div className="learned-badge">✓</div>
      )}
      
      {!isUnlocked && (
        <div className="locked-overlay">🔒</div>
      )}
      
      <div className="skill-type-badge">
        {skill.type === 'passive' && 'P'}
        {skill.type === 'active' && 'A'}
        {skill.type === 'ultimate' && 'U'}
      </div>
    </div>
  );
}

// Деталі навички
function SkillDetails({
  skill,
  node,
  skillPoints,
  onLearn,
}: {
  skill: Skill;
  node: SkillTreeNode;
  skillPoints: number;
  onLearn: () => void;
}) {
  const canLearn = node.isUnlocked && !node.isLearned && skillPoints > 0;

  return (
    <div className="skill-details">
      <div className="skill-header">
        <div className="skill-icon-large">{skill.icon}</div>
        <div>
          <h3>{skill.name}</h3>
          <div className="skill-type-label">
            {getSkillTypeName(skill.type)}
          </div>
        </div>
      </div>

      <div className="skill-description">
        {skill.description}
      </div>

      <div className="skill-stats">
        <div className="stat-row">
          <span className="stat-label">Рівень:</span>
          <span className="stat-value">{skill.requiredLevel}</span>
        </div>

        {skill.manaCost > 0 && (
          <div className="stat-row">
            <span className="stat-label">Вартість мани:</span>
            <span className="stat-value mana">{skill.manaCost} 💙</span>
          </div>
        )}

        {skill.cooldown > 0 && (
          <div className="stat-row">
            <span className="stat-label">Кулдаун:</span>
            <span className="stat-value">{skill.cooldown} ходів</span>
          </div>
        )}

        {skill.scalesWithStat && (
          <div className="stat-row">
            <span className="stat-label">Масштабування:</span>
            <span className="stat-value">
              {getStatName(skill.scalesWithStat)} ×{skill.scalingRatio}
            </span>
          </div>
        )}
      </div>

      {skill.effects.length > 0 && (
        <div className="skill-effects">
          <h4>Ефекти:</h4>
          {skill.effects.map((effect, i) => (
            <div key={i} className="effect">
              {getEffectIcon(effect.type)} {getEffectDescription(effect)}
            </div>
          ))}
        </div>
      )}

      {skill.passiveBonus && (
        <div className="passive-bonus">
          <h4>Пасивний бонус:</h4>
          <div className="bonus">
            +{skill.passiveBonus.value}{skill.passiveBonus.isPercentage ? '%' : ''} {getStatName(skill.passiveBonus.stat)}
          </div>
        </div>
      )}

      {skill.requiredSkills && skill.requiredSkills.length > 0 && (
        <div className="requirements">
          <h4>Вимоги:</h4>
          {skill.requiredSkills.map(reqId => (
            <div key={reqId} className="requirement">
              Потрібно: {reqId}
            </div>
          ))}
        </div>
      )}

      <div className="learn-section">
        {node.isLearned ? (
          <div className="already-learned">
            ✓ Навичка вивчена
          </div>
        ) : !node.isUnlocked ? (
          <div className="locked-message">
            🔒 Спочатку вивчіть попередні навички
          </div>
        ) : skillPoints === 0 ? (
          <div className="no-points">
            ⚠️ Немає очок навичок
          </div>
        ) : (
          <button
            className="learn-btn"
            onClick={onLearn}
            disabled={!canLearn}
          >
            Вивчити (1 очко)
          </button>
        )}
      </div>
    </div>
  );
}

// Допоміжні функції
function getSkillTypeName(type: string): string {
  const names: Record<string, string> = {
    passive: 'Пасивна',
    active: 'Активна',
    ultimate: 'Ультимативна',
  };
  return names[type] || type;
}

function getStatName(stat: string): string {
  const names: Record<string, string> = {
    strength: 'Сила',
    intelligence: 'Інтелект',
    dexterity: 'Спритність',
    hp: 'HP',
    mana: 'Мана',
    attack: 'Атака',
    defense: 'Захист',
  };
  return names[stat] || stat;
}

function getEffectIcon(type: string): string {
  const icons: Record<string, string> = {
    damage: '💥',
    heal: '💚',
    buff: '⬆️',
    debuff: '⬇️',
    dot: '🔥',
    stun: '💫',
  };
  return icons[type] || '✨';
}

function getEffectDescription(effect: any): string {
  if (effect.type === 'damage') {
    return `Завдає ${effect.value * 100}% урону`;
  }
  if (effect.type === 'heal') {
    return `Відновлює ${effect.value} HP`;
  }
  if (effect.type === 'buff') {
    return `+${effect.value}% ${effect.stat} на ${effect.duration} ходів`;
  }
  if (effect.type === 'debuff') {
    return `-${effect.value}% ${effect.stat} на ${effect.duration} ходів`;
  }
  if (effect.type === 'stun') {
    return `Оглушує на ${effect.duration} ходів`;
  }
  return `${effect.type}`;
}

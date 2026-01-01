import React, { useState } from 'react';
import { Religion, ReligionId, PlayerReligion, Blessing } from '../types/religion';
import { RELIGIONS } from '../data/religions';
import { getBlessingsByReligion, PRAYERS, calculateFaithFromDonation, MIN_DONATION } from '../data/blessings';
import './ReligionPanel.css';

interface ReligionPanelProps {
  playerReligion: PlayerReligion;
  playerGold: number;
  playerLevel: number;
  onJoinReligion: (religionId: ReligionId) => void;
  onLeaveReligion: () => void;
  onDonate: (amount: number) => void;
  onPray: (prayerId: string) => void;
  onActivateBlessing: (blessingId: string) => void;
  onDeactivateBlessing: (blessingId: string) => void;
  onClose: () => void;
}

export function ReligionPanel({
  playerReligion,
  playerGold,
  playerLevel,
  onJoinReligion,
  onLeaveReligion,
  onDonate,
  onPray,
  onActivateBlessing,
  onDeactivateBlessing,
  onClose,
}: ReligionPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'blessings' | 'prayers'>('overview');
  const [selectedReligion, setSelectedReligion] = useState<ReligionId | null>(
    playerReligion.currentReligion
  );
  const [donationAmount, setDonationAmount] = useState(100);

  const currentReligion = playerReligion.currentReligion
    ? RELIGIONS[playerReligion.currentReligion]
    : null;

  const viewingReligion = selectedReligion ? RELIGIONS[selectedReligion] : null;

  return (
    <div className="religion-overlay" onClick={onClose}>
      <div className="religion-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="religion-header">
          <h2>⛪ РЕЛІГІЇ</h2>
          {currentReligion && (
            <div className="current-religion-badge" style={{ borderColor: currentReligion.color }}>
              <span className="religion-icon">{currentReligion.icon}</span>
              <span>{currentReligion.name}</span>
              <span className="faith-badge">Віра: {playerReligion.faith}/100</span>
            </div>
          )}
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="religion-content">
          {/* Left sidebar - Religion list */}
          <div className="religion-list">
            <h3>Релігії</h3>
            {Object.values(RELIGIONS).map(religion => (
              <ReligionCard
                key={religion.id}
                religion={religion}
                reputation={playerReligion.reputation[religion.id]}
                isCurrentReligion={playerReligion.currentReligion === religion.id}
                isSelected={selectedReligion === religion.id}
                onClick={() => setSelectedReligion(religion.id)}
              />
            ))}
          </div>

          {/* Main content */}
          <div className="religion-main">
            {viewingReligion ? (
              <>
                {/* Tabs */}
                <div className="religion-tabs">
                  <button
                    className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                  >
                    Огляд
                  </button>
                  <button
                    className={`tab ${activeTab === 'blessings' ? 'active' : ''}`}
                    onClick={() => setActiveTab('blessings')}
                    disabled={playerReligion.currentReligion !== viewingReligion.id}
                  >
                    Благословення
                  </button>
                  <button
                    className={`tab ${activeTab === 'prayers' ? 'active' : ''}`}
                    onClick={() => setActiveTab('prayers')}
                    disabled={playerReligion.currentReligion !== viewingReligion.id}
                  >
                    Молитви
                  </button>
                </div>

                {/* Tab content */}
                {activeTab === 'overview' && (
                  <OverviewTab
                    religion={viewingReligion}
                    playerReligion={playerReligion}
                    playerGold={playerGold}
                    donationAmount={donationAmount}
                    onDonationChange={setDonationAmount}
                    onJoin={() => onJoinReligion(viewingReligion.id)}
                    onLeave={onLeaveReligion}
                    onDonate={() => onDonate(donationAmount)}
                  />
                )}

                {activeTab === 'blessings' && playerReligion.currentReligion === viewingReligion.id && (
                  <BlessingsTab
                    religion={viewingReligion}
                    playerReligion={playerReligion}
                    playerLevel={playerLevel}
                    playerGold={playerGold}
                    onActivate={onActivateBlessing}
                    onDeactivate={onDeactivateBlessing}
                  />
                )}

                {activeTab === 'prayers' && playerReligion.currentReligion === viewingReligion.id && (
                  <PrayersTab
                    playerReligion={playerReligion}
                    onPray={onPray}
                  />
                )}
              </>
            ) : (
              <div className="no-selection">
                <p>Оберіть релігію</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Картка релігії
function ReligionCard({
  religion,
  reputation,
  isCurrentReligion,
  isSelected,
  onClick,
}: {
  religion: Religion;
  reputation: number;
  isCurrentReligion: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`religion-card ${isCurrentReligion ? 'current' : ''} ${isSelected ? 'selected' : ''}`}
      style={{ borderColor: religion.color }}
      onClick={onClick}
    >
      <div className="religion-icon-large">{religion.icon}</div>
      <div className="religion-name">{religion.name}</div>
      <div className="reputation-bar">
        <div
          className="reputation-fill"
          style={{
            width: `${((reputation + 100) / 200) * 100}%`,
            backgroundColor: religion.color,
          }}
        />
        <span className="reputation-text">{reputation}</span>
      </div>
      {isCurrentReligion && (
        <div className="current-badge">✓ Поточна</div>
      )}
    </div>
  );
}

// Таб огляду
function OverviewTab({
  religion,
  playerReligion,
  playerGold,
  donationAmount,
  onDonationChange,
  onJoin,
  onLeave,
  onDonate,
}: any) {
  const isCurrentReligion = playerReligion.currentReligion === religion.id;
  const canAffordDonation = playerGold >= donationAmount && donationAmount >= MIN_DONATION;
  const faithGain = calculateFaithFromDonation(donationAmount);

  return (
    <div className="overview-tab">
      <div className="religion-info" style={{ borderColor: religion.color }}>
        <div className="religion-header-large">
          <div className="religion-icon-huge">{religion.icon}</div>
          <div>
            <h2>{religion.name}</h2>
            <p className="religion-description">{religion.description}</p>
          </div>
        </div>

        <div className="philosophy">
          <h4>Філософія:</h4>
          <p>{religion.philosophy}</p>
        </div>

        <div className="opposition">
          <h4>Протилежна релігія:</h4>
          <p>{RELIGIONS[religion.oppositeReligion as ReligionId].icon} {RELIGIONS[religion.oppositeReligion as ReligionId].name}</p>
        </div>
      </div>

      {isCurrentReligion ? (
        <>
          <div className="donation-section">
            <h3>💰 Пожертвування</h3>
            <div className="donation-input">
              <input
                type="number"
                min={MIN_DONATION}
                max={playerGold}
                value={donationAmount}
                onChange={(e) => onDonationChange(Number(e.target.value))}
              />
              <span>золота</span>
            </div>
            <div className="donation-info">
              Отримаєте: +{faithGain} віри, +{Math.floor(donationAmount * 0.01)} репутації
            </div>
            <button
              className="donate-btn"
              onClick={onDonate}
              disabled={!canAffordDonation}
            >
              Пожертвувати
            </button>
          </div>

          <button className="leave-btn" onClick={onLeave}>
            Покинути релігію
          </button>
        </>
      ) : (
        <button
          className="join-btn"
          style={{ borderColor: religion.color, color: religion.color }}
          onClick={onJoin}
        >
          Приєднатися до {religion.name}
        </button>
      )}
    </div>
  );
}

// Таб благословень
function BlessingsTab({
  religion,
  playerReligion,
  playerLevel,
  playerGold,
  onActivate,
  onDeactivate,
}: any) {
  const blessings = getBlessingsByReligion(religion.id);
  const [selectedBlessing, setSelectedBlessing] = useState<Blessing | null>(null);

  return (
    <div className="blessings-tab">
      <div className="blessings-grid">
        {blessings.map(blessing => {
          const isActive = playerReligion.activeBlessings.includes(blessing.id);
          const canActivate =
            !isActive &&
            playerReligion.faith >= blessing.requiredFaith &&
            playerLevel >= blessing.requiredLevel &&
            playerGold >= blessing.cost;

          return (
            <BlessingCard
              key={blessing.id}
              blessing={blessing}
              isActive={isActive}
              canActivate={canActivate}
              onClick={() => setSelectedBlessing(blessing)}
            />
          );
        })}
      </div>

      {selectedBlessing && (
        <BlessingDetails
          blessing={selectedBlessing}
          playerReligion={playerReligion}
          playerLevel={playerLevel}
          playerGold={playerGold}
          onActivate={() => onActivate(selectedBlessing.id)}
          onDeactivate={() => onDeactivate(selectedBlessing.id)}
        />
      )}
    </div>
  );
}

// Картка благословення
function BlessingCard({ blessing, isActive, canActivate, onClick }: any) {
  return (
    <div
      className={`blessing-card tier-${blessing.tier} ${isActive ? 'active' : ''} ${canActivate ? 'can-activate' : 'locked'}`}
      onClick={onClick}
    >
      <div className="blessing-icon">{blessing.icon}</div>
      <div className="blessing-name">{blessing.name}</div>
      <div className="blessing-tier">Tier {blessing.tier}</div>
      {isActive && <div className="active-badge">✓</div>}
    </div>
  );
}

// Деталі благословення
function BlessingDetails({ blessing, playerReligion, playerLevel, playerGold, onActivate, onDeactivate }: any) {
  const isActive = playerReligion.activeBlessings.includes(blessing.id);
  const hasEnoughFaith = playerReligion.faith >= blessing.requiredFaith;
  const hasEnoughLevel = playerLevel >= blessing.requiredLevel;
  const hasEnoughGold = playerGold >= blessing.cost;
  const canActivate = !isActive && hasEnoughFaith && hasEnoughLevel && hasEnoughGold;

  return (
    <div className="blessing-details">
      <h3>{blessing.icon} {blessing.name}</h3>
      <p>{blessing.description}</p>

      <div className="blessing-requirements">
        <div className={hasEnoughFaith ? 'met' : 'not-met'}>
          Віра: {blessing.requiredFaith}
        </div>
        <div className={hasEnoughLevel ? 'met' : 'not-met'}>
          Рівень: {blessing.requiredLevel}
        </div>
        <div className={hasEnoughGold ? 'met' : 'not-met'}>
          Вартість: {blessing.cost} 💰
        </div>
      </div>

      <div className="blessing-bonuses">
        <h4>Бонуси:</h4>
        {blessing.bonuses.map((bonus: any, i: number) => (
          <div key={i}>
            +{bonus.value}{bonus.isPercentage ? '%' : ''} {bonus.stat}
          </div>
        ))}
      </div>

      {blessing.antiReligionBonus && (
        <div className="anti-religion-bonus">
          <h4>Проти {RELIGIONS[blessing.antiReligionBonus.religionId as ReligionId].name}:</h4>
          <div>+{blessing.antiReligionBonus.damageBonus}% урону</div>
          <div>+{blessing.antiReligionBonus.defenseBonus}% захисту</div>
        </div>
      )}

      {isActive ? (
        <button className="deactivate-btn" onClick={onDeactivate}>
          Деактивувати
        </button>
      ) : (
        <button
          className="activate-btn"
          onClick={onActivate}
          disabled={!canActivate}
        >
          Активувати
        </button>
      )}
    </div>
  );
}

// Таб молитов
function PrayersTab({ playerReligion, onPray }: any) {
  return (
    <div className="prayers-tab">
      <h3>🙏 Молитви</h3>
      {PRAYERS.map(prayer => (
        <div key={prayer.id} className="prayer-card">
          <div className="prayer-icon">{prayer.icon}</div>
          <div className="prayer-info">
            <h4>{prayer.name}</h4>
            <p>{prayer.description}</p>
            <div>+{prayer.faithGain} віри</div>
            <div className="cooldown">Кулдаун: {prayer.cooldown}год</div>
          </div>
          <button onClick={() => onPray(prayer.id)}>
            Помолитися
          </button>
        </div>
      ))}
    </div>
  );
}

import React, { useState } from 'react';
import { Item, EquipmentSlots, Inventory, RARITY_COLORS, RARITY_ICONS } from '../types/items';
import { PlayerCharacter } from '../types/character';
import './InventoryPanel.css';

interface InventoryPanelProps {
  player: PlayerCharacter;
  inventory: Inventory;
  equipment: EquipmentSlots;
  onEquipItem: (item: Item, slot: keyof EquipmentSlots) => void;
  onUnequipItem: (slot: keyof EquipmentSlots) => void;
  onUseItem: (item: Item) => void;
  onDropItem: (item: Item) => void;
  onClose: () => void;
}

export function InventoryPanel({
  player,
  inventory,
  equipment,
  onEquipItem,
  onUnequipItem,
  onUseItem,
  onDropItem,
  onClose,
}: InventoryPanelProps) {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [activeTab, setActiveTab] = useState<'inventory' | 'equipment'>('inventory');

  const handleItemClick = (item: Item | null) => {
    setSelectedItem(item);
  };

  const handleEquip = (item: Item) => {
    // Визначити слот для екіпірування
    const slot = getEquipmentSlot(item);
    if (slot) {
      onEquipItem(item, slot);
      setSelectedItem(null);
    }
  };

  const handleUnequip = (slot: keyof EquipmentSlots) => {
    onUnequipItem(slot);
    setSelectedItem(null);
  };

  return (
    <div className="inventory-overlay" onClick={onClose}>
      <div className="inventory-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="inventory-header">
          <h2>🎒 ІНВЕНТАР</h2>
          <div className="inventory-tabs">
            <button
              className={`tab ${activeTab === 'inventory' ? 'active' : ''}`}
              onClick={() => setActiveTab('inventory')}
            >
              Рюкзак
            </button>
            <button
              className={`tab ${activeTab === 'equipment' ? 'active' : ''}`}
              onClick={() => setActiveTab('equipment')}
            >
              Екіпірування
            </button>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="inventory-content">
          {activeTab === 'inventory' ? (
            <InventoryTab
              inventory={inventory}
              selectedItem={selectedItem}
              onItemClick={handleItemClick}
              onEquip={handleEquip}
              onUse={onUseItem}
              onDrop={onDropItem}
            />
          ) : (
            <EquipmentTab
              player={player}
              equipment={equipment}
              selectedItem={selectedItem}
              onItemClick={handleItemClick}
              onUnequip={handleUnequip}
            />
          )}
        </div>

        {/* Item Details */}
        {selectedItem && (
          <ItemDetails item={selectedItem} player={player} />
        )}
      </div>
    </div>
  );
}

// Визначити слот для предмета
function getEquipmentSlot(item: Item): keyof EquipmentSlots | null {
  if (item.type === 'weapon_1h') return 'weapon';
  if (item.type === 'weapon_2h') return 'weapon';
  if (item.type === 'shield') return 'offhand';
  if (item.type === 'helmet') return 'helmet';
  if (item.type === 'armor') return 'armor';
  if (item.type === 'gloves') return 'gloves';
  if (item.type === 'boots') return 'boots';
  if (item.type === 'ring') return 'ring1'; // TODO: вибір між ring1 та ring2
  if (item.type === 'amulet') return 'amulet';
  return null;
}

// Таб інвентаря
function InventoryTab({
  inventory,
  selectedItem,
  onItemClick,
  onEquip,
  onUse,
  onDrop,
}: {
  inventory: Inventory;
  selectedItem: Item | null;
  onItemClick: (item: Item | null) => void;
  onEquip: (item: Item) => void;
  onUse: (item: Item) => void;
  onDrop: (item: Item) => void;
}) {
  return (
    <div className="inventory-tab">
      <div className="inventory-info">
        <span>💰 Золото: {inventory.gold.toLocaleString()}</span>
        <span>📦 Слотів: {inventory.slots.filter(s => s !== null).length}/{inventory.maxSlots}</span>
      </div>

      <div className="inventory-grid">
        {inventory.slots.map((item, index) => (
          <div
            key={index}
            className={`inventory-slot ${item ? 'filled' : ''} ${selectedItem?.id === item?.id ? 'selected' : ''}`}
            onClick={() => onItemClick(item)}
          >
            {item && <ItemIcon item={item} />}
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="inventory-actions">
          {selectedItem.type !== 'consumable' && (
            <button className="action-btn equip" onClick={() => onEquip(selectedItem)}>
              ⚔️ Екіпірувати
            </button>
          )}
          {selectedItem.type === 'consumable' && (
            <button className="action-btn use" onClick={() => onUse(selectedItem)}>
              🧪 Використати
            </button>
          )}
          <button className="action-btn drop" onClick={() => onDrop(selectedItem)}>
            🗑️ Викинути
          </button>
        </div>
      )}
    </div>
  );
}

// Таб екіпірування
function EquipmentTab({
  player,
  equipment,
  selectedItem,
  onItemClick,
  onUnequip,
}: {
  player: PlayerCharacter;
  equipment: EquipmentSlots;
  selectedItem: Item | null;
  onItemClick: (item: Item | null) => void;
  onUnequip: (slot: keyof EquipmentSlots) => void;
}) {
  return (
    <div className="equipment-tab">
      <div className="character-model">
        <div className="character-avatar">
          {player.avatar}
        </div>
        <div className="character-name">{player.name}</div>
        <div className="character-level">Рівень {player.level}</div>
      </div>

      <div className="equipment-slots">
        <EquipmentSlot
          label="Голова"
          icon="⛑️"
          item={equipment.helmet}
          slot="helmet"
          selected={selectedItem?.id === equipment.helmet?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Амулет"
          icon="📿"
          item={equipment.amulet}
          slot="amulet"
          selected={selectedItem?.id === equipment.amulet?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Зброя"
          icon="⚔️"
          item={equipment.weapon}
          slot="weapon"
          selected={selectedItem?.id === equipment.weapon?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Броня"
          icon="🛡️"
          item={equipment.armor}
          slot="armor"
          selected={selectedItem?.id === equipment.armor?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Щит/Другоруч"
          icon="🛡️"
          item={equipment.offhand}
          slot="offhand"
          selected={selectedItem?.id === equipment.offhand?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Рукавиці"
          icon="🧤"
          item={equipment.gloves}
          slot="gloves"
          selected={selectedItem?.id === equipment.gloves?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Перстень 1"
          icon="💍"
          item={equipment.ring1}
          slot="ring1"
          selected={selectedItem?.id === equipment.ring1?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Чоботи"
          icon="👢"
          item={equipment.boots}
          slot="boots"
          selected={selectedItem?.id === equipment.boots?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />

        <EquipmentSlot
          label="Перстень 2"
          icon="💍"
          item={equipment.ring2}
          slot="ring2"
          selected={selectedItem?.id === equipment.ring2?.id}
          onClick={onItemClick}
          onUnequip={onUnequip}
        />
      </div>
    </div>
  );
}

// Слот екіпірування
function EquipmentSlot({
  label,
  icon,
  item,
  slot,
  selected,
  onClick,
  onUnequip,
}: {
  label: string;
  icon: string;
  item: Item | null;
  slot: keyof EquipmentSlots;
  selected: boolean;
  onClick: (item: Item | null) => void;
  onUnequip: (slot: keyof EquipmentSlots) => void;
}) {
  return (
    <div className={`equipment-slot ${item ? 'filled' : ''} ${selected ? 'selected' : ''}`}>
      <div className="slot-label">{label}</div>
      <div className="slot-content" onClick={() => onClick(item)}>
        {item ? (
          <ItemIcon item={item} />
        ) : (
          <div className="empty-slot-icon">{icon}</div>
        )}
      </div>
      {item && (
        <button
          className="unequip-btn"
          onClick={(e) => {
            e.stopPropagation();
            onUnequip(slot);
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// Іконка предмета
function ItemIcon({ item }: { item: Item }) {
  return (
    <div className="item-icon" style={{ borderColor: RARITY_COLORS[item.rarity] }}>
      <div className="item-emoji">{item.icon}</div>
      <div className="item-rarity-badge" style={{ backgroundColor: RARITY_COLORS[item.rarity] }}>
        {RARITY_ICONS[item.rarity]}
      </div>
    </div>
  );
}

// Деталі предмета
function ItemDetails({ item, player }: { item: Item; player: PlayerCharacter }) {
  const canEquip = item.requiredLevel <= player.level;

  return (
    <div className="item-details">
      <div className="item-header" style={{ borderColor: RARITY_COLORS[item.rarity] }}>
        <div className="item-icon-large">{item.icon}</div>
        <div className="item-title">
          <h3 style={{ color: RARITY_COLORS[item.rarity] }}>
            {RARITY_ICONS[item.rarity]} {item.name}
          </h3>
          <p className="item-type">{getItemTypeName(item.type)}</p>
        </div>
      </div>

      <div className="item-requirements">
        <div className={`requirement ${canEquip ? 'met' : 'not-met'}`}>
          Рівень: {item.requiredLevel}
        </div>
      </div>

      {(item.attack || item.defense || item.magicPower) && (
        <div className="item-base-stats">
          {item.attack && <div className="stat">⚔️ Атака: +{item.attack}</div>}
          {item.defense && <div className="stat">🛡️ Захист: +{item.defense}</div>}
          {item.magicPower && <div className="stat">🔮 Маг. Сила: +{item.magicPower}</div>}
        </div>
      )}

      {item.bonusStats.length > 0 && (
        <div className="item-bonus-stats">
          <h4>Бонуси:</h4>
          {item.bonusStats.map((bonus, i) => (
            <div key={i} className="bonus-stat">
              + {bonus.value}{bonus.isPercentage ? '%' : ''} {getBonusStatName(bonus.stat)}
            </div>
          ))}
        </div>
      )}

      {item.uniqueAbility && (
        <div className="item-unique-ability">
          <h4>Унікальна Здібність:</h4>
          <div className="ability">
            <span className="ability-icon">{item.uniqueAbility.icon}</span>
            <span className="ability-name">{item.uniqueAbility.name}</span>
          </div>
          <p className="ability-description">{item.uniqueAbility.description}</p>
        </div>
      )}

      <div className="item-description">
        {item.description}
      </div>

      <div className="item-price">
        💰 Ціна продажу: {item.sellPrice}
      </div>
    </div>
  );
}

function getItemTypeName(type: string): string {
  const names: Record<string, string> = {
    weapon_1h: 'Зброя (1 рука)',
    weapon_2h: 'Зброя (2 руки)',
    shield: 'Щит',
    helmet: 'Шолом',
    armor: 'Броня',
    gloves: 'Рукавиці',
    boots: 'Чоботи',
    ring: 'Перстень',
    amulet: 'Амулет',
    consumable: 'Витратний',
  };
  return names[type] || type;
}

function getBonusStatName(stat: string): string {
  const names: Record<string, string> = {
    hp: 'HP',
    mana: 'Мана',
    strength: 'Сила',
    dexterity: 'Спритність',
    intelligence: 'Інтелект',
    constitution: 'Статура',
    wisdom: 'Мудрість',
    hitChance: 'Влучення',
    physicalCrit: 'Фіз. Крит',
    magicCrit: 'Маг. Крит',
    evasion: 'Ухилення',
    fireResistance: 'Опір Вогню',
    // ... додати інші
  };
  return names[stat] || stat;
}

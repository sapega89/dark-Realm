import React, { useState } from 'react';
import { Item, RARITY_COLORS, RARITY_ICONS } from '../types/items';
import { generateItem } from '../utils/itemGeneration';
import { ALL_ITEM_TEMPLATES, ItemTemplate } from '../data/items';
import './ShopPanel.css';

interface ShopPanelProps {
  playerLevel: number;
  playerGold: number;
  onBuyItem: (item: Item, cost: number) => void;
  onSellItem: (item: Item) => void;
  onClose: () => void;
}

export function ShopPanel({
  playerLevel,
  playerGold,
  onBuyItem,
  onSellItem,
  onClose,
}: ShopPanelProps) {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');

  // Генерація асортименту магазину
  const shopInventory = generateShopInventory(playerLevel);

  const handleBuy = (item: Item) => {
    if (playerGold >= item.buyPrice) {
      onBuyItem(item, item.buyPrice);
      setSelectedItem(null);
    }
  };

  return (
    <div className="shop-overlay" onClick={onClose}>
      <div className="shop-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="shop-header">
          <h2>🛒 МАГАЗИН</h2>
          <div className="player-gold">
            💰 {playerGold.toLocaleString()}
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="shop-tabs">
          <button
            className={`tab ${activeTab === 'buy' ? 'active' : ''}`}
            onClick={() => setActiveTab('buy')}
          >
            Купити
          </button>
          <button
            className={`tab ${activeTab === 'sell' ? 'active' : ''}`}
            onClick={() => setActiveTab('sell')}
          >
            Продати
          </button>
        </div>

        {/* Content */}
        <div className="shop-content">
          {activeTab === 'buy' ? (
            <BuyTab
              items={shopInventory}
              playerGold={playerGold}
              selectedItem={selectedItem}
              onItemClick={setSelectedItem}
              onBuy={handleBuy}
            />
          ) : (
            <SellTab
              onSell={onSellItem}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// Генерація асортименту магазину
function generateShopInventory(playerLevel: number): Item[] {
  const inventory: Item[] = [];

  // Фільтруємо шаблони за рівнем гравця
  const availableTemplates = ALL_ITEM_TEMPLATES.filter(
    template => 
      template.requiredLevel <= playerLevel + 5 && // До +5 рівнів вперед
      template.type !== 'consumable' // Витратні окремо
  );

  // Генеруємо тільки normal предмети (магазин не продає рідкісні)
  availableTemplates.forEach(template => {
    const item = generateItem(template.id, 'normal', playerLevel);
    if (item) {
      inventory.push(item);
    }
  });

  // Додаємо витратні предмети
  const consumableTemplates = ALL_ITEM_TEMPLATES.filter(t => t.type === 'consumable');
  consumableTemplates.forEach(template => {
    const item = generateItem(template.id, 'normal', playerLevel);
    if (item) {
      inventory.push(item);
    }
  });

  return inventory;
}

// Таб купівлі
function BuyTab({
  items,
  playerGold,
  selectedItem,
  onItemClick,
  onBuy,
}: {
  items: Item[];
  playerGold: number;
  selectedItem: Item | null;
  onItemClick: (item: Item) => void;
  onBuy: (item: Item) => void;
}) {
  // Категорії
  const categories = [
    { id: 'all', name: 'Всі', filter: () => true },
    { id: 'weapons', name: 'Зброя', filter: (i: Item) => i.type.includes('weapon') },
    { id: 'armor', name: 'Броня', filter: (i: Item) => ['helmet', 'armor', 'gloves', 'boots'].includes(i.type) },
    { id: 'accessories', name: 'Аксесуари', filter: (i: Item) => ['ring', 'amulet'].includes(i.type) },
    { id: 'consumables', name: 'Зілля', filter: (i: Item) => i.type === 'consumable' },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = items.filter(
    categories.find(c => c.id === activeCategory)?.filter || (() => true)
  );

  return (
    <div className="buy-tab">
      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="items-grid">
        {filteredItems.map(item => (
          <ShopItemCard
            key={item.id}
            item={item}
            canAfford={playerGold >= item.buyPrice}
            selected={selectedItem?.id === item.id}
            onClick={() => onItemClick(item)}
          />
        ))}
      </div>

      {selectedItem && (
        <div className="buy-actions">
          <button
            className="buy-btn"
            onClick={() => onBuy(selectedItem)}
            disabled={playerGold < selectedItem.buyPrice}
          >
            💰 Купити за {selectedItem.buyPrice}
          </button>
        </div>
      )}
    </div>
  );
}

// Картка предмета в магазині
function ShopItemCard({
  item,
  canAfford,
  selected,
  onClick,
}: {
  item: Item;
  canAfford: boolean;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`shop-item-card ${selected ? 'selected' : ''} ${!canAfford ? 'cant-afford' : ''}`}
      onClick={onClick}
    >
      <div className="item-icon" style={{ borderColor: RARITY_COLORS[item.rarity] }}>
        <div className="item-emoji">{item.icon}</div>
      </div>

      <div className="item-info">
        <div className="item-name" style={{ color: RARITY_COLORS[item.rarity] }}>
          {item.name}
        </div>
        <div className="item-level">Рівень: {item.requiredLevel}</div>
        <div className={`item-price ${!canAfford ? 'expensive' : ''}`}>
          💰 {item.buyPrice}
        </div>
      </div>

      {(item.attack || item.defense) && (
        <div className="item-stats-preview">
          {item.attack && <span>⚔️ {item.attack}</span>}
          {item.defense && <span>🛡️ {item.defense}</span>}
        </div>
      )}
    </div>
  );
}

// Таб продажу (TODO)
function SellTab({ onSell }: { onSell: (item: Item) => void }) {
  return (
    <div className="sell-tab">
      <div className="placeholder">
        <p>Відкрийте інвентар щоб продати предмети</p>
        <p className="hint">(буде додано пізніше)</p>
      </div>
    </div>
  );
}

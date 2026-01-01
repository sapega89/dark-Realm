import React, { useState, useEffect } from 'react';
import { PlayerCharacter } from '../types/character';
import { Monster, Ally, CombatLogEntry } from '../types/combat';
import { MapData } from '../types/map';
import { Item, EquipmentSlots, Inventory } from '../types/items';
import { GameHeader } from './GameHeader';
import { PlayerPanel } from './PlayerPanel';
import { MonstersPanel } from './MonstersPanel';
import { MapPanel } from './MapPanel';
import { CombatLog } from './CombatLog';
import { InventoryPanel } from './InventoryPanel';
import { ShopPanel } from './ShopPanel';
import { SkillTreePanel } from './SkillTreePanel';
import { ReligionPanel } from './ReligionPanel';
import { QuestJournal } from './QuestJournal';
import { WorldMapPanel } from './WorldMapPanel';
import { VILLAGE_MAP } from '../data/maps/village';
import { generateMonsters } from '../utils/monsterSpawn';
import { generateRandomItemDrop } from '../utils/itemGeneration';
import { getInitialSkillTrees } from '../data/skills';
import './Game.css';

interface GameProps {
  character: PlayerCharacter;
}

export function Game({ character }: GameProps) {
  const [player, setPlayer] = useState<PlayerCharacter>(character);
  const [allies, setAllies] = useState<Ally[]>([]);
  const [currentMap, setCurrentMap] = useState<MapData>(VILLAGE_MAP);
  const [monsters, setMonsters] = useState<Monster[]>([]);
  const [combatLog, setCombatLog] = useState<CombatLogEntry[]>([]);
  const [autoAttack, setAutoAttack] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showReligion, setShowReligion] = useState(false);
  const [showQuests, setShowQuests] = useState(false);
  const [showWorldMap, setShowWorldMap] = useState(false);
  
  // Інвентар та екіпірування
  const [inventory, setInventory] = useState<Inventory>({
    slots: Array(24).fill(null),
    maxSlots: 24,
    gold: player.gold,
  });
  
  const [equipment, setEquipment] = useState<EquipmentSlots>({
    weapon: null,
    offhand: null,
    helmet: null,
    armor: null,
    gloves: null,
    boots: null,
    ring1: null,
    ring2: null,
    amulet: null,
  });

  // Ініціалізація монстрів при завантаженні карти
  useEffect(() => {
    const newMonsters = generateMonsters(currentMap);
    setMonsters(newMonsters);
  }, [currentMap]);

  // Додати повідомлення в лог
  const addCombatLog = (entry: Omit<CombatLogEntry, 'id' | 'timestamp'>) => {
    const newEntry: CombatLogEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
    };
    
    setCombatLog(prev => [...prev, newEntry].slice(-100)); // Останні 100 записів
  };

  // Атака монстра
  const handleAttackMonster = (monster: Monster) => {
    if (player.isInCombat) {
      addCombatLog({
        type: 'damage',
        icon: '⚠️',
        message: 'Ви вже в бою!',
      });
      return;
    }

    // Почати бій
    setPlayer({ ...player, isInCombat: true });
    
    if (monster.isUnique) {
      addCombatLog({
        type: 'skill',
        icon: '⚠️',
        message: `Ви атакуєте унікального монстра ${monster.name}!`,
      });
    }

    // Симуляція атаки
    const damage = Math.max(1, player.stats.attack - monster.defense + Math.floor(Math.random() * 10 - 5));
    const isCrit = Math.random() * 100 < player.stats.critChance;
    const finalDamage = isCrit ? Math.floor(damage * (player.stats.critDamage / 100)) : damage;

    if (isCrit) {
      addCombatLog({
        type: 'critical',
        icon: '💥',
        message: `КРИТИЧНИЙ УДАР! Ви завдали ${finalDamage} урону ${monster.name}!`,
      });
    } else {
      addCombatLog({
        type: 'attack',
        icon: '⚔️',
        message: `Ви атакували ${monster.name} і завдали ${finalDamage} урону!`,
      });
    }

    // Оновити HP монстра
    const newHp = monster.hp - finalDamage;
    if (newHp <= 0) {
      // Монстр помер
      const goldDrop = Math.floor(Math.random() * (monster.dropGold.max - monster.dropGold.min + 1)) + monster.dropGold.min;
      
      // Спроба дропу предмета
      const itemDrop = generateRandomItemDrop(monster.level);
      
      if (itemDrop) {
        addCombatLog({
          type: 'victory',
          icon: '💀',
          message: `Ви перемогли ${monster.name}! +${monster.dropExp} EXP, +${goldDrop} 💰, ${itemDrop.icon} ${itemDrop.name}!`,
        });
        
        // Додати предмет в інвентар
        addItemToInventory(itemDrop);
      } else {
        addCombatLog({
          type: 'victory',
          icon: '💀',
          message: `Ви перемогли ${monster.name}! +${monster.dropExp} EXP, +${goldDrop} 💰`,
        });
      }

      // Видалити монстра
      setMonsters(prev => prev.filter(m => m.id !== monster.id));
      
      // Додати золото та досвід
      setPlayer(prev => ({
        ...prev,
        gold: prev.gold + goldDrop,
        exp: prev.exp + monster.dropExp,
        isInCombat: false,
      }));
    } else {
      // Монстр контратакує
      setMonsters(prev => prev.map(m => 
        m.id === monster.id ? { ...m, hp: newHp, isInCombat: true } : m
      ));

      setTimeout(() => {
        const monsterDamage = Math.max(1, monster.attack - player.stats.defense + Math.floor(Math.random() * 6 - 3));
        
        addCombatLog({
          type: 'damage',
          icon: '🩸',
          message: `${monster.name} атакував вас і завдав ${monsterDamage} урону!`,
        });

        setPlayer(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            currentHp: Math.max(0, prev.stats.currentHp - monsterDamage),
          },
          isInCombat: false,
        }));
      }, 1000);
    }
  };

  // Показати інфо про монстра
  const handleMonsterInfo = (monster: Monster) => {
    console.log('Інфо про монстра:', monster);
    // TODO: Відкрити модальне вікно з інфо
  };

  // Рух гравця
  const handlePlayerMove = (direction: 'up' | 'down' | 'left' | 'right') => {
    const { x, y } = player.position;
    let newX = x;
    let newY = y;

    switch (direction) {
      case 'up': newY = Math.max(0, y - 1); break;
      case 'down': newY = Math.min(currentMap.size.height - 1, y + 1); break;
      case 'left': newX = Math.max(0, x - 1); break;
      case 'right': newX = Math.min(currentMap.size.width - 1, x + 1); break;
    }

    // Перевірка чи можна ходити
    const cell = currentMap.cells[newY][newX];
    if (cell.isWalkable) {
      setPlayer({
        ...player,
        position: { x: newX, y: newY },
      });
    } else {
      addCombatLog({
        type: 'damage',
        icon: '🚫',
        message: 'Ви не можете пройти туди!',
      });
    }
  };

  // Очистити лог
  const handleClearLog = () => {
    setCombatLog([]);
  };
  
  // Додати предмет в інвентар
  const addItemToInventory = (item: Item) => {
    const emptySlotIndex = inventory.slots.findIndex(slot => slot === null);
    if (emptySlotIndex !== -1) {
      const newSlots = [...inventory.slots];
      newSlots[emptySlotIndex] = item;
      setInventory({ ...inventory, slots: newSlots });
      
      addCombatLog({
        type: 'skill',
        icon: '📦',
        message: `Отримано: ${item.icon} ${item.name}`,
      });
    } else {
      addCombatLog({
        type: 'damage',
        icon: '⚠️',
        message: 'Інвентар переповнений!',
      });
    }
  };
  
  // Екіпірувати предмет
  const handleEquipItem = (item: Item, slot: keyof EquipmentSlots) => {
    // Перевірка рівня
    if (item.requiredLevel > player.level) {
      addCombatLog({
        type: 'damage',
        icon: '⚠️',
        message: `Потрібен рівень ${item.requiredLevel}!`,
      });
      return;
    }
    
    // Зняти старий предмет якщо є
    const oldItem = equipment[slot];
    if (oldItem) {
      addItemToInventory(oldItem);
    }
    
    // Екіпірувати новий
    setEquipment({ ...equipment, [slot]: item });
    
    // Видалити з інвентаря
    const newSlots = inventory.slots.map(s => s?.id === item.id ? null : s);
    setInventory({ ...inventory, slots: newSlots });
    
    addCombatLog({
      type: 'skill',
      icon: '⚔️',
      message: `Екіпіровано: ${item.icon} ${item.name}`,
    });
    
    // TODO: Перерахувати стати гравця
  };
  
  // Зняти предмет
  const handleUnequipItem = (slot: keyof EquipmentSlots) => {
    const item = equipment[slot];
    if (!item) return;
    
    // Перевірити місце в інвентарі
    const emptySlotIndex = inventory.slots.findIndex(s => s === null);
    if (emptySlotIndex === -1) {
      addCombatLog({
        type: 'damage',
        icon: '⚠️',
        message: 'Інвентар переповнений!',
      });
      return;
    }
    
    // Додати в інвентар
    const newSlots = [...inventory.slots];
    newSlots[emptySlotIndex] = item;
    setInventory({ ...inventory, slots: newSlots });
    
    // Зняти екіпірування
    setEquipment({ ...equipment, [slot]: null });
    
    addCombatLog({
      type: 'skill',
      icon: '📦',
      message: `Знято: ${item.icon} ${item.name}`,
    });
    
    // TODO: Перерахувати стати гравця
  };
  
  // Використати предмет
  const handleUseItem = (item: Item) => {
    // TODO: Логіка використання зілля
    addCombatLog({
      type: 'heal',
      icon: '🧪',
      message: `Використано: ${item.icon} ${item.name}`,
    });
  };
  
  // Викинути предмет
  const handleDropItem = (item: Item) => {
    if (confirm(`Викинути ${item.name}?`)) {
      const newSlots = inventory.slots.map(s => s?.id === item.id ? null : s);
      setInventory({ ...inventory, slots: newSlots });
      
      addCombatLog({
        type: 'damage',
        icon: '🗑️',
        message: `Викинуто: ${item.icon} ${item.name}`,
      });
    }
  };

  return (
    <div className="game-layout">
      {/* Header */}
      <GameHeader
        player={player}
        autoAttack={autoAttack}
        onToggleAutoAttack={() => setAutoAttack(!autoAttack)}
        onOpenWorldMap={() => setShowWorldMap(true)}
        onOpenQuests={() => setShowQuests(true)}
        onOpenSkills={() => setShowSkills(true)}
        onOpenInventory={() => setShowInventory(true)}
        onOpenShop={() => setShowShop(true)}
        onOpenReligion={() => setShowReligion(true)}
      />
      
      {/* Main Content */}
      <main className="game-main">
        {/* Ліва панель - Гравець + Союзники */}
        <PlayerPanel 
          player={player}
          allies={allies}
        />
        
        {/* Центр - Монстри */}
        <MonstersPanel
          monsters={monsters}
          onAttack={handleAttackMonster}
          onInfo={handleMonsterInfo}
        />
        
        {/* Права панель - Карта */}
        <MapPanel
          map={currentMap}
          player={player}
          monsters={monsters}
          onMove={handlePlayerMove}
          onOpenInventory={() => setShowInventory(true)}
        />
      </main>
      
      {/* Footer - Лог Бою */}
      <CombatLog
        entries={combatLog}
        onClear={handleClearLog}
      />
      
      {/* Модальне вікно інвентаря */}
      {showInventory && (
        <InventoryPanel
          player={player}
          inventory={inventory}
          equipment={equipment}
          onEquipItem={handleEquipItem}
          onUnequipItem={handleUnequipItem}
          onUseItem={handleUseItem}
          onDropItem={handleDropItem}
          onClose={() => setShowInventory(false)}
        />
      )}

      {/* Панель магазину */}
      {showShop && (
        <ShopPanel
          playerGold={player.gold}
          playerLevel={player.level}
          inventory={inventory}
          onBuyItem={(item, price) => {
            if (player.gold >= price) {
              addItemToInventory(item);
              setPlayer({ ...player, gold: player.gold - price });
            }
          }}
          onSellItem={(item, price) => {
            setPlayer({ ...player, gold: player.gold + price });
          }}
          onClose={() => setShowShop(false)}
        />
      )}

      {/* Панель навичок */}
      {showSkills && (
        <SkillTreePanel
          skillTrees={player.skillTrees || {}}
          skillPoints={player.skillPoints || 0}
          onLearnSkill={(treeId, skillId) => {
            // TODO: Реалізувати вивчення навички
            console.log('Learning skill:', treeId, skillId);
          }}
          onClose={() => setShowSkills(false)}
        />
      )}

      {/* Панель релігії */}
      {showReligion && (
        <ReligionPanel
          playerReligion={player.religion || { religionId: null, faith: 0, reputation: 0, activeBlessings: [] }}
          playerGold={player.gold}
          playerLevel={player.level}
          onJoinReligion={(religionId) => {
            // TODO: Приєднатись до релігії
            console.log('Joining religion:', religionId);
          }}
          onLeaveReligion={() => {
            // TODO: Покинути релігію
            console.log('Leaving religion');
          }}
          onDonate={(amount) => {
            setPlayer({ ...player, gold: player.gold - amount });
          }}
          onPray={(prayerId) => {
            // TODO: Помолитись
            console.log('Praying:', prayerId);
          }}
          onActivateBlessing={(blessingId) => {
            // TODO: Активувати благословення
            console.log('Activating blessing:', blessingId);
          }}
          onDeactivateBlessing={(blessingId) => {
            // TODO: Деактивувати благословення
            console.log('Deactivating blessing:', blessingId);
          }}
          onClose={() => setShowReligion(false)}
        />
      )}

      {/* Журнал квестів */}
      {showQuests && (
        <QuestJournal
          activeQuests={player.activeQuests || []}
          completedQuestIds={player.completedQuestIds || []}
          onAbandonQuest={(questId) => {
            // TODO: Відмовитись від квесту
            console.log('Abandoning quest:', questId);
          }}
          onTrackQuest={(questId) => {
            // TODO: Відстежувати квест
            console.log('Tracking quest:', questId);
          }}
          onClose={() => setShowQuests(false)}
        />
      )}

      {/* Карта світу */}
      {showWorldMap && (
        <WorldMapPanel
          currentLocationId={currentMap.id}
          playerLevel={player.level}
          onTravelTo={(locationId) => {
            // TODO: Подорожувати до локації
            console.log('Traveling to:', locationId);
            setShowWorldMap(false);
          }}
          onClose={() => setShowWorldMap(false)}
        />
      )}
    </div>
  );
}

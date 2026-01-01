# СИСТЕМА БОСІВ - ПОВНИЙ ОПИС

## 3 ЕПІЧНИХ БОСИ

### 👑🕷️ КОРОЛЕВА ПАВУКІВ (Spider Queen)
**Аранеа Кровожерна**

**Характеристики:**
- Рівень: 10
- HP: 3000
- Атака: 150
- Захист: 80
- Локація: Печера Павуків

**3 Фази:**

**ФАЗА 1 (100-66% HP):**
- 🦷 Отруйний Удар (150 урон + DOT)
- 🕸️ Павутинна Пастка (stun 2 ходи)
- 🕷️ Виклик Павуків (summon 2)

**ФАЗА 2 (66-33% HP):**
- ☠️ Отруйний Дощ (100 AOE + DOT)
- 🌀 Павутинний Кокон (shield + heal)
- Бафи: +20% атака, +15% захист

**ФАЗА 3 (33-0% HP):**
- 😡 Божевілля Павука (+50% урон)
- 💢 Лють Восьми Лап (4× 120 урон)
- 🥚 Королева Кладки (spawn eggs)
- Бафи: +40% атака, +30% швидкість
- Механіки: egg spawning, web floor

**Захист:**
- Імунітет: stun, fear
- Опір: 75% poison, 20% physical

**Лут:**
- Гарантовано: Spider Fang Dagger, Silk Armor, Venom Potion
- Можливо: Spider Queen Crown (15%), Legendary Bow (5%)
- Золото: 1500-2500
- EXP: 1000

**Діалоги:**
- Початок: "Хто посмів потурбувати мене?"
- Фаза 3: "ПОМРЕШ! МОЇ ДІТИ ЗЖЕРУТЬ ТВОЄ М'ЯСО!"
- Поразка: "Моя... кладка... мої діти..."

---

### 🗿 ДРЕВНІЙ ГОЛЕМ (Ancient Golem)
**Титан Гранітний**

**Характеристики:**
- Рівень: 15
- HP: 5000
- Атака: 200
- Захист: 150
- Локація: Гірська Печера

**3 Фази:**

**ФАЗА 1 (100-75% HP):**
- 🪨 Кам'яний Удар (200 урон)
- 🛡️ Кам'яний Щит (+100 defense)

**ФАЗА 2 (75-40% HP):**
- 🌋 Землетрус (150 AOE + stun)
- ⚪ Метання Каменю (300 урон)
- ♻️ Кам'яна Регенерація (heal 400)
- Бафи: +25% атака
- Механіки: falling rocks

**ФАЗА 3 (40-0% HP) - ENRAGE:**
- 💥 Древня Лють (+75% всі стати)
- ☄️ Метеоритний Удар (250 AOE)
- 💎 Кришталеві Шипи (180 AOE + DOT)
- 🗿 Виклик Елементалів (summon 2)
- Бафи: +75% атака, +50% швидкість
- Механіки: meteor shower, crystal field

**Захист:**
- Імунітет: poison, bleed, stun
- Опір: 50% physical, 100% earth
- Слабкість: -30% fire

**Лут:**
- Гарантовано: Golem Core, Titan Gauntlets, Stone Skin Potion
- Можливо: Earth Shaker Hammer (10%), Golem Heart (5%)
- Золото: 3000-5000
- EXP: 2000

**Діалоги:**
- Початок: "тисячі... років... я... спав..."
- Фаза 3: "ДРЕВНІ СИЛИ! ДАЙТЕ МЕНІ ВАШУ СИЛУ!"
- Поразка: "мій... час... закінчився..."

---

### 👹 ВОЛОДАР ТЕМРЯВИ (Dark Lord)
**Морбіус Тіненосець - FINAL BOSS**

**Характеристики:**
- Рівень: 20
- HP: 8000
- Атака: 250
- Захист: 120
- Локація: Темна Цитадель

**3 Фази:**

**ФАЗА 1 (100-70% HP):**
- 🌑 Тіньовий Болт (180 урон)
- ⛓️ Темні Кайдани (stun + debuff)
- 🩸 Висмоктування Життя (150 урон + heal)

**ФАЗА 2 (70-40% HP):**
- 💥 Тіньовий Вибух (200 AOE)
- 👥 Виклик Тіней (summon 3)
- 🔮 Темний Ритуал (heal 500 per shade)
- 🌀 Прокляття Слабкості (-50% attack)
- Бафи: +30% атака, +50% magic power
- Механіки: shadow realm, cursed ground

**ФАЗА 3 (40-0% HP) - APOCALYPSE:**
- 😈 Аватар Темряви (+100% attack, +50% defense)
- ⚫ Зона Порожнечі (100 true damage + DOT)
- ☠️ АПОКАЛІПСИС (500 true damage AOE)
- ♻️ Смерть та Відродження (revive 30% HP)
- 🌌 Вічна Темрява (75 DOT постійно)
- Бафи: +100% атака, +50% захист, +100% magic
- Механіки: void portals, darkness aura, apocalypse timer

**Захист:**
- Імунітет: fear, charm, sleep, dark
- Опір: 100% dark, 30% physical, 40% magical
- Слабкість: -50% holy

**Лут:**
- Гарантовано: Dark Lord's Sword, Shadow Cloak, Crown of Darkness, Soul Gem
- Можливо: Void Staff (20%), Dark Lord's Grimoire (5%)
- Золото: 10000-20000
- EXP: 5000

**Діалоги:**
- Початок: "Готовий померти за свій світ?"
- Фаза 2: "Тепер ти побачиш справжню силу темряви!"
- Фаза 3: "Я - КІНЕЦЬ ВАШОГО СВІТУ!"
- Поразка: "Ти... переміг... герою..."

---

## МЕХАНІКИ БОСІВ

### СИСТЕМА ФАЗ

**Автоматичні переходи:**
- Базується на % HP
- Кожна фаза має унікальні здібності
- Бафи накопичуються
- Діалог при зміні фази

**Приклад:**
```
100% HP → Фаза 1
66% HP → Фаза 2 (діалог + нові здібності)
33% HP → Фаза 3 (діалог + ENRAGE)
```

### ЗДІБНОСТІ БОСІВ

**8 Типів здібностей:**

1. **Single Target** - урон одній цілі
2. **AOE** - урон всім
3. **DOT** - урон з часом
4. **Stun** - обездвиження
5. **Summon** - виклик допомоги
6. **Heal** - зцілення
7. **Buff** - підсилення себе
8. **Debuff** - ослаблення ворогів

**Кулдауни:**
- 1-15 ходів
- Босовий AI вибирає оптимальну здібність
- Пріоритизація: resurrection → summon → heal → AOE → random

**Cast Time:**
- Деякі здібності мають час підготовки
- Можна перервати уроном
- Ultimate abilities часто мають cast time

### ІМУНІТЕТИ ТА ОПІР

**Імунітети (100%):**
- Spider Queen: stun, fear
- Ancient Golem: poison, bleed, stun
- Dark Lord: fear, charm, sleep, dark

**Опір (%):**
- Positive = зменшення урону
- Negative = збільшення урону (слабкість)

**Приклад:**
- Golem: +50% physical, -30% fire
- Fire attack: урон ×1.3
- Physical attack: урон ×0.5

### SUMMONS (Саммони)

**Механіка:**
- Бос викликає допоміжних мобів
- Можуть бути убиті
- Деякі боси жертвують їх для heal
- Respawn через ability cooldown

**Типи:**
- Small Spider (Spider Queen)
- Rock Elemental (Ancient Golem)
- Shadow Shade (Dark Lord)

### УНІКАЛЬНІ МЕХАНІКИ

**Spider Queen:**
- **Web Floor** - павутина уповільнює рух
- **Egg Spawning** - яйця вилуплюють павуків
- **Cocoon Shield** - абсорбує урон

**Ancient Golem:**
- **Falling Rocks** - випадковий урон
- **Meteor Shower** - AOE urон по зонах
- **Crystal Field** - DOT зони

**Dark Lord:**
- **Shadow Realm** - альтернативний вимір
- **Void Portals** - телепортація
- **Apocalypse Timer** - instant kill через N ходів
- **Darkness Aura** - постійний DOT

---

## БОСОВИЙ AI

### ПРІОРИТЕТИ ВИБОРУ ЗДІБНОСТЕЙ

1. **HP < 10%** → Resurrection ability
2. **Немає summons** → Summon ability
3. **HP < 50%** → Heal ability
4. **Є кілька ворогів** → AOE ability (50% chance)
5. **Випадкова здібність** → з доступних

### АДАПТИВНІСТЬ

**Бос реагує на:**
- Свій HP
- Кількість саммонів
- Фазу бою
- Кулдауни здібностей

**Приклад логіки:**
```typescript
if (hp < 10% && hasResurrection) {
  use resurrection;
} else if (summons.length === 0) {
  use summon;
} else if (hp < 50%) {
  use heal;
} else {
  use random ability;
}
```

---

## ВИНАГОРОДИ

### ГАРАНТОВАНИЙ ЛУТ

**Spider Queen:**
- Spider Fang Dagger (legendary weapon)
- Silk Armor (rare)
- Venom Potion ×3

**Ancient Golem:**
- Golem Core (crafting material)
- Titan Gauntlets (epic)
- Stone Skin Potion ×5

**Dark Lord:**
- Dark Lord's Sword (mythic)
- Shadow Cloak (legendary)
- Crown of Darkness (artifact)
- Soul Gem (quest item)

### ВИПАДКОВИЙ ЛУТ

**Рідкість та шанси:**
- Common: немає (боси не дропають common)
- Rare: 25-30%
- Epic: 15-20%
- Legendary: 5-10%
- Mythic: 1-5%

### ДОСВІД ТА ЗОЛОТО

**Spider Queen:**
- 1000 EXP
- 1500-2500 золота

**Ancient Golem:**
- 2000 EXP
- 3000-5000 золота

**Dark Lord:**
- 5000 EXP
- 10000-20000 золота

---

## ДОСЯГНЕННЯ

**3 Досягнення:**

1. **Spider Slayer** 🕷️
   - Перемогти Spider Queen
   - Винагорода: Title "Arachnophobe"

2. **Titan Slayer** 🗿
   - Перемогти Ancient Golem
   - Винагорода: Title "Mountain Breaker"

3. **Savior of the Realm** 👹
   - Перемогти Dark Lord
   - Винагорода: Title "Hero of Light"
   - Розблокує: New Game+

---

## СТАТИСТИКА БОЮ

**Трекінг:**
- Тривалість бою (секунди)
- Урон завданий
- Урон отриманий
- Використані здібності
- Кількість смертей
- Використані зілля

**Рекорди:**
- Найшвидша перемога
- Мінімальний урон отриманий
- Без використання зілля
- Solo (без summons гравця)

---

## ПРИКЛАД БОСОВОГО БОЮ

### SPIDER QUEEN - PHASE FLOW

**100% HP - Початок:**
```
"Хто посмів потурбувати мене?"
Uses: Venom Strike → Web Trap → Summon Spiders
```

**66% HP - Фаза 2:**
```
"Мої діти помстяться за мене!"
+20% Attack, +15% Defense
New abilities: Venom Rain, Web Cocoon
```

**33% HP - Фаза 3:**
```
"НЕМАЄ МИЛОСТІ!"
+40% Attack, +30% Speed
Uses: Spider Frenzy → Eight-Legged Fury → Brood Mother
Mechanics: Continuous egg spawning
```

**0% HP - Поразка:**
```
"Моя... кладка... мої діти..."
*Drops loot*
Achievement unlocked: Spider Slayer
```

---

**ВСЬОГО:**
- 3 епічних боси
- 25+ унікальних здібностей
- 9 фаз бою
- 12+ унікальних механік
- 15+ легендарних предметів
- 3 досягнення

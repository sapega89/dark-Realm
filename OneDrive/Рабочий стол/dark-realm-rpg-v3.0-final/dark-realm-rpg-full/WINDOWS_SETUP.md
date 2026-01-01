# 🎮 DARK REALM RPG v3.0 - ІНСТРУКЦІЯ ДЛЯ WINDOWS

## 📦 ШВИДКИЙ СТАРТ

### 1️⃣ Розпакувати архів

**Спосіб 1 - Через провідник:**
- Натисніть правою кнопкою на `dark-realm-rpg-v3.0-final.zip`
- Оберіть "Витягти все..." або "Extract All..."
- Оберіть папку призначення
- Натисніть "Витягти" або "Extract"

**Спосіб 2 - Через 7-Zip/WinRAR:**
- Правий клік на ZIP → Extract to "dark-realm-rpg-full\"

---

### 2️⃣ Встановити Node.js (якщо ще немає)

**Завантажити Node.js:**
- Відкрийте: https://nodejs.org/
- Завантажте LTS версію (рекомендовано)
- Запустіть інсталятор
- Слідуйте інструкціям (залишіть всі налаштування за замовчуванням)

**Перевірити встановлення:**
```cmd
# Відкрийте Command Prompt (cmd)
node --version
npm --version
```

Має показати версії (наприклад: v18.17.0 та 9.6.7)

---

### 3️⃣ Відкрити Command Prompt у папці проекту

**Спосіб 1 - Через провідник:**
- Відкрийте папку `dark-realm-rpg-full`
- Затисніть `Shift` + правий клік миші
- Оберіть "Відкрити вікно команд тут" або "Open PowerShell window here"

**Спосіб 2 - Через cmd:**
```cmd
cd C:\Users\YourName\Downloads\dark-realm-rpg-full
```

---

### 4️⃣ Встановити залежності

```cmd
npm install
```

**Зачекайте** поки встановляться всі пакети (1-2 хвилини)

**Якщо помилка:**
```cmd
npm cache clean --force
npm install
```

---

### 5️⃣ Запустити гру

```cmd
npm start
```

**Браузер відкриється автоматично** на `http://localhost:3000`

**Якщо не відкрився:**
- Вручну відкрийте браузер
- Перейдіть на: `http://localhost:3000`

---

## ✅ ВСЕ ПРАЦЮЄ!

Тепер ви можете:
- ✅ Створювати персонажа
- ✅ Грати в RPG
- ✅ Вивчати код
- ✅ Модифікувати гру

---

## 🛠️ КОРИСНІ КОМАНДИ

### Зупинити сервер
```cmd
Ctrl + C
```

### Перезапустити
```cmd
npm start
```

### Зібрати для production
```cmd
npm run build
```

### Очистити кеш
```cmd
npm cache clean --force
rm -rf node_modules
npm install
```

---

## 📁 СТРУКТУРА ПІСЛЯ РОЗПАКУВАННЯ

```
C:\Users\YourName\Downloads\dark-realm-rpg-full\
│
├── 📄 QUICK_START.md           ← Детальні інструкції
├── 📄 README.md                ← Повна документація
├── 📄 WINDOWS_SETUP.md         ← Ця інструкція
│
├── 📁 src\                     ← Вихідний код
│   ├── components\             ← React компоненти
│   ├── data\                   ← Ігрові дані
│   ├── types\                  ← TypeScript типи
│   └── utils\                  ← Утиліти
│
├── 📄 package.json             ← Конфігурація проекту
└── 📄 tsconfig.json            ← TypeScript налаштування
```

---

## 🐛 ВИРІШЕННЯ ПРОБЛЕМ

### Помилка "node is not recognized"

**Рішення:**
1. Перевстановіть Node.js
2. Перезавантажте Command Prompt
3. Перезавантажте комп'ютер

### Помилка "npm install" не працює

**Рішення:**
```cmd
# Очистити кеш
npm cache clean --force

# Видалити node_modules
rmdir /s /q node_modules

# Перевстановити
npm install
```

### Порт 3000 зайнятий

**Рішення:**
```cmd
# Використати інший порт
set PORT=3001 && npm start
```

### Помилки TypeScript

**Рішення:**
```cmd
# Перевстановити TypeScript
npm install typescript@latest
```

### Браузер не відкривається

**Рішення:**
- Вручну відкрийте: `http://localhost:3000`
- Спробуйте інший браузер (Chrome, Firefox, Edge)

---

## 💡 ПОРАДИ ДЛЯ WINDOWS

### Використання PowerShell замість CMD

PowerShell більш зручний:
```powershell
# Відкрити PowerShell
Win + X → Windows PowerShell

# Перейти до папки
cd C:\Users\YourName\Downloads\dark-realm-rpg-full

# Запустити
npm install
npm start
```

### Використання VS Code

Рекомендую Visual Studio Code для редагування:
1. Завантажте: https://code.visualstudio.com/
2. Встановіть
3. Відкрийте папку проекту через VS Code
4. Вбудований термінал: `Ctrl + ~`
5. Запустіть: `npm start`

### Git Bash (опціонально)

Якщо хочете використовувати Linux-подібні команди:
1. Встановіть Git for Windows: https://git-scm.com/
2. Використовуйте Git Bash замість cmd

---

## 📋 CHECKLIST ПЕРЕД ЗАПУСКОМ

- [ ] ✅ Розпаковано ZIP архів
- [ ] ✅ Встановлено Node.js (v16+)
- [ ] ✅ Відкрито Command Prompt у папці проекту
- [ ] ✅ Виконано `npm install`
- [ ] ✅ Виконано `npm start`
- [ ] ✅ Браузер відкрив `http://localhost:3000`

---

## 🎮 ГОТОВО!

Якщо всі кроки виконані - **гра має працювати!**

**Наступні кроки:**
1. Прочитайте `QUICK_START.md` для детальних інструкцій
2. Прочитайте `README.md` для повної документації
3. Грайте та насолоджуйтесь! 🎉

---

## 📞 ПОТРІБНА ДОПОМОГА?

**Перевірте:**
1. Версію Node.js: `node --version` (має бути 16+)
2. Версію npm: `npm --version` (має бути 8+)
3. Чи всі файли розпаковані
4. Чи немає помилок при `npm install`

**Поширені помилки:**
- "Cannot find module" → Запустіть `npm install`
- "Port already in use" → Змініть порт або закрийте інші додатки
- "Permission denied" → Запустіть cmd як Адміністратор

---

## 🎯 АЛЬТЕРНАТИВНИЙ СПОСІБ (Vite)

Проект використовує Vite для швидкої розробки:

```cmd
# Встановити
npm install

# Розробка
npm run dev

# Білд
npm run build

# Превью білда
npm run preview
```

---

**🎮 DARK REALM RPG v3.0**
*Windows Setup Guide*

**Приємної гри!** 🚀

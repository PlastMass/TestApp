// === СОСТОЯНИЕ ИГРЫ (Сохраняется в браузере) ===
let GameState = {
  resources: { gold: 450, gems: 30, food: 15 },
  activeTab: "team",
  selectedHeroId: "baker_knight",
  roster: [
    {
      uid: "baker_knight",
      level: 1,
      equipment: { weapon: null, armor: null, accessory: null, snack: "item_start_bun" }
    },
    {
      uid: "rogue_rat",
      level: 1,
      equipment: { weapon: "item_start_sword", armor: null, accessory: null, snack: null }
    },
    {
      uid: "pyro_witch",
      level: 1,
      equipment: { weapon: null, armor: null, accessory: null, snack: null }
    }
  ],
  inventory: [
    // Стартовый эпический предмет: та самая Булка!
    {
      uid: "item_start_bun",
      baseId: "bun",
      rarity: "epic",
      name: "Молочная Булка с Маком",
      ilvl: 10,
      stats: { hp: 140, def: 12, spd: 3 },
      proc: "«Хрустящая корочка»: 10% шанс снять усталость в бою.",
      lore: "«Испеченная в печи старого трактирщика на парном молоке лунных коров.»"
    },
    {
      uid: "item_start_sword",
      baseId: "sword",
      rarity: "rare",
      name: "Пылающий Клинок",
      ilvl: 8,
      stats: { atk: 28, crit: 6 },
      proc: null,
      lore: "Клинок, раскалённый в пекарской печи."
    }
  ]
};

// === ИНИЦИАЛИЗАЦИЯ ===
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

function saveGame() {
  localStorage.setItem("rpg_loot_save_v1", JSON.stringify(GameState));
}

function loadGame() {
  const saved = localStorage.getItem("rpg_loot_save_v1");
  if (saved) GameState = JSON.parse(saved);
}

// === ГЕНЕРАТОР СЛУЧАЙНОГО ЛУТА ИЗ БАЗЫ ===
function generateRandomItem(forcedRarity = null) {
  const baseKeys = Object.keys(DB.itemBases);
  const baseId = baseKeys[Math.floor(Math.random() * baseKeys.length)];
  const base = DB.itemBases[baseId];

  const rarKeys = Object.keys(DB.rarities);
  const rarity = forcedRarity || rarKeys[Math.floor(Math.random() * rarKeys.length)];
  const rarData = DB.rarities[rarity];

  const prefix = DB.prefixes[Math.floor(Math.random() * DB.prefixes.length)];
  const suffix = DB.suffixes[Math.floor(Math.random() * DB.suffixes.length)];

  const fullName = `${prefix.name} ${base.name} ${suffix.name}`.trim();
  const stats = {};

  // Суммируем базу + префикс + суффикс и умножаем на редкость
  const allSources = [base.baseStats, prefix.bonus, suffix.bonus];
  allSources.forEach(src => {
    for (let stat in src) {
      stats[stat] = Math.round(((stats[stat] || 0) + src[stat]) * rarData.mult);
    }
  });

  const newItem = {
    uid: "item_" + Date.now() + "_" + Math.floor(Math.random() * 999),
    baseId,
    rarity,
    name: fullName,
    ilvl: Math.floor(Math.random() * 15) + 5,
    stats,
    proc: suffix.proc,
    lore: base.lore
  };

  GameState.inventory.push(newItem);
  saveGame();
  updateTopBar();
  return newItem;
}

// === РАСЧЁТ СТАТОВ И БОЕВОЙ МОЩИ (БМ) ГЕРОЯ ===
function getHeroTotalStats(heroSave) {
  const tpl = DB.heroes[heroSave.uid];
  const lvlBonus = heroSave.level - 1;
  const total = {
    hp:   Math.round(tpl.baseStats.hp + tpl.growth.hp * lvlBonus),
    atk:  Math.round(tpl.baseStats.atk + tpl.growth.atk * lvlBonus),
    def:  Math.round(tpl.baseStats.def + tpl.growth.def * lvlBonus),
    spd:  Math.round(tpl.baseStats.spd + tpl.growth.spd * lvlBonus),
    crit: Math.round(tpl.baseStats.crit + tpl.growth.crit * lvlBonus)
  };

  // Прибавляем статы всех надетых предметов
  for (let slot in heroSave.equipment) {
    const itemUid = heroSave.equipment[slot];
    if (!itemUid) continue;
    const item = GameState.inventory.find(i => i.uid === itemUid);
    if (item) {
      for (let st in item.stats) {
        total[st] = (total[st] || 0) + item.stats[st];
      }
    }
  }

  // Формула Боевой Мощи
  total.power = total.hp + (total.atk * 5) + (total.def * 4) + (total.spd * 6) + (total.crit * 8);
  return total;
}

function updateTopBar() {
  document.getElementById("res-gold").innerText = GameState.resources.gold;
  document.getElementById("res-gems").innerText = GameState.resources.gems;
  document.getElementById("res-food").innerText = GameState.resources.food;

  let teamPower = 0;
  GameState.roster.forEach(h => { teamPower += getHeroTotalStats(h).power; });
  document.getElementById("team-power").innerText = teamPower;
}

// === НАВИГАЦИЯ ПО ВКЛАДКАМ ===
function switchTab(tabName) {
  GameState.activeTab = tabName;
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  renderCurrentScreen();
}

function renderCurrentScreen() {
  const container = document.getElementById("screen-container");
  updateTopBar();

  if (GameState.activeTab === "team") {
    renderTeamScreen(container);
  } else if (GameState.activeTab === "main") {
    container.innerHTML = `
      <div class="panel">
        <h2>🏰 Главное меню</h2>
        <p class="muted">Твой отряд готов к вылазке. Перейди во вкладку <b>«Команда»</b>, чтобы осмотреть бойцов и экипировку.</p>
        <button class="primary-btn" onclick="testDrop()">🎁 Тест: Выбить случайный лут в сумку</button>
        <button class="secondary-btn" style="margin-top:10px" onclick="resetSave()">🔄 Сбросить сохранение</button>
      </div>`;
  } else {
    const titles = { campaign: "⚔️ В Поход (Этап 2)", town: "🏘️ В Город (Этап 4)", base: "⛺ База (Этап 3)" };
    container.innerHTML = `
      <div class="panel">
        <h2>${titles[GameState.activeTab]}</h2>
        <p class="muted">Этот модуль подготовлен в архитектуре и будет подключён на следующем этапе разработки.</p>
      </div>`;
  }
}

function testDrop() {
  const item = generateRandomItem();
  openItemModal(item.uid);
}

function resetSave() {
  localStorage.removeItem("rpg_loot_save_v1");
  location.reload();
}
// === ЭКРАН «КОМАНДА» И ДЕТАЛЬНОЕ ОКНО ГЕРОЯ ===
function renderTeamScreen(container) {
  const activeHero = GameState.roster.find(h => h.uid === GameState.selectedHeroId) || GameState.roster[0];
  const tpl = DB.heroes[activeHero.uid];
  const stats = getHeroTotalStats(activeHero);
  const rarColor = DB.rarities[tpl.rarity].color;
  const lvlCost = activeHero.level * 50;

  // Верхний выбор бойцов команды
  let rosterHtml = `<div class="roster-strip">`;
  GameState.roster.forEach(h => {
    const hTpl = DB.heroes[h.uid];
    const isSel = h.uid === activeHero.uid ? "selected" : "";
    rosterHtml += `
      <div class="hero-chip ${isSel}" style="border-color:${DB.rarities[hTpl.rarity].color}" onclick="selectHero('${h.uid}')">
        <div class="chip-icon">${hTpl.icon}</div>
        <div class="chip-lvl">Ур. ${h.level}</div>
      </div>`;
  });
  rosterHtml += `</div>`;

  // 4 слота экипировки
  const slots = ["weapon", "armor", "accessory", "snack"];
  const slotLabels = { weapon: "Оружие", armor: "Броня", accessory: "Аксессуар", snack: "Перекус" };
  const slotIcons = { weapon: "🗡️", armor: "🛡️", accessory: "💍", snack: "🥖" };

  let slotsHtml = `<div class="equip-grid">`;
  slots.forEach(slotKey => {
    const eqUid = activeHero.equipment[slotKey];
    const eqItem = eqUid ? GameState.inventory.find(i => i.uid === eqUid) : null;
    if (eqItem) {
      const c = DB.rarities[eqItem.rarity].color;
      slotsHtml += `
        <div class="equip-slot filled" style="border-color:${c}" onclick="openItemModal('${eqItem.uid}')">
          <span class="slot-icon">${DB.itemBases[eqItem.baseId].icon}</span>
          <div class="slot-info">
            <div class="slot-title" style="color:${c}">${eqItem.name}</div>
            <div class="slot-sub">iLvl ${eqItem.ilvl} • Нажми для осмотра</div>
          </div>
        </div>`;
    } else {
      slotsHtml += `
        <div class="equip-slot empty">
          <span class="slot-icon">${slotIcons[slotKey]}</span>
          <div class="slot-info">
            <div class="slot-title">${slotLabels[slotKey]}</div>
            <div class="slot-sub">Пусто (выбери ниже)</div>
          </div>
        </div>`;
    }
  });
  slotsHtml += `</div>`;

  // Инвентарь (рюкзак)
  let invHtml = `<div class="inv-grid">`;
  GameState.inventory.forEach(item => {
    const c = DB.rarities[item.rarity].color;
    const owner = GameState.roster.find(h => Object.values(h.equipment).includes(item.uid));
    const badge = owner ? `<span class="equipped-badge">${DB.heroes[owner.uid].icon}</span>` : "";
    invHtml += `
      <div class="inv-cell" style="border-color:${c}" onclick="openItemModal('${item.uid}')">
        ${badge}
        <span class="inv-icon">${DB.itemBases[item.baseId].icon}</span>
        <span class="inv-ilvl">${item.ilvl}</span>
      </div>`;
  });
  invHtml += `</div>`;

  container.innerHTML = `
    ${rosterHtml}
    <div class="panel hero-detail" style="border-top: 3px solid ${rarColor}">
      <div class="hero-header">
        <div class="hero-avatar" style="border-color:${rarColor}">${tpl.icon}</div>
        <div class="hero-meta">
          <h2 style="color:${rarColor}">${tpl.name} <span class="lvl-tag">Ур. ${activeHero.level}</span></h2>
          <div class="muted">${tpl.role} • БМ: <b>${stats.power}</b></div>
        </div>
      </div>
      <p class="hero-bio">${tpl.bio}</p>

      <div class="stats-grid">
        <div>❤️ HP: <b>${stats.hp}</b></div>
        <div>⚔️ Атака: <b>${stats.atk}</b></div>
        <div>🛡️ Защита: <b>${stats.def}</b></div>
        <div>⚡ Скорость: <b>${stats.spd}</b></div>
        <div>💥 Крит: <b>${stats.crit}%</b></div>
      </div>

      <button class="primary-btn" onclick="levelUpHero('${activeHero.uid}')">
        ⬆️ Повысить уровень (${lvlCost} 💰)
      </button>

      <h3>Экипировка героя</h3>
      ${slotsHtml}

      <h3>Рюкзак отряда (${GameState.inventory.length})</h3>
      ${invHtml}
    </div>
  `;
}

function selectHero(uid) {
  GameState.selectedHeroId = uid;
  renderCurrentScreen();
}

function levelUpHero(uid) {
  const hero = GameState.roster.find(h => h.uid === uid);
  const cost = hero.level * 50;
  if (GameState.resources.gold < cost) {
    alert("Недостаточно золота! Выбей и продай лишний лут в Главном меню.");
    return;
  }
  GameState.resources.gold -= cost;
  hero.level++;
  saveGame();
  renderCurrentScreen();
}

// === МОДАЛЬНОЕ ОКНО КАРТОЧКИ ПРЕДМЕТА И ПЕРЕОДЕВАНИЕ ===
function openItemModal(itemUid) {
  const item = GameState.inventory.find(i => i.uid === itemUid);
  if (!item) return;

  const base = DB.itemBases[item.baseId];
  const rar = DB.rarities[item.rarity];
  const activeHero = GameState.roster.find(h => h.uid === GameState.selectedHeroId);
  const isEquippedByActive = activeHero.equipment[base.slot] === item.uid;

  const statNames = { hp: "Здоровье", atk: "Атака", def: "Защита", spd: "Скорость", crit: "Шанс крита" };
  let statsList = "";
  for (let st in item.stats) {
    statsList += `<div class="buff">✦ +${item.stats[st]} ${statNames[st] || st}</div>`;
  }
  if (item.proc) {
    statsList += `<div class="proc">❖ ${item.proc}</div>`;
  }

  let actionBtn = isEquippedByActive
    ? `<button class="secondary-btn" onclick="unequipItem('${base.slot}')">Снять предмет</button>`
    : `<button class="primary-btn" style="background:${rar.color}" onclick="equipItem('${item.uid}')">Надеть на ${DB.heroes[activeHero.uid].name}</button>`;

  const sellBtn = !isEquippedByActive
    ? `<button class="danger-btn" onclick="sellItem('${item.uid}')">Распылить (+${rar.sell} 💰)</button>`
    : "";

  const modalCard = document.getElementById("modal-card-content");
  modalCard.style.borderColor = rar.color;
  modalCard.innerHTML = `
    <div class="card-header">
      <div class="card-icon" style="border-color:${rar.color}">${base.icon}</div>
      <div>
        <h3 style="color:${rar.color}">${item.name}</h3>
        <div class="muted">${rar.name} • ${base.slotName} • iLvl ${item.ilvl}</div>
      </div>
    </div>
    <div class="card-stats">${statsList}</div>
    <div class="card-lore">${item.lore}</div>
    <div class="card-actions">
      ${actionBtn}
      ${sellBtn}
    </div>
  `;

  document.getElementById("item-modal").classList.remove("hidden");
}

function closeModal(e) {
  if (e.target.id === "item-modal") {
    document.getElementById("item-modal").classList.add("hidden");
  }
}

function equipItem(itemUid) {
  const item = GameState.inventory.find(i => i.uid === itemUid);
  const slot = DB.itemBases[item.baseId].slot;

  // Снимаем предмет с другого героя, если он был надет на него
  GameState.roster.forEach(h => {
    if (h.equipment[slot] === itemUid) h.equipment[slot] = null;
  });

  const activeHero = GameState.roster.find(h => h.uid === GameState.selectedHeroId);
  activeHero.equipment[slot] = itemUid;

  saveGame();
  document.getElementById("item-modal").classList.add("hidden");
  renderCurrentScreen();
}

function unequipItem(slot) {
  const activeHero = GameState.roster.find(h => h.uid === GameState.selectedHeroId);
  activeHero.equipment[slot] = null;
  saveGame();
  document.getElementById("item-modal").classList.add("hidden");
  renderCurrentScreen();
}

function sellItem(itemUid) {
  const idx = GameState.inventory.findIndex(i => i.uid === itemUid);
  if (idx === -1) return;
  const item = GameState.inventory[idx];
  const goldGain = DB.rarities[item.rarity].sell;

  GameState.resources.gold += goldGain;
  GameState.inventory.splice(idx, 1);

  saveGame();
  document.getElementById("item-modal").classList.add("hidden");
  renderCurrentScreen();
}

// Запуск при старте
loadGame();
renderCurrentScreen();

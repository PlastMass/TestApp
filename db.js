const DB = {
  // === 1. РЕДКОСТИ (Множители статов и цвета) ===
  rarities: {
    common:    { name: "Обычный",     color: "#9d9d9d", mult: 1.0, sell: 15 },
    uncommon:  { name: "Необычный",   color: "#1eff00", mult: 1.3, sell: 35 },
    rare:      { name: "Редкий",      color: "#0070dd", mult: 1.7, sell: 80 },
    epic:      { name: "Эпический",   color: "#a335ee", mult: 2.3, sell: 200 },
    legendary: { name: "Легендарный", color: "#ff8000", mult: 3.2, sell: 500 }
  },

  // === 2. БАЗОВЫЕ ШАБЛОНЫ ПРЕДМЕТОВ ===
  itemBases: {
    sword: {
      name: "Клинок", slot: "weapon", slotName: "Оружие", icon: "🗡️",
      baseStats: { atk: 14, crit: 2 },
      lore: "Надёжная сталь, видавшая немало стычек."
    },
    shield_armor: {
      name: "Кираса", slot: "armor", slotName: "Броня", icon: "🛡️",
      baseStats: { hp: 90, def: 8 },
      lore: "Тяжёлые пластины, гасящие удар врага."
    },
    ring: {
      name: "Перстень", slot: "accessory", slotName: "Аксессуар", icon: "💍",
      baseStats: { spd: 4, crit: 4 },
      lore: "Тёплый металл пульсирует в такт сердцу."
    },
    bun: {
      name: "Молочная Булка", slot: "snack", slotName: "Перекус", icon: "🥖",
      baseStats: { hp: 60, def: 4 },
      lore: "Испечена на парном молоке лунных коров."
    }
  },

  // === 3. ПРЕФИКСЫ (Сборная часть №1) ===
  prefixes: [
    { id: "rusty",   name: "Потёртый",   bonus: { atk: 2, hp: 10 } },
    { id: "milk",    name: "Парной",     bonus: { hp: 35, def: 3 } },
    { id: "flame",   name: "Пылающий",   bonus: { atk: 8, crit: 3 } },
    { id: "swift",   name: "Стремительный", bonus: { spd: 5, atk: 3 } },
    { id: "ancient", name: "Древний",    bonus: { hp: 50, atk: 6, def: 4 } }
  ],

  // === 4. СУФФИКСЫ (Сборная часть №2 + особые свойства) ===
  suffixes: [
    { id: "none",   name: "",            bonus: {}, proc: null },
    { id: "poppy",  name: "с Маком",     bonus: { spd: 3, hp: 20 }, proc: "«Маковая улика»: +10% к скорости, но мак застревает в зубах." },
    { id: "titan",  name: "Титана",      bonus: { hp: 80, def: 6 }, proc: "«Каменная кожа»: снижает входящий крит." },
    { id: "fury",   name: "Ярости",      bonus: { atk: 10, crit: 5 }, proc: "«Кровавый угар»: криты бьют больнее." }
  ],

  // === 5. ШАБЛОНЫ ГЕРОЕВ ===
  heroes: {
    baker_knight: {
      name: "Сэр Батон",
      role: "Танк / Пекарь",
      icon: "👨‍🍳",
      rarity: "epic",
      baseStats: { hp: 320, atk: 24, def: 16, spd: 9, crit: 5 },
      growth:    { hp: 45,  atk: 4,  def: 3,  spd: 0.5, crit: 0.2 },
      bio: "Бывший королевский пекарь, вышедший защищать королевство с противнем и молочными булками."
    },
    rogue_rat: {
      name: "Шмыг Крошколов",
      role: "Убийца",
      icon: "🥷",
      rarity: "rare",
      baseStats: { hp: 210, atk: 38, def: 8, spd: 15, crit: 14 },
      growth:    { hp: 28,  atk: 7,  def: 1.5, spd: 1, crit: 0.5 },
      bio: "Чует свежую выпечку и золото за три лиги. Бьёт первым и всегда в спину."
    },
    pyro_witch: {
      name: "Агния Печная",
      role: "Маг Огня",
      icon: "🧙‍♀️",
      rarity: "legendary",
      baseStats: { hp: 240, atk: 46, def: 10, spd: 12, crit: 10 },
      growth:    { hp: 32,  atk: 9,  def: 2,  spd: 0.8, crit: 0.4 },
      bio: "Способна испечь армию врагов до хрустящей корочки одним щелчком пальцев."
    }
  }
};

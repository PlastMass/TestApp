const DB = {
  // === 1. РЕДКОСТИ (Ранги как в аниме-РПГ) ===
  rarities: {
    common:    { name: "Ранг D • Обычный",     color: "#9d9d9d", mult: 1.0, sell: 15 },
    uncommon:  { name: "Ранг C • Необычный",   color: "#1eff00", mult: 1.3, sell: 35 },
    rare:      { name: "Ранг B • Редкий",      color: "#0070dd", mult: 1.7, sell: 80 },
    epic:      { name: "Ранг A • Эпический",   color: "#a335ee", mult: 2.3, sell: 200 },
    legendary: { name: "Ранг S • Легендарный", color: "#ff8000", mult: 3.2, sell: 500 }
  },

  // === 2. БАЗОВЫЕ ШАБЛОНЫ СНАРЯЖЕНИЯ ===
  itemBases: {
    katana: {
      name: "Клинок", slot: "weapon", slotName: "Оружие", icon: "⚔️",
      baseStats: { atk: 16, crit: 3 },
      lore: "Изогнутое лезвие, выкованное из звездной стали мастерами Востока."
    },
    plate: {
      name: "Доспех Стража", slot: "armor", slotName: "Броня", icon: "🛡️",
      baseStats: { hp: 100, def: 9 },
      lore: "Лёгкие мифриловые пластины, не сковывающие движений в бою."
    },
    amulet: {
      name: "Талисман Духа", slot: "accessory", slotName: "Аксессуар", icon: "🔮",
      baseStats: { spd: 5, crit: 4 },
      lore: "Кристалл резонирует с духовной энергией владельца."
    },
    relic: {
      name: "Сфера Маны", slot: "snack", slotName: "Реликвия", icon: "💠",
      baseStats: { hp: 70, atk: 5, def: 4 },
      lore: "Древний артефакт, высвобождающий скрытый резерв сил на грани поражения."
    }
  },

  // === 3. ПРЕФИКСЫ (Стихии и ауры) ===
  prefixes: [
    { id: "iron",    name: "Закалённый",    bonus: { atk: 3, def: 2 } },
    { id: "azure",   name: "Лазурный",      bonus: { spd: 5, crit: 2 } },
    { id: "crimson", name: "Алый",          bonus: { atk: 9, crit: 4 } },
    { id: "astral",  name: "Астральный",    bonus: { hp: 45, def: 4 } },
    { id: "void",    name: "Теневой",       bonus: { atk: 7, spd: 4, crit: 3 } }
  ],

  // === 4. СУФФИКСЫ (Особые техники и пробуждения) ===
  suffixes: [
    { id: "none",     name: "",                bonus: {}, proc: null },
    { id: "eclipse",  name: "Затмения",        bonus: { atk: 12, crit: 5 }, proc: "«Танец Теней»: повышает критический урон при атаке." },
    { id: "aegis",    name: "Небесного Щита",  bonus: { hp: 90, def: 7 },  proc: "«Барьер Эгиды»: поглощает часть входящего урона." },
    { id: "tempest",  name: "Шторма",          bonus: { spd: 6, atk: 5 },  proc: "«Рывок Ветра»: ускоряет заполнение шкалы хода." }
  ],

  // === 5. ШАБЛОНЫ ГЕРОЕВ (Аниме-архетипы) ===
  heroes: {
    blade_vanguard: {
      name: "Кайто Рен",
      role: "Мечник Авангарда",
      icon: "🗡️",
      rarity: "epic",
      baseStats: { hp: 310, atk: 28, def: 15, spd: 11, crit: 7 },
      growth:    { hp: 42,  atk: 5,  def: 2.5, spd: 0.6, crit: 0.3 },
      bio: "Наследник школы клинка Небесного Рассечения. Сдерживает натиск врагов на передовой."
    },
    shadow_reaper: {
      name: "Юкино Куро",
      role: "Теневой Ассасин",
      icon: "🥷",
      rarity: "rare",
      baseStats: { hp: 215, atk: 40, def: 8, spd: 16, crit: 15 },
      growth:    { hp: 28,  atk: 7.5, def: 1.5, spd: 1.1, crit: 0.6 },
      bio: "Мастер скрытых клинков из клана Ночи. Наносит смертельные криты до того, как враг успеет среагировать."
    },
    astral_mage: {
      name: "Ирэн Повелительница Драконов",
      role: "Архимаг Звёзд",
      icon: "🧙‍♀️",
      rarity: "legendary",
      baseStats: { hp: 235, atk: 48, def: 10, spd: 12, crit: 11 },
      growth:    { hp: 30,  atk: 9.5, def: 2,  spd: 0.8, crit: 0.5 },
      bio: "Повелительница астральной магии, обрушивающая на врагов звездопад чистой энергии."
    }
  }
};

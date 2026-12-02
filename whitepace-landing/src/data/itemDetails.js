// Необязательные данные для страницы предмета (/wiki/:id).
// Любое поле можно не заполнять — соответствующий блок на странице просто не покажется.
//
//   stats   — характеристики для правой колонки (показываются только заданные)
//             speed: 'slow' | 'medium' | 'fast' | 'veryFast'
//   media   — гифка/видео «как применять» (положить файл в public/images/gifs/)
//   gallery — доп. арты (положить в public/images/gallery/); сам спрайт предмета добавляется автоматически
//   recipe  — рецепт крафта: station + ingredients [{ itemId, amount }]
//   related — id предметов для блока «Смотрите также» (если нет — берутся предметы той же категории)
//
// ВАЖНО: числа ниже — временные значения, подставь реальные из игры.

const weapon = (damage, knockback, crit, speed, durability, sell) => ({ damage, knockback, crit, speed, durability, sell });

export const itemDetails = {
  1: { stats: weapon(30, 2, 2, 'slow', 40, 90) },
  2: {
    stats: weapon(45, 6.5, 4, 'medium', 120, 150),
    media: '/images/gifs/BigSword.gif',
    gallery: ['/images/gallery/BigSword-1.png'],
    recipe: { station: 'forge', ingredients: [{ itemId: 12, amount: 1 }, { itemId: 7, amount: 1 }] },
    related: [12, 16, 7, 8],
  },
  3: { stats: weapon(12, 3, 4, 'fast', 80, 20) },
  4: { stats: weapon(38, 5, 6, 'medium', 70, 130) },
  5: {
    stats: weapon(34, 4, 4, 'medium', 60, 110),
    media: '/images/gifs/FIREAXE.gif',
    recipe: { station: 'forge', ingredients: [{ itemId: 6, amount: 1 }, { itemId: 30, amount: 3 }] },
  },
  6: { stats: weapon(18, 4, 4, 'fast', 90, 35) },
  7: { stats: weapon(40, 5, 4, 'medium', 100, 120) },
  8: { stats: weapon(55, 9, 2, 'slow', 150, 140) },
  9: { stats: weapon(50, 8, 3, 'medium', 130, 160) },
  10: { stats: weapon(36, 4, 8, 'medium', 50, 200) },
  11: { stats: weapon(8, 1.5, 6, 'veryFast', 70, 10) },
  12: { stats: weapon(32, 4, 4, 'fast', 90, 70) },
  13: { stats: weapon(10, 4, 2, 'medium', 30, 5) },
  14: { stats: weapon(14, 3, 3, 'medium', 110, 40) },
  15: { stats: { damage: 22, knockback: 2, crit: 5, speed: 'medium', durability: 12, sell: 100 } },
  16: { stats: weapon(26, 1, 12, 'veryFast', 60, 90) },
  17: { stats: weapon(6, 2, 2, 'medium', 20, 3) },
  18: { stats: weapon(16, 7, 1, 'slow', 25, 8) },

  // броня
  19: { stats: { defense: 3, sell: 40 } },
  20: { stats: { defense: 9, sell: 220 }, related: [23, 25] },
  21: { stats: { defense: 4, sell: 50 } },
  22: { stats: { defense: 2, sell: 15 } },
  23: { stats: { defense: 6, sell: 120 } },
  24: { stats: { defense: 5, sell: 90 } },
  25: { stats: { defense: 7, sell: 150 } },
  26: { stats: { defense: 1, sell: 10 } },

  // утилиты
  27: { stats: { duration: '20 s', sell: 60 } },
  28: { stats: { radius: 6, sell: 12 } },
  29: { stats: { radius: 4, duration: '120 s', sell: 6 } },
  30: { stats: { radius: 5, duration: '90 s', sell: 4 } },
  31: { stats: { sell: 1 } },

  // враги
  32: { stats: { health: 400, damage: 25 } },
  33: { stats: { health: 120, damage: 15, knockback: 8 } },
  34: { stats: { health: 90, damage: 10 } },
  35: { stats: { health: 160, damage: 30 } },
  36: { stats: { health: 220, damage: 20 } },
  37: { stats: { health: 40, damage: 8 } },
  38: { stats: { health: 25, damage: 6 } },

  // персонажи
  39: { stats: { health: 100 }, gallery: ['/images/gallery/Elizabeth-1.png', '/images/gallery/Elizabeth-2.png'], related: [40] },
  40: { stats: { health: 60 }, gallery: ['/images/gallery/ElizabethSmall-1.png'], related: [39] },
};

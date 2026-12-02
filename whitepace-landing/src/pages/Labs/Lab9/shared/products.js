// Данные для лабораторной №9.
// 20 «живых» товаров + генерация 1000 штук для дополнительного задания.

export const CATEGORIES = ['Все', 'Электроника', 'Книги', 'Одежда', 'Дом', 'Спорт'];

const BASE_PRODUCTS = [
  { id: 1, name: 'Смартфон Nova X', category: 'Электроника', price: 45990, rating: 4.6 },
  { id: 2, name: 'Наушники AirBeat', category: 'Электроника', price: 7990, rating: 4.3 },
  { id: 3, name: 'Ноутбук ProBook 15', category: 'Электроника', price: 89990, rating: 4.7 },
  { id: 4, name: 'Умные часы FitWatch', category: 'Электроника', price: 12990, rating: 4.1 },
  { id: 5, name: 'Роман «Тихий дом»', category: 'Книги', price: 690, rating: 4.4 },
  { id: 6, name: 'Учебник JavaScript', category: 'Книги', price: 1890, rating: 4.8 },
  { id: 7, name: 'Сборник рассказов', category: 'Книги', price: 450, rating: 3.9 },
  { id: 8, name: 'Энциклопедия космоса', category: 'Книги', price: 2490, rating: 4.5 },
  { id: 9, name: 'Куртка зимняя', category: 'Одежда', price: 8900, rating: 4.2 },
  { id: 10, name: 'Джинсы классические', category: 'Одежда', price: 3490, rating: 4.0 },
  { id: 11, name: 'Футболка базовая', category: 'Одежда', price: 990, rating: 3.8 },
  { id: 12, name: 'Кроссовки RunFast', category: 'Одежда', price: 5990, rating: 4.5 },
  { id: 13, name: 'Настольная лампа', category: 'Дом', price: 1590, rating: 4.2 },
  { id: 14, name: 'Набор посуды', category: 'Дом', price: 3290, rating: 4.4 },
  { id: 15, name: 'Плед флисовый', category: 'Дом', price: 1290, rating: 4.6 },
  { id: 16, name: 'Робот-пылесос CleanBot', category: 'Дом', price: 21990, rating: 4.3 },
  { id: 17, name: 'Гантели 2×5 кг', category: 'Спорт', price: 2790, rating: 4.1 },
  { id: 18, name: 'Коврик для йоги', category: 'Спорт', price: 1190, rating: 4.7 },
  { id: 19, name: 'Велосипед Trail 29', category: 'Спорт', price: 34990, rating: 4.4 },
  { id: 20, name: 'Скакалка скоростная', category: 'Спорт', price: 390, rating: 3.7 },
];

export const products20 = BASE_PRODUCTS;

// Детерминированный «псевдослучайный» генератор: список одинаков при каждом запуске
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const ADJECTIVES = ['Мини', 'Макси', 'Pro', 'Lite', 'Ultra', 'Smart', 'Эко', 'Классик'];

function generateProducts(count) {
  const rnd = seededRandom(42);
  const realCategories = CATEGORIES.slice(1);
  return Array.from({ length: count }, (_, i) => {
    const base = BASE_PRODUCTS[i % BASE_PRODUCTS.length];
    const adj = ADJECTIVES[Math.floor(rnd() * ADJECTIVES.length)];
    return {
      id: i + 1,
      name: `${base.name} ${adj} #${i + 1}`,
      category: realCategories[Math.floor(rnd() * realCategories.length)],
      price: Math.round(300 + rnd() * 90000),
      rating: Math.round((3 + rnd() * 2) * 10) / 10,
    };
  });
}

export const products1000 = generateProducts(1000);

export const SORT_OPTIONS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'rating', label: 'Рейтинг: сначала высокий' },
];

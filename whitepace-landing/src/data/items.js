export const categories = ['Все', 'Оружие', 'Броня', 'Боссы'];

export const items = [
  { id: 1, title: 'Ржавый меч', description: 'Стартовое оружие. Быстрые удары, малый урон.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Sword', price: 40, rating: 3.4, reviewsCount: 58, category: 'Оружие', badgeLabel: 'Обычный', badgeColor: 'green', isLocked: false },
  { id: 2, title: 'Клинок теней', description: 'Наносит двойной урон из невидимости.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Shadow', price: 520, rating: 4.7, reviewsCount: 134, category: 'Оружие', badgeLabel: 'Редкий', badgeColor: 'yellow', isLocked: false },
  { id: 3, title: 'Щит стража', description: 'Блокирует снаряды, замедляет движение.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Shield', price: 260, rating: 4.1, reviewsCount: 76, category: 'Броня', badgeLabel: 'Необычный', badgeColor: 'green', isLocked: false },
  { id: 4, title: 'Плащ глубин', description: 'Открывает доступ к подводным зонам.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Cloak', price: 900, rating: 4.9, reviewsCount: 201, category: 'Броня', badgeLabel: 'Легендарный', badgeColor: 'red', isLocked: true },
  { id: 5, title: 'Король Глубин', description: 'Финальный босс подземелья. Три фазы боя.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Boss', price: null, rating: 4.5, reviewsCount: 312, category: 'Боссы', badgeLabel: 'Сложный', badgeColor: 'red', isLocked: false },
  { id: 6, title: 'Хранитель шахт', description: 'Мини-босс первой зоны, учит уклонению.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Guard', price: null, rating: 3.8, reviewsCount: 97, category: 'Боссы', badgeLabel: 'Лёгкий', badgeColor: 'green', isLocked: false },
  { id: 7, title: 'Шахтёрская кирка', description: 'Подходит и для боя, и для разбора завалов.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Pickaxe', price: 120, rating: 3.6, reviewsCount: 44, category: 'Оружие', badgeLabel: 'Обычный', badgeColor: 'green', isLocked: false },
  { id: 8, title: 'Арбалет механика', description: 'Стреляет болтами с задержкой, пробивает броню.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Crossbow', price: 340, rating: 4.2, reviewsCount: 88, category: 'Оружие', badgeLabel: 'Необычный', badgeColor: 'green', isLocked: false },
  { id: 9, title: 'Кислотный кнут', description: 'Оставляет лужи кислоты, которые наносят урон со временем.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Whip', price: 610, rating: 4.4, reviewsCount: 119, category: 'Оружие', badgeLabel: 'Редкий', badgeColor: 'yellow', isLocked: false },
  { id: 10, title: 'Шлем смотрителя', description: 'Лёгкий шлем, чуть снижает урон от падения.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Helmet', price: 180, rating: 3.9, reviewsCount: 51, category: 'Броня', badgeLabel: 'Обычный', badgeColor: 'green', isLocked: false },
  { id: 11, title: 'Кираса из лома', description: 'Тяжёлая броня, сделанная из обломков машин.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Cuirass', price: 430, rating: 4.0, reviewsCount: 67, category: 'Броня', badgeLabel: 'Необычный', badgeColor: 'green', isLocked: false },
  { id: 12, title: 'Мантия бездны', description: 'Повышает скорость рывка в тёмных зонах.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Mantle', price: 780, rating: 4.6, reviewsCount: 143, category: 'Броня', badgeLabel: 'Редкий', badgeColor: 'yellow', isLocked: false },
  { id: 13, title: 'Грибной тиран', description: 'Босс грибных пещер, призывает споры и мелких существ.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Tyrant', price: null, rating: 4.2, reviewsCount: 156, category: 'Боссы', badgeLabel: 'Средний', badgeColor: 'yellow', isLocked: false },
  { id: 14, title: 'Ржавая королева', description: 'Босс ржавого города, управляет армией роботов.', imageUrl: 'https://placehold.co/400x240/3a3150/ece6d8?text=Queen', price: null, rating: 4.8, reviewsCount: 274, category: 'Боссы', badgeLabel: 'Сложный', badgeColor: 'red', isLocked: false },
];

export const sortOptions = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'rating-desc', label: 'Рейтинг: сначала высокий' },
  { value: 'rating-asc', label: 'Рейтинг: сначала низкий' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'title-asc', label: 'Название: А → Я' },
];

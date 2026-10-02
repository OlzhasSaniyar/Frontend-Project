import { items, categories } from '../data/items';

const DELAY_MS = 600;

export function fetchItems({ category, query }, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const q = query.trim().toLowerCase();
      const result = items.filter((i) => {
        const matchesCategory = category === categories[0] || i.category === category;
        return matchesCategory && i.title.toLowerCase().includes(q);
      });
      resolve(result);
    }, DELAY_MS);

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Запрос отменён', 'AbortError'));
    });
  });
}

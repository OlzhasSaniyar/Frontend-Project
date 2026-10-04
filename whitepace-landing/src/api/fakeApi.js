import { items, categories } from '../data/items';
import { contentTexts } from '../localization';
import { withTexts } from '../utils/localize';

const DELAY_MS = 200;

export function fetchItems({ category, query, language }, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const q = query.trim().toLowerCase();
      const result = withTexts(items, contentTexts[language].items).filter((i) => {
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

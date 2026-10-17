// link — куда ведёт пункт. Внутренние адреса работают через <Link>.
const withLinks = (ids, link) => ids.map((id) => ({ id, link: typeof link === 'function' ? link(id) : link }));

export const guides = [
  ...withLinks([1, 2, 3], '/about'),
  { id: 4, link: '/catalog?category=weapon' },
  ...withLinks([5, 6, 7, 8], '/catalog'),
];
export const locations = withLinks([1, 2, 3, 4, 5, 6], '/about');
export const mechanics = withLinks([1, 2, 3, 4, 5, 6, 7, 8], '/about');
// первые два персонажа — страницы предметов 39 и 40
export const npcs = [
  { id: 1, link: '/item/39' },
  { id: 2, link: '/item/40' },
  ...withLinks([3, 4, 5, 6], '/catalog?category=character'),
];
// враги — страницы предметов 32..38
export const bosses = withLinks([1, 2, 3, 4, 5, 6, 7], (id) => `/item/${31 + id}`);

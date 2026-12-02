const withLinks = (ids, link) => ids.map((id) => ({ id, link: typeof link === 'function' ? link(id) : link }));

export const guides = [
  ...withLinks([1, 2, 3], '/about'),
  { id: 4, link: '/wiki?category=weapon' },
  ...withLinks([5, 6, 7, 8], '/wiki'),
];
export const locations = withLinks([1, 2, 3, 4, 5, 6], '/about');
export const mechanics = withLinks([1, 2, 3, 4, 5, 6, 7, 8], '/about');
export const npcs = [
  { id: 1, link: '/wiki/39' },
  { id: 2, link: '/wiki/40' },
  ...withLinks([3, 4, 5, 6], '/wiki?category=character'),
];
export const bosses = withLinks([1, 2, 3, 4, 5, 6, 7], (id) => `/wiki/${31 + id}`);

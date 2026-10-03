export function sortItems(list, sortBy, locale) {
  const sorted = [...list];
  if (sortBy === 'title-asc') return sorted.sort((a, b) => a.title.localeCompare(b.title, locale));
  if (sortBy === 'rating-desc') return sorted.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'rating-asc') return sorted.sort((a, b) => a.rating - b.rating);
  return sorted;
}

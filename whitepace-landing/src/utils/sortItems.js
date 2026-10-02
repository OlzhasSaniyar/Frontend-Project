export function sortItems(list, sortBy, locale) {
  const sorted = [...list];
  if (sortBy === 'title-asc') return sorted.sort((a, b) => a.title.localeCompare(b.title, locale));
  if (sortBy === 'rating-desc') return sorted.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'rating-asc') return sorted.sort((a, b) => a.rating - b.rating);
  if (sortBy === 'price-asc' || sortBy === 'price-desc') {
    const direction = sortBy === 'price-asc' ? 1 : -1;
    return sorted.sort((a, b) => {
      if (a.price === null && b.price === null) return 0;
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return (a.price - b.price) * direction;
    });
  }
  return sorted;
}

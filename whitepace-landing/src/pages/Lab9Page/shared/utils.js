export function filterAndSort(threads, { query, tag, sortBy }) {
  const q = query.trim().toLowerCase();
  const filtered = threads.filter(
    (t) => (tag === 'Все' || t.tag === tag) && t.title.toLowerCase().includes(q)
  );
  const sorted = [...filtered];
  if (sortBy === 'replies-desc') sorted.sort((a, b) => b.replies - a.replies);
  if (sortBy === 'replies-asc') sorted.sort((a, b) => a.replies - b.replies);
  if (sortBy === 'likes') sorted.sort((a, b) => b.likes - a.likes);
  return sorted;
}

export const calculateSomething = (threads) => {
  let acc = 0;
  for (let i = 0; i < 6_000_000; i += 1) {
    acc += Math.sqrt(i) * Math.sin(i);
  }
  const base = threads.reduce((sum, t) => sum + Math.log10(t.replies + 10) * (1 + t.likes / 10), 0);
  return Math.round((base + (acc % 1)) * 100) / 100;
};

export function average(list, key) {
  if (list.length === 0) return 0;
  return list.reduce((sum, item) => sum + item[key], 0) / list.length;
}

const NAME_COLORS = ['#f47fff', '#57f287', '#fee75c', '#eb459e', '#00a8fc', '#ff7a59', '#9b84ee', '#3ba55d'];
export function nameColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) % 997;
  return NAME_COLORS[h % NAME_COLORS.length];
}

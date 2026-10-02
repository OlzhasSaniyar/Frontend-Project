export function format(template, values = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (key in values ? values[key] : `{${key}}`));
}

export function withLabels(list, labels, field = 'label') {
  return list.map((item) => ({ ...item, [field]: labels[item.id] }));
}

export function withTexts(list, texts) {
  return list.map((item) => ({ ...item, ...texts[item.id] }));
}

export function formatDate(value, locale) {
  const date = value.length === 10 ? new Date(`${value}T12:00:00`) : new Date(value);
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }).replace(' г.', '');
}

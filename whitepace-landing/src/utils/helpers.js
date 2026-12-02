import { format } from './localize';

export function formatPrice(value, locale) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'KZT', maximumFractionDigits: 0 }).format(value);
}

export function pickText(text, language) {
  if (!text || typeof text === 'string') return text ?? '';
  return text[language] ?? text.ru ?? '';
}

export function requestErrorText(error, t) {
  if (!error) return '';
  if (error.status === 404) return t.notFound;
  if (error.status) return format(t.serverError, { status: error.status });
  return t.networkError;
}

export function createId(prefix = 'f') {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

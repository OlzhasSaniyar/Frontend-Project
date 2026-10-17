import uiRu from './ui/ru';
import uiEn from './ui/en';
import contentRu from './content/ru';
import contentEn from './content/en';
import detailsRu from './content/details.ru';
import detailsEn from './content/details.en';

export const DEFAULT_LANGUAGE = 'ru';

export const languages = [
  { code: 'ru', label: 'Русский', short: 'RU', locale: 'ru-RU' },
  { code: 'en', label: 'English', short: 'EN', locale: 'en-US' },
];

export const uiTexts = { ru: uiRu, en: uiEn };

export const contentTexts = {
  ru: { ...contentRu, details: detailsRu },
  en: { ...contentEn, details: detailsEn },
};

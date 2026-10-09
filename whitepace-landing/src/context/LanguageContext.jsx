import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { languages, uiTexts, contentTexts, DEFAULT_LANGUAGE } from '../localization';

const LanguageContext = createContext(null);

const getInitialLanguage = () => {
  const saved = localStorage.getItem('language');
  return saved && uiTexts[saved] ? saved : DEFAULT_LANGUAGE;
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (code) => {
    setLanguage(code);
    localStorage.setItem('language', code);
  };

  const value = {
    language,
    changeLanguage,
    languages,
    ui: uiTexts[language],
    content: contentTexts[language],
    locale: languages.find((l) => l.code === language).locale,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

LanguageProvider.propTypes = { children: PropTypes.node };

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage нужно вызывать внутри LanguageProvider');
  return ctx;
}

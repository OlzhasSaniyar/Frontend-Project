import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from './LanguageContext';
import { useToast } from './ToastContext';
import { readJson } from '../utils/storage';
import { format } from '../utils/localize';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { ui } = useLanguage();
  const { showToast } = useToast();
  const [favoriteIds, setFavoriteIds] = useState(() => readJson('favorites', []));

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const isFavorite = (id) => favoriteIds.includes(id);

  const toggleFavorite = (item) => {
    const wasFavorite = isFavorite(item.id);
    setFavoriteIds(wasFavorite ? favoriteIds.filter((id) => id !== item.id) : [...favoriteIds, item.id]);
    showToast(format(wasFavorite ? ui.toast.removed : ui.toast.added, { title: item.title }));
  };

  const value = { favoriteIds, favoritesCount: favoriteIds.length, isFavorite, toggleFavorite };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

FavoritesProvider.propTypes = { children: PropTypes.node };

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites нужно вызывать внутри FavoritesProvider');
  return ctx;
}

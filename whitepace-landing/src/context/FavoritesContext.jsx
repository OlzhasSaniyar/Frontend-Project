import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';
import { useToast } from './ToastContext';
import useLocalStorage from '../hooks/useLocalStorage';
import { favoritesApi } from '../services/api';
import { format } from '../utils/localize';

const FavoritesContext = createContext(null);

const sameFavorite = (a, b) => a.kind === b.kind && a.refId === b.refId;

const isValidFavorite = (f) => f !== null && typeof f === 'object' && typeof f.kind === 'string';

export function FavoritesProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const { ui } = useLanguage();
  const { showToast } = useToast();
  const [storedGuest, setGuestFavorites] = useLocalStorage('favorites', []);
  const [serverFavorites, setServerFavorites] = useState([]);
  const userId = user?.id ?? null;

  useEffect(() => {
    if (userId === null) return undefined;
    const controller = new AbortController();
    favoritesApi
      .list(controller.signal)
      .then(setServerFavorites)
      .catch(() => {});
    return () => controller.abort();
  }, [userId]);

  const guestFavorites = useMemo(() => (Array.isArray(storedGuest) ? storedGuest.filter(isValidFavorite) : []), [storedGuest]);
  const favorites = isAuthenticated ? serverFavorites : guestFavorites;
  const setFavorites = isAuthenticated ? setServerFavorites : setGuestFavorites;

  const isFavorite = useCallback((kind, refId) => favorites.some((f) => sameFavorite(f, { kind, refId })), [favorites]);

  const toggleFavorite = useCallback(
    (kind, refId, title) => {
      const target = { kind, refId };
      const wasFavorite = favorites.some((f) => sameFavorite(f, target));
      const apply = (shouldRemove) => (prev) =>
        shouldRemove ? prev.filter((f) => !sameFavorite(f, target)) : [...prev.filter((f) => !sameFavorite(f, target)), target];

      setFavorites(apply(wasFavorite));
      showToast(format(wasFavorite ? ui.toast.removed : ui.toast.added, { title }));

      if (!isAuthenticated) return;
      const call = wasFavorite ? favoritesApi.remove(kind, refId) : favoritesApi.add(kind, refId);
      call.catch(() => {
        setFavorites(apply(!wasFavorite));
        showToast(ui.toast.syncError);
      });
    },
    [favorites, setFavorites, isAuthenticated, showToast, ui]
  );

  const value = useMemo(() => {
    const idsOf = (kind) => favorites.filter((f) => f.kind === kind).map((f) => f.refId);
    return {
      favorites,
      productIds: idsOf('product'),
      itemIds: idsOf('item'),
      favoritesCount: favorites.length,
      isFavorite,
      toggleFavorite,
    };
  }, [favorites, isFavorite, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

FavoritesProvider.propTypes = { children: PropTypes.node };

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites нужно вызывать внутри FavoritesProvider');
  return ctx;
}

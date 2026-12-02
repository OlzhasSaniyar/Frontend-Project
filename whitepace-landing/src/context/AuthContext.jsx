import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from './LanguageContext';
import { useToast } from './ToastContext';
import { authApi, tokenStorage } from '../services/api';
import { makeAvatar } from '../utils/avatar';
import { format } from '../utils/localize';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { ui } = useLanguage();
  const { showToast } = useToast();
  const [storedUser, setStoredUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => tokenStorage.get() !== null);

  useEffect(() => {
    if (!tokenStorage.get()) return undefined;
    const controller = new AbortController();
    authApi
      .me(controller.signal)
      .then(setStoredUser)
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (err.status === 401) tokenStorage.clear();
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  const user = useMemo(() => {
    if (!storedUser) return null;
    const roles = storedUser.roles ?? [];
    const role = roles.length > 0 ? roles.map((key) => ui.register.roles[key] ?? key).join(', ') : ui.auth.defaultRole;
    return { ...storedUser, role, avatarUrl: makeAvatar(storedUser.name) };
  }, [storedUser, ui]);

  const startSession = useCallback(
    ({ token, user: nextUser }, remember = true) => {
      tokenStorage.set(token, remember);
      setStoredUser(nextUser);
      showToast(format(ui.toast.welcome, { name: nextUser.name }));
      return nextUser;
    },
    [showToast, ui]
  );

  const login = useCallback(
    async (email, password, remember = true) => startSession(await authApi.login(email, password), remember),
    [startSession]
  );

  const register = useCallback(async (data) => startSession(await authApi.register(data)), [startSession]);

  const updateProfile = useCallback(async (data) => {
    const nextUser = await authApi.updateProfile(data);
    setStoredUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setStoredUser(null);
    showToast(ui.toast.loggedOut);
  }, [showToast, ui]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isAdmin: Boolean(user?.isAdmin),
      isLoading,
      login,
      register,
      logout,
      updateProfile,
    }),
    [user, isLoading, login, register, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = { children: PropTypes.node };

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth нужно вызывать внутри AuthProvider');
  return ctx;
}

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from './LanguageContext';
import { useToast } from './ToastContext';
import { readJson } from '../utils/storage';
import { makeAvatar } from '../utils/avatar';
import { format } from '../utils/localize';

const SESSION_CHECK_DELAY_MS = 400;

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { ui } = useLanguage();
  const { showToast } = useToast();
  const [storedUser, setStoredUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authMode, setAuthMode] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStoredUser(readJson('user', null));
      setIsLoading(false);
    }, SESSION_CHECK_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const user = useMemo(() => (storedUser ? { ...storedUser, role: ui.auth.defaultRole } : null), [storedUser, ui]);

  const openAuth = useCallback((mode) => setAuthMode(mode), []);
  const closeAuth = useCallback(() => setAuthMode(null), []);

  const login = ({ name, email }) => {
    const displayName = name || email.split('@')[0];
    const nextUser = { name: displayName, email, avatarUrl: makeAvatar(displayName) };
    setStoredUser(nextUser);
    localStorage.setItem('user', JSON.stringify(nextUser));
    setAuthMode(null);
    showToast(format(ui.toast.welcome, { name: displayName }));
  };

  const updateProfile = ({ name }) => {
    const nextUser = { ...storedUser, name, avatarUrl: makeAvatar(name) };
    setStoredUser(nextUser);
    localStorage.setItem('user', JSON.stringify(nextUser));
  };

  const logout = () => {
    setStoredUser(null);
    localStorage.removeItem('user');
    showToast(ui.toast.loggedOut);
  };

  const value = { user, isAuthenticated: user !== null, isLoading, authMode, openAuth, closeAuth, login, logout, updateProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = { children: PropTypes.node };

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth нужно вызывать внутри AuthProvider');
  return ctx;
}

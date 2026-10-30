import { createContext, useContext, useState, useEffect, useMemo } from 'react';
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setStoredUser(readJson('user', null));
      setIsLoading(false);
    }, SESSION_CHECK_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const user = useMemo(() => {
    if (!storedUser) return null;
    const roles = storedUser.roles || [];
    const role = roles.length > 0 ? roles.map((key) => ui.register.roles[key]).join(', ') : ui.auth.defaultRole;
    return { ...storedUser, role };
  }, [storedUser, ui]);

  const login = ({ name, email, roles }) => {
    const displayName = name || email.split('@')[0];
    const nextUser = { name: displayName, email, avatarUrl: makeAvatar(displayName), roles: roles || [] };
    setStoredUser(nextUser);
    localStorage.setItem('user', JSON.stringify(nextUser));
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

  const value = { user, isAuthenticated: user !== null, isLoading, login, logout, updateProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = { children: PropTypes.node };

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth нужно вызывать внутри AuthProvider');
  return ctx;
}

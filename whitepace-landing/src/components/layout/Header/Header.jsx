import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../../ui/Logo/Logo';
import Button from '../../ui/Button/Button';
import Navigation from '../Navigation/Navigation';
import UserProfile from '../UserProfile/UserProfile';
import LanguageSwitcher from '../../ui/LanguageSwitcher/LanguageSwitcher';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useFavorites } from '../../../context/FavoritesContext';
import { useLanguage } from '../../../context/LanguageContext';
import { navItems, logo, logoDark } from '../../../data/site';
import { withLabels } from '../../../utils/localize';
import './Header.css';

const MOBILE_BREAKPOINT = 768;

function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isLoading, logout } = useAuth();
  const { favoritesCount } = useFavorites();
  const { language, changeLanguage, languages, ui: t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile) setIsMenuOpen(false);
  }, [isMobile]);

  const currentLogo = isDarkMode ? logoDark : logo;

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" aria-label={t.header.home}>
          <Logo src={currentLogo.src} altText={currentLogo.altText} width={currentLogo.width} height={currentLogo.height} />
        </Link>
        {(!isMobile || isMenuOpen) && (
          <Navigation navItems={withLabels(navItems, t.nav)} isMobile={isMobile} onNavigate={() => setIsMenuOpen(false)} />
        )}
        <div className="header__actions">
          <Link className="header__favorites" to="/profile/favorites" title={t.header.favorites}>
            ♥ {favoritesCount}
          </Link>
          <Button text={isDarkMode ? t.header.themeLight : t.header.themeDark} variant="secondary" onClick={toggleTheme} />
          <LanguageSwitcher languages={languages} value={language} onChange={changeLanguage} label={t.header.language} />
          {!isLoading && (user ? (
            <>
              <UserProfile user={user} t={t.user} />
              <Button text={t.header.logout} variant="outline" onClick={logout} />
            </>
          ) : (
            <>
              <Button text={t.header.login} variant="outline" onClick={() => navigate('/login', { state: { from: location } })} />
              <Button text={t.header.register} onClick={() => navigate('/register')} />
            </>
          ))}
          {isMobile && (
            <button className="header__burger" aria-expanded={isMenuOpen} aria-label={t.header.menu} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? '✕' : '☰'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;

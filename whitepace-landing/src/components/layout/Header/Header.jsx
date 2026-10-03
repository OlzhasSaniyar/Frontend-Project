import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Logo from '../../ui/Logo/Logo';
import Button from '../../ui/Button/Button';
import Navigation from '../Navigation/Navigation';
import UserProfile from '../UserProfile/UserProfile';
import LanguageSwitcher from '../../ui/LanguageSwitcher/LanguageSwitcher';
import './Header.css';

const MOBILE_BREAKPOINT = 768;

function Header({ logo, navItems, user, buttonText, registerButtonText, isDarkMode, onToggleTheme, favoritesCount, languages, language, onLanguageChange, onLoginClick, onRegisterClick, onLogout, t }) {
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

  return (
    <header className="header">
      <div className="header__inner">
        <Logo src={logo.src} altText={logo.altText} width={logo.width} height={logo.height} />
        {(!isMobile || isMenuOpen) && <Navigation navItems={navItems} isMobile={isMobile} />}
        <div className="header__actions">
          <span className="header__favorites" title={t.header.favorites}>
            ♥ {favoritesCount}
          </span>
          <Button text={isDarkMode ? t.header.themeLight : t.header.themeDark} variant="secondary" onClick={onToggleTheme} />
          <LanguageSwitcher languages={languages} value={language} onChange={onLanguageChange} label={t.header.language} />
          {user ? (
            <>
              <UserProfile user={user} t={t.user} />
              <Button text={t.header.logout} variant="outline" onClick={onLogout} />
            </>
          ) : (
            <>
              <Button text={buttonText} variant="outline" onClick={onLoginClick} />
              <Button text={registerButtonText} onClick={onRegisterClick} />
            </>
          )}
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

Header.propTypes = {
  logo: PropTypes.shape({
    src: PropTypes.string.isRequired,
    altText: PropTypes.string.isRequired,
    width: PropTypes.number,
    height: PropTypes.number,
  }).isRequired,
  navItems: PropTypes.array.isRequired,
  user: PropTypes.object,
  buttonText: PropTypes.string.isRequired,
  registerButtonText: PropTypes.string.isRequired,
  isDarkMode: PropTypes.bool.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
  favoritesCount: PropTypes.number.isRequired,
  languages: PropTypes.array.isRequired,
  language: PropTypes.string.isRequired,
  onLanguageChange: PropTypes.func.isRequired,
  onLoginClick: PropTypes.func.isRequired,
  onRegisterClick: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default Header;

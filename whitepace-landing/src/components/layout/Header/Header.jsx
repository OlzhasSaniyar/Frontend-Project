import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../../common/Logo/Logo';
import Button from '../../common/Button/Button';
import LanguageSwitcher from '../../common/LanguageSwitcher/LanguageSwitcher';
import Navigation from '../Navigation/Navigation';
import UserProfile from '../UserProfile/UserProfile';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';
import { useFavorites } from '../../../context/FavoritesContext';
import { useLanguage } from '../../../context/LanguageContext';
import { navItems, logo, logoDark } from '../../../data/site';
import { withLabels } from '../../../utils/localize';
import './Header.css';

const MOBILE_BREAKPOINT = 900;

function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isLoading, logout } = useAuth();
  const { favoritesCount } = useFavorites();
  const { count: cartCount } = useCart();
  const { language, changeLanguage, languages, ui: t } = useLanguage();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < MOBILE_BREAKPOINT);
  const [isMenuToggled, setIsMenuToggled] = useState(false);
  const isMenuOpen = isMobile && isMenuToggled;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentLogo = isDarkMode ? logoDark : logo;

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" aria-label={t.header.home}>
          <Logo src={currentLogo.src} altText={currentLogo.altText} width={currentLogo.width} height={currentLogo.height} />
        </Link>
        {(!isMobile || isMenuOpen) && (
          <Navigation navItems={withLabels(navItems, t.nav)} isMobile={isMobile} onNavigate={() => setIsMenuToggled(false)} />
        )}
        <div className="header__actions">
          <Link className="header__counter" to="/favorites" title={t.header.favorites} aria-label={`${t.header.favorites}: ${favoritesCount}`}>
            ♥ {favoritesCount}
          </Link>
          <Link className="header__counter" to="/cart" title={t.header.cart} aria-label={`${t.header.cart}: ${cartCount}`} data-testid="cart-link">
            🛒 {cartCount}
          </Link>
          <Button variant="secondary" size="small" onClick={toggleTheme}>
            {isDarkMode ? t.header.themeLight : t.header.themeDark}
          </Button>
          <LanguageSwitcher languages={languages} value={language} onChange={changeLanguage} label={t.header.language} />
          {!isLoading &&
            (user ? (
              <>
                <UserProfile user={user} t={t.user} />
                <Button variant="outline" size="small" onClick={logout}>
                  {t.header.logout}
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" size="small" to="/login" state={{ from: location }}>
                  {t.header.login}
                </Button>
                <Button size="small" to="/register">
                  {t.header.register}
                </Button>
              </>
            ))}
          {isMobile && (
            <button type="button" className="header__burger" aria-expanded={isMenuOpen} aria-label={t.header.menu} onClick={() => setIsMenuToggled(!isMenuToggled)}>
              {isMenuOpen ? '✕' : '☰'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;

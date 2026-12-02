import PropTypes from 'prop-types';
import { LanguageProvider } from './LanguageContext';
import { ToastProvider } from './ToastContext';
import { ThemeProvider } from './ThemeContext';
import { AuthProvider } from './AuthContext';
import { FavoritesProvider } from './FavoritesContext';
import { CartProvider } from './CartContext';

function AppProviders({ children }) {
  return (
    <LanguageProvider>
      <ToastProvider>
        <ThemeProvider>
          <AuthProvider>
            <FavoritesProvider>
              <CartProvider>{children}</CartProvider>
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}

AppProviders.propTypes = { children: PropTypes.node };

export default AppProviders;

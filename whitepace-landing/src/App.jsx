import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <ThemeProvider>
          <AuthProvider>
            <FavoritesProvider>
              <AppRoutes />
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}

export default App;

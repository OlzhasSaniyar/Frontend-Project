import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AppContent from './AppContent';

function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <ThemeProvider>
          <AuthProvider>
            <FavoritesProvider>
              <AppContent />
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}

export default App;

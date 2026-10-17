import PropTypes from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

// Пускает дальше только авторизованного пользователя,
// остальных отправляет на /login и запоминает, куда они шли (state.from)
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const { ui } = useLanguage();
  const location = useLocation();

  if (isLoading) return <p className="page-status">{ui.protectedRoute.checking}</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

ProtectedRoute.propTypes = { children: PropTypes.node.isRequired };

export default ProtectedRoute;

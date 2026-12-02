import PropTypes from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';
import Loader from '../components/common/Loader/Loader';
import NotFoundPage from '../pages/NotFound/NotFoundPage';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const { ui } = useLanguage();
  const location = useLocation();

  if (isLoading) return <Loader label={ui.protectedRoute.checking} />;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
  if (requireAdmin && !isAdmin) return <NotFoundPage />;
  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  requireAdmin: PropTypes.bool,
};

export default ProtectedRoute;

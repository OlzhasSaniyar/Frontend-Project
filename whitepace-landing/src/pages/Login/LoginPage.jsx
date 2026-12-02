import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Panel from '../../components/common/Panel/Panel';
import LoginForm from '../../components/forms/LoginForm/LoginForm';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import './LoginPage.css';

function LoginPage() {
  const { ui } = useLanguage();
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const target = from ? `${from.pathname}${from.search}` : '/';

  useDocumentTitle(ui.login.pageTitle);

  const handleSubmit = async ({ email, password, remember }) => {
    await login(email, password, remember);
    navigate(target, { replace: true });
  };

  if (!isLoading && isAuthenticated) return <Navigate to={target} replace />;

  return (
    <div className="login-page">
      <Panel title={ui.login.title} subtitle={from ? ui.login.subtitle : ui.login.plainSubtitle} span={12}>
        <LoginForm onSubmit={handleSubmit} t={ui.auth} />
        <Link className="auth__switch" to="/register" state={location.state}>
          {ui.auth.toRegister}
        </Link>
      </Panel>
    </div>
  );
}

export default LoginPage;

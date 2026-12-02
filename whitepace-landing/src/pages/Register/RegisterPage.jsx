import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Panel from '../../components/common/Panel/Panel';
import RegisterForm from '../../components/forms/RegisterForm/RegisterForm';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import './RegisterPage.css';

function RegisterPage() {
  const { ui } = useLanguage();
  const { register, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const target = from ? `${from.pathname}${from.search}` : '/profile';
  const t = ui.register;

  useDocumentTitle(t.pageTitle);

  const handleRegister = async (data) => {
    await register(data);
    navigate(target, { replace: true });
  };

  if (!isLoading && isAuthenticated) return <Navigate to={target} replace />;

  return (
    <div className="register-page">
      <Panel title={t.title} subtitle={t.subtitle} span={12}>
        <RegisterForm onRegister={handleRegister} t={t} authT={ui.auth} />
        <Link className="auth__switch register-page__switch" to="/login" state={location.state}>
          {t.toLogin}
        </Link>
      </Panel>
    </div>
  );
}

export default RegisterPage;

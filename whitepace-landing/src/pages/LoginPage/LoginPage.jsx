import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Panel from '../../components/ui/Panel/Panel';
import AuthForm from '../../components/auth/AuthForm/AuthForm';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import './LoginPage.css';

// Сюда ProtectedRoute отправляет неавторизованных. После входа возвращаем туда, куда человек шёл
function LoginPage() {
  const { ui } = useLanguage();
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login');
  const from = location.state?.from;
  const target = from ? `${from.pathname}${from.search}` : '/';

  useEffect(() => {
    document.title = ui.login.pageTitle;
  }, [ui]);

  const handleSubmit = (values) => {
    login(values);
    navigate(target, { replace: true }); // программный переход после отправки формы
  };

  // Уже вошли (например, обновили страницу) — на нужную страницу
  if (!isLoading && isAuthenticated) return <Navigate to={target} replace />;

  return (
    <div className="login-page">
      <Panel title={mode === 'register' ? ui.auth.registerTitle : ui.login.title} subtitle={from ? ui.login.subtitle : ui.login.plainSubtitle} span={12}>
        <AuthForm key={mode} mode={mode} onSubmit={handleSubmit} onSwitchMode={setMode} t={ui.auth} />
      </Panel>
    </div>
  );
}

export default LoginPage;

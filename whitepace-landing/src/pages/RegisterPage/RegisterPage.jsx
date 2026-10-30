import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Panel from '../../components/ui/Panel/Panel';
import RegisterForm from '../../components/auth/RegisterForm/RegisterForm';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import './RegisterPage.css';

function RegisterPage() {
  const { ui } = useLanguage();
  const { login } = useAuth();
  const t = ui.register;

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  return (
    <div className="register-page">
      <Panel title={t.title} subtitle={t.subtitle} span={12}>
        <RegisterForm t={t} onRegister={login} />
        <Link className="register-page__switch" to="/login">{t.toLogin}</Link>
      </Panel>
    </div>
  );
}

export default RegisterPage;

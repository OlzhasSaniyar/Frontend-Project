import Modal from '../../ui/Modal/Modal';
import AuthForm from '../AuthForm/AuthForm';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../context/LanguageContext';

function AuthModal() {
  const { authMode, openAuth, closeAuth, login } = useAuth();
  const { ui } = useLanguage();

  return (
    <Modal
      isOpen={authMode !== null}
      title={authMode === 'register' ? ui.auth.registerTitle : ui.auth.loginTitle}
      onClose={closeAuth}
      t={ui.modal}
    >
      {authMode && <AuthForm key={authMode} mode={authMode} onSubmit={login} onSwitchMode={openAuth} t={ui.auth} />}
    </Modal>
  );
}

export default AuthModal;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button/Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';

const MIN_NAME_LENGTH = 2;

function ProfileSettings() {
  const { user, updateProfile } = useAuth();
  const { ui } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const t = ui.profile.settings;
  const [name, setName] = useState(user.name);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < MIN_NAME_LENGTH) {
      setError(t.error);
      return;
    }
    updateProfile({ name: name.trim() });
    showToast(t.saved);
    navigate('/profile'); // после сохранения возвращаемся в обзор
  };

  return (
    <form className="auth profile-settings" onSubmit={handleSubmit} noValidate>
      <label className="auth__field">
        <span className="auth__label">{t.nameLabel}</span>
        <input
          className={error ? 'auth__input auth__input--error' : 'auth__input'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        {error && <span className="auth__error" role="alert">{error}</span>}
      </label>
      <Button text={t.save} />
    </form>
  );
}

export default ProfileSettings;

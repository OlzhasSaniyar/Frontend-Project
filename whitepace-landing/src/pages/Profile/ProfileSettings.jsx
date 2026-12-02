import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';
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
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name.trim().length < MIN_NAME_LENGTH) {
      setError(t.error);
      return;
    }
    setIsSaving(true);
    try {
      await updateProfile({ name: name.trim() });
      showToast(t.saved);
      navigate('/profile');
    } catch {
      setError(ui.auth.errors.unknown);
      setIsSaving(false);
    }
  };

  return (
    <form className="auth profile-settings" onSubmit={handleSubmit} noValidate>
      <Input
        label={t.nameLabel}
        value={name}
        onChange={(value) => {
          setName(value);
          setError('');
        }}
        error={error}
      />
      <div className="auth__actions">
        <Button type="submit" disabled={isSaving}>
          {t.save}
        </Button>
      </div>
    </form>
  );
}

export default ProfileSettings;

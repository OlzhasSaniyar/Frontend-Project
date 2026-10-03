import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import './AuthForm.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_NAME_LENGTH = 2;
const MIN_PASSWORD_LENGTH = 6;

function AuthForm({ mode, onSubmit, onSwitchMode, t }) {
  const isRegister = mode === 'register';
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => setValues({ ...values, [field]: e.target.value });

  const validate = () => {
    const found = {};
    if (isRegister && values.name.trim().length < MIN_NAME_LENGTH) found.name = t.errors.name;
    if (!EMAIL_PATTERN.test(values.email.trim())) found.email = t.errors.email;
    if (values.password.length < MIN_PASSWORD_LENGTH) found.password = t.errors.password;
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({ name: values.name.trim(), email: values.email.trim() });
  };

  const renderField = (field, label, type, autoComplete) => (
    <label className="auth__field">
      <span className="auth__label">{label}</span>
      <input
        className={errors[field] ? 'auth__input auth__input--error' : 'auth__input'}
        type={type}
        value={values[field]}
        autoComplete={autoComplete}
        aria-invalid={Boolean(errors[field])}
        onChange={handleChange(field)}
      />
      {errors[field] && <span className="auth__error" role="alert">{errors[field]}</span>}
    </label>
  );

  return (
    <form className="auth" onSubmit={handleSubmit} noValidate>
      {isRegister && renderField('name', t.name, 'text', 'name')}
      {renderField('email', t.email, 'email', 'email')}
      {renderField('password', t.password, 'password', isRegister ? 'new-password' : 'current-password')}
      <Button text={isRegister ? t.submitRegister : t.submitLogin} />
      <button type="button" className="auth__switch" onClick={() => onSwitchMode(isRegister ? 'login' : 'register')}>
        {isRegister ? t.toLogin : t.toRegister}
      </button>
      <p className="auth__note">{t.demoNote}</p>
    </form>
  );
}

AuthForm.propTypes = {
  mode: PropTypes.oneOf(['login', 'register']).isRequired,
  onSubmit: PropTypes.func.isRequired,
  onSwitchMode: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default AuthForm;

import { useState } from 'react';
import PropTypes from 'prop-types';
import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import Checkbox from '../../common/Checkbox/Checkbox';
import { EMAIL_PATTERN } from '../../../utils/validation';
import { authErrorText } from '../authErrorText';
import './LoginForm.css';

const MIN_PASSWORD_LENGTH = 6;
const EMPTY = { email: '', password: '', remember: true };

function LoginForm({ onSubmit, t }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = (field) => (value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const found = {};
    if (!EMAIL_PATTERN.test(values.email.trim())) found.email = t.errors.email;
    if (values.password.length < MIN_PASSWORD_LENGTH) found.password = t.errors.password;
    return found;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    setFormError('');
    if (Object.keys(found).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ email: values.email.trim(), password: values.password, remember: values.remember });
    } catch (err) {
      setFormError(authErrorText(err, t));
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(EMPTY);
    setErrors({});
    setFormError('');
  };

  return (
    <form className="auth" onSubmit={handleSubmit} onReset={handleReset} noValidate>
      <Input label={t.email} type="email" name="email" autoComplete="email" value={values.email} onChange={setField('email')} error={errors.email} />
      <Input
        label={t.password}
        type="password"
        name="password"
        autoComplete="current-password"
        value={values.password}
        onChange={setField('password')}
        error={errors.password}
      />
      <Checkbox label={t.remember} checked={values.remember} onChange={setField('remember')} />
      {formError && (
        <p className="auth__form-error" role="alert">
          {formError}
        </p>
      )}
      <div className="auth__actions">
        <Button type="submit" disabled={isSubmitting}>
          {t.submitLogin}
        </Button>
        <Button type="reset" variant="outline">
          {t.reset}
        </Button>
      </div>
    </form>
  );
}

LoginForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default LoginForm;

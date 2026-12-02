import { useState } from 'react';
import PropTypes from 'prop-types';
import Input from '../../common/Input/Input';
import Select from '../../common/Select/Select';
import Checkbox from '../../common/Checkbox/Checkbox';
import Button from '../../common/Button/Button';
import { EMAIL_PATTERN } from '../../../utils/validation';
import { format } from '../../../utils/localize';
import { authErrorText } from '../authErrorText';
import './RegisterForm.css';

const COUNTRY_KEYS = ['kz', 'ru', 'by', 'ua', 'other'];
const GENDER_KEYS = ['male', 'female'];
const ROLE_KEYS = ['artist', 'writer', 'modder', 'musician', 'translator', 'reader'];
const MIN_PASSWORD_LENGTH = 6;
const MIN_NAME_LENGTH = 2;
const MIN_AGE = 18;

const EMPTY = { name: '', email: '', password: '', age: '', country: '', gender: '', roles: [], about: '' };

function RegisterForm({ onRegister, t, authT }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validators = {
    name: (v) => (v.trim().length >= MIN_NAME_LENGTH ? '' : t.errors.name),
    email: (v) => (EMAIL_PATTERN.test(v.trim()) ? '' : t.errors.email),
    password: (v) => (v.length >= MIN_PASSWORD_LENGTH ? '' : format(t.errors.password, { min: MIN_PASSWORD_LENGTH })),
    age: (v) => (Number(v) >= MIN_AGE ? '' : format(t.errors.age, { min: MIN_AGE })),
    country: (v) => (v ? '' : t.errors.country),
    gender: (v) => (v ? '' : t.errors.gender),
    roles: (v) => (v.length > 0 ? '' : t.errors.roles),
  };

  const setField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: validators[field]?.(value) || undefined }));
  };

  const toggleRole = (role, checked) => {
    const roles = checked ? [...values.roles, role] : values.roles.filter((r) => r !== role);
    setField('roles', roles);
  };

  const validate = () =>
    Object.entries(validators).reduce((found, [field, check]) => {
      const message = check(values[field]);
      return message ? { ...found, [field]: message } : found;
    }, {});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    setFormError('');
    if (Object.keys(found).length > 0) return;

    setIsSubmitting(true);
    try {
      await onRegister({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        age: Number(values.age),
        country: values.country,
        gender: values.gender,
        roles: values.roles,
        about: values.about.trim(),
      });
    } catch (err) {
      setFormError(authErrorText(err, authT));
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(EMPTY);
    setErrors({});
    setFormError('');
  };

  return (
    <form className="register" onSubmit={handleSubmit} onReset={handleReset} noValidate>
      <div className="register__grid">
        <Input label={t.labels.name} name="name" autoComplete="name" value={values.name} onChange={(v) => setField('name', v)} error={errors.name} />
        <Input
          label={t.labels.email}
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          onChange={(v) => setField('email', v)}
          error={errors.email}
        />
        <Input
          label={t.labels.password}
          type="password"
          name="password"
          autoComplete="new-password"
          value={values.password}
          onChange={(v) => setField('password', v)}
          error={errors.password}
        />
        <Input label={t.labels.age} type="number" name="age" value={values.age} onChange={(v) => setField('age', v)} error={errors.age} />
        <Select
          label={t.labels.country}
          name="country"
          placeholder={t.countryPlaceholder}
          options={COUNTRY_KEYS.map((key) => ({ value: key, label: t.countries[key] }))}
          value={values.country}
          onChange={(v) => setField('country', v)}
          error={errors.country}
        />
      </div>

      <fieldset className="choice-group">
        <legend>{t.labels.gender}</legend>
        <div className="row">
          {GENDER_KEYS.map((key) => (
            <Checkbox
              key={key}
              type="radio"
              name="gender"
              value={key}
              label={t.genders[key]}
              checked={values.gender === key}
              onChange={() => setField('gender', key)}
            />
          ))}
        </div>
        {errors.gender && <span className="field__error" role="alert">{errors.gender}</span>}
      </fieldset>

      <fieldset className="choice-group">
        <legend>{t.labels.roles}</legend>
        <span className="field__hint">{t.rolesHint}</span>
        <div className="register__roles">
          {ROLE_KEYS.map((key) => (
            <Checkbox
              key={key}
              name="roles"
              value={key}
              label={t.roles[key]}
              checked={values.roles.includes(key)}
              onChange={(checked) => toggleRole(key, checked)}
            />
          ))}
        </div>
        {errors.roles && <span className="field__error" role="alert">{errors.roles}</span>}
      </fieldset>

      <Input label={t.labels.about} name="about" multiline rows={4} value={values.about} onChange={(v) => setField('about', v)} />

      {formError && (
        <p className="auth__form-error" role="alert">
          {formError}
        </p>
      )}

      <div className="auth__actions">
        <Button type="submit" disabled={isSubmitting}>
          {t.submit}
        </Button>
        <Button type="reset" variant="outline">
          {t.reset}
        </Button>
      </div>
    </form>
  );
}

RegisterForm.propTypes = {
  onRegister: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
  authT: PropTypes.object.isRequired,
};

export default RegisterForm;

import { useState } from 'react';
import PropTypes from 'prop-types';
import { format } from '../../../utils/localize';
import './RegisterForm.css';

const COUNTRY_KEYS = ['ru', 'kz', 'by', 'ua', 'other'];
const GENDER_KEYS = ['male', 'female'];
const ROLE_KEYS = ['writer', 'reader'];
const MIN_PASSWORD_LENGTH = 6;
const MIN_AGE = 18;

function RegisterForm({ t, onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('');
  const [gender, setGender] = useState('');
  const [roles, setRoles] = useState([]);
  const [about, setAbout] = useState('');
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const validators = {
    name: (value) => (value.trim() ? '' : t.errors.name),
    email: (value) => (value.trim() ? '' : t.errors.email),
    password: (value) => (value.length >= MIN_PASSWORD_LENGTH ? '' : format(t.errors.password, { min: MIN_PASSWORD_LENGTH })),
    age: (value) => (Number(value) >= MIN_AGE ? '' : format(t.errors.age, { min: MIN_AGE })),
    country: (value) => (value ? '' : t.errors.country),
    gender: (value) => (value ? '' : t.errors.gender),
    roles: (value) => (value.length > 0 ? '' : t.errors.roles),
  };

  const setters = { name: setName, email: setEmail, password: setPassword, age: setAge, country: setCountry, gender: setGender, about: setAbout };

  const updateError = (field, value) => {
    if (!errors[field]) return;
    const message = validators[field](value);
    const next = { ...errors };
    if (message) next[field] = message;
    else delete next[field];
    setErrors(next);
  };

  // Общий обработчик для всех полей со значением-строкой (доп. задание)
  const handleChange = (event) => {
    const field = event.target.name;
    const value = event.target.value;
    setters[field](value);
    updateError(field, value);
  };

  const handleRoleChange = (event) => {
    const role = event.target.value;
    const next = event.target.checked ? [...roles, role] : roles.filter((item) => item !== role);
    setRoles(next);
    updateError('roles', next);
  };

  const validate = () => {
    const values = { name, email, password, age, country, gender, roles };
    const found = {};
    for (const field of Object.keys(values)) {
      const message = validators[field](values[field]);
      if (message) found[field] = message;
    }
    return found;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setIsSuccess(false);
      setSubmittedData(null);
      return;
    }
    setSubmittedData({ name: name.trim(), email: email.trim(), password: '*'.repeat(password.length), age, country, gender, roles, about });
    setIsSuccess(true);
    if (onRegister) onRegister({ name: name.trim(), email: email.trim(), roles });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPassword('');
    setAge('');
    setCountry('');
    setGender('');
    setRoles([]);
    setAbout('');
    setErrors({});
    setIsSuccess(false);
    setSubmittedData(null);
  };

  const inputClass = (field) => (errors[field] ? 'register__input register__input--error' : 'register__input');

  const renderError = (field) => errors[field] && <p className="register__error" role="alert">{errors[field]}</p>;

  return (
    <div className="register">
      <form className="register__form" onSubmit={handleSubmit} noValidate>
        <label className="register__field">
          <span className="register__label">{t.labels.name}</span>
          <input className={inputClass('name')} type="text" name="name" value={name} onChange={handleChange} />
          {renderError('name')}
        </label>

        <label className="register__field">
          <span className="register__label">{t.labels.email}</span>
          <input className={inputClass('email')} type="email" name="email" value={email} onChange={handleChange} />
          {renderError('email')}
        </label>

        <label className="register__field">
          <span className="register__label">{t.labels.password}</span>
          <input className={inputClass('password')} type="password" name="password" value={password} onChange={handleChange} />
          {renderError('password')}
        </label>

        <label className="register__field">
          <span className="register__label">{t.labels.age}</span>
          <input className={inputClass('age')} type="number" name="age" value={age} onChange={handleChange} />
          {renderError('age')}
        </label>

        <label className="register__field">
          <span className="register__label">{t.labels.country}</span>
          <select className={inputClass('country')} name="country" value={country} onChange={handleChange}>
            <option value="">{t.countryPlaceholder}</option>
            {COUNTRY_KEYS.map((key) => (
              <option key={key} value={key}>{t.countries[key]}</option>
            ))}
          </select>
          {renderError('country')}
        </label>

        <fieldset className="register__group">
          <legend className="register__label">{t.labels.gender}</legend>
          {GENDER_KEYS.map((key) => (
            <label key={key} className="register__option">
              <input type="radio" name="gender" value={key} checked={gender === key} onChange={handleChange} />
              {t.genders[key]}
            </label>
          ))}
          {renderError('gender')}
        </fieldset>

        <fieldset className="register__group">
          <legend className="register__label">{t.labels.roles}</legend>
          <p className="register__hint">{t.rolesHint}</p>
          {ROLE_KEYS.map((key) => (
            <label key={key} className="register__option">
              <input type="checkbox" name="roles" value={key} checked={roles.includes(key)} onChange={handleRoleChange} />
              {t.roles[key]}
            </label>
          ))}
          {renderError('roles')}
        </fieldset>

        <label className="register__field">
          <span className="register__label">{t.labels.about}</span>
          <textarea className="register__input" name="about" rows="4" value={about} onChange={handleChange} />
        </label>

        <div className="register__actions">
          <button type="submit" className="btn btn--primary">{t.submit}</button>
          {!isSuccess && <button type="button" className="btn btn--secondary" onClick={handleReset}>{t.reset}</button>}
          {isSuccess && <button type="button" className="btn btn--secondary" onClick={handleReset}>{t.clear}</button>}
        </div>
      </form>

      {isSuccess && <p className="register__success" role="status">{t.success}</p>}

      {submittedData && (
        <section className="register__result">
          <h3>{t.resultTitle}</h3>
          <dl>
            <dt>{t.labels.name}</dt>
            <dd>{submittedData.name}</dd>
            <dt>{t.labels.email}</dt>
            <dd>{submittedData.email}</dd>
            <dt>{t.labels.password}</dt>
            <dd>{submittedData.password}</dd>
            <dt>{t.labels.age}</dt>
            <dd>{submittedData.age}</dd>
            <dt>{t.labels.country}</dt>
            <dd>{t.countries[submittedData.country]}</dd>
            <dt>{t.labels.gender}</dt>
            <dd>{t.genders[submittedData.gender]}</dd>
            <dt>{t.labels.roles}</dt>
            <dd>{submittedData.roles.map((key) => t.roles[key]).join(', ')}</dd>
            <dt>{t.labels.about}</dt>
            <dd>{submittedData.about || t.empty}</dd>
          </dl>
        </section>
      )}
    </div>
  );
}

RegisterForm.propTypes = {
  t: PropTypes.object.isRequired,
  onRegister: PropTypes.func,
};

export default RegisterForm;

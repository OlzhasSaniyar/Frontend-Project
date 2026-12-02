import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../../../../components/common/Button/Button';
import './TaskForm.css';

function TaskForm({ onAdd, t }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) {
      setError(t.emptyError);
      return;
    }
    onAdd(text);
    setValue('');
    setError('');
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    if (error) setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form__row">
        <input
          className="task-form__input"
          type="text"
          value={value}
          placeholder={t.placeholder}
          aria-label={t.inputLabel}
          onChange={handleChange}
        />
        <Button type="submit">{t.add}</Button>
      </div>
      {error && (
        <p className="task-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

TaskForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default TaskForm;

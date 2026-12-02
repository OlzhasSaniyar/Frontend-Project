import { forwardRef, useId } from 'react';
import PropTypes from 'prop-types';
import './Input.css';

const Input = forwardRef(function Input(
  { label, error, hint, value, defaultValue, onChange, multiline = false, type = 'text', className = '', ...rest },
  ref
) {
  const id = useId();
  const Field = multiline ? 'textarea' : 'input';
  const valueProps = value !== undefined ? { value } : { defaultValue };
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <Field
        id={id}
        ref={ref}
        className={error ? 'field__control field__control--error' : 'field__control'}
        type={multiline ? undefined : type}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        onChange={onChange ? (e) => onChange(e.target.value, e) : undefined}
        {...valueProps}
        {...rest}
      />
      {hint && !error && (
        <span className="field__hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="field__error" id={`${id}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
});

Input.propTypes = {
  label: PropTypes.string,
  error: PropTypes.string,
  hint: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  multiline: PropTypes.bool,
  type: PropTypes.string,
  className: PropTypes.string,
};

export default Input;

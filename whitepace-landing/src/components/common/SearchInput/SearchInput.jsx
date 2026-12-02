import { forwardRef, useId } from 'react';
import PropTypes from 'prop-types';
import './SearchInput.css';

const SearchInput = forwardRef(function SearchInput({ label, value, onChange, placeholder, hint, ...rest }, ref) {
  const id = useId();

  return (
    <div className="search-input">
      {label && (
        <label className="search-input__label" htmlFor={id}>
          {label}
        </label>
      )}
      <span className="search-input__box">
        <span className="search-input__icon" aria-hidden="true">⌕</span>
        <input
          id={id}
          ref={ref}
          className="search-input__control"
          type="search"
          value={value}
          placeholder={placeholder}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />
      </span>
      {hint && (
        <span className="search-input__hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
    </div>
  );
});

SearchInput.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  hint: PropTypes.string,
};

export default SearchInput;

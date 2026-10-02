import PropTypes from 'prop-types';
import './SearchBar.css';

function SearchBar({ value, onChange, label, placeholder }) {
  return (
    <label className="search">
      <span className="search__label">{label}</span>
      <input
        className="search__input"
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
};

export default SearchBar;

import PropTypes from 'prop-types';
import './SearchBar.css';

function SearchBar({ value, onChange, placeholder = 'Поиск по названию…' }) {
  return (
    <label className="search">
      <span className="search__label">Поиск</span>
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
  placeholder: PropTypes.string,
};

export default SearchBar;

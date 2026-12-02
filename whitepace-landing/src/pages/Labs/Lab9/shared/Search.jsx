import PropTypes from 'prop-types';

function Search({ value, onChange }) {
  console.log('Search render');
  return (
    <label className="lab9-search">
      <span className="lab9-search__icon" aria-hidden="true">🔍</span>
      <input
        className="lab9-search__input"
        type="search"
        value={value}
        placeholder="Найти ветку по названию…"
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

Search.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Search;

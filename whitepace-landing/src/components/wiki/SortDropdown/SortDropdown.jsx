import PropTypes from 'prop-types';
import './SortDropdown.css';

function SortDropdown({ value, options, onChange }) {
  return (
    <label className="sort">
      <span className="sort__label">Сортировка</span>
      <select className="sort__select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

SortDropdown.propTypes = {
  value: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  onChange: PropTypes.func.isRequired,
};

export default SortDropdown;

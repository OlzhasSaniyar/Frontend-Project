import PropTypes from 'prop-types';
import './QuantitySelector.css';

function QuantitySelector({ value, min = 1, max = 99, onChange, t }) {
  return (
    <div className="quantity" role="group" aria-label={t.label}>
      <button className="quantity__btn" disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={t.decrease}>
        −
      </button>
      <span className="quantity__value">{value}</span>
      <button className="quantity__btn" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={t.increase}>
        +
      </button>
    </div>
  );
}

QuantitySelector.propTypes = {
  value: PropTypes.number.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  onChange: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default QuantitySelector;

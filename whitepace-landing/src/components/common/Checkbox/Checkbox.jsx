import PropTypes from 'prop-types';
import '../Input/Input.css';

function Checkbox({ label, checked, onChange, type = 'checkbox', ...rest }) {
  return (
    <label className="check">
      <input type={type} checked={checked} onChange={(e) => onChange(e.target.checked, e)} {...rest} />
      {label}
    </label>
  );
}

Checkbox.propTypes = {
  label: PropTypes.node.isRequired,
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.oneOf(['checkbox', 'radio']),
};

export default Checkbox;

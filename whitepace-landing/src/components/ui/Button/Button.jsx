import PropTypes from 'prop-types';
import './Button.css';

function Button({ text, variant = 'primary', isDisabled = false, onClick }) {
  return (
    <button
      className={`btn btn--${variant}`}
      disabled={isDisabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

Button.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline']),
  isDisabled: PropTypes.bool,
  onClick: PropTypes.func,
};

export default Button;
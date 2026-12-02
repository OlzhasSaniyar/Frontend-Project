import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './Button.css';

function Button({ children, variant = 'primary', size = 'medium', type = 'button', disabled = false, to, onClick, className = '', ...rest }) {
  const classes = ['btn', `btn--${variant}`, size !== 'medium' && `btn--${size}`, className].filter(Boolean).join(' ');

  if (to && !disabled) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'danger', 'ghost']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  disabled: PropTypes.bool,
  to: PropTypes.string,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export default Button;

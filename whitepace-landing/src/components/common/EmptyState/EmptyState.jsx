import PropTypes from 'prop-types';
import '../Loader/Status.css';

function EmptyState({ message, icon = '∅', children }) {
  return (
    <div className="status">
      <span className="status__icon" aria-hidden="true">{icon}</span>
      <p>{message}</p>
      {children}
    </div>
  );
}

EmptyState.propTypes = {
  message: PropTypes.string.isRequired,
  icon: PropTypes.string,
  children: PropTypes.node,
};

export default EmptyState;

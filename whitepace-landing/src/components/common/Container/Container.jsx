import PropTypes from 'prop-types';
import './Container.css';

function Container({ children, maxWidth = 1100 }) {
  return (
    <div className="container" style={{ maxWidth }}>
      {children}
    </div>
  );
}

Container.propTypes = {
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.number,
};

export default Container;

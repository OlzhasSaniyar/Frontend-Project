import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './LinkGrid.css';

function LinkGrid({ items, columns = 2, onItemClick }) {
  return (
    <ul className="link-grid" style={{ '--cols': columns }}>
      {items.map((item) => (
        <li key={item.id}>
          <Link to={item.link} onClick={onItemClick ? () => onItemClick(item) : undefined}>
            {item.icon && <span className="link-grid__icon" aria-hidden="true">{item.icon}</span>}
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

LinkGrid.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      label: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
      icon: PropTypes.string,
    })
  ).isRequired,
  columns: PropTypes.number,
  onItemClick: PropTypes.func,
};

export default LinkGrid;

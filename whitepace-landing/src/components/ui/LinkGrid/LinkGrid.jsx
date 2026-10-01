import PropTypes from 'prop-types';
import './LinkGrid.css';

function LinkGrid({ items, columns = 2 }) {
  return (
    <ul className="link-grid" style={{ '--cols': columns }}>
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.link}>
            <span className="link-grid__icon" aria-hidden="true">{item.icon}</span>
            {item.label}
          </a>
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
      icon: PropTypes.string.isRequired,
    })
  ).isRequired,
  columns: PropTypes.number,
};

export default LinkGrid;

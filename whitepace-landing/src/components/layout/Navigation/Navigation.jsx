import PropTypes from 'prop-types';
import './Navigation.css';

function Navigation({ navItems, isMobile = false }) {
  return (
    <nav className={isMobile ? 'nav nav--mobile' : 'nav'}>
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <a href={item.link}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

Navigation.propTypes = {
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      label: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    })
  ).isRequired,
  isMobile: PropTypes.bool,
};

export default Navigation;

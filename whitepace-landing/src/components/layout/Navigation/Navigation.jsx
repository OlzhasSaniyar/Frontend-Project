import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

function Navigation({ navItems, isMobile = false, onNavigate }) {
  return (
    <nav className={isMobile ? 'nav nav--mobile' : 'nav'}>
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <NavLink
              to={item.link}
              end={item.link === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={onNavigate}
            >
              {item.label}
            </NavLink>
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
  onNavigate: PropTypes.func,
};

export default Navigation;

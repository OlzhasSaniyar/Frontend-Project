import PropTypes from 'prop-types';
import Logo from '../../ui/Logo/Logo';
import Button from '../../ui/Button/Button';
import Navigation from '../Navigation/Navigation';
import UserProfile from '../UserProfile/UserProfile';
import './Header.css';

function Header({ logo, navItems, user, buttonText }) {
  return (
    <header className="header">
      <div className="header__inner">
        <Logo src={logo.src} altText={logo.altText} width={logo.width} height={logo.height} />
        <Navigation navItems={navItems} />
        <div className="header__actions">
          <UserProfile user={user} />
          <Button text={buttonText} variant="outline" onClick={() => {}} />
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  logo: PropTypes.shape({
    src: PropTypes.string.isRequired,
    altText: PropTypes.string.isRequired,
    width: PropTypes.number,
    height: PropTypes.number,
  }).isRequired,
  navItems: PropTypes.array.isRequired,
  user: PropTypes.object.isRequired,
  buttonText: PropTypes.string.isRequired,
};

export default Header;

import PropTypes from 'prop-types';
import './UserProfile.css';

function UserProfile({ user }) {
  const { name, avatarUrl, role, email } = user;
  return (
    <div className="user" title={email}>
      <img className="user__avatar" src={avatarUrl} alt={name} width="36" height="36" />
      <div className="user__info">
        <span className="user__name">{name}</span>
        <span className="user__role">{role}</span>
      </div>
    </div>
  );
}

UserProfile.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatarUrl: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserProfile;

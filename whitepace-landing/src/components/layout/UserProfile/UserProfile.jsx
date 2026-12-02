import { useCallback, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import useClickOutside from '../../../hooks/useClickOutside';
import './UserProfile.css';

function UserProfile({ user, t }) {
  const { name, avatarUrl, role, email, isAdmin } = user;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const close = useCallback(() => setIsOpen(false), []);

  useClickOutside(containerRef, isOpen, close);

  return (
    <div className="user" ref={containerRef}>
      <button type="button" className="user__trigger" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <img className="user__avatar" src={avatarUrl} alt={name} width="36" height="36" />
        <span className="user__info" title={role ? `${name} — ${role}` : name}>
          <span className="user__name">{name}</span>
          <span className="user__role">{role}</span>
        </span>
      </button>
      {isOpen && (
        <div className="user__menu">
          <span className="user__menu-label">{t.email}</span>
          <strong>{email}</strong>
          {role && <span className="user__menu-roles">{role}</span>}
          <Link className="user__menu-link" to="/profile" onClick={close}>
            {t.profile}
          </Link>
          <Link className="user__menu-link" to="/profile/orders" onClick={close}>
            {t.orders}
          </Link>
          {isAdmin && (
            <Link className="user__menu-link" to="/profile/forms" onClick={close}>
              {t.forms}
            </Link>
          )}
          <Link className="user__menu-link" to="/profile/settings" onClick={close}>
            {t.settings}
          </Link>
        </div>
      )}
    </div>
  );
}

UserProfile.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatarUrl: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    isAdmin: PropTypes.bool,
  }).isRequired,
  t: PropTypes.shape({
    email: PropTypes.string.isRequired,
    profile: PropTypes.string.isRequired,
    orders: PropTypes.string.isRequired,
    forms: PropTypes.string.isRequired,
    settings: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserProfile;

import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './UserProfile.css';

function UserProfile({ user, t }) {
  const { name, avatarUrl, role, email } = user;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  return (
    <div className="user" ref={containerRef}>
      <button className="user__trigger" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <img className="user__avatar" src={avatarUrl} alt={name} width="36" height="36" />
        <span className="user__info">
          <span className="user__name">{name}</span>
          <span className="user__role">{role}</span>
        </span>
      </button>
      {isOpen && (
        <div className="user__menu">
          <span className="user__menu-label">{t.email}</span>
          <strong>{email}</strong>
          <Link className="user__menu-link" to="/profile" onClick={() => setIsOpen(false)}>{t.profile}</Link>
          <Link className="user__menu-link" to="/profile/favorites" onClick={() => setIsOpen(false)}>{t.favorites}</Link>
          <Link className="user__menu-link" to="/profile/settings" onClick={() => setIsOpen(false)}>{t.settings}</Link>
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
  }).isRequired,
  t: PropTypes.shape({
    email: PropTypes.string.isRequired,
    profile: PropTypes.string.isRequired,
    favorites: PropTypes.string.isRequired,
    settings: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserProfile;

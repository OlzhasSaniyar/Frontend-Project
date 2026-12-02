import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './UserCard.css';

function UserCard({ user, t }) {
  return (
    <article className="user-card">
      <h3 className="user-card__name">
        <Link to={`/labs/users/${user.id}`}>{user.name}</Link>
      </h3>
      <dl className="user-card__info">
        <dt>{t.username}</dt>
        <dd>@{user.username}</dd>
        <dt>{t.email}</dt>
        <dd>{user.email}</dd>
        <dt>{t.phone}</dt>
        <dd>{user.phone}</dd>
        <dt>{t.company}</dt>
        <dd>{user.company.name}</dd>
      </dl>
      <Link className="btn btn--secondary" to={`/labs/users/${user.id}`}>
        {t.open}
      </Link>
    </article>
  );
}

UserCard.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    company: PropTypes.shape({ name: PropTypes.string.isRequired }).isRequired,
  }).isRequired,
  t: PropTypes.object.isRequired,
};

export default UserCard;

import PropTypes from 'prop-types';
import UserCard from '../UserCard/UserCard';
import './UserList.css';

function UserList({ users, t }) {
  return (
    <div className="user-list">
      {users.map((user) => (
        <UserCard key={user.id} user={user} t={t} />
      ))}
    </div>
  );
}

UserList.propTypes = {
  users: PropTypes.arrayOf(PropTypes.object).isRequired,
  t: PropTypes.object.isRequired,
};

export default UserList;

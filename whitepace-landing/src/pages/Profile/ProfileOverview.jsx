import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useLanguage } from '../../context/LanguageContext';

function ProfileOverview() {
  const { user } = useAuth();
  const { favoritesCount } = useFavorites();
  const { ui } = useLanguage();
  const t = ui.profile.overview;

  return (
    <div className="profile-overview">
      <img className="profile-overview__avatar" src={user.avatarUrl} alt={user.name} width="96" height="96" />
      <dl className="profile-overview__list">
        <div>
          <dt>{t.name}</dt>
          <dd>{user.name}</dd>
        </div>
        <div>
          <dt>{t.email}</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>{t.role}</dt>
          <dd>{user.isAdmin ? `${user.role} · ${t.admin}` : user.role}</dd>
        </div>
        <div>
          <dt>{t.favorites}</dt>
          <dd>{favoritesCount}</dd>
        </div>
      </dl>
    </div>
  );
}

export default ProfileOverview;

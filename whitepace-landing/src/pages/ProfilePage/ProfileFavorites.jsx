import { Link, useNavigate } from 'react-router-dom';
import Card from '../../components/wiki/Card/Card';
import { items } from '../../data/items';
import { useFavorites } from '../../context/FavoritesContext';
import { useLanguage } from '../../context/LanguageContext';
import { withTexts } from '../../utils/localize';

function ProfileFavorites() {
  const { favoriteIds } = useFavorites();
  const { ui, content } = useLanguage();
  const navigate = useNavigate();
  const favorites = withTexts(items, content.items).filter((i) => favoriteIds.includes(i.id));

  if (favorites.length === 0) {
    return (
      <div className="profile-empty">
        <p>{ui.profile.favoritesEmpty}</p>
        <Link className="btn btn--primary" to="/catalog">{ui.profile.toCatalog}</Link>
      </div>
    );
  }

  return (
    <div className="wiki-grid">
      {favorites.map((i) => (
        <Card
          key={i.id}
          id={i.id}
          title={i.title}
          description={i.description}
          imageUrl={i.imageUrl}
          rating={i.rating}
          reviewsCount={i.reviewsCount}
          badgeLabel={i.badgeLabel}
          badgeColor={i.badgeColor}
          isLocked={i.isLocked}
          onDetails={() => navigate(`/item/${i.id}`)}
          t={ui}
        />
      ))}
    </div>
  );
}

export default ProfileFavorites;

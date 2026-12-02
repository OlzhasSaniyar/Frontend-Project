import { memo } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Badge from '../../common/Badge/Badge';
import RatingStars from '../../common/RatingStars/RatingStars';
import Button from '../../common/Button/Button';
import FavoriteButton from '../../common/FavoriteButton/FavoriteButton';
import { useFavorites } from '../../../context/FavoritesContext';
import './ItemCard.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

function ItemCard({ item, t }) {
  const { id, title, description, imageUrl, rating, reviewsCount, badgeLabel, badgeColor, isLocked } = item;
  const { isFavorite, toggleFavorite } = useFavorites();
  const link = `/wiki/${id}`;

  return (
    <article className="card">
      {isLocked ? (
        <img className="card__img" src={imageUrl} alt={title} onError={hideBrokenImage} />
      ) : (
        <Link to={link} tabIndex={-1} aria-hidden="true">
          <img className="card__img" src={imageUrl} alt="" onError={hideBrokenImage} />
        </Link>
      )}
      <div className="card__body">
        <div className="card__top">
          <h3>{isLocked ? title : <Link className="card__title-link" to={link}>{title}</Link>}</h3>
          <Badge label={badgeLabel} colorScheme={badgeColor} />
        </div>
        <p className="card__desc">{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} t={t.rating} />
        <div className="card__bottom">
          <div className="card__actions">
            <FavoriteButton isFavorite={isFavorite('item', id)} onToggle={() => toggleFavorite('item', id, title)} t={t.favorite} />
            <Button variant="secondary" disabled={isLocked} to={link}>
              {isLocked ? t.card.unavailable : t.card.details}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

ItemCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    reviewsCount: PropTypes.number.isRequired,
    badgeLabel: PropTypes.string.isRequired,
    badgeColor: PropTypes.oneOf(['green', 'red', 'yellow']).isRequired,
    isLocked: PropTypes.bool,
  }).isRequired,
  t: PropTypes.object.isRequired,
};

export default memo(ItemCard);

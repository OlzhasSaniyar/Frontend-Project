import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Badge from '../../ui/Badge/Badge';
import RatingStars from '../../ui/RatingStars/RatingStars';
import Button from '../../ui/Button/Button';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import { useFavorites } from '../../../context/FavoritesContext';
import './Card.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

function Card({ id, title, description, imageUrl, rating, reviewsCount, badgeLabel, badgeColor, isLocked, onDetails, t }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <article className="card">
      {isLocked ? (
        <img className="card__img" src={imageUrl} alt={title} onError={hideBrokenImage} />
      ) : (
        <Link to={`/item/${id}`} tabIndex={-1} aria-hidden="true">
          <img className="card__img" src={imageUrl} alt="" onError={hideBrokenImage} />
        </Link>
      )}
      <div className="card__body">
        <div className="card__top">
          <h3>{isLocked ? title : <Link className="card__title-link" to={`/item/${id}`}>{title}</Link>}</h3>
          <Badge label={badgeLabel} colorScheme={badgeColor} />
        </div>
        <p className="card__desc">{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} t={t.rating} />
        <div className="card__bottom">
          <div className="card__actions">
            <FavoriteButton isFavorite={isFavorite(id)} onToggle={() => toggleFavorite({ id, title })} t={t.favorite} />
            <Button
              text={isLocked ? t.card.unavailable : t.card.details}
              variant="secondary"
              isDisabled={isLocked}
              onClick={onDetails}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

Card.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number.isRequired,
  badgeLabel: PropTypes.string.isRequired,
  badgeColor: PropTypes.oneOf(['green', 'red', 'yellow']).isRequired,
  isLocked: PropTypes.bool,
  onDetails: PropTypes.func,
  t: PropTypes.object.isRequired,
};

export default Card;

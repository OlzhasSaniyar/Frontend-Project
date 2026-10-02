import PropTypes from 'prop-types';
import Badge from '../../ui/Badge/Badge';
import RatingStars from '../../ui/RatingStars/RatingStars';
import Button from '../../ui/Button/Button';
import { format } from '../../../utils/localize';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import './Card.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

function Card({ title, description, imageUrl, price, rating, reviewsCount, badgeLabel, badgeColor, isLocked, isFavorite = false, onToggleFavorite, onDetails, t }) {
  return (
    <article className="card">
      <img className="card__img" src={imageUrl} alt={title} onError={hideBrokenImage} />
      <div className="card__body">
        <div className="card__top">
          <h3>{title}</h3>
          <Badge label={badgeLabel} colorScheme={badgeColor} />
        </div>
        <p className="card__desc">{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} t={t.rating} />
        <div className="card__bottom">
          <span className="card__price">{price !== null ? format(t.card.price, { price }) : t.card.notForSale}</span>
          <div className="card__actions">
            <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} t={t.favorite} />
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
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  price: PropTypes.number,
  rating: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number.isRequired,
  badgeLabel: PropTypes.string.isRequired,
  badgeColor: PropTypes.oneOf(['green', 'red', 'yellow']).isRequired,
  isLocked: PropTypes.bool,
  isFavorite: PropTypes.bool,
  onToggleFavorite: PropTypes.func,
  onDetails: PropTypes.func,
  t: PropTypes.object.isRequired,
};

export default Card;

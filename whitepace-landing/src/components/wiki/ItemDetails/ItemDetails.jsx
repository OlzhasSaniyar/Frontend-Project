import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import './ItemDetails.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

function ItemDetails({ item, isFavorite, onToggleFavorite, onClose, t }) {
  return (
    <>
      <img className="details__image" src={item.imageUrl} alt={item.title} onError={hideBrokenImage} />
      <p>{item.description}</p>
      <div className="details__actions">
        <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} t={t.favorite} />
        <Button text={t.details.close} variant="outline" onClick={onClose} />
      </div>
    </>
  );
}

ItemDetails.propTypes = {
  item: PropTypes.object.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default ItemDetails;

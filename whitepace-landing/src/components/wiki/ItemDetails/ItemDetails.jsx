import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import { useFavorites } from '../../../context/FavoritesContext';
import './ItemDetails.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

function ItemDetails({ item, onClose, t }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <>
      <img className="details__image" src={item.imageUrl} alt={item.title} onError={hideBrokenImage} />
      <p>{item.description}</p>
      <div className="details__actions">
        <FavoriteButton isFavorite={isFavorite(item.id)} onToggle={() => toggleFavorite(item)} t={t.favorite} />
        <Button text={t.details.close} variant="outline" onClick={onClose} />
      </div>
    </>
  );
}

ItemDetails.propTypes = {
  item: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default ItemDetails;

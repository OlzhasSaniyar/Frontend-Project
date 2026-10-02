import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import { format } from '../../../utils/localize';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import QuantitySelector from '../../ui/QuantitySelector/QuantitySelector';
import './ItemDetails.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

function ItemDetails({ item, isFavorite, onToggleFavorite, onClose, t }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <img className="details__image" src={item.imageUrl} alt={item.title} onError={hideBrokenImage} />
      <p>{item.description}</p>
      {item.price !== null && (
        <div className="details__calc">
          <QuantitySelector value={quantity} onChange={setQuantity} t={t.quantity} />
          <span className="details__total">{format(t.details.total, { price: item.price * quantity })}</span>
        </div>
      )}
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

import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import QuantitySelector from '../../ui/QuantitySelector/QuantitySelector';
import './ItemDetails.css';

function ItemDetails({ item, isFavorite, onToggleFavorite, onClose }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <img src={item.imageUrl} alt={item.title} />
      <p>{item.description}</p>
      {item.price !== null && (
        <div className="details__calc">
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <span className="details__total">Итого: {item.price * quantity} монет</span>
        </div>
      )}
      <div className="details__actions">
        <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} />
        <Button text="Закрыть" variant="outline" onClick={onClose} />
      </div>
    </>
  );
}

ItemDetails.propTypes = {
  item: PropTypes.object.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ItemDetails;

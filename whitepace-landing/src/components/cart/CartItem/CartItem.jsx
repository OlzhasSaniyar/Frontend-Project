import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Button from '../../common/Button/Button';
import QuantitySelector from '../../common/QuantitySelector/QuantitySelector';
import { MAX_QUANTITY } from '../../../context/cartReducer';
import { formatPrice, pickText } from '../../../utils/helpers';
import { format } from '../../../utils/localize';
import './CartItem.css';

function CartItem({ item, language, locale, onQuantityChange, onRemove, t }) {
  const title = pickText(item.title, language);
  const maxQuantity = Math.max(1, Math.min(item.stock ?? MAX_QUANTITY, MAX_QUANTITY));

  return (
    <li className="cart-item">
      <Link to={`/products/${item.id}`} className="cart-item__image" tabIndex={-1} aria-hidden="true">
        <img src={item.imageUrl} alt="" />
      </Link>
      <div className="cart-item__info">
        <Link to={`/products/${item.id}`} className="cart-item__title">
          {title}
        </Link>
        <span className="cart-item__unit">{format(t.cart.unitPrice, { price: formatPrice(item.price, locale) })}</span>
      </div>
      <QuantitySelector value={item.quantity} max={maxQuantity} onChange={(quantity) => onQuantityChange(item.id, quantity)} t={t.quantity} />
      <strong className="cart-item__sum">{formatPrice(item.price * item.quantity, locale)}</strong>
      <Button variant="ghost" size="small" onClick={() => onRemove(item)} aria-label={`${t.cart.remove}: ${title}`}>
        ✕
      </Button>
    </li>
  );
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.object.isRequired,
    price: PropTypes.number.isRequired,
    imageUrl: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
    stock: PropTypes.number,
  }).isRequired,
  language: PropTypes.string.isRequired,
  locale: PropTypes.string.isRequired,
  onQuantityChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default CartItem;

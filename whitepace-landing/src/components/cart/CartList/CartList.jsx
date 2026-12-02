import PropTypes from 'prop-types';
import CartItem from '../CartItem/CartItem';
import '../CartItem/CartItem.css';

function CartList({ items, language, locale, onQuantityChange, onRemove, t }) {
  return (
    <ul className="cart-list" aria-label={t.cart.title}>
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          language={language}
          locale={locale}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
          t={t}
        />
      ))}
    </ul>
  );
}

CartList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.object).isRequired,
  language: PropTypes.string.isRequired,
  locale: PropTypes.string.isRequired,
  onQuantityChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default CartList;

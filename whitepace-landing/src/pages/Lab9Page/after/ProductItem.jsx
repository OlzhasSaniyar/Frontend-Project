import { memo } from 'react';
import PropTypes from 'prop-types';

// ПОСЛЕ оптимизации: React.memo сравнивает props (поверхностно) с прошлым рендером
// и пропускает ререндер, если product, inCart и onAddToCart не изменились.
function ProductItem({ product, inCart, onAddToCart }) {
  console.log('ProductItem render', product.id);

  return (
    <li className="lab9-item">
      <div className="lab9-item__top">
        <h3>{product.name}</h3>
        <span className="lab9-item__category">{product.category}</span>
      </div>
      <div className="lab9-item__meta">
        <span>{product.price.toLocaleString('ru-RU')} ₸</span>
        <span>★ {product.rating}</span>
      </div>
      <button className="lab9-btn lab9-btn--primary" onClick={() => onAddToCart(product.id)}>
        Добавить в корзину{inCart > 0 ? ` (${inCart})` : ''}
      </button>
    </li>
  );
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
  }).isRequired,
  inCart: PropTypes.number.isRequired,
  onAddToCart: PropTypes.func.isRequired,
};

export default memo(ProductItem);

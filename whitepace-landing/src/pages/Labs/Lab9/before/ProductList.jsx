import PropTypes from 'prop-types';
import ProductItem from './ProductItem';

function ProductList({ products, cart, onAddToCart }) {
  console.log('ProductList render');

  // Условный рендеринг: показываем сообщение, если ничего не найдено
  if (products.length === 0) {
    return <p className="lab9-empty">Ничего не найдено. Измените запрос или категорию.</p>;
  }

  return (
    <ul className="lab9-list">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          inCart={cart[product.id] || 0}
          onAddToCart={onAddToCart}
        />
      ))}
    </ul>
  );
}

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  cart: PropTypes.object.isRequired,
  onAddToCart: PropTypes.func.isRequired,
};

export default ProductList;

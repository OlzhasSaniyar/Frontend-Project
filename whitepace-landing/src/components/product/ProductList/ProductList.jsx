import { useCallback } from 'react';
import PropTypes from 'prop-types';
import ProductCard from '../ProductCard/ProductCard';
import { useCart } from '../../../context/CartContext';
import { useFavorites } from '../../../context/FavoritesContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useToast } from '../../../context/ToastContext';
import { pickText } from '../../../utils/helpers';
import { format } from '../../../utils/localize';
import '../ProductCard/ProductCard.css';

function ProductList({ products }) {
  const { language, locale, ui } = useLanguage();
  const { addItem, isInCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const handleAddToCart = useCallback(
    (product) => {
      addItem(product);
      showToast(format(ui.shop.added, { title: pickText(product.title, language) }));
    },
    [addItem, showToast, ui, language]
  );

  const handleToggleFavorite = useCallback(
    (product) => toggleFavorite('product', product.id, pickText(product.title, language)),
    [toggleFavorite, language]
  );

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          language={language}
          locale={locale}
          isFavorite={isFavorite('product', product.id)}
          inCart={isInCart(product.id)}
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
          t={ui}
        />
      ))}
    </div>
  );
}

ProductList.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default ProductList;

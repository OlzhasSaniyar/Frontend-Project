import { memo } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Card from '../../common/Card/Card';
import Badge from '../../common/Badge/Badge';
import Button from '../../common/Button/Button';
import FavoriteButton from '../../common/FavoriteButton/FavoriteButton';
import RatingStars from '../../common/RatingStars/RatingStars';
import { categoryColor } from '../../../data/shop';
import { formatPrice, pickText } from '../../../utils/helpers';
import { format } from '../../../utils/localize';
import './ProductCard.css';

const LOW_STOCK = 10;

function ProductCard({ product, language, locale, isFavorite, inCart, onAddToCart, onToggleFavorite, t }) {
  const title = pickText(product.title, language);
  const link = `/products/${product.id}`;
  const isOutOfStock = product.stock <= 0;

  return (
    <Card
      className="product-card"
      media={
        <Link to={link} tabIndex={-1} aria-hidden="true">
          <img src={product.imageUrl} alt="" loading="lazy" />
        </Link>
      }
      title={
        <Link className="product-card__title" to={link}>
          {title}
        </Link>
      }
      footer={
        <>
          <strong className="product-card__price">{formatPrice(product.price, locale)}</strong>
          <div className="product-card__actions">
            <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(product)} t={t.favorite} />
            <Button variant={inCart ? 'secondary' : 'primary'} size="small" disabled={isOutOfStock} onClick={() => onAddToCart(product)}>
              {isOutOfStock ? t.shop.outOfStock : inCart ? t.shop.inCart : t.shop.addToCart}
            </Button>
          </div>
        </>
      }
    >
      <div className="product-card__meta">
        <Badge label={t.shop.categories[product.category] ?? product.category} colorScheme={categoryColor(product.category)} />
        {!isOutOfStock && product.stock < LOW_STOCK && <span className="product-card__stock">{format(t.shop.stockLeft, { count: product.stock })}</span>}
      </div>
      <p className="product-card__desc">{pickText(product.description, language)}</p>
      <RatingStars score={product.rating} t={t.rating} />
    </Card>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    title: PropTypes.object.isRequired,
    description: PropTypes.object.isRequired,
    price: PropTypes.number.isRequired,
    imageUrl: PropTypes.string.isRequired,
    stock: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
  }).isRequired,
  language: PropTypes.string.isRequired,
  locale: PropTypes.string.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  inCart: PropTypes.bool.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default memo(ProductCard);

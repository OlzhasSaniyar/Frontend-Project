import { useState } from 'react';
import PropTypes from 'prop-types';
import Badge from '../../common/Badge/Badge';
import Button from '../../common/Button/Button';
import FavoriteButton from '../../common/FavoriteButton/FavoriteButton';
import QuantitySelector from '../../common/QuantitySelector/QuantitySelector';
import RatingStars from '../../common/RatingStars/RatingStars';
import Tabs from '../../common/Tabs/Tabs';
import Toggle from '../../common/Toggle/Toggle';
import { categoryColor, isDigital } from '../../../data/shop';
import { MAX_QUANTITY } from '../../../context/cartReducer';
import { formatPrice, pickText } from '../../../utils/helpers';
import './ProductDetails.css';

function ProductDetails({ product, language, locale, isFavorite, onToggleFavorite, onAddToCart, t }) {
  const [quantity, setQuantity] = useState(1);
  const title = pickText(product.title, language);
  const isOutOfStock = product.stock <= 0;
  const maxQuantity = Math.max(1, Math.min(product.stock, MAX_QUANTITY));

  return (
    <div className="product-details">
      <div className="product-details__media">
        <img src={product.imageUrl} alt={title} />
      </div>

      <div className="product-details__info">
        <div className="product-details__head">
          <Badge label={t.shop.categories[product.category] ?? product.category} colorScheme={categoryColor(product.category)} />
          <RatingStars score={product.rating} t={t.rating} />
        </div>
        <h1 className="product-details__title">{title}</h1>
        <p className="product-details__lead">{pickText(product.description, language)}</p>
        <strong className="product-details__price">{formatPrice(product.price, locale)}</strong>

        <div className="product-details__buy">
          {!isOutOfStock && (
            <QuantitySelector value={quantity} max={maxQuantity} onChange={setQuantity} t={t.quantity} />
          )}
          <Button size="large" disabled={isOutOfStock} onClick={() => onAddToCart(quantity)}>
            {isOutOfStock ? t.shop.outOfStock : t.shop.addToCart}
          </Button>
          <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} t={t.favorite} />
        </div>

        <Tabs>
          <Tabs.List label={title}>
            <Tabs.Tab>{t.product.tabs.description}</Tabs.Tab>
            <Tabs.Tab>{t.product.tabs.details}</Tabs.Tab>
            <Tabs.Tab>{t.product.tabs.delivery}</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel>
            <p>{pickText(product.description, language)}</p>
          </Tabs.Panel>
          <Tabs.Panel>
            <dl className="product-details__specs">
              <dt>{t.product.category}</dt>
              <dd>{t.shop.categories[product.category]}</dd>
              <dt>{t.product.stock}</dt>
              <dd>{isOutOfStock ? t.shop.outOfStock : isDigital(product) ? '∞' : product.stock}</dd>
              <dt>{t.product.rating}</dt>
              <dd>{product.rating.toFixed(1)}</dd>
            </dl>
            <p>{pickText(product.details, language)}</p>
          </Tabs.Panel>
          <Tabs.Panel>
            <p>{isDigital(product) ? t.product.delivery.digital : t.product.delivery.physical}</p>
          </Tabs.Panel>
        </Tabs>

        <Toggle>
          <Toggle.Button>{t.product.moreInfo}</Toggle.Button>
          <Toggle.Content>{t.product.moreInfoText}</Toggle.Content>
        </Toggle>
      </div>
    </div>
  );
}

ProductDetails.propTypes = {
  product: PropTypes.object.isRequired,
  language: PropTypes.string.isRequired,
  locale: PropTypes.string.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default ProductDetails;

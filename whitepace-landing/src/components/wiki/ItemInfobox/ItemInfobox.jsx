import PropTypes from 'prop-types';
import Badge from '../../ui/Badge/Badge';
import RatingStars from '../../ui/RatingStars/RatingStars';
import FavoriteButton from '../../ui/FavoriteButton/FavoriteButton';
import './ItemInfobox.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

// Правая колонка страницы предмета (как «инфобокс» на вики Terraria)
function ItemInfobox({ item, categoryLabel, rows, isFavorite, onToggleFavorite, t }) {
  return (
    <aside className="infobox">
      <h2 className="infobox__title">{item.title}</h2>
      <div className="infobox__image-wrap">
        <img className="infobox__image" src={item.imageUrl} alt={item.title} onError={hideBrokenImage} />
        <div className="infobox__fav">
          <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} t={t.favorite} />
        </div>
      </div>

      <dl className="infobox__rows">
        <div className="infobox__row">
          <dt>{t.item.infobox.type}</dt>
          <dd><Badge label={item.badgeLabel} colorScheme={item.badgeColor} /></dd>
        </div>
        <div className="infobox__row">
          <dt>{t.item.infobox.category}</dt>
          <dd>{categoryLabel}</dd>
        </div>
        <div className="infobox__row">
          <dt>{t.item.infobox.rating}</dt>
          <dd><RatingStars score={item.rating} reviewsCount={item.reviewsCount} t={t.rating} /></dd>
        </div>
      </dl>

      {rows.length > 0 && (
        <>
          <h3 className="infobox__subtitle">{t.item.infobox.stats}</h3>
          <dl className="infobox__rows">
            {rows.map((r) => (
              <div className="infobox__row" key={r.key}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </aside>
  );
}

ItemInfobox.propTypes = {
  item: PropTypes.object.isRequired,
  categoryLabel: PropTypes.string.isRequired,
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    })
  ).isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default ItemInfobox;

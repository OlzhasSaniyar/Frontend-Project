import PropTypes from 'prop-types';
import Input from '../../common/Input/Input';
import Checkbox from '../../common/Checkbox/Checkbox';
import Button from '../../common/Button/Button';
import './ProductFilters.css';

function ProductFilters({ categories, values, onChange, onReset, hasActive, t }) {
  return (
    <div className="product-filters">
      <h3 className="product-filters__title">{t.filters.title}</h3>

      <fieldset className="choice-group">
        <legend>{t.filters.category}</legend>
        {categories.map((category) => (
          <Checkbox
            key={category}
            type="radio"
            name="category"
            label={t.categories[category]}
            checked={values.category === category}
            onChange={() => onChange({ category })}
          />
        ))}
      </fieldset>

      <fieldset className="choice-group">
        <legend>{t.filters.price}</legend>
        <div className="product-filters__price">
          <Input type="number" min="0" label={t.filters.minPrice} value={values.minPrice} onChange={(minPrice) => onChange({ minPrice })} />
          <Input type="number" min="0" label={t.filters.maxPrice} value={values.maxPrice} onChange={(maxPrice) => onChange({ maxPrice })} />
        </div>
      </fieldset>

      <Checkbox label={t.filters.inStock} checked={values.inStock} onChange={(inStock) => onChange({ inStock })} />

      {hasActive && (
        <Button variant="outline" size="small" onClick={onReset}>
          {t.filters.reset}
        </Button>
      )}
    </div>
  );
}

ProductFilters.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  values: PropTypes.shape({
    category: PropTypes.string.isRequired,
    minPrice: PropTypes.string.isRequired,
    maxPrice: PropTypes.string.isRequired,
    inStock: PropTypes.bool.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  hasActive: PropTypes.bool.isRequired,
  t: PropTypes.object.isRequired,
};

export default ProductFilters;

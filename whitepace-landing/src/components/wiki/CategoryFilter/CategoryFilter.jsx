import PropTypes from 'prop-types';
import './CategoryFilter.css';

function CategoryFilter({ categories, activeCategory, onSelect, labels }) {
  return (
    <div className="filter" role="tablist">
      {categories.map((c) => (
        <button
          key={c}
          role="tab"
          aria-selected={c === activeCategory}
          className={c === activeCategory ? 'filter__btn filter__btn--active' : 'filter__btn'}
          onClick={() => onSelect(c)}
        >
          {labels[c]}
        </button>
      ))}
    </div>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeCategory: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  labels: PropTypes.object.isRequired,
};

export default CategoryFilter;

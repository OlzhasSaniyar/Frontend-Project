export const productCategories = ['all', 'apparel', 'print', 'accessory', 'digital'];

export const productSorts = ['default', 'newest', 'price-asc', 'price-desc', 'rating-desc', 'title-asc'];

export const categoryColor = (category) => {
  switch (category) {
    case 'apparel':
      return 'green';
    case 'print':
      return 'yellow';
    case 'digital':
      return 'green';
    default:
      return 'red';
  }
};

export const isDigital = (product) => product.category === 'digital';

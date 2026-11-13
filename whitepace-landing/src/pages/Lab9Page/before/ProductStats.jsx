import PropTypes from 'prop-types';
import { average, calculateSomething } from '../shared/utils';

// ДО оптимизации: всё считается прямо в теле компонента — при КАЖДОМ рендере,
// в том числе когда пользователь просто нажал + в Counter.
function ProductStats({ products }) {
  console.log('ProductStats render');

  console.log('ProductStats: считаем среднюю цену');
  const avgPrice = average(products, 'price');

  console.log('ProductStats: считаем средний рейтинг');
  const avgRating = average(products, 'rating');

  console.time('calculateSomething');
  const valueIndex = calculateSomething(products);
  console.timeEnd('calculateSomething');

  return (
    <div className="lab9-stats">
      <div><span>Найдено товаров</span><strong>{products.length}</strong></div>
      <div><span>Средняя цена</span><strong>{Math.round(avgPrice).toLocaleString('ru-RU')} ₸</strong></div>
      <div><span>Средний рейтинг</span><strong>{avgRating.toFixed(2)}</strong></div>
      <div><span>«Индекс ценности» (тяжёлый расчёт)</span><strong>{valueIndex}</strong></div>
    </div>
  );
}

ProductStats.propTypes = {
  products: PropTypes.array.isRequired,
};

export default ProductStats;

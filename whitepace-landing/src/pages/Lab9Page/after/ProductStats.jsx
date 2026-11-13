import { useMemo } from 'react';
import PropTypes from 'prop-types';
import { average, calculateSomething } from '../shared/utils';

// ПОСЛЕ оптимизации: каждое вычисление завернуто в useMemo и зависит только от products.
// Намеренно НЕ оборачиваем сам компонент в memo: рендер здесь дешёвый,
// а useMemo наглядно показывает, что при нажатии на Counter пересчёта нет.
function ProductStats({ products }) {
  console.log('ProductStats render');

  const avgPrice = useMemo(() => {
    console.log('ProductStats: считаем среднюю цену');
    return average(products, 'price');
  }, [products]);

  const avgRating = useMemo(() => {
    console.log('ProductStats: считаем средний рейтинг');
    return average(products, 'rating');
  }, [products]);

  const valueIndex = useMemo(() => {
    console.time('calculateSomething');
    const result = calculateSomething(products);
    console.timeEnd('calculateSomething');
    return result;
  }, [products]);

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

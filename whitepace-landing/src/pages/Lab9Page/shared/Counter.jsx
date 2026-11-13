import PropTypes from 'prop-types';

function Counter({ count, onIncrement, onDecrement }) {
  console.log('Counter render');
  return (
    <div className="lab9-counter" title="Не связан с ветками — нужен для проверки ререндеров">
      <button className="lab9-chip lab9-chip--btn" onClick={onDecrement}>−</button>
      <strong className="lab9-counter__value">Counter: {count}</strong>
      <button className="lab9-chip lab9-chip--btn" onClick={onIncrement}>+</button>
    </div>
  );
}

Counter.propTypes = {
  count: PropTypes.number.isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
};

export default Counter;

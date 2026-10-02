import PropTypes from 'prop-types';
import './StatCard.css';

function StatCard({ title, value, change, isPositive, periodLabel }) {
  return (
    <div className="stat">
      <span className="stat__title">{title}</span>
      <span className="stat__value">{value}</span>
      <span className={isPositive ? 'stat__change stat__change--up' : 'stat__change stat__change--down'}>
        {isPositive ? '▲' : '▼'} {change}% {periodLabel}
      </span>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  change: PropTypes.number.isRequired,
  isPositive: PropTypes.bool.isRequired,
  periodLabel: PropTypes.string.isRequired,
};

export default StatCard;

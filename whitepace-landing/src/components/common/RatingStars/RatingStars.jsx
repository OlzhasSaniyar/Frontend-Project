import PropTypes from 'prop-types';
import { format } from '../../../utils/localize';
import './RatingStars.css';

function RatingStars({ score, reviewsCount, t }) {
  const filled = Math.round(score);
  return (
    <div className="rating" aria-label={format(t.label, { score })}>
      <span className="rating__stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= filled ? 'rating__star rating__star--on' : 'rating__star'}>★</span>
        ))}
      </span>
      <span className="rating__count">
        {score.toFixed(1)}
        {reviewsCount !== undefined && ` (${reviewsCount})`}
      </span>
    </div>
  );
}

RatingStars.propTypes = {
  score: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number,
  t: PropTypes.shape({ label: PropTypes.string.isRequired }).isRequired,
};

export default RatingStars;

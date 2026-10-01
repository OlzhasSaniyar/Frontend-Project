import PropTypes from 'prop-types';
import './RatingStars.css';

function RatingStars({ score, reviewsCount }) {
  const filled = Math.round(score);
  return (
    <div className="rating" aria-label={`Рейтинг ${score} из 5`}>
      <span className="rating__stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= filled ? 'rating__star rating__star--on' : 'rating__star'}>★</span>
        ))}
      </span>
      <span className="rating__count">{score.toFixed(1)} ({reviewsCount})</span>
    </div>
  );
}

RatingStars.propTypes = {
  score: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number.isRequired,
};

export default RatingStars;

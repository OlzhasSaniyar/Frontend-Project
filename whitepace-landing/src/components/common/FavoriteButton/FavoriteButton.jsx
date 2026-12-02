import PropTypes from 'prop-types';
import './FavoriteButton.css';

function FavoriteButton({ isFavorite, onToggle, t }) {
  return (
    <button
      className={isFavorite ? 'favorite favorite--active' : 'favorite'}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? t.remove : t.add}
      onClick={onToggle}
    >
      {isFavorite ? '♥' : '♡'}
    </button>
  );
}

FavoriteButton.propTypes = {
  isFavorite: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  t: PropTypes.shape({ add: PropTypes.string.isRequired, remove: PropTypes.string.isRequired }).isRequired,
};

export default FavoriteButton;

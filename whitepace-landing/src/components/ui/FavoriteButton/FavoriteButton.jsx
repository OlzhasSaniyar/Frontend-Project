import PropTypes from 'prop-types';
import './FavoriteButton.css';

function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      className={isFavorite ? 'favorite favorite--active' : 'favorite'}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      onClick={onToggle}
    >
      {isFavorite ? '♥' : '♡'}
    </button>
  );
}

FavoriteButton.propTypes = {
  isFavorite: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

export default FavoriteButton;

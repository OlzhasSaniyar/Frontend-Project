import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label="Страницы каталога">
      <Button text="← Назад" variant="secondary" isDisabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)} />
      <ul className="pagination__pages">
        {pages.map((p) => (
          <li key={p}>
            <button
              className={p === currentPage ? 'pagination__page pagination__page--active' : 'pagination__page'}
              aria-current={p === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>
      <Button text="Вперёд →" variant="secondary" isDisabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)} />
    </nav>
  );
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination;

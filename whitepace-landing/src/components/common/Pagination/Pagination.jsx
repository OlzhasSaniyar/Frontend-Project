import PropTypes from 'prop-types';
import Button from '../Button/Button';
import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange, t }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label={t.label}>
      <Button variant="secondary" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>{t.prev}</Button>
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
      <Button variant="secondary" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>{t.next}</Button>
    </nav>
  );
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default Pagination;

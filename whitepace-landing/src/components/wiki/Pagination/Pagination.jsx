import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange, t }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label={t.label}>
      <Button text={t.prev} variant="secondary" isDisabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)} />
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
      <Button text={t.next} variant="secondary" isDisabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)} />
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

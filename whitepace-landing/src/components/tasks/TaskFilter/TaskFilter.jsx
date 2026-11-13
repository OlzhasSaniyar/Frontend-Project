import PropTypes from 'prop-types';
import './TaskFilter.css';

const FILTERS = ['all', 'active', 'completed'];

function TaskFilter({ value, onChange, t }) {
  return (
    <div className="task-filter" role="group" aria-label={t.filtersLabel}>
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={filter === value ? 'btn btn--primary' : 'btn btn--outline'}
          aria-pressed={filter === value}
          onClick={() => onChange(filter)}
        >
          {t.filters[filter]}
        </button>
      ))}
    </div>
  );
}

TaskFilter.propTypes = {
  value: PropTypes.oneOf(FILTERS).isRequired,
  onChange: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default TaskFilter;

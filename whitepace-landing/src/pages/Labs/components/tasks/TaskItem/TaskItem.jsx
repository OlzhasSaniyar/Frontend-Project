import PropTypes from 'prop-types';
import './TaskItem.css';

function TaskItem({ task, onToggle, onDelete, t }) {
  return (
    <li className={task.completed ? 'task-item task-item--done' : 'task-item'}>
      <label className="task-item__label">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span className="task-item__text">{task.text}</span>
      </label>
      <button
        className="btn btn--outline"
        type="button"
        aria-label={`${t.delete}: ${task.text}`}
        onClick={() => onDelete(task.id)}
      >
        {t.delete}
      </button>
    </li>
  );
}

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default TaskItem;

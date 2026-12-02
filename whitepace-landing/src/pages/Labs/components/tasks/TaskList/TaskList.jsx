import PropTypes from 'prop-types';
import TaskItem from '../TaskItem/TaskItem';
import './TaskList.css';

function TaskList({ tasks, emptyText, onToggle, onDelete, t }) {
  if (tasks.length === 0) {
    return <p className="task-list__empty">{emptyText}</p>;
  }

  return (
    <ul className="task-list" aria-label={t.listLabel}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} t={t} />
      ))}
    </ul>
  );
}

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(PropTypes.object).isRequired,
  emptyText: PropTypes.string.isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default TaskList;

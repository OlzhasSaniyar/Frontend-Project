import { useEffect, useRef, useState } from 'react';
import Panel from '../../../components/common/Panel/Panel';
import TaskForm from '../components/tasks/TaskForm/TaskForm';
import TaskList from '../components/tasks/TaskList/TaskList';
import TaskFilter from '../components/tasks/TaskFilter/TaskFilter';
import { useLanguage } from '../../../context/LanguageContext';
import { format } from '../../../utils/localize';
import './TasksPage.css';

const FILTER_RULES = {
  all: () => true,
  active: (task) => !task.completed,
  completed: (task) => task.completed,
};

function TasksPage() {
  const { ui } = useLanguage();
  const t = ui.tasks;
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const nextId = useRef(1);

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  const addTask = (text) => {
    const id = nextId.current++;
    setTasks((prev) => [...prev, { id, text, completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const visibleTasks = tasks.filter(FILTER_RULES[filter]);
  const activeCount = tasks.filter(FILTER_RULES.active).length;
  const emptyText = tasks.length === 0 ? t.empty : t.emptyFiltered;

  return (
    <div className="portal-grid">
      <Panel title={t.title} subtitle={t.subtitle} span={12}>
        <TaskForm onAdd={addTask} t={t} />
        <div className="tasks-toolbar">
          <TaskFilter value={filter} onChange={setFilter} t={t} />
          <p className="tasks-left">{format(t.left, { count: activeCount })}</p>
        </div>
        <TaskList tasks={visibleTasks} emptyText={emptyText} onToggle={toggleTask} onDelete={deleteTask} t={t} />
      </Panel>
    </div>
  );
}

export default TasksPage;

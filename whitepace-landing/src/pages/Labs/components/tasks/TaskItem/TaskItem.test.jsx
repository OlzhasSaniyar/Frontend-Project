import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TaskItem from './TaskItem';
import { uiTexts } from '../../../../../localization';

const t = uiTexts.ru.tasks;
const noop = () => {};

function ItemWithState({ initial }) {
  const [task, setTask] = useState(initial);
  if (!task) return <p>список пуст</p>;
  return (
    <ul>
      <TaskItem
        task={task}
        onToggle={() => setTask((prev) => ({ ...prev, completed: !prev.completed }))}
        onDelete={() => setTask(null)}
        t={t}
      />
    </ul>
  );
}

describe('TaskItem', () => {
  it('показывает название задачи', () => {
    render(
      <ul>
        <TaskItem task={{ id: 1, text: 'Найти ключ', completed: false }} onToggle={noop} onDelete={noop} t={t} />
      </ul>
    );
    expect(screen.getByText('Найти ключ')).toBeInTheDocument();
  });

  it('показывает выполненную задачу с отмеченным чекбоксом', () => {
    render(
      <ul>
        <TaskItem task={{ id: 1, text: 'Найти ключ', completed: true }} onToggle={noop} onDelete={noop} t={t} />
      </ul>
    );
    expect(screen.getByRole('checkbox', { name: 'Найти ключ' })).toBeChecked();
  });

  it('отмечает задачу выполненной по клику на чекбокс', async () => {
    const user = userEvent.setup();
    render(<ItemWithState initial={{ id: 1, text: 'Найти ключ', completed: false }} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Найти ключ' });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it('снимает отметку при повторном клике', async () => {
    const user = userEvent.setup();
    render(<ItemWithState initial={{ id: 1, text: 'Найти ключ', completed: true }} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Найти ключ' });

    await user.click(checkbox);

    expect(checkbox).not.toBeChecked();
  });

  it('удаляет задачу по клику на «Удалить»', async () => {
    const user = userEvent.setup();
    render(<ItemWithState initial={{ id: 1, text: 'Найти ключ', completed: false }} />);

    await user.click(screen.getByRole('button', { name: `${t.delete}: Найти ключ` }));

    expect(screen.queryByText('Найти ключ')).not.toBeInTheDocument();
    expect(screen.getByText('список пуст')).toBeInTheDocument();
  });
});

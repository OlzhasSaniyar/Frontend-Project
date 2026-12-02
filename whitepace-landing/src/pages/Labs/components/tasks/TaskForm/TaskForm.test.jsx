import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaskForm from './TaskForm';
import { uiTexts } from '../../../../../localization';

const t = uiTexts.ru.tasks;

function FormWithList() {
  const [items, setItems] = useState([]);
  return (
    <>
      <TaskForm onAdd={(text) => setItems((prev) => [...prev, text])} t={t} />
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

describe('TaskForm', () => {
  it('показывает поле ввода', () => {
    render(<TaskForm onAdd={vi.fn()} t={t} />);
    expect(screen.getByPlaceholderText(t.placeholder)).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('показывает кнопку «Добавить»', () => {
    render(<TaskForm onAdd={vi.fn()} t={t} />);
    expect(screen.getByRole('button', { name: t.add })).toBeInTheDocument();
  });

  it('новая задача появляется в списке после ввода и клика', async () => {
    const user = userEvent.setup();
    render(<FormWithList />);

    await user.type(screen.getByPlaceholderText(t.placeholder), 'Learn React Testing');
    await user.click(screen.getByRole('button', { name: t.add }));

    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();
  });

  it('не добавляет пустую задачу и показывает ошибку', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} t={t} />);

    await user.click(screen.getByRole('button', { name: t.add }));

    expect(onAdd).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(t.emptyError);
  });

  it('не добавляет задачу из одних пробелов', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} t={t} />);

    await user.type(screen.getByPlaceholderText(t.placeholder), '   ');
    await user.click(screen.getByRole('button', { name: t.add }));

    expect(onAdd).not.toHaveBeenCalled();
  });

  it('очищает поле ввода после успешного добавления', async () => {
    const user = userEvent.setup();
    render(<TaskForm onAdd={vi.fn()} t={t} />);
    const input = screen.getByPlaceholderText(t.placeholder);

    await user.type(input, 'Найти ключ');
    await user.click(screen.getByRole('button', { name: t.add }));

    expect(input).toHaveValue('');
  });

  it('добавляет задачу по нажатию Enter', async () => {
    const user = userEvent.setup();
    render(<FormWithList />);

    await user.type(screen.getByPlaceholderText(t.placeholder), 'Победить босса{Enter}');

    expect(screen.getByText('Победить босса')).toBeInTheDocument();
  });
});

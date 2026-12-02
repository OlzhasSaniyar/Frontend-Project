import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaskFilter from './TaskFilter';
import { uiTexts } from '../../../../../localization';

const t = uiTexts.ru.tasks;

describe('TaskFilter', () => {
  it('показывает три фильтра', () => {
    render(<TaskFilter value="all" onChange={vi.fn()} t={t} />);
    expect(screen.getByRole('button', { name: t.filters.all })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: t.filters.active })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: t.filters.completed })).toBeInTheDocument();
  });

  it('выделяет выбранный фильтр', () => {
    render(<TaskFilter value="active" onChange={vi.fn()} t={t} />);
    expect(screen.getByRole('button', { name: t.filters.active })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: t.filters.all })).toHaveAttribute('aria-pressed', 'false');
  });

  it('сообщает о выборе другого фильтра', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TaskFilter value="all" onChange={onChange} t={t} />);

    await user.click(screen.getByRole('button', { name: t.filters.completed }));

    expect(onChange).toHaveBeenCalledWith('completed');
  });
});

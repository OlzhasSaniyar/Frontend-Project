import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TasksPage from './TasksPage';
import { LanguageProvider } from '../../../context/LanguageContext';
import { uiTexts } from '../../../localization';

const t = uiTexts.ru.tasks;

function renderPage() {
  const user = userEvent.setup();
  render(
    <LanguageProvider>
      <TasksPage />
    </LanguageProvider>
  );
  return user;
}

async function addTask(user, text) {
  await user.type(screen.getByPlaceholderText(t.placeholder), text);
  await user.click(screen.getByRole('button', { name: t.add }));
}

async function openFilter(user, name) {
  await user.click(screen.getByRole('button', { name }));
}

describe('TasksPage', () => {
  it('показывает «Задач пока нет», когда список пуст', () => {
    renderPage();
    expect(screen.getByText(t.empty)).toBeInTheDocument();
  });

  it('добавленная задача появляется в списке, а пустое сообщение исчезает', async () => {
    const user = renderPage();

    await addTask(user, 'Найти ключ');

    expect(screen.getByText('Найти ключ')).toBeInTheDocument();
    expect(screen.queryByText(t.empty)).not.toBeInTheDocument();
  });

  it('счётчик оставшихся задач меняется при выполнении', async () => {
    const user = renderPage();
    await addTask(user, 'Первая');
    await addTask(user, 'Вторая');
    expect(screen.getByText('Осталось задач: 2')).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Первая' }));

    expect(screen.getByText('Осталось задач: 1')).toBeInTheDocument();
  });

  it('удаляет только выбранную задачу', async () => {
    const user = renderPage();
    await addTask(user, 'Первая');
    await addTask(user, 'Вторая');

    await user.click(screen.getByRole('button', { name: `${t.delete}: Первая` }));

    expect(screen.queryByText('Первая')).not.toBeInTheDocument();
    expect(screen.getByText('Вторая')).toBeInTheDocument();
  });

  it('фильтры All, Active и Completed работают с несколькими задачами', async () => {
    const user = renderPage();
    await addTask(user, 'Задача 1');
    await addTask(user, 'Задача 2');
    await addTask(user, 'Задача 3');
    await user.click(screen.getByRole('checkbox', { name: 'Задача 2' }));

    await openFilter(user, t.filters.all);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);

    await openFilter(user, t.filters.active);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Задача 1')).toBeInTheDocument();
    expect(screen.getByText('Задача 3')).toBeInTheDocument();
    expect(screen.queryByText('Задача 2')).not.toBeInTheDocument();

    await openFilter(user, t.filters.completed);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Задача 2')).toBeInTheDocument();
  });

  it('показывает отдельное сообщение, если в фильтре нет задач', async () => {
    const user = renderPage();
    await addTask(user, 'Найти ключ');

    await openFilter(user, t.filters.completed);

    expect(screen.getByText(t.emptyFiltered)).toBeInTheDocument();
  });

  it('полный сценарий: добавление, выполнение, фильтрация, удаление', async () => {
    const user = renderPage();

    await addTask(user, 'Learn React Testing');
    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Learn React Testing' }));
    expect(screen.getByRole('checkbox', { name: 'Learn React Testing' })).toBeChecked();

    await openFilter(user, t.filters.completed);
    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: `${t.delete}: Learn React Testing` }));
    expect(screen.queryByText('Learn React Testing')).not.toBeInTheDocument();

    await openFilter(user, t.filters.all);
    expect(screen.getByText(t.empty)).toBeInTheDocument();
  });
});

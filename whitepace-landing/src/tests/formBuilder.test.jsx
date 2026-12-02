import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, renderWithProviders } from './renderApp';
import { FormProvider } from '../components/forms/builder/FormProvider';
import FormBuilder from '../components/forms/builder/FormBuilder';
import { ApiError, formsApi, resetApiMocks, signIn, user as testUser } from './mockApi';

vi.mock('../services/api', async () => await import('./mockApi'));

const playtestForm = {
  id: 9,
  title: 'Заявка на плейтест',
  description: 'Расскажите о себе',
  isPublished: true,
  updatedAt: '2026-12-01T10:00:00Z',
  submissionsCount: 0,
  fields: [
    { id: 'f1', label: 'Ник в Discord', type: 'text', required: true, options: [] },
    { id: 'f2', label: 'Почта для ключа', type: 'email', required: true, options: [] },
    { id: 'f3', label: 'Любимый жанр', type: 'select', required: false, options: ['Метроидвания', 'Soulslike'] },
  ],
};

describe('Конструктор анкет', () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it('добавляет поле, меняет его и отменяет изменения через Undo/Redo', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <FormProvider>
        <FormBuilder />
      </FormProvider>
    );
    const addForm = screen.getByRole('button', { name: '+ Добавить поле' }).closest('form');

    await user.type(within(addForm).getByLabelText('Название поля'), 'Ник');
    await user.click(screen.getByRole('button', { name: '+ Добавить поле' }));

    const structure = screen.getByRole('list', { name: 'Структура формы' });
    expect(within(structure).getByDisplayValue('Ник')).toBeInTheDocument();
    expect(within(addForm).getByLabelText('Название поля')).toHaveValue('');
    expect(within(addForm).getByLabelText('Название поля')).toHaveFocus();

    await user.click(within(structure).getByLabelText('Обязательное'));
    await user.click(within(structure).getByRole('button', { name: 'Удалить поле: Ник' }));
    expect(within(structure).queryByDisplayValue('Ник')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '↶ Отменить' }));
    expect(within(structure).getByLabelText('Обязательное')).toBeChecked();
    await user.click(screen.getByRole('button', { name: '↶ Отменить' }));
    expect(within(structure).getByLabelText('Обязательное')).not.toBeChecked();
    await user.click(screen.getByRole('button', { name: '↷ Повторить' }));
    expect(within(structure).getByLabelText('Обязательное')).toBeChecked();
  });

  it('в режиме Preview валидирует поля и показывает отправленный объект', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <FormProvider initialSchema={playtestForm}>
        <FormBuilder />
      </FormProvider>
    );

    await user.click(screen.getByRole('tab', { name: 'Предпросмотр' }));
    const panel = screen.getByRole('tabpanel');
    await user.type(within(panel).getByLabelText('Почта для ключа *'), 'wrong');
    await user.click(within(panel).getByRole('button', { name: 'Отправить' }));

    expect(within(panel).getByText('Обязательное поле')).toBeInTheDocument();
    expect(within(panel).getByText('Некорректный email')).toBeInTheDocument();

    await user.type(within(panel).getByLabelText('Ник в Discord *'), 'rina');
    await user.clear(within(panel).getByLabelText('Почта для ключа *'));
    await user.type(within(panel).getByLabelText('Почта для ключа *'), 'rina@example.com');
    await user.selectOptions(within(panel).getByLabelText('Любимый жанр'), 'Soulslike');
    await user.click(within(panel).getByRole('button', { name: 'Отправить' }));

    const result = await within(panel).findByText('Отправленные значения');
    expect(result.nextSibling.textContent).toContain('"Ник в Discord": "rina"');
    expect(result.nextSibling.textContent).toContain('"Любимый жанр": "Soulslike"');
  });

  it('админ сохраняет новую анкету на сервер', async () => {
    const user = userEvent.setup();
    signIn({ ...testUser, isAdmin: true });
    formsApi.create.mockResolvedValue({ ...playtestForm, id: 11 });
    formsApi.get.mockResolvedValue({ ...playtestForm, id: 11 });
    renderApp('/profile/forms/new');

    await user.click(await screen.findByRole('button', { name: 'Сохранить' }));
    expect(await screen.findByText('Введите название анкеты')).toBeInTheDocument();
    expect(formsApi.create).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText('Название анкеты'), 'Бета-тест');
    await user.click(screen.getByRole('button', { name: 'Сохранить' }));

    expect(formsApi.create).toHaveBeenCalledWith(expect.objectContaining({ title: 'Бета-тест', fields: [] }));
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/profile/forms/11'));
  });
});

describe('Анкета плейтеста для игрока', () => {
  beforeEach(() => {
    resetApiMocks();
    formsApi.get.mockResolvedValue(playtestForm);
  });

  it('гостю предлагает войти', async () => {
    renderApp('/playtest/9');
    expect(await screen.findByText('Войдите в аккаунт, чтобы отправить анкету.')).toBeInTheDocument();
  });

  it('отправляет ответы на сервер', async () => {
    const user = userEvent.setup();
    signIn();
    formsApi.submit.mockResolvedValue({ id: 1 });
    renderApp('/playtest/9');

    await user.type(await screen.findByLabelText('Ник в Discord *'), 'rina');
    await user.type(screen.getByLabelText('Почта для ключа *'), 'rina@example.com');
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(formsApi.submit).toHaveBeenCalledWith(9, { f1: 'rina', f2: 'rina@example.com', f3: '' });
    expect(await screen.findByText('Анкета отправлена, спасибо! Мы напишем на почту.')).toBeInTheDocument();
  });

  it('показывает ошибки валидации от сервера', async () => {
    const user = userEvent.setup();
    signIn();
    formsApi.submit.mockRejectedValue(new ApiError(400, null, { f2: 'email' }));
    renderApp('/playtest/9');

    await user.type(await screen.findByLabelText('Ник в Discord *'), 'rina');
    await user.type(screen.getByLabelText('Почта для ключа *'), 'a@b.c');
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(await screen.findByText('Некорректный email')).toBeInTheDocument();
  });
});

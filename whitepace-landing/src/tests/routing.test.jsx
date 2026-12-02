import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './renderApp';
import { formsApi, ordersApi, resetApiMocks, signIn, user as testUser } from './mockApi';

vi.mock('../services/api', async () => await import('./mockApi'));

describe('Маршрутизация', () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it.each([
    ['/', 'Новое в магазине'],
    ['/wiki', 'Предметы, броня, враги и персонажи игры с описаниями и оценками игроков'],
    ['/products', 'Мерч и цифровые товары по игре'],
    ['/favorites', 'Сохранённые товары и предметы вики'],
    ['/cart', 'Проверьте заказ перед оформлением'],
    ['/login', 'Войдите, чтобы оформлять заказы и заполнять анкеты плейтеста'],
    ['/register', 'Заполните форму, чтобы создать аккаунт'],
    ['/playtest', 'Анкеты для игроков, которые хотят попасть на тесты'],
    ['/labs', 'Отдельные задания курса, которые не вошли в основное приложение'],
  ])('страница %s открывается', async (route, text) => {
    renderApp(route);
    expect(await screen.findByText(text)).toBeInTheDocument();
  });

  it('неизвестный URL показывает 404', () => {
    renderApp('/no-such-page');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });

  it('/404 показывает страницу «не найдено»', () => {
    renderApp('/404');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });

  it('старые адреса вики перенаправляются', async () => {
    renderApp('/item/3');
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/wiki/3'));
  });

  it('вложенные маршруты профиля работают через Outlet', async () => {
    const user = userEvent.setup();
    signIn();
    ordersApi.list.mockResolvedValue([
      {
        id: 5,
        status: 'created',
        total: 6990,
        createdAt: '2026-12-01T10:00:00Z',
        items: [{ productId: 1, title: { ru: 'Футболка «ELIZA;BETH»', en: 'T-shirt' }, price: 6990, quantity: 1 }],
      },
    ]);
    renderApp('/profile');

    await user.click(await screen.findByRole('link', { name: 'Заказы' }));
    expect(await screen.findByText('Заказ №5')).toBeInTheDocument();
    expect(screen.getByText('Футболка «ELIZA;BETH» × 1')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Настройки' }));
    expect(screen.getByLabelText('Отображаемое имя')).toHaveValue('Рина');
    expect(screen.getByTestId('location')).toHaveTextContent('/profile/settings');
  });

  it('раздел анкет недоступен обычному пользователю', async () => {
    signIn();
    renderApp('/profile/forms');

    expect(await screen.findByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
    expect(formsApi.listAll).not.toHaveBeenCalled();
  });

  it('администратор видит раздел анкет', async () => {
    signIn({ ...testUser, isAdmin: true });
    formsApi.listAll.mockResolvedValue([
      { id: 1, title: 'Заявка на плейтест', description: '', fields: [], isPublished: true, updatedAt: '2026-12-01T10:00:00Z', submissionsCount: 3 },
    ]);
    renderApp('/profile/forms');

    expect(await screen.findByText('Заявка на плейтест')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ответы: 3' })).toBeInTheDocument();
  });
});

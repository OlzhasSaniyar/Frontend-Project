import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import UsersPage from './UsersPage';
import { LanguageProvider } from '../../../context/LanguageContext';
import { uiTexts } from '../../../localization';
import { format } from '../../../utils/localize';

const t = uiTexts.ru.users;

const users = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'sincere@april.biz', phone: '1-770-736-8031', company: { name: 'Romaguera-Crona' } },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'shanna@melissa.tv', phone: '010-692-6593', company: { name: 'Deckow-Crist' } },
  { id: 3, name: 'Clementine Bauch', username: 'Samantha', email: 'nathan@yesenia.net', phone: '1-463-123-4447', company: { name: 'Romaguera-Jacobson' } },
];

const okResponse = (body) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });
const failResponse = (status) => Promise.resolve({ ok: false, status, json: () => Promise.resolve({}) });

function renderPage() {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <LanguageProvider>
        <UsersPage />
      </LanguageProvider>
    </MemoryRouter>
  );
  return user;
}

describe('UsersPage', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('Loading: показывает «Загрузка...» пока идёт запрос', () => {
    fetch.mockReturnValue(new Promise(() => {}));
    renderPage();
    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
  });

  it('Success: показывает пользователей после загрузки', async () => {
    fetch.mockReturnValue(okResponse(users));
    renderPage();

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();
    expect(screen.queryByText('Загрузка...')).not.toBeInTheDocument();
  });

  it('Error: показывает сообщение, если сервер недоступен', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'));
    renderPage();

    expect(await screen.findByText(t.networkError)).toBeInTheDocument();
    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
  });

  it('Error: показывает код, если сервер вернул ошибку', async () => {
    fetch.mockReturnValue(failResponse(500));
    renderPage();

    expect(await screen.findByText(format(t.serverError, { status: 500 }))).toBeInTheDocument();
  });

  it('поиск показывает только подходящего пользователя', async () => {
    fetch.mockReturnValue(okResponse(users));
    const user = renderPage();
    await screen.findByText('Leanne Graham');

    await user.type(screen.getByPlaceholderText(t.searchPlaceholder), 'Ervin');

    await waitFor(() => expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument(), { timeout: 2000 });
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    expect(screen.queryByText('Clementine Bauch')).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('поиск без результатов показывает «Пользователи не найдены»', async () => {
    fetch.mockReturnValue(okResponse(users));
    const user = renderPage();
    await screen.findByText('Leanne Graham');

    await user.type(screen.getByPlaceholderText(t.searchPlaceholder), 'zzz');

    expect(await screen.findByText(t.empty, {}, { timeout: 2000 })).toBeInTheDocument();
  });

  it('«Очистить поиск» возвращает полный список', async () => {
    fetch.mockReturnValue(okResponse(users));
    const user = renderPage();
    await screen.findByText('Leanne Graham');
    await user.type(screen.getByPlaceholderText(t.searchPlaceholder), 'Ervin');
    await waitFor(() => expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument(), { timeout: 2000 });

    await user.click(screen.getByRole('button', { name: t.clearSearch }));

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();
  });

  it('«Повторить запрос» после ошибки загружает пользователей', async () => {
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch')).mockReturnValueOnce(okResponse(users));
    const user = renderPage();
    await screen.findByText(t.networkError);

    await user.click(screen.getByRole('button', { name: t.retry }));

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.queryByText(t.networkError)).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

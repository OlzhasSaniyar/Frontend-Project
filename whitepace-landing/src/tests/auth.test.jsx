import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './renderApp';
import { ApiError, authApi, resetApiMocks, signIn, user as testUser } from './mockApi';

vi.mock('../services/api', async () => await import('./mockApi'));

async function fillRegisterForm(user) {
  await user.type(screen.getByLabelText('Имя'), 'Рина');
  await user.type(screen.getByLabelText('Email'), 'rina@example.com');
  await user.type(screen.getByLabelText('Пароль'), 'secret123');
  await user.type(screen.getByLabelText('Возраст'), '21');
  await user.selectOptions(screen.getByLabelText('Страна'), 'kz');
  await user.click(screen.getByLabelText('Женский'));
  await user.click(screen.getByLabelText('Художник'));
}

describe('Регистрация', () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it('показывает ошибки валидации при пустой форме', async () => {
    const user = userEvent.setup();
    renderApp('/register');

    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(screen.getByText('Введите имя')).toBeInTheDocument();
    expect(screen.getByText('Введите email')).toBeInTheDocument();
    expect(screen.getByText('Выберите страну', { selector: '.field__error' })).toBeInTheDocument();
    expect(screen.getByText('Выберите хотя бы одно призвание')).toBeInTheDocument();
    expect(authApi.register).not.toHaveBeenCalled();
  });

  it('reset очищает форму и ошибки', async () => {
    const user = userEvent.setup();
    renderApp('/register');

    await user.type(screen.getByLabelText('Имя'), 'Рина');
    await user.click(screen.getByRole('button', { name: 'Отправить' }));
    await user.click(screen.getByRole('button', { name: 'Сбросить' }));

    expect(screen.getByLabelText('Имя')).toHaveValue('');
    expect(screen.queryByText('Введите email')).not.toBeInTheDocument();
  });

  it('регистрирует пользователя и открывает профиль', async () => {
    const user = userEvent.setup();
    authApi.register.mockResolvedValue({ token: 'new-token', user: testUser });
    renderApp('/register');

    await fillRegisterForm(user);
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(authApi.register).toHaveBeenCalledWith({
      name: 'Рина',
      email: 'rina@example.com',
      password: 'secret123',
      age: 21,
      country: 'kz',
      gender: 'female',
      roles: ['artist'],
      about: '',
    });
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/profile'));
    expect(localStorage.getItem('token')).toBe('new-token');
    expect(await screen.findByText('rina@example.com', { selector: 'dd' })).toBeInTheDocument();
  });

  it('показывает ошибку сервера, если почта занята', async () => {
    const user = userEvent.setup();
    authApi.register.mockRejectedValue(new ApiError(409, 'emailTaken'));
    renderApp('/register');

    await fillRegisterForm(user);
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(await screen.findByText('Эта почта уже зарегистрирована')).toBeInTheDocument();
  });
});

describe('Вход', () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it('валидирует поля перед отправкой', async () => {
    const user = userEvent.setup();
    renderApp('/login');

    await user.type(screen.getByLabelText('Почта'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Введите корректную почту')).toBeInTheDocument();
    expect(authApi.login).not.toHaveBeenCalled();
  });

  it('входит и возвращает на главную', async () => {
    const user = userEvent.setup();
    authApi.login.mockResolvedValue({ token: 'login-token', user: testUser });
    renderApp('/login');

    await user.type(screen.getByLabelText('Почта'), 'rina@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret123');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(authApi.login).toHaveBeenCalledWith('rina@example.com', 'secret123');
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent(/^\/$/));
    expect(screen.getByText('Рина', { selector: '.user__name' })).toBeInTheDocument();
  });

  it('без «Запомнить меня» хранит токен только до закрытия вкладки', async () => {
    const user = userEvent.setup();
    authApi.login.mockResolvedValue({ token: 'session-token', user: testUser });
    renderApp('/login');

    await user.type(screen.getByLabelText('Почта'), 'rina@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret123');
    await user.click(screen.getByLabelText('Запомнить меня'));
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => expect(sessionStorage.getItem('token')).toBe('session-token'));
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('показывает ошибку при неверном пароле', async () => {
    const user = userEvent.setup();
    authApi.login.mockRejectedValue(new ApiError(401, 'invalidCredentials'));
    renderApp('/login');

    await user.type(screen.getByLabelText('Почта'), 'rina@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'wrongpass');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Неверная почта или пароль')).toBeInTheDocument();
  });
});

describe('Защищённый профиль', () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it('гостя перенаправляет на /login', async () => {
    renderApp('/profile');

    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/login'));
    expect(screen.getByText('Эта страница доступна только после входа')).toBeInTheDocument();
  });

  it('после входа возвращает на страницу, куда шёл пользователь', async () => {
    const user = userEvent.setup();
    authApi.login.mockResolvedValue({ token: 'login-token', user: testUser });
    renderApp('/profile/orders');

    await user.type(await screen.findByLabelText('Почта'), 'rina@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret123');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/profile/orders'));
  });

  it('авторизованному пользователю показывает профиль', async () => {
    signIn();
    renderApp('/profile');

    expect(await screen.findByText('rina@example.com', { selector: 'dd' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Заказы' })).toBeInTheDocument();
  });

  it('просроченный токен удаляется и ведёт на вход', async () => {
    localStorage.setItem('token', 'expired');
    authApi.me.mockRejectedValue(new ApiError(401, null));
    renderApp('/profile');

    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/login'));
    expect(localStorage.getItem('token')).toBeNull();
  });
});

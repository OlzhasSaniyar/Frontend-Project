import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './renderApp';
import { products, productsApi, ordersApi, resetApiMocks, signIn } from './mockApi';

vi.mock('../services/api', async () => await import('./mockApi'));

const cartLink = () => screen.getByTestId('cart-link');

describe('Магазин', () => {
  beforeEach(() => {
    resetApiMocks();
  });

  it('открывает каталог и показывает товары из API', async () => {
    renderApp('/products');

    expect(await screen.findByText('Футболка «ELIZA;BETH»')).toBeInTheDocument();
    expect(screen.getByText('Худи «Absolver»')).toBeInTheDocument();
    expect(screen.getByText('Найдено товаров: 3')).toBeInTheDocument();
    expect(productsApi.list).toHaveBeenCalledWith(expect.objectContaining({ category: 'all', sort: 'default', lang: 'ru' }), expect.anything());
  });

  it('ищет товар с задержкой (debounce) и пишет запрос в URL', async () => {
    const user = userEvent.setup();
    renderApp('/products');
    await screen.findByText('Футболка «ELIZA;BETH»');
    productsApi.list.mockResolvedValue([products[1]]);

    await user.type(screen.getByLabelText('Поиск товара'), 'худи');

    expect(screen.getByTestId('location')).toHaveTextContent('/products?q=%D1%85%D1%83%D0%B4%D0%B8');
    await waitFor(() => expect(productsApi.list).toHaveBeenLastCalledWith(expect.objectContaining({ q: 'худи' }), expect.anything()));
    expect(productsApi.list.mock.calls.filter(([params]) => params.q === 'х')).toHaveLength(0);
    await waitFor(() => expect(screen.queryByText('Футболка «ELIZA;BETH»')).not.toBeInTheDocument());
    expect(screen.getByText('Худи «Absolver»')).toBeInTheDocument();
  });

  it('фильтрует по категории через URL', async () => {
    const user = userEvent.setup();
    renderApp('/products');
    await screen.findByText('Футболка «ELIZA;BETH»');

    await user.click(screen.getByLabelText('Цифровое'));

    expect(screen.getByTestId('location')).toHaveTextContent('category=digital');
    await waitFor(() => expect(productsApi.list).toHaveBeenLastCalledWith(expect.objectContaining({ category: 'digital' }), expect.anything()));
  });

  it('показывает empty state, если товаров нет', async () => {
    productsApi.list.mockResolvedValue([]);
    renderApp('/products');

    expect(await screen.findByText('Товары не найдены. Попробуйте изменить фильтры.')).toBeInTheDocument();
  });

  it('показывает ошибку и повторяет запрос по кнопке', async () => {
    const user = userEvent.setup();
    productsApi.list.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    renderApp('/products');

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить товары');
    await user.click(screen.getByRole('button', { name: 'Повторить' }));

    expect(await screen.findByText('Футболка «ELIZA;BETH»')).toBeInTheDocument();
  });

  it('открывает детальную страницу товара по клику и возвращается назад', async () => {
    const user = userEvent.setup();
    renderApp('/products');

    await user.click(await screen.findByRole('link', { name: 'Худи «Absolver»' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Худи «Absolver»' })).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/products/2');
    expect(productsApi.get).toHaveBeenCalledWith('2', expect.anything());

    await user.click(screen.getByRole('tab', { name: 'Характеристики' }));
    expect(screen.getByText('Футер с начёсом')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '← Назад' }));
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/products$/);
  });

  it('показывает 404 для несуществующего товара', async () => {
    renderApp('/products/999');

    expect(await screen.findByText('Такого товара нет в магазине.')).toBeInTheDocument();
  });

  it('добавляет товар в корзину из каталога', async () => {
    const user = userEvent.setup();
    renderApp('/products');
    await screen.findByText('Футболка «ELIZA;BETH»');
    expect(cartLink()).toHaveTextContent('0');

    const [firstAdd] = screen.getAllByRole('button', { name: 'В корзину' });
    await user.click(firstAdd);

    expect(cartLink()).toHaveTextContent('1');
    expect(screen.getByRole('button', { name: 'В корзине ✓' })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('cart'))).toEqual([expect.objectContaining({ id: 1, quantity: 1 })]);
  });

  it('добавляет выбранное количество со страницы товара', async () => {
    const user = userEvent.setup();
    renderApp('/products/1');
    await screen.findByRole('heading', { level: 1 });

    await user.click(screen.getByRole('button', { name: 'Увеличить' }));
    await user.click(screen.getByRole('button', { name: 'Увеличить' }));
    await user.click(screen.getByRole('button', { name: 'В корзину' }));

    expect(cartLink()).toHaveTextContent('3');
  });
});

describe('Корзина', () => {
  beforeEach(() => {
    resetApiMocks();
    localStorage.setItem(
      'cart',
      JSON.stringify([
        { id: 1, title: products[0].title, price: 6990, imageUrl: '', stock: 40, quantity: 2 },
        { id: 3, title: products[2].title, price: 2490, imageUrl: '', stock: 9999, quantity: 1 },
      ])
    );
  });

  it('считает общую стоимость и меняет количество', async () => {
    const user = userEvent.setup();
    renderApp('/cart');

    expect(screen.getByTestId('cart-total').textContent.replace(/\D/g, '')).toBe('16470');

    const shirt = screen.getByRole('link', { name: 'Футболка «ELIZA;BETH»' }).closest('li');
    await user.click(within(shirt).getByRole('button', { name: 'Увеличить' }));

    expect(screen.getByTestId('cart-total').textContent.replace(/\D/g, '')).toBe('23460');
    expect(cartLink()).toHaveTextContent('4');
  });

  it('удаляет товар из корзины после подтверждения', async () => {
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Удалить: Саундтрек ELIZA;BETH' }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent('«Саундтрек ELIZA;BETH» будет удалён из корзины.');
    await user.click(within(dialog).getByRole('button', { name: 'Удалить' }));

    expect(screen.queryByRole('link', { name: 'Саундтрек ELIZA;BETH' })).not.toBeInTheDocument();
    expect(cartLink()).toHaveTextContent('2');
  });

  it('отмена в модальном окне не удаляет товар', async () => {
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Удалить: Саундтрек ELIZA;BETH' }));
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Отмена' }));

    expect(screen.getByRole('link', { name: 'Саундтрек ELIZA;BETH' })).toBeInTheDocument();
  });

  it('гостя при оформлении отправляет на вход', async () => {
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Войти и оформить' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/login');
  });

  it('оформляет заказ, очищает корзину и открывает заказы', async () => {
    const user = userEvent.setup();
    signIn();
    ordersApi.create.mockResolvedValue({ id: 42, status: 'created', total: 16470, createdAt: '2026-12-02T10:00:00Z', items: [] });
    renderApp('/cart');

    await user.click(await screen.findByRole('button', { name: 'Оформить заказ' }));

    expect(ordersApi.create).toHaveBeenCalledWith([
      { productId: 1, quantity: 2 },
      { productId: 3, quantity: 1 },
    ]);
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/profile/orders'));
    expect(cartLink()).toHaveTextContent('0');
  });

  it('показывает FAQ в аккордеоне', async () => {
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: /Можно вернуть товар/ }));

    expect(screen.getByText(/в течение 14 дней, если они не были в использовании/)).toBeInTheDocument();
  });
});

import { vi } from 'vitest';

export class ApiError extends Error {
  constructor(status, code, fields = {}) {
    super(code || `HTTP ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export const products = [
  {
    id: 1,
    category: 'apparel',
    title: { ru: 'Футболка «ELIZA;BETH»', en: 'ELIZA;BETH T-shirt' },
    description: { ru: 'Чёрная футболка', en: 'Black T-shirt' },
    details: { ru: '100% хлопок', en: '100% cotton' },
    price: 6990,
    imageUrl: '/images/characters/Elizabeth.png',
    stock: 40,
    rating: 4.8,
  },
  {
    id: 2,
    category: 'apparel',
    title: { ru: 'Худи «Absolver»', en: 'Absolver hoodie' },
    description: { ru: 'Тёплое худи', en: 'Warm hoodie' },
    details: { ru: 'Футер с начёсом', en: 'Brushed fleece' },
    price: 14990,
    imageUrl: '/images/enemies/Absolver.png',
    stock: 15,
    rating: 4.9,
  },
  {
    id: 3,
    category: 'digital',
    title: { ru: 'Саундтрек ELIZA;BETH', en: 'ELIZA;BETH soundtrack' },
    description: { ru: 'Цифровой альбом', en: 'Digital album' },
    details: { ru: 'MP3 и FLAC', en: 'MP3 and FLAC' },
    price: 2490,
    imageUrl: '/images/items/Light.png',
    stock: 9999,
    rating: 4.7,
  },
];

export const user = {
  id: 7,
  name: 'Рина',
  email: 'rina@example.com',
  age: 21,
  country: 'kz',
  gender: 'female',
  roles: ['artist'],
  about: '',
  isAdmin: false,
};

const TOKEN_KEY = 'token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
  set: (token, remember = true) => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  },
};

export const authApi = {
  register: vi.fn(),
  login: vi.fn(),
  me: vi.fn(),
  updateProfile: vi.fn(),
};

export const productsApi = {
  list: vi.fn(),
  get: vi.fn(),
};

export const favoritesApi = {
  list: vi.fn(),
  add: vi.fn(),
  remove: vi.fn(),
};

export const ordersApi = {
  list: vi.fn(),
  create: vi.fn(),
};

export const formsApi = {
  listPublished: vi.fn(),
  get: vi.fn(),
  submit: vi.fn(),
  listAll: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
  submissions: vi.fn(),
};

export const request = vi.fn();

export function resetApiMocks() {
  [authApi, productsApi, favoritesApi, ordersApi, formsApi].forEach((group) => Object.values(group).forEach((fn) => fn.mockReset()));
  productsApi.list.mockResolvedValue(products);
  productsApi.get.mockImplementation((id) => {
    const product = products.find((p) => String(p.id) === String(id));
    return product ? Promise.resolve(product) : Promise.reject(new ApiError(404, null));
  });
  favoritesApi.list.mockResolvedValue([]);
  favoritesApi.add.mockResolvedValue(null);
  favoritesApi.remove.mockResolvedValue(null);
  ordersApi.list.mockResolvedValue([]);
  formsApi.listPublished.mockResolvedValue([]);
  authApi.me.mockResolvedValue(user);
}

export function signIn(profile = user) {
  localStorage.setItem(TOKEN_KEY, 'test-token');
  authApi.me.mockResolvedValue(profile);
}

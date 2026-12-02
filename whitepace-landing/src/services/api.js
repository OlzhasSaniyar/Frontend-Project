const API_BASE = import.meta.env.VITE_API_URL ?? '/api';
const TOKEN_KEY = 'token';

export class ApiError extends Error {
  constructor(status, code, fields = {}) {
    super(code || `HTTP ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
  set: (token, remember = true) => {
    tokenStorage.clear();
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  },
};

const firstErrors = (errors = {}) =>
  Object.fromEntries(Object.entries(errors).map(([field, codes]) => [field, Array.isArray(codes) ? codes[0] : codes]));

async function parseError(response) {
  const body = await response.json().catch(() => null);
  return new ApiError(response.status, body?.error ?? body?.title ?? null, firstErrors(body?.errors));
}

export async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = { Accept: 'application/json' };
  const token = tokenStorage.get();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(path.startsWith('http') ? path : `${API_BASE}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  if (!response.ok) throw await parseError(response);
  if (response.status === 204) return null;
  return response.json();
}

const query = (params) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') search.set(key, value);
  });
  const text = search.toString();
  return text ? `?${text}` : '';
};

export const authApi = {
  register: (data) => request('/auth/register', { method: 'POST', body: data }),
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  me: (signal) => request('/auth/me', { signal }),
  updateProfile: (data) => request('/auth/me', { method: 'PUT', body: data }),
};

export const productsApi = {
  list: (params, signal) => request(`/products${query(params)}`, { signal }),
  get: (id, signal) => request(`/products/${id}`, { signal }),
};

export const favoritesApi = {
  list: (signal) => request('/favorites', { signal }),
  add: (kind, refId) => request(`/favorites/${kind}/${refId}`, { method: 'PUT' }),
  remove: (kind, refId) => request(`/favorites/${kind}/${refId}`, { method: 'DELETE' }),
};

export const ordersApi = {
  list: (signal) => request('/orders', { signal }),
  create: (items) => request('/orders', { method: 'POST', body: { items } }),
};

export const formsApi = {
  listPublished: (signal) => request('/forms', { signal }),
  get: (id, signal) => request(`/forms/${id}`, { signal }),
  submit: (id, values) => request(`/forms/${id}/submissions`, { method: 'POST', body: { values } }),
  listAll: (signal) => request('/forms/admin', { signal }),
  create: (form) => request('/forms/admin', { method: 'POST', body: form }),
  update: (id, form) => request(`/forms/admin/${id}`, { method: 'PUT', body: form }),
  remove: (id) => request(`/forms/admin/${id}`, { method: 'DELETE' }),
  submissions: (id, signal) => request(`/forms/admin/${id}/submissions`, { signal }),
};

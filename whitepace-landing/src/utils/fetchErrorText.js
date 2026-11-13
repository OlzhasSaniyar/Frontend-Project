import { format } from './localize';

export function fetchErrorText(error, t) {
  if (error.status === 404) return t.notFound;
  if (error.status) return format(t.serverError, { status: error.status });
  return t.networkError;
}

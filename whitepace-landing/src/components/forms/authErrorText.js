export function authErrorText(error, t) {
  if (!error.status) return t.errors.network;
  if (error.code === 'invalidCredentials') return t.errors.invalidCredentials;
  if (error.code === 'emailTaken') return t.errors.emailTaken;
  return t.errors.unknown;
}

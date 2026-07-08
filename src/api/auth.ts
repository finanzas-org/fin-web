import { httpClient } from './httpClient';

// Backend uses Django's stock auth.User — the field is "username", not
// "user". The mockup's Login.jsx form still calls its field "user"; that
// mapping happens at the call site (useLogin), not here.
export function login(username, password) {
  return httpClient.post('/auth/login/', { username, password }).then((res) => res.data);
}

// ROTATE_REFRESH_TOKENS=False on the backend, so the original refresh token
// stays valid and is reused as-is; only a new access token comes back.
export function refreshToken(refresh) {
  return httpClient.post('/auth/refresh/', { refresh }).then((res) => res.data);
}

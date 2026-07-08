import { useMutation } from '@tanstack/react-query';
import { login } from '../api/auth';

export function useLogin() {
  return useMutation({
    mutationFn: ({ username, password }) => login(username, password),
    onSuccess: (data) => {
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
    },
  });
}

// No logout endpoint on the backend (JWTs just expire) — this only clears
// the local session.
export function logout() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

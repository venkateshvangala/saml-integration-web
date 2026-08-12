const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...options,
  });
  return response;
}

export function loginUrl() {
  return `${API_BASE_URL}/auth/login`;
}

export async function fetchMe() {
  const response = await request('/auth/me');
  if (!response.ok) throw new Error('No active session');
  return response.json();
}

export async function logout() {
  await request('/auth/logout', { method: 'POST' });
}

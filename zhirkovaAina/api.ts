import { useAuthStore } from './store/authStore';

const BASE_URL = 'http://185.233.185.109:8080/api/v1';

export type User = {
  id: number;
  email: string;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

function authHeaders(): Record<string, string> {
  const token = useAuthStore.getState().token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ---------- AUTH ----------
export async function login(
  email: string,
  password: string,
): Promise<{ user: User; token: string }> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.log('LOGIN ERROR', res.status, body);
    throw new Error(`Ошибка ${res.status}: ${body}`);
  }
  const data = await res.json();
  console.log('LOGIN OK', data);
  return data;
}

export async function register(
  email: string,
  password: string,
): Promise<{ user: User; token: string }> {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.log('REGISTER ERROR', res.status, body);
    throw new Error(`Ошибка ${res.status}: ${body}`);
  }
  const data = await res.json();
  console.log('REGISTER OK', data);
  return data;
}

// ---------- POSTS ----------
export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/posts`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Ошибка ${res.status}`);
  return res.json();
}

export async function getPost(id: number): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Ошибка ${res.status}`);
  return res.json();
}

export async function createPost(data: {
  title: string;
  content: string;
}): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const body = await res.text();
    console.log('CREATE POST ERROR', res.status, body);
    throw new Error(`Ошибка ${res.status}: ${body}`);
  }
  return res.json();
}

export async function updatePost(
  id: number,
  data: { title: string; content: string },
): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const body = await res.text();
    console.log('UPDATE POST ERROR', res.status, body);
    throw new Error(`Ошибка ${res.status}: ${body}`);
  }
  return res.json();
}

export async function deletePost(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) {
    const body = await res.text();
    console.log('DELETE POST ERROR', res.status, body);
    throw new Error(`Ошибка ${res.status}: ${body}`);
  }
  // 204 No Content — тело не парсим
}
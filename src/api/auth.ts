// src/api/auth.ts
import { api } from './client';

export type SignupForm = {
  firstName: string;
  lastName: string;
  username: string;
  trade: string;
  email: string;
  phoneNumber?: string;
  password: string;
  pin: string;
  turnstileToken?: string | null;
};

export type LoginResponseUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  trade: string;
  email: string;
  phoneNumber?: string;
  queueId: string;
  position: number;
  isVerified: boolean;
};

export type AuthResponse = {
  token: string;
  user: LoginResponseUser;
};

export async function handleSignup(form: SignupForm): Promise<AuthResponse> {
  const res = await api.post<AuthResponse>('/api/auth/register', {
    ...form,
    turnstileToken: form.turnstileToken ?? null, // demo: can be null
  });

  const { token, user } = res.data;
  localStorage.setItem('reken_token', token);
  return { token, user };
}

export async function handleLogin(
  email: string,
  password: string
): Promise<AuthResponse> {
  const res = await api.post<AuthResponse>('/api/auth/login', {
    email,
    password,
  });

  const { token, user } = res.data;
  localStorage.setItem('reken_token', token);
  return { token, user };
}

export async function fetchMe(): Promise<LoginResponseUser | null> {
  try {
    const res = await api.get<{ user: LoginResponseUser }>('/api/auth/me');
    return res.data.user;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem('reken_token');
}

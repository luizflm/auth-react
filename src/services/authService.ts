import type { LoginRequest, LoginResponse, LogoutRequest, RegisterRequest } from '../types/auth'
import type { User } from '../types/user'
import api from './api'

export async function register(data: RegisterRequest): Promise<User> {
  const response = await api.post<User>('/register', data)
  return response.data
}

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/login', data)
  return response.data
}

export async function me(accessToken: string): Promise<User> {
  const response = await api.get<User>('/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  return response.data
}

export async function logout(accessToken: string, data: LogoutRequest): Promise<void> {
  await api.post<void>('/logout', data, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
}

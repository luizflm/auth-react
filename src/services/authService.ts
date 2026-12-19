import type { LoginRequest, LoginResponse, RefreshResponse, RegisterRequest } from '../types/auth'
import type { User } from '../types/user'
import api from './api.ts'

export async function register(data: RegisterRequest): Promise<User> {
  const response = await api.post<User>('/register', data)
  return response.data
}

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/login', data)
  return response.data
}

export async function me(): Promise<User> {
  const response = await api.get<User>('/me')
  return response.data
}

export async function refresh(): Promise<RefreshResponse> {
  const response = await api.post<RefreshResponse>('/refresh')
  return response.data
}

export async function logout(): Promise<void> {
  await api.post<void>('/logout')
}

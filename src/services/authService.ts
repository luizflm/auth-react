import type { RegisterRequest } from '../types/auth'
import type { User } from '../types/user'
import api from './api'

export async function register(data: RegisterRequest): Promise<User> {
  const response = await api.post<User>('/register', data)
  return response.data
}

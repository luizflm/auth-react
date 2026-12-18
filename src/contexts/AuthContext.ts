import { createContext } from 'react'
import type { LoginRequest } from '../types/auth'
import type { User } from '../types/user'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  logoutUnconfirmed: boolean
  login: (credentials: LoginRequest) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

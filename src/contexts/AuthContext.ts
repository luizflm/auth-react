import { createContext } from 'react'
import type { User } from '../types/user'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User | null) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

import { useState, type ReactNode } from 'react'
import type { User } from '../types/user'
import { AuthContext } from './AuthContext'

type AuthProviderProps = {
  children: ReactNode
  initialUser: User | null
}

export function AuthProvider({ children, initialUser }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialUser)

  const value = {
    user,
    isAuthenticated: user !== null,
    setUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

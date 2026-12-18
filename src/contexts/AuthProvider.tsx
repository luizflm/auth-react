import { useState, type ReactNode } from 'react'
import * as authService from '../services/authService'
import type { LoginRequest, LoginResponse } from '../types/auth'
import type { User } from '../types/user'
import { AuthContext } from './AuthContext'

type Session = {
  user: User
  tokens: LoginResponse
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [logoutUnconfirmed, setLogoutUnconfirmed] = useState(false)

  async function login(credentials: LoginRequest) {
    setLogoutUnconfirmed(false)
    const tokens = await authService.login(credentials)
    const user = await authService.me(tokens.access_token)
    setSession({ user, tokens })
  }

  async function logout() {
    if (!session) return

    const { access_token, refresh_token } = session.tokens
    try {
      await authService.logout(access_token, { refresh_token })
    } catch {
      setLogoutUnconfirmed(true)
    } finally {
      setSession(null)
    }
  }

  const value = {
    user: session?.user ?? null,
    isAuthenticated: session !== null,
    logoutUnconfirmed,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

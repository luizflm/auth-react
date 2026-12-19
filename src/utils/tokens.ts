const tokenKey = 'auth:accessToken:v1'

export function getAccessToken() {
  try {
    return sessionStorage.getItem(tokenKey)
  } catch {
    return null
  }
}

export function setAccessToken(token: string | null) {
  if (token) sessionStorage.setItem(tokenKey, token)
  else sessionStorage.removeItem(tokenKey)
}

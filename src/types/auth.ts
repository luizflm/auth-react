export type RegisterRequest = {
  name: string
  email: string
  password: string
}

export type LoginRequest = {
  email: string
  password: string
}

export type RefreshResponse = {
  access_token: string
  expires_in: number
}

export type LoginResponse = RefreshResponse & {
  token_type: string
}

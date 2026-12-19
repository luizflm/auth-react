import axios, { type InternalAxiosRequestConfig } from 'axios'
import { getAccessToken, setAccessToken } from '../utils/tokens.ts'
import { refresh } from './authService.ts'

const api = axios.create({
  baseURL: import.meta.env?.VITE_API_URL,
  timeout: 10_000,
  withCredentials: true,
})

type RequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}

api.interceptors.request.use(config => {
  const token = getAccessToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
}, undefined, { synchronous: true })

api.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError(error) || error.response?.status !== 401) throw error

  const config: RequestConfig | undefined = error.config
  if (!config?.headers.Authorization) throw error

  if (config._retry || config.url === '/refresh') {
    setAccessToken(null)
    throw error
  }

  config._retry = true
  const { access_token } = await refresh()
  setAccessToken(access_token)
  return api.request(config)
})

export default api

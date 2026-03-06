import axios from 'axios'

// При объединённом запуске API на том же origin — относительные URL
const API_BASE = import.meta.env.VITE_API_BASE ?? ''

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Добавляем токен к запросам
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// При 401 — редирект на логин
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const status = err?.response?.status
    const url: string = err?.config?.url ?? ''
    const isAuthEndpoint =
      url.includes('/api/auth/login/') || url.includes('/api/auth/token/refresh/')
    const isOnLoginPage =
      typeof window !== 'undefined' && window.location?.pathname === '/login'

    // 401 на обычных запросах: очищаем токены и уводим на /login
    // 401 на /login (неверный пароль) — НЕ делаем редирект, чтобы показать ошибку форме
    if (status === 401 && !isAuthEndpoint && !isOnLoginPage) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  },
)

/**
 * Shared Axios instance for all API modules.
 *
 * - baseURL from VITE_API_URL (Render/production) or localhost:5000 in dev.
 * - Attaches JWT from localStorage on every request for protected endpoints.
 */

import axios from 'axios'

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
})

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default instance

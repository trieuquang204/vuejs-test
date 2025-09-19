import axios from 'axios'

export default defineNuxtPlugin(() => {
  const api = axios.create({ baseURL: '/' })

  api.interceptors.response.use(
    (r) => r,
    (err) => Promise.reject(err)
  )

  return { provide: { api } }
}) 
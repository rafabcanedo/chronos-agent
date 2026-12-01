import { TOKEN_STORAGE_KEY } from '@/contants'
import type { PaginatedResponse, PaginationMeta } from '@/types'

const BASE_URL = import.meta.env.VITE_API_URL

function getToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

let isRefreshing = false
let queue: Array<{ resolve: () => void; reject: (err: Error) => void }> = []

function flushQueue() {
  queue.forEach(({ resolve }) => resolve())
  queue = []
}

function rejectQueue(err: Error) {
  queue.forEach(({ reject }) => reject(err))
  queue = []
}

async function tryRefresh(): Promise<string> {
  const response = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
  })
  if (!response.ok) throw new Error('Session expired')
  const json = await response.json() as { data: { token: string } }
  return json.data.token
}

async function request(path: string, options: RequestInit = {}): Promise<unknown> {
  const token = getToken()

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (response.status === 401 && path !== '/api/auth/refresh' && getToken()) {
    if (!isRefreshing) {
      isRefreshing = true
      try {
        const newToken = await tryRefresh()
        localStorage.setItem(TOKEN_STORAGE_KEY, newToken)
        flushQueue()
        return request(path, options)
      } catch (err) {
        rejectQueue(err as Error)
        localStorage.removeItem(TOKEN_STORAGE_KEY)
        window.location.href = '/signin'
        throw err
      } finally {
        isRefreshing = false
      }
    }

    return new Promise<unknown>((resolve, reject) => {
      queue.push({
        resolve: () => resolve(request(path, options)),
        reject,
      })
    })
  }

  const json = await response.json()

  if (!response.ok) {
    throw new Error((json as { error?: string }).error ?? 'Unexpected error')
  }

  return json
}

export const api = {
  get: async <T>(path: string): Promise<T> => {
    const json = await request(path) as { data: T }
    return json.data
  },
  getPaginated: async <T>(path: string): Promise<PaginatedResponse<T>> => {
    const json = await request(path) as { data: T[]; meta: PaginationMeta }
    return { data: json.data, meta: json.meta }
  },
  post: async <T>(path: string, body: unknown): Promise<T> => {
    const json = await request(path, { method: 'POST', body: JSON.stringify(body) }) as { data: T }
    return json.data
  },
  patch: async <T>(path: string, body: unknown): Promise<T> => {
    const json = await request(path, { method: 'PATCH', body: JSON.stringify(body) }) as { data: T }
    return json.data
  },
  delete: async (path: string): Promise<void> => {
    await request(path, { method: 'DELETE' })
  },
}

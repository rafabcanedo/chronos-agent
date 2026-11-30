import { api } from '@/lib/api'
import type { User, UpdateUserFields } from '@/types'

export function getUser(): Promise<User> {
  return api.get<User>('/api/auth/user')
}

export function updateUser(fields: UpdateUserFields): Promise<User> {
  return api.patch<User>('/api/auth/user', fields)
}

export function deleteUser(): Promise<void> {
  return api.delete('/api/auth/user')
}

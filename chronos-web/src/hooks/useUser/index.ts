import { use } from 'react'
import { UserContext } from '@/contexts/user/context'

export function useUser() {
  const context = use(UserContext)
  if (!context) throw new Error('useUser must be used within UserProvider')
  return context
}

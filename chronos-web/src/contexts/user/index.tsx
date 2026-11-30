import { useQuery, useQueryClient } from '@tanstack/react-query'
import { UserContext } from './context'
import { getUser } from '@/services/user'
import type { User } from '@/types'

export function UserProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient()

  const { data: user = null, isLoading } = useQuery<User | null>({
    queryKey: ['user'],
    queryFn: async () => {
      try {
        return await getUser()
      } catch {
        return null
      }
    },
    staleTime: Infinity,
    retry: false,
  })

  function clearUser() {
    queryClient.removeQueries({ queryKey: ['user'] })
  }

  return (
    <UserContext value={{ user, isLoading, clearUser }}>
      {children}
    </UserContext>
  )
}

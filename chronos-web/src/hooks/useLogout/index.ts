import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { useUser } from '@/hooks/useUser'
import { logout } from '@/services/auth'
import { TOKEN_STORAGE_KEY } from '@/contants'

export function useLogout() {
  const navigate = useNavigate()
  const { clearUser } = useUser()

  const mutation = useMutation({
    mutationFn: logout,
    onSettled: () => {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      clearUser()
      navigate('/signin')
    },
  })

  return {
    logout: mutation.mutate,
    isPending: mutation.isPending,
  }
}

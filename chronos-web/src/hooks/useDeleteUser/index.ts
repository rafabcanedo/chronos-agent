import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { useUser } from '@/hooks/useUser'
import { deleteUser } from '@/services/user'
import { TOKEN_STORAGE_KEY } from '@/contants'

export function useDeleteUser() {
  const navigate = useNavigate()
  const { clearUser } = useUser()

  const mutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      clearUser()
      navigate('/signin')
    },
  })

  return {
    deleteUser: mutation.mutate,
    isPending: mutation.isPending,
  }
}

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { login } from '@/services/auth'
import { TOKEN_STORAGE_KEY } from '@/contants'

export function useSignIn(onError?: (message: string) => void) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: ({ token }) => {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
      queryClient.invalidateQueries({ queryKey: ['user'] })
      navigate('/dashboard')
    },
    onError: (error) => {
      onError?.(error.message)
    },
  })

  return {
    signIn: mutation.mutate,
    isPending: mutation.isPending,
  }
}

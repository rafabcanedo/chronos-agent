import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUser } from '@/services/user'
import type { UpdateUserFields, User } from '@/types'

export function useUpdateUser(onSuccess?: (user: User) => void) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (fields: UpdateUserFields) => updateUser(fields),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['user'], updatedUser)
      onSuccess?.(updatedUser)
    },
  })

  return {
    updateUser: mutation.mutate,
    isPending: mutation.isPending,
  }
}

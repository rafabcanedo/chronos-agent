import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createRecurringBill, deleteRecurringBill, getRecurringBills, updateRecurringBill } from '@/services/recurring'
import type { CreateRecurringFields, GetRecurringParams, UpdateRecurringFields } from '@/types'

export function useRecurringBills(params: GetRecurringParams = {}) {
  const query = useQuery({
    queryKey: ['recurring', params],
    queryFn: () => getRecurringBills(params),
  })

  return {
    bills: query.data?.data ?? [],
    meta: query.data?.meta,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  }
}

export function useCreateRecurringBill() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: (fields: CreateRecurringFields) => createRecurringBill(fields),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] })
    },
  })
  return { createBill: mutation.mutate, isPending: mutation.isPending }
}

export function useUpdateRecurringBill() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, fields }: { id: string; fields: UpdateRecurringFields }) =>
      updateRecurringBill(id, fields),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] })
    },
  })
  return {
    updateBill: mutation.mutate,
    isPending: mutation.isPending,
  }
}

export function useDeleteRecurringBill() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: (id: string) => deleteRecurringBill(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recurring'] })
    },
  })
  return { deleteBill: mutation.mutate, isPending: mutation.isPending }
}

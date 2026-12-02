import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createTransaction, deleteTransaction, getTransactions, getTransactionsSummary, updateTransaction } from '@/services/transactions'
import type { CreateTransactionFields, GetTransactionsParams, UpdateTransactionFields } from '@/types'

export function useTransactions(params: GetTransactionsParams = {}) {
  const query = useQuery({
    queryKey: ['transactions', params],
    queryFn: () => getTransactions(params),
  })

  return {
    transactions: query.data?.data ?? [],
    meta: query.data?.meta,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  }
}

export function useTransactionsSummary(month?: string) {
  const query = useQuery({
    queryKey: ['transactions-summary', month],
    queryFn: () => getTransactionsSummary(month),
  })

  return {
    summary: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  }
}

export function useCreateTransaction() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: (fields: CreateTransactionFields) => createTransaction(fields),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['transactions-summary'] })
    },
  })
  return { createTransaction: mutation.mutate, isPending: mutation.isPending }
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, fields }: { id: string; fields: UpdateTransactionFields }) =>
      updateTransaction(id, fields),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['transactions-summary'] })
    },
  })
  return {
    updateTransaction: mutation.mutate,
    isPending: mutation.isPending,
  }
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: (id: string) => deleteTransaction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['transactions-summary'] })
    },
  })
  return { deleteTransaction: mutation.mutate, isPending: mutation.isPending }
}

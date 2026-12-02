import { api } from '@/lib/api'
import type { CreateRecurringFields, GetRecurringParams, PaginatedResponse, RecurringBill, UpdateRecurringFields } from '@/types'

export function getRecurringBills(params: GetRecurringParams = {}): Promise<PaginatedResponse<RecurringBill>> {
  const queryParams = new URLSearchParams()

  const entries: Record<string, string | undefined> = {
    active:    params.active !== 'all' ? params.active : undefined,
    category:  params.category !== 'all' ? params.category : undefined,
    name:      params.name || undefined,
    page:      params.page ? String(params.page) : undefined,
    page_size: params.page_size ? String(params.page_size) : undefined,
  }

  Object.entries(entries).forEach(([key, value]) => {
    if (value !== undefined) queryParams.set(key, value)
  })

  const queryString = queryParams.toString()
  return api.getPaginated<RecurringBill>(`/api/recurring${queryString ? `?${queryString}` : ''}`)
}

export function createRecurringBill(fields: CreateRecurringFields): Promise<RecurringBill> {
  return api.post<RecurringBill>('/api/recurring', fields)
}

export function updateRecurringBill(id: string, fields: UpdateRecurringFields): Promise<RecurringBill> {
  return api.patch<RecurringBill>(`/api/recurring/${id}`, fields)
}

export function deleteRecurringBill(id: string): Promise<void> {
  return api.delete(`/api/recurring/${id}`)
}

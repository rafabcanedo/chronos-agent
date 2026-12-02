import { useState } from 'react'
import { cn } from 'cn'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { CATEGORY_LABELS } from '@/contants'
import { useDeleteRecurringBill, useRecurringBills } from '@/hooks/useRecurringBills'
import { ConfirmDeleteDialog } from '@/components/chronos/confirm-delete-dialog'
import { AppPagination } from '@/components/chronos/pagination'
import { DetailDrawer } from '@/components/chronos/detail-drawer'
import { SkeletonTable } from '@/components/chronos/skeleton-table'
import { RecurringStats } from '@/components/recurring/recurring-stats'
import { BillSearch } from '@/components/recurring/bill-search'
import { BillFormDialog } from '@/components/recurring/bill-form-dialog'
import { CategoryFilter } from '@/components/transactions/category-filter'
import { ActiveFilter } from '@/components/recurring/active-filter'
import { ActiveBadge } from '@/components/recurring/active-badge'
import { BillDetail } from '@/components/recurring/bill-detail'
import { TableEmptyState } from '@/components/chronos/table-empty-state'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import type { RecurringBill } from '@/types'

export default function Recurring() {
  const [selected, setSelected]           = useState<RecurringBill | null>(null)
  const [editing, setEditing]             = useState<RecurringBill | null>(null)
  const [deleting, setDeleting]           = useState<RecurringBill | null>(null)
  const [activeFilter, setActiveFilter]   = useState<'true' | 'false' | 'all'>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [nameSearch, setNameSearch]       = useState('')
  const [page, setPage]                   = useState(1)

  const { deleteBill, isPending: isDeleting } = useDeleteRecurringBill()

  const { bills, meta, isLoading } = useRecurringBills({
    active:    activeFilter,
    category:  categoryFilter,
    name:      nameSearch,
    page,
    page_size: 10,
  })

  return (
    <main className="flex-1 flex flex-col gap-4 p-6">
        <h1 className="text-xl font-heading font-semibold">Recurring Bills</h1>

        <RecurringStats bills={bills} />

        <div className="flex gap-2">
          <BillSearch value={nameSearch} onChange={setNameSearch} />
          <CategoryFilter value={categoryFilter} onChange={setCategoryFilter} />
          <ActiveFilter value={activeFilter} onChange={setActiveFilter} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Billing Day</TableHead>
                  <TableHead>Active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <SkeletonTable columns={5} />
                ) : bills.length === 0 ? (
                  <TableEmptyState colSpan={5} title="No recurring bills yet" description="Add your first bill to get started." />
                ) : bills.map(bill => (
                  <TableRow
                    key={bill.id}
                    className={cn('cursor-pointer group', selected?.id === bill.id && 'bg-muted')}
                    onClick={() => setSelected(bill)}
                  >
                    <TableCell className="font-medium">{bill.name}</TableCell>
                    <TableCell className="text-muted-foreground">{CATEGORY_LABELS[bill.category]}</TableCell>
                    <TableCell className="font-medium">R$ {bill.default_amount.toFixed(2)}</TableCell>
                    <TableCell className="text-muted-foreground">Day {bill.billing_day}</TableCell>
                    <TableCell className="relative">
                      <span className="transition-opacity group-hover:opacity-0">
                        <ActiveBadge active={bill.active} />
                      </span>
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon-sm" onClick={(e) => { e.stopPropagation(); setEditing(bill) }}>
                          <PencilIcon className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={(e) => { e.stopPropagation(); setDeleting(bill) }}
                        >
                          <Trash2Icon className="size-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {meta && <AppPagination meta={meta} onPageChange={setPage} />}
        </div>

        <DetailDrawer
          open={!!selected}
          onOpenChange={(open) => !open && setSelected(null)}
          title="Bill Details"
        >
          {selected && <BillDetail bill={selected} />}
        </DetailDrawer>

        <BillFormDialog
          open={!!editing}
          onOpenChange={(open) => !open && setEditing(null)}
          bill={editing ?? undefined}
        />

        <ConfirmDeleteDialog
          open={!!deleting}
          onOpenChange={(open) => !open && setDeleting(null)}
          title="Delete bill"
          description="This action cannot be undone."
          onConfirm={() => deleting && deleteBill(deleting.id, { onSuccess: () => setDeleting(null) })}
          isPending={isDeleting}
        />
    </main>
  )
}

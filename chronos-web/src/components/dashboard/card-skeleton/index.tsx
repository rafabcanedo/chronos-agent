import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function DashboardCardSkeleton() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-20 mt-2" />
      </CardContent>
    </Card>
  )
}

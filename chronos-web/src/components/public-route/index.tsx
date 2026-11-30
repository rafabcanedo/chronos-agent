import { Navigate, Outlet } from 'react-router'
import { useUser } from '@/hooks/useUser'

export function PublicRoute() {
  const { user, isLoading } = useUser()
  if (isLoading) return null
  if (user) return <Navigate to="/dashboard" replace />
  return <Outlet />
}

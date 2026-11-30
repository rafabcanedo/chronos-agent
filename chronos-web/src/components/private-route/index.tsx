import { Navigate, Outlet } from 'react-router'
import { useUser } from '@/hooks/useUser'

export function PrivateRoute() {
  const { user, isLoading } = useUser()
  if (isLoading) return null
  if (!user) return <Navigate to="/signin" replace />
  return <Outlet />
}

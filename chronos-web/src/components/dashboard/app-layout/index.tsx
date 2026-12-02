import { Outlet } from 'react-router'
import { Navbar } from '@/components/dashboard/navbar'

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Outlet />
    </div>
  )
}

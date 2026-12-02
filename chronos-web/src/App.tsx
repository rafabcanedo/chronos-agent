import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppProviders } from '@/providers'
import { PrivateRoute } from '@/components/private-route'
import { PublicRoute } from '@/components/public-route'
import { AppLayout } from '@/components/dashboard/app-layout'
import About from './pages/about'
import Chat from './pages/chat'
import Dashboard from './pages/dashboard'
import Profile from './pages/profile'
import Recurring from './pages/recurring'
import SignIn from './pages/signin'
import Transactions from './pages/transactions'

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <Routes>
          <Route index element={<Navigate to="/signin" replace />} />
          <Route path="/about" element={<About />} />

          <Route element={<PublicRoute />}>
            <Route path="/signin" element={<SignIn />} />
          </Route>

          <Route element={<PrivateRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/recurring" element={<Recurring />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
            <Route path="/chat" element={<Chat />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProviders>
  )
}

export default App

import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from '@/pages/LandingPage'
import { AuthPage } from '@/pages/AuthPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isOnboarded } = useAuthStore()
  if (!isOnboarded) return <Navigate to="/auth" replace />
  return <>{children}</>
}

export default function App() {
  const { isDark, setDark } = useThemeStore()

  useEffect(() => {
    setDark(isDark)
  }, [isDark, setDark])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

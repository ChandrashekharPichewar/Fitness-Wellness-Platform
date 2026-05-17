import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard,
  Dumbbell,
  Apple,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/authStore'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const navItems = [
    { href: '/dashboard', label: t('dashboard.nav.dashboard'), icon: LayoutDashboard },
    { href: '/dashboard', label: t('dashboard.nav.workouts'), icon: Dumbbell },
    { href: '/dashboard', label: t('dashboard.nav.nutrition'), icon: Apple },
    { href: '/dashboard', label: t('dashboard.nav.progress'), icon: BarChart3 },
    { href: '/dashboard', label: t('dashboard.nav.settings'), icon: Settings },
  ]

  const mobileTabs = [
    { href: '/dashboard', label: t('dashboard.nav.home'), icon: Home },
    { href: '/dashboard', label: t('dashboard.nav.workouts'), icon: Dumbbell },
    { href: '/dashboard', label: t('dashboard.nav.nutrition'), icon: Apple },
    { href: '/dashboard', label: t('dashboard.nav.profile'), icon: User },
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const initials = user?.fullName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'FT'

  return (
    <div className="flex min-h-screen bg-[var(--background)]">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[var(--border)] bg-[var(--card)] transition-transform lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-4">
          <Link to="/" className="font-bold text-lg">
            {t('common.appName')}
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                location.pathname === item.href
                  ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                  : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-[var(--border)] p-4">
          <div className="mb-4 flex items-center gap-3">
            {user?.avatar ? (
              <img src={user.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                {initials}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-sm">{user?.fullName || t('dashboard.athlete')}</p>
              <p className="truncate text-xs text-[var(--muted-foreground)]">@{user?.username || 'fittrack'}</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start gap-2 text-[var(--destructive)]" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            {t('dashboard.logout')}
          </Button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex flex-1 flex-col pb-20 lg:pb-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--card)]/80 px-4 backdrop-blur-lg sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-[var(--border)] bg-[var(--card)] lg:hidden">
        {mobileTabs.map((tab) => (
          <Link
            key={tab.label}
            to={tab.href}
            className="flex flex-1 flex-col items-center gap-1 py-3 text-xs text-[var(--muted-foreground)]"
          >
            <tab.icon className="h-5 w-5" />
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}

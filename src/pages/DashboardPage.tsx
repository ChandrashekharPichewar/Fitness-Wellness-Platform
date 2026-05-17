import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Flame,
  Dumbbell,
  Calendar,
  Target,
  Play,
  UtensilsCrossed,
  TrendingUp,
  Check,
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { useAuthStore } from '@/stores/authStore'
import { cn } from '@/lib/utils'

export function DashboardPage() {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(true)

  const weeklyData = useMemo(
    () => [
      { day: t('dashboard.days.mon'), minutes: 45 },
      { day: t('dashboard.days.tue'), minutes: 30 },
      { day: t('dashboard.days.wed'), minutes: 60 },
      { day: t('dashboard.days.thu'), minutes: 0 },
      { day: t('dashboard.days.fri'), minutes: 50 },
      { day: t('dashboard.days.sat'), minutes: 75 },
      { day: t('dashboard.days.sun'), minutes: 40 },
    ],
    [t],
  )

  const exercises = useMemo(
    () => [
      { id: 1, name: t('dashboard.exercises.warmup'), sets: '5 min', done: true },
      { id: 2, name: t('dashboard.exercises.benchPress'), sets: '4 × 10', done: true },
      { id: 3, name: t('dashboard.exercises.inclinePress'), sets: '3 × 12', done: false },
      { id: 4, name: t('dashboard.exercises.cableFlyes'), sets: '3 × 15', done: false },
      { id: 5, name: t('dashboard.exercises.tricepDips'), sets: '3 × 12', done: false },
    ],
    [t],
  )

  const stats = useMemo(
    () => [
      { label: t('dashboard.caloriesBurned'), value: '2,340', icon: Flame, color: 'from-orange-500 to-red-500', change: '+12%' },
      { label: t('dashboard.workoutsThisWeek'), value: '5', icon: Dumbbell, color: 'from-indigo-500 to-violet-500', change: '+2' },
      { label: t('dashboard.streakDays'), value: '28', icon: Calendar, color: 'from-emerald-500 to-teal-500', change: '🔥' },
      { label: t('dashboard.goalProgress'), value: '72%', icon: Target, color: 'from-pink-500 to-rose-500', change: '+8%' },
    ],
    [t],
  )

  const [checked, setChecked] = useState<Record<number, boolean>>(
    Object.fromEntries(exercises.map((e) => [e.id, e.done])),
  )

  useEffect(() => {
    setChecked(Object.fromEntries(exercises.map((e) => [e.id, e.done])))
  }, [exercises])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const firstName = user?.fullName?.split(' ')[0] || t('dashboard.athlete')

  return (
    <DashboardLayout>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">{t('dashboard.welcome', { name: firstName })}</h1>
            <p className="mt-1 text-[var(--muted-foreground)]">{t('dashboard.overview')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="gradient" className="gap-2">
              <Play className="h-4 w-4" />
              {t('dashboard.startWorkout')}
            </Button>
            <Button variant="outline" className="gap-2">
              <UtensilsCrossed className="h-4 w-4" />
              {t('dashboard.logMeal')}
            </Button>
            <Button variant="outline" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              {t('dashboard.viewProgress')}
            </Button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {loading ? (
                <Card className="p-6">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="mt-4 h-8 w-16" />
                </Card>
              ) : (
                <Card className="p-6 transition-all hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white', stat.color)}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-emerald-500">{stat.change}</span>
                  </div>
                  <p className="mt-4 text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                </Card>
              )}
            </motion.div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.todaysWorkout')}</CardTitle>
              <p className="text-sm text-[var(--muted-foreground)]">{t('dashboard.upperBody')}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
                : exercises.map((ex) => (
                    <label
                      key={ex.id}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border)] p-3 transition-all',
                        checked[ex.id] && 'bg-emerald-500/5 border-emerald-500/30',
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked[ex.id]}
                        onChange={() => setChecked((c) => ({ ...c, [ex.id]: !c[ex.id] }))}
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          'flex h-6 w-6 items-center justify-center rounded-md border-2 transition-all',
                          checked[ex.id] ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-[var(--border)]',
                        )}
                      >
                        {checked[ex.id] && <Check className="h-4 w-4" />}
                      </div>
                      <div className="flex-1">
                        <p className={cn('font-medium', checked[ex.id] && 'line-through opacity-60')}>{ex.name}</p>
                        <p className="text-xs text-[var(--muted-foreground)]">{ex.sets}</p>
                      </div>
                    </label>
                  ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.weeklyActivity')}</CardTitle>
              <p className="text-sm text-[var(--muted-foreground)]">{t('dashboard.minutesPerDay')}</p>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={weeklyData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--card)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                      }}
                    />
                    <Bar dataKey="minutes" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </section>
      </motion.section>
    </DashboardLayout>
  )
}

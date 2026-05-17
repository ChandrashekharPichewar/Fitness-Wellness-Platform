import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Play, ArrowRight, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  const { t } = useTranslation()

  const stats = [
    { label: t('common.calories'), value: '2,340', color: 'from-orange-500 to-red-500' },
    { label: t('common.workouts'), value: '12', color: 'from-indigo-500 to-violet-500' },
    { label: t('common.streak'), value: t('common.streakDays'), color: 'from-emerald-500 to-teal-500' },
  ]

  return (
    <section className="relative min-h-screen overflow-hidden gradient-hero pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-20 top-32 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-10 bottom-20 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-sm font-medium text-[var(--muted-foreground)]">
            <Activity className="h-4 w-4 text-indigo-500" />
            {t('hero.badge')}
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {t('hero.title')}{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 bg-clip-text text-transparent">
              {t('hero.titleHighlight')}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--muted-foreground)] sm:text-xl">
            {t('hero.subtitle')}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/auth">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto">
                {t('common.getStartedFree')}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="gap-2">
              <Play className="h-5 w-5" />
              {t('common.watchDemo')}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-2xl shadow-indigo-500/10">
            <div className="aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 sm:p-8">
              <div className="grid h-full grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className={`flex flex-col justify-center rounded-xl bg-gradient-to-br ${stat.color} p-4 text-white`}
                  >
                    <span className="text-xs opacity-80 sm:text-sm">{stat.label}</span>
                    <span className="text-xl font-bold sm:text-2xl">{stat.value}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-7 gap-2">
                {[65, 80, 45, 90, 70, 85, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
                    className="self-end rounded-t bg-white/20"
                    style={{ minHeight: `${h * 0.4}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

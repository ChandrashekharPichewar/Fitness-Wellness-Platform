import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Dumbbell,
  Apple,
  BarChart3,
  Users,
  UserPlus,
  Target,
  TrendingUp,
  Check,
  Star,
  ChevronLeft,
  ChevronRight,
  Mail,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

function SectionWrapper({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export function SocialProof() {
  const { t } = useTranslation()
  const partners = ['Nike', 'Adidas', 'Peloton', 'WHOOP', 'Strava', 'MyFitnessPal']

  return (
    <SectionWrapper className="border-y border-[var(--border)] bg-[var(--muted)]/50 py-12">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-medium text-[var(--muted-foreground)]">
          {t('socialProof.trusted')}{' '}
          <span className="font-bold text-[var(--foreground)]">500,000+</span>{' '}
          {t('socialProof.athletes')}
        </p>
        <div className="mb-6 flex items-center justify-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
          ))}
          <span className="ml-2 text-sm font-medium">{t('socialProof.reviews')}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
          {partners.map((name) => (
            <span key={name} className="text-lg font-bold tracking-wider text-[var(--muted-foreground)]">
              {name}
            </span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export function Features() {
  const { t } = useTranslation()
  const features = [
    { icon: Dumbbell, titleKey: 'features.workoutTracking', descKey: 'features.workoutTrackingDesc', color: 'from-indigo-500 to-violet-500' },
    { icon: Apple, titleKey: 'features.nutritionPlans', descKey: 'features.nutritionPlansDesc', color: 'from-emerald-500 to-teal-500' },
    { icon: BarChart3, titleKey: 'features.progressAnalytics', descKey: 'features.progressAnalyticsDesc', color: 'from-orange-500 to-red-500' },
    { icon: Users, titleKey: 'features.community', descKey: 'features.communityDesc', color: 'from-pink-500 to-rose-500' },
  ] as const

  return (
    <SectionWrapper id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('features.title')}</h2>
          <p className="mt-4 text-[var(--muted-foreground)]">{t('features.subtitle')}</p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.titleKey}
              className="group cursor-default p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              <div className={cn('mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white', feature.color)}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">{t(feature.titleKey)}</h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">{t(feature.descKey)}</p>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export function HowItWorks() {
  const { t } = useTranslation()
  const steps = [
    { icon: UserPlus, titleKey: 'howItWorks.signUp', descKey: 'howItWorks.signUpDesc' },
    { icon: Target, titleKey: 'howItWorks.setGoals', descKey: 'howItWorks.setGoalsDesc' },
    { icon: TrendingUp, titleKey: 'howItWorks.trackProgress', descKey: 'howItWorks.trackProgressDesc' },
  ] as const

  return (
    <SectionWrapper id="how-it-works" className="bg-[var(--muted)]/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('howItWorks.title')}</h2>
          <p className="mt-4 text-[var(--muted-foreground)]">{t('howItWorks.subtitle')}</p>
        </div>
        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="absolute top-12 left-[16%] right-[16%] hidden h-0.5 bg-gradient-to-r from-indigo-500 to-emerald-500 md:block" />
          {steps.map((step, i) => (
            <div key={step.titleKey} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg">
                <step.icon className="h-8 w-8" />
              </div>
              <span className="mt-2 text-xs font-bold text-indigo-500">
                {t('howItWorks.step')} {i + 1}
              </span>
              <h3 className="mt-2 font-semibold text-lg">{t(step.titleKey)}</h3>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">{t(step.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export function Testimonials() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)

  const testimonials = [
    { name: 'Sarah Mitchell', roleKey: 'testimonials.marathonRunner', avatar: 'SM', quoteKey: 'testimonials.sarahQuote', rating: 5 },
    { name: 'James Chen', roleKey: 'testimonials.crossfitAthlete', avatar: 'JC', quoteKey: 'testimonials.jamesQuote', rating: 5 },
    { name: 'Emily Rodriguez', roleKey: 'testimonials.yogaInstructor', avatar: 'ER', quoteKey: 'testimonials.emilyQuote', rating: 5 },
  ] as const

  const current = testimonials[index]

  return (
    <SectionWrapper id="testimonials" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('testimonials.title')}</h2>
        </div>
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="p-6">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-[var(--muted-foreground)]">&ldquo;{t(item.quoteKey)}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                  {item.avatar}
                </div>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{t(item.roleKey)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <Card className="mx-auto mt-8 max-w-xl p-8 md:hidden">
          <div className="mb-4 flex gap-1">
            {Array.from({ length: current.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-[var(--muted-foreground)]">&ldquo;{t(current.quoteKey)}&rdquo;</p>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                {current.avatar}
              </div>
              <div>
                <p className="font-semibold">{current.name}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{t(current.roleKey)}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => setIndex((i) => (i - 1 + 3) % 3)} aria-label={t('testimonials.previous')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => setIndex((i) => (i + 1) % 3)} aria-label={t('testimonials.next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </SectionWrapper>
  )
}

export function Pricing() {
  const { t } = useTranslation()

  const plans = [
    {
      nameKey: 'pricing.free' as const,
      price: '$0',
      periodKey: 'pricing.forever' as const,
      featureKeys: ['pricing.features.basicTracking', 'pricing.features.mealPlans3', 'pricing.features.community', 'pricing.features.mobileApp'] as const,
      popular: false,
      isFree: true,
    },
    {
      nameKey: 'pricing.pro' as const,
      price: '$12',
      periodKey: 'pricing.perMonth' as const,
      featureKeys: ['pricing.features.unlimitedWorkouts', 'pricing.features.customNutrition', 'pricing.features.analytics', 'pricing.features.prioritySupport', 'pricing.features.offlineMode'] as const,
      popular: true,
      isFree: false,
    },
    {
      nameKey: 'pricing.elite' as const,
      price: '$29',
      periodKey: 'pricing.perMonth' as const,
      featureKeys: ['pricing.features.everythingPro', 'pricing.features.coaching', 'pricing.features.aiInsights', 'pricing.features.wearableSync', 'pricing.features.familySharing'] as const,
      popular: false,
      isFree: false,
    },
  ]

  return (
    <SectionWrapper id="pricing" className="bg-[var(--muted)]/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('pricing.title')}</h2>
          <p className="mt-4 text-[var(--muted-foreground)]">{t('pricing.subtitle')}</p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.nameKey}
              className={cn(
                'relative flex flex-col p-8',
                plan.popular && 'border-indigo-500 shadow-xl shadow-indigo-500/10 scale-[1.02]',
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-1 text-xs font-bold text-white">
                  {t('common.popular')}
                </span>
              )}
              <h3 className="font-bold text-xl">{t(plan.nameKey)}</h3>
              <p className="mt-4">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-[var(--muted-foreground)]">{t(plan.periodKey)}</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.featureKeys.map((fk) => (
                  <li key={fk} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    {t(fk)}
                  </li>
                ))}
              </ul>
              <Link to="/auth" className="mt-8 block">
                <Button variant={plan.popular ? 'gradient' : 'outline'} className="w-full">
                  {plan.isFree ? t('common.getStarted') : t('pricing.startTrial')}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export function CTA() {
  const { t } = useTranslation()

  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700 p-8 text-center text-white shadow-2xl sm:p-12">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('cta.title')}</h2>
          <p className="mx-auto mt-4 max-w-lg text-indigo-100">{t('cta.subtitle')}</p>
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                placeholder={t('common.emailPlaceholder')}
                className="h-12 w-full rounded-xl border-0 bg-white/10 pl-11 pr-4 text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label={t('common.emailAddress')}
              />
            </div>
            <Button type="submit" className="h-12 bg-white text-indigo-600 hover:bg-indigo-50">
              {t('cta.submit')}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

import { useState, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  Globe,
  Armchair,
  Footprints,
  Bike,
  Trophy,
  Flame,
  Dumbbell,
  PersonStanding,
  Salad,
  Brain,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { cn } from '@/lib/utils'
import {
  createAccountSchema,
  createPersonalSchema,
  createGoalsSchema,
  createActivitySchema,
  createProfileSchema,
  getPasswordStrength,
  type AccountForm,
  type PersonalForm,
  type GoalsForm,
  type ActivityForm,
  type ProfileForm,
} from '@/lib/validations'
import { useAuthStore } from '@/stores/authStore'

const TOTAL_STEPS = 5

export function AuthFlow() {
  const { t } = useTranslation()
  const [step, setStep] = useState(1)
  const [completed, setCompleted] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const navigate = useNavigate()
  const { setUser, updateUser, completeOnboarding } = useAuthStore()

  const fitnessGoals = useMemo(
    () => [
      { id: 'lose-weight', labelKey: 'auth.loseWeight', emoji: '🔥', icon: Flame },
      { id: 'build-muscle', labelKey: 'auth.buildMuscle', emoji: '💪', icon: Dumbbell },
      { id: 'stay-active', labelKey: 'auth.stayActive', emoji: '🏃', icon: PersonStanding },
      { id: 'flexibility', labelKey: 'auth.improveFlexibility', emoji: '🧘', icon: PersonStanding },
      { id: 'eat-healthier', labelKey: 'auth.eatHealthier', emoji: '🥗', icon: Salad },
      { id: 'reduce-stress', labelKey: 'auth.reduceStress', emoji: '🧠', icon: Brain },
    ],
    [],
  )

  const activityLevels = useMemo(
    () => [
      { id: 'sedentary', labelKey: 'auth.sedentary', descKey: 'auth.sedentaryDesc', icon: Armchair },
      { id: 'light', labelKey: 'auth.lightlyActive', descKey: 'auth.lightlyActiveDesc', icon: Footprints },
      { id: 'moderate', labelKey: 'auth.moderatelyActive', descKey: 'auth.moderatelyActiveDesc', icon: Bike },
      { id: 'very', labelKey: 'auth.veryActive', descKey: 'auth.veryActiveDesc', icon: Dumbbell },
      { id: 'athlete', labelKey: 'auth.athlete', descKey: 'auth.athleteDesc', icon: Trophy },
    ],
    [],
  )

  const genderOptions = useMemo(
    () =>
      [
        { value: 'male' as const, labelKey: 'auth.genderMale' },
        { value: 'female' as const, labelKey: 'auth.genderFemale' },
        { value: 'other' as const, labelKey: 'auth.genderOther' },
        { value: 'prefer-not' as const, labelKey: 'auth.genderPreferNot' },
      ],
    [],
  )

  const accountForm = useForm<AccountForm>({
    resolver: (values, ctx, opts) => zodResolver(createAccountSchema(t))(values, ctx, opts),
    mode: 'onChange',
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  })

  const personalForm = useForm<PersonalForm>({
    resolver: (values, ctx, opts) => zodResolver(createPersonalSchema(t))(values, ctx, opts),
    mode: 'onChange',
    defaultValues: {
      dateOfBirth: '',
      gender: 'male' as const,
      height: 170,
      weight: 70,
      heightUnit: 'cm',
      weightUnit: 'kg',
    },
  })

  const goalsForm = useForm<GoalsForm>({
    resolver: (values, ctx, opts) => zodResolver(createGoalsSchema(t))(values, ctx, opts),
    mode: 'onChange',
    defaultValues: { goals: [] },
  })

  const activityForm = useForm<ActivityForm>({
    resolver: (values, ctx, opts) => zodResolver(createActivitySchema(t))(values, ctx, opts),
    mode: 'onChange',
    defaultValues: { activityLevel: '' },
  })

  const profileForm = useForm<ProfileForm>({
    resolver: (values, ctx, opts) => zodResolver(createProfileSchema(t))(values, ctx, opts),
    mode: 'onChange',
    defaultValues: {
      username: '',
      bio: '',
      workoutReminders: true,
      nutritionTips: true,
      weeklyReports: false,
    },
  })

  const password = accountForm.watch('password')
  const strength = getPasswordStrength(password || '', t)

  const sidebarContent = useMemo(() => {
    const keys = [
      { title: 'auth.sidebar.step1Title', desc: 'auth.sidebar.step1Desc' },
      { title: 'auth.sidebar.step2Title', desc: 'auth.sidebar.step2Desc' },
      { title: 'auth.sidebar.step3Title', desc: 'auth.sidebar.step3Desc' },
      { title: 'auth.sidebar.step4Title', desc: 'auth.sidebar.step4Desc' },
      { title: 'auth.sidebar.step5Title', desc: 'auth.sidebar.step5Desc' },
    ]
    return keys[step - 1]
  }, [step])

  const canContinue = useCallback(() => {
    switch (step) {
      case 1:
        return accountForm.formState.isValid
      case 2:
        return personalForm.formState.isValid
      case 3:
        return goalsForm.formState.isValid
      case 4:
        return activityForm.formState.isValid
      case 5:
        return profileForm.formState.isValid
      default:
        return false
    }
  }, [step, accountForm.formState.isValid, personalForm.formState.isValid, goalsForm.formState.isValid, activityForm.formState.isValid, profileForm.formState.isValid])

  const handleNext = async () => {
    if (step === 1) {
      const valid = await accountForm.trigger()
      if (!valid) return
      const data = accountForm.getValues()
      setUser({ fullName: data.fullName, email: data.email })
    } else if (step === 2) {
      const valid = await personalForm.trigger()
      if (!valid) return
      updateUser(personalForm.getValues())
    } else if (step === 3) {
      const valid = await goalsForm.trigger()
      if (!valid) return
      updateUser({ goals: goalsForm.getValues().goals })
    } else if (step === 4) {
      const valid = await activityForm.trigger()
      if (!valid) return
      updateUser({ activityLevel: activityForm.getValues().activityLevel })
    } else if (step === 5) {
      const valid = await profileForm.trigger()
      if (!valid) return
      const data = profileForm.getValues()
      updateUser({
        username: data.username,
        bio: data.bio,
        avatar: avatarPreview || undefined,
        workoutReminders: data.workoutReminders,
        nutritionTips: data.nutritionTips,
        weeklyReports: data.weeklyReports,
      })
      completeOnboarding()
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } })
      setCompleted(true)
      return
    }
    setStep((s) => Math.min(s + 1, TOTAL_STEPS))
  }

  const handleBack = () => setStep((s) => Math.max(s - 1, 1))

  const handleSkip = () => {
    if (step === 4 || step === 5) {
      if (step === 5) {
        completeOnboarding()
        confetti({ particleCount: 100, spread: 60, origin: { y: 0.6 } })
        setCompleted(true)
        return
      }
      setStep((s) => s + 1)
    }
  }

  const handleAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setAvatarPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  if (completed) {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] p-6 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white"
        >
          <Check className="h-10 w-10" />
        </motion.div>
        <h1 className="text-3xl font-bold">{t('auth.welcomeTitle')}</h1>
        <p className="mt-2 max-w-md text-[var(--muted-foreground)]">{t('auth.welcomeDesc')}</p>
        <Button variant="gradient" size="lg" className="mt-8" onClick={() => navigate('/dashboard')}>
          {t('auth.goToDashboard')}
          <ArrowRight className="h-5 w-5" />
        </Button>
      </motion.section>
    )
  }

  const progress = (step / TOTAL_STEPS) * 100

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-800 p-12 text-white lg:flex">
        <div>
          <h2 className="text-3xl font-bold">{t('common.appName')}</h2>
          <p className="mt-2 text-indigo-100">{t('auth.journeyTagline')}</p>
        </div>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <p className="text-5xl font-bold opacity-20">0{step}</p>
          <h3 className="text-2xl font-semibold">{t(sidebarContent.title)}</h3>
          <p className="text-indigo-100">{t(sidebarContent.desc)}</p>
        </motion.div>
        <p className="text-sm text-indigo-200">{t('auth.copyright')}</p>
      </aside>

      <main className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4 sm:px-8">
          <span className="font-bold text-lg lg:hidden">{t('common.appName')}</span>
          <p className="text-sm font-medium text-[var(--muted-foreground)]">
            {t('auth.stepOf', { step, total: TOTAL_STEPS })}
          </p>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <div className="px-4 sm:px-8">
          <Progress value={progress} className="mt-2" />
        </div>

        <div className="flex flex-1 flex-col px-4 py-6 sm:px-8 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="mx-auto w-full max-w-lg flex-1"
            >
              {step === 1 && (
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <h2 className="text-2xl font-bold">{t('auth.createAccount')}</h2>
                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">{t('auth.createAccountDesc')}</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fullName">{t('auth.fullName')}</Label>
                    <Input
                      id="fullName"
                      placeholder={t('auth.fullNamePlaceholder')}
                      {...accountForm.register('fullName')}
                      error={accountForm.formState.errors.fullName?.message}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('auth.email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={t('auth.emailPlaceholder')}
                      {...accountForm.register('email')}
                      error={accountForm.formState.errors.email?.message}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">{t('auth.password')}</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      {...accountForm.register('password')}
                      error={accountForm.formState.errors.password?.message}
                    />
                    {password && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>{t('auth.passwordStrength')}</span>
                          <span className="font-medium">{strength.label}</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                          <div
                            className={cn('h-full rounded-full transition-all', strength.color)}
                            style={{ width: `${strength.score}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">{t('auth.confirmPassword')}</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      {...accountForm.register('confirmPassword')}
                      error={accountForm.formState.errors.confirmPassword?.message}
                    />
                  </div>
                  <Button type="button" variant="outline" className="w-full gap-2">
                    <Globe className="h-5 w-5" />
                    {t('auth.signUpGoogle')}
                  </Button>
                </form>
              )}

              {step === 2 && (
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <h2 className="text-2xl font-bold">{t('auth.personalDetails')}</h2>
                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">{t('auth.personalDetailsDesc')}</p>
                  </div>
                  <Card className="space-y-5 p-6">
                    <div className="space-y-2">
                      <Label htmlFor="dob">{t('auth.dateOfBirth')}</Label>
                      <Input
                        id="dob"
                        type="date"
                        {...personalForm.register('dateOfBirth')}
                        error={personalForm.formState.errors.dateOfBirth?.message}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t('auth.gender')}</Label>
                      <div className="flex flex-wrap gap-2">
                        {genderOptions.map((g) => (
                          <button
                            key={g.value}
                            type="button"
                            onClick={() => personalForm.setValue('gender', g.value, { shouldValidate: true })}
                            className={cn(
                              'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                              personalForm.watch('gender') === g.value
                                ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                                : 'border-[var(--border)] hover:border-indigo-300',
                            )}
                          >
                            {t(g.labelKey)}
                          </button>
                        ))}
                      </div>
                      {personalForm.formState.errors.gender && (
                        <p className="text-xs text-[var(--destructive)]">{personalForm.formState.errors.gender.message}</p>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>{t('auth.height')} ({personalForm.watch('heightUnit')})</Label>
                        <button
                          type="button"
                          className="text-xs font-medium text-indigo-500"
                          onClick={() =>
                            personalForm.setValue(
                              'heightUnit',
                              personalForm.watch('heightUnit') === 'cm' ? 'ft' : 'cm',
                            )
                          }
                        >
                          {t('common.toggleUnit')}
                        </button>
                      </div>
                      <input
                        type="range"
                        min={140}
                        max={220}
                        value={personalForm.watch('height')}
                        onChange={(e) => personalForm.setValue('height', Number(e.target.value), { shouldValidate: true })}
                        className="w-full accent-indigo-500"
                      />
                      <Input
                        type="number"
                        value={personalForm.watch('height')}
                        onChange={(e) => personalForm.setValue('height', Number(e.target.value), { shouldValidate: true })}
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>{t('auth.weight')} ({personalForm.watch('weightUnit')})</Label>
                        <button
                          type="button"
                          className="text-xs font-medium text-indigo-500"
                          onClick={() =>
                            personalForm.setValue(
                              'weightUnit',
                              personalForm.watch('weightUnit') === 'kg' ? 'lbs' : 'kg',
                            )
                          }
                        >
                          {t('common.toggleUnit')}
                        </button>
                      </div>
                      <input
                        type="range"
                        min={40}
                        max={150}
                        value={personalForm.watch('weight')}
                        onChange={(e) => personalForm.setValue('weight', Number(e.target.value), { shouldValidate: true })}
                        className="w-full accent-indigo-500"
                      />
                      <Input
                        type="number"
                        value={personalForm.watch('weight')}
                        onChange={(e) => personalForm.setValue('weight', Number(e.target.value), { shouldValidate: true })}
                      />
                    </div>
                  </Card>
                </form>
              )}

              {step === 3 && (
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <h2 className="text-2xl font-bold">{t('auth.fitnessGoals')}</h2>
                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">{t('auth.fitnessGoalsDesc')}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {fitnessGoals.map((goal) => {
                      const selected = goalsForm.watch('goals').includes(goal.id)
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => {
                            const current = goalsForm.getValues('goals')
                            const next = selected
                              ? current.filter((g) => g !== goal.id)
                              : current.length < 3
                                ? [...current, goal.id]
                                : current
                            goalsForm.setValue('goals', next, { shouldValidate: true })
                          }}
                          className={cn(
                            'relative flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all',
                            selected
                              ? 'border-indigo-500 bg-indigo-500/5'
                              : 'border-[var(--border)] hover:border-indigo-300',
                          )}
                        >
                          <span className="text-2xl">{goal.emoji}</span>
                          <span className="font-medium">{t(goal.labelKey)}</span>
                          {selected && (
                            <Check className="absolute right-3 top-3 h-5 w-5 text-indigo-500" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                  {goalsForm.formState.errors.goals && (
                    <p className="text-xs text-[var(--destructive)]">{goalsForm.formState.errors.goals.message}</p>
                  )}
                </form>
              )}

              {step === 4 && (
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <h2 className="text-2xl font-bold">{t('auth.activityLevel')}</h2>
                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">{t('auth.activityLevelDesc')}</p>
                  </div>
                  {activityLevels.map((level) => {
                    const selected = activityForm.watch('activityLevel') === level.id
                    return (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() => activityForm.setValue('activityLevel', level.id, { shouldValidate: true })}
                        className={cn(
                          'flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all',
                          selected
                            ? 'border-indigo-500 bg-indigo-500/5'
                            : 'border-[var(--border)] hover:border-indigo-300',
                        )}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--muted)]">
                          <level.icon className="h-6 w-6 text-indigo-500" />
                        </div>
                        <div>
                          <p className="font-semibold">{t(level.labelKey)}</p>
                          <p className="text-sm text-[var(--muted-foreground)]">{t(level.descKey)}</p>
                        </div>
                        <div
                          className={cn(
                            'ml-auto h-5 w-5 rounded-full border-2',
                            selected ? 'border-indigo-500 bg-indigo-500' : 'border-[var(--border)]',
                          )}
                        >
                          {selected && <Check className="h-full w-full p-0.5 text-white" />}
                        </div>
                      </button>
                    )
                  })}
                  {activityForm.formState.errors.activityLevel && (
                    <p className="text-xs text-[var(--destructive)]">
                      {activityForm.formState.errors.activityLevel.message}
                    </p>
                  )}
                </form>
              )}

              {step === 5 && (
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <h2 className="text-2xl font-bold">{t('auth.profileSetup')}</h2>
                    <p className="mt-1 text-sm text-[var(--muted-foreground)]">{t('auth.profileSetupDesc')}</p>
                  </div>
                  <label className="flex cursor-pointer flex-col items-center gap-3">
                    <div
                      className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[var(--border)] bg-[var(--muted)]"
                    >
                      {avatarPreview ? (
                        <img src={avatarPreview} alt="Avatar preview" className="h-full w-full object-cover" />
                      ) : (
                        <Upload className="h-8 w-8 text-[var(--muted-foreground)]" />
                      )}
                    </div>
                    <span className="text-sm text-indigo-500">{t('auth.uploadAvatar')}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
                  </label>
                  <div className="space-y-2">
                    <Label htmlFor="username">{t('auth.username')}</Label>
                    <Input
                      id="username"
                      placeholder={t('auth.usernamePlaceholder')}
                      {...profileForm.register('username')}
                      error={profileForm.formState.errors.username?.message}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">{t('auth.bio')}</Label>
                    <textarea
                      id="bio"
                      rows={3}
                      placeholder={t('auth.bioPlaceholder')}
                      className="flex w-full rounded-xl border border-[var(--input)] bg-[var(--card)] px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                      {...profileForm.register('bio')}
                    />
                  </div>
                  <Card className="space-y-4 p-4">
                    <p className="font-medium">{t('auth.notifications')}</p>
                    <Switch
                      id="workout"
                      label={t('auth.workoutReminders')}
                      checked={profileForm.watch('workoutReminders')}
                      onCheckedChange={(v) => profileForm.setValue('workoutReminders', v)}
                    />
                    <Switch
                      id="nutrition"
                      label={t('auth.nutritionTips')}
                      checked={profileForm.watch('nutritionTips')}
                      onCheckedChange={(v) => profileForm.setValue('nutritionTips', v)}
                    />
                    <Switch
                      id="weekly"
                      label={t('auth.weeklyReports')}
                      checked={profileForm.watch('weeklyReports')}
                      onCheckedChange={(v) => profileForm.setValue('weeklyReports', v)}
                    />
                  </Card>
                </form>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mx-auto mt-8 flex w-full max-w-lg flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <Button variant="ghost" onClick={handleBack} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                {t('common.back')}
              </Button>
            ) : (
              <div />
            )}
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              {(step === 4 || step === 5) && (
                <button
                  type="button"
                  onClick={handleSkip}
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                  {t('common.skipForNow')}
                </button>
              )}
              <Button
                variant="gradient"
                onClick={handleNext}
                disabled={!canContinue()}
                className="w-full gap-2 sm:w-auto"
              >
                {step === TOTAL_STEPS ? t('auth.completeSetup') : t('common.continue')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

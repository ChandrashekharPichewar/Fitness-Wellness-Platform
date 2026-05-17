import { z } from 'zod'
import type { TFunction } from 'i18next'

export function createAccountSchema(t: TFunction) {
  return z
    .object({
      fullName: z.string().min(2, t('validation.nameMin')),
      email: z.string().email(t('validation.emailInvalid')),
      password: z
        .string()
        .min(8, t('validation.passwordMin'))
        .regex(/[A-Z]/, t('validation.passwordUppercase'))
        .regex(/[0-9]/, t('validation.passwordNumber')),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('validation.passwordsMismatch'),
      path: ['confirmPassword'],
    })
}

export function createPersonalSchema(t: TFunction) {
  return z.object({
    dateOfBirth: z.string().min(1, t('validation.dobRequired')),
    gender: z.enum(['male', 'female', 'other', 'prefer-not'], {
      message: t('validation.genderRequired'),
    }),
    height: z.number().min(100, t('validation.heightInvalid')).max(250),
    weight: z.number().min(30, t('validation.weightInvalid')).max(300),
    heightUnit: z.enum(['cm', 'ft']),
    weightUnit: z.enum(['kg', 'lbs']),
  })
}

export function createGoalsSchema(t: TFunction) {
  return z.object({
    goals: z
      .array(z.string())
      .min(1, t('validation.goalsMin'))
      .max(3, t('validation.goalsMax')),
  })
}

export function createActivitySchema(t: TFunction) {
  return z.object({
    activityLevel: z.string().min(1, t('validation.activityRequired')),
  })
}

export function createProfileSchema(t: TFunction) {
  return z.object({
    username: z
      .string()
      .min(3, t('validation.usernameMin'))
      .max(20, t('validation.usernameMax'))
      .regex(/^[a-zA-Z0-9_]+$/, t('validation.usernamePattern')),
    bio: z.string().max(160).optional(),
    workoutReminders: z.boolean(),
    nutritionTips: z.boolean(),
    weeklyReports: z.boolean(),
  })
}

export type AccountForm = z.infer<ReturnType<typeof createAccountSchema>>
export type PersonalForm = z.infer<ReturnType<typeof createPersonalSchema>>
export type GoalsForm = z.infer<ReturnType<typeof createGoalsSchema>>
export type ActivityForm = z.infer<ReturnType<typeof createActivitySchema>>
export type ProfileForm = z.infer<ReturnType<typeof createProfileSchema>>

export function getPasswordStrength(
  password: string,
  t: TFunction,
): {
  score: number
  label: string
  color: string
} {
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  if (score <= 1) return { score: 20, label: t('validation.passwordWeak'), color: 'bg-red-500' }
  if (score <= 2) return { score: 40, label: t('validation.passwordFair'), color: 'bg-orange-500' }
  if (score <= 3) return { score: 60, label: t('validation.passwordGood'), color: 'bg-yellow-500' }
  if (score <= 4) return { score: 80, label: t('validation.passwordStrong'), color: 'bg-emerald-500' }
  return { score: 100, label: t('validation.passwordExcellent'), color: 'bg-emerald-600' }
}

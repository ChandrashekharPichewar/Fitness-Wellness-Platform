import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserProfile {
  fullName: string
  email: string
  dateOfBirth?: string
  gender?: string
  height?: number
  weight?: number
  goals?: string[]
  activityLevel?: string
  username?: string
  bio?: string
  avatar?: string
  workoutReminders?: boolean
  nutritionTips?: boolean
  weeklyReports?: boolean
}

interface AuthState {
  user: UserProfile | null
  isOnboarded: boolean
  setUser: (user: UserProfile) => void
  updateUser: (partial: Partial<UserProfile>) => void
  completeOnboarding: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isOnboarded: false,
      setUser: (user) => set({ user }),
      updateUser: (partial) =>
        set((s) => ({
          user: s.user ? { ...s.user, ...partial } : null,
        })),
      completeOnboarding: () => set({ isOnboarded: true }),
      logout: () => set({ user: null, isOnboarded: false }),
    }),
    { name: 'fittrack-auth' },
  ),
)
